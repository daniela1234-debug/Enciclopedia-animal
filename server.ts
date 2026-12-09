import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, hasGeminiKey: Boolean(process.env.GEMINI_API_KEY) });
  });

  app.post('/api/generate-sheet', async (req, res) => {
    const { commonName, scientificName, habitat, animalGroup, additionalInfo } = req.body ?? {};

    if (!commonName || typeof commonName !== 'string' || !commonName.trim()) {
      res.status(400).json({ error: 'El nombre común es obligatorio para generar una ficha.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error:
          'No hay una clave GEMINI_API_KEY configurada en el entorno del servidor. Puedes crear y editar la ficha manualmente desde el formulario.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const habitatNames: Record<string, string> = {
        desert: 'Desert World (Desiertos y ecosistemas áridos)',
        ocean: 'Ocean World (Océanos y ecosistemas marinos)',
        wild: 'Wild Earth (Bosques, selvas, sabanas y praderas)',
        ice: 'Ice World (Regiones polares del Ártico y la Antártida)',
      };

      const systemInstruction = `Eres un investigador de biodiversidad y editor científico de PET WORLD — Animal Encyclopedia.
Tu tarea es redactar una ficha científica estructurada en ESPAÑOL sobre la especie solicitada utilizando búsqueda web real para verificar hechos, taxonomía y estado de conservación en la Lista Roja de la UICN.

REGLAS CIENTÍFICAS ESTRICTAS E INQUEBRANTABLES:
1. NUNCA inventes datos, medidas, fechas, evaluaciones UICN ni URLs.
2. Si un dato no puede verificarse con certeza en fuentes científicas fiables (UICN, WWF, NOAA, National Geographic, universidades, museos), escribe exactamente "Por verificar" o "Sin datos confirmados" en ese campo y añade el nombre del campo en el arreglo "needsVerificationFields".
3. Utiliza únicamente las categorías oficiales de la Lista Roja UICN: EX, EW, CR, EN, VU, NT, LC, DD, NE o PENDING (si no encuentras evaluación fiable, usa "PENDING" y categoryFullName "Estado por verificar").
4. Separa claramente "studentSummary" (explicación clara y amigable para estudiantes de 2-3 oraciones) del rigor taxonómico y biológico del resto de secciones.
5. Incluye 3 a 5 datos curiosos comprobables y sin mitos.
6. Devuelve EXCLUSIVAMENTE un objeto JSON válido (sin texto adicional fuera del JSON) con exactamente esta estructura:
{
  "commonName": string,
  "scientificName": string,
  "speciesScopeNote": string | "",
  "studentSummary": string,
  "needsVerificationFields": string[],
  "general": {
    "kingdom": string,
    "phylum": string,
    "className": string,
    "order": string,
    "family": string,
    "genus": string,
    "species": string,
    "animalGroup": "Mamíferos" | "Aves" | "Reptiles" | "Anfibios" | "Peces" | "Invertebrados",
    "primaryHabitat": string
  },
  "distribution": {
    "continents": string[],
    "regions": string[],
    "ecosystems": string[],
    "hasVerifiedMapData": boolean,
    "mapSummary": string,
    "explanation": string
  },
  "physical": {
    "sizeApprox": string,
    "weightApprox": string,
    "coloration": string,
    "skinType": string,
    "specialFeatures": string[],
    "identifyingTraits": string[],
    "variationNote": string
  },
  "diet": {
    "dietType": "Herbívoro" | "Carnívoro" | "Omnívoro" | "Planctívoro" | "Otro",
    "primaryDiet": string,
    "foods": string[],
    "foragingMethod": string,
    "foodChainRole": string
  },
  "behavior": {
    "socialBehavior": string,
    "activityPattern": string,
    "movementHabits": string,
    "communication": string,
    "territoriality": string,
    "interspeciesRelations": string
  },
  "reproduction": {
    "reproductionType": string,
    "matingSystem": string,
    "gestationOrIncubation": string,
    "offspringCount": string,
    "parentalCare": string,
    "offspringDevelopment": string,
    "populationVariationNote": string
  },
  "adaptations": {
    "structural": [{"title": string, "description": string}],
    "physiological": [{"title": string, "description": string}],
    "behavioral": [{"title": string, "description": string}]
  },
  "conservation": {
    "category": "EX" | "EW" | "CR" | "EN" | "VU" | "NT" | "LC" | "DD" | "NE" | "PENDING",
    "categoryFullName": string,
    "assessmentDate": string,
    "populationTrend": "En aumento" | "Estable" | "En descenso" | "Desconocida" | "Por verificar",
    "meaning": string
  },
  "threats": string[],
  "conservationActions": {
    "individual": string[],
    "community": string[],
    "ecosystemProtection": string[],
    "environmentalEducation": string[],
    "initiatives": string[]
  },
  "funFacts": string[]
}`;

      const userPrompt = `Investiga con fuentes científicas verificables y construye la ficha oficial PET WORLD para:
- Nombre común: ${commonName.trim()}
- Nombre científico proporcionado: ${scientificName?.trim() || 'Desconocido (investigar)'}
- Hábitat objetivo en PET WORLD: ${habitatNames[habitat] || habitat || 'Por determinar'}
- Grupo animal sugerido: ${animalGroup || 'Por determinar'}
- Información adicional del editor: ${additionalInfo?.trim() || 'Ninguna'}

Recuerda: no inventes cifras, fechas ni categorías UICN; marca cualquier campo incierto en needsVerificationFields.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: userPrompt,
        config: {
          systemInstruction,
          tools: [{ googleSearch: {} }],
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const rawText = (response.text ?? '').trim();
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        res.status(502).json({
          error:
            'No se pudo estructurar una ficha válida desde la respuesta de investigación. Puedes intentarlo de nuevo o crear la ficha manualmente.',
        });
        return;
      }

      const parsed = JSON.parse(jsonMatch[0]);

      // Extract real grounding chunks from Google Search
      const groundingChunks =
        response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const today = new Date().toISOString().slice(0, 10);

      const groundedSources = groundingChunks
        .filter((chunk) => chunk.web?.uri)
        .slice(0, 6)
        .map((chunk, idx) => ({
          id: `ground-${Date.now()}-${idx}`,
          institution: chunk.web?.title ? chunk.web.title.split(' - ').pop() || 'Fuente web indexada' : 'Fuente web indexada',
          title: chunk.web?.title || chunk.web?.uri || 'Documento científico consultado',
          url: chunk.web?.uri || '',
          sourceType: 'Referencia recuperada mediante búsqueda web (pendiente de revisión humana)',
          accessedDate: today,
          publishedOrAssessedDate: 'Consultar en enlace',
          verified: false,
          claimScope: 'Requiere revisión manual de pertinencia frente a los campos de la ficha.',
        }));

      res.json({
        sheetDraft: parsed,
        groundedSources,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('Error in /api/generate-sheet:', message);
      if (message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID') || message.includes('403')) {
        res.status(403).json({
          error:
            'La clave GEMINI_API_KEY no es válida o no tiene permisos. Verifica la configuración en Settings > Secrets o utiliza la creación manual.',
        });
        return;
      }
      if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
        res.status(429).json({
          error:
            'Se alcanzó el límite temporal de consultas al servicio de IA. Espera unos momentos o completa la ficha manualmente.',
        });
        return;
      }
      res.status(500).json({
        error: `Error al generar ficha científica: ${message}`,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PET WORLD server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
