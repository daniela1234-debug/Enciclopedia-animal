import React, { useState } from 'react';
import { Sparkles, FilePlus2, AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react';
import { HABITAT_LIST, IUCN_META } from '../data/habitats';
import { AnimalGroup, AnimalSheet, HabitatId, IucnCategory, ScientificSource } from '../types/animal';

interface CreateSheetViewProps {
  existingAnimals: AnimalSheet[];
  onCreateSheet: (sheet: AnimalSheet) => void;
  onOpenSheet: (sheet: AnimalSheet) => void;
}

export const CreateSheetView: React.FC<CreateSheetViewProps> = ({
  existingAnimals,
  onCreateSheet,
  onOpenSheet,
}) => {
  const [templateId, setTemplateId] = useState<string>('new');
  const [commonName, setCommonName] = useState('');
  const [scientificName, setScientificName] = useState('');
  const [habitat, setHabitat] = useState<HabitatId>('wild');
  const [animalGroup, setAnimalGroup] = useState<AnimalGroup>('Mamíferos');
  const [additionalInfo, setAdditionalInfo] = useState('');

  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [generatedPreview, setGeneratedPreview] = useState<AnimalSheet | null>(null);

  const handleTemplateSelect = (id: string) => {
    setTemplateId(id);
    if (id === 'new') {
      setCommonName('');
      setScientificName('');
      return;
    }
    const found = existingAnimals.find((a) => a.id === id);
    if (found) {
      setCommonName(`${found.commonName} (copia de trabajo)`);
      setScientificName(found.scientificName);
      setHabitat(found.habitat);
      setAnimalGroup(found.general.animalGroup);
    }
  };

  const buildEmptyManualSheet = (): AnimalSheet => {
    const today = new Date().toISOString().slice(0, 10);
    const slugBase = (commonName.trim() || 'nueva-especie')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-');

    const baseTemplate =
      templateId !== 'new' ? existingAnimals.find((a) => a.id === templateId) : undefined;

    if (baseTemplate) {
      return {
        ...JSON.parse(JSON.stringify(baseTemplate)),
        id: `${slugBase}-${Date.now()}`,
        slug: `${slugBase}-${Date.now().toString().slice(-4)}`,
        commonName: commonName.trim() || `${baseTemplate.commonName} (nueva ficha)`,
        scientificName: scientificName.trim() || baseTemplate.scientificName,
        habitat,
        status: 'Borrador',
        isFavorite: false,
        isCustom: true,
        createdAt: today,
        updatedAt: today,
        modificationHistory: [{ date: today, note: `Creada a partir de plantilla (${baseTemplate.commonName}).` }],
      };
    }

    return {
      id: `${slugBase}-${Date.now()}`,
      slug: `${slugBase}-${Date.now().toString().slice(-4)}`,
      commonName: commonName.trim() || 'Nueva especie por documentar',
      scientificName: scientificName.trim() || 'Por verificar',
      habitat,
      status: 'Borrador',
      isFavorite: false,
      isCustom: true,
      createdAt: today,
      updatedAt: today,
      needsVerificationFields: [
        'Taxonomía completa',
        'Distribución geográfica',
        'Medidas físicas',
        'Estado UICN',
        'Fuentes científicas',
      ],
      modificationHistory: [{ date: today, note: 'Plantilla manual inicial creada.' }],
      studentSummary:
        additionalInfo.trim() ||
        'Resumen pendiente de redacción tras verificar fuentes científicas oficiales.',
      general: {
        kingdom: 'Animalia',
        phylum: 'Por verificar',
        className: 'Por verificar',
        order: 'Por verificar',
        family: 'Por verificar',
        genus: 'Por verificar',
        species: 'Por verificar',
        animalGroup,
        primaryHabitat: 'Por verificar',
      },
      distribution: {
        continents: ['Por verificar'],
        regions: ['Por verificar'],
        ecosystems: ['Por verificar'],
        hasVerifiedMapData: false,
        mapSummary: 'Sin datos geográficos verificados todavía.',
        explanation: 'Pendiente de consulta en fuentes verificables (UICN / GBIF).',
      },
      physical: {
        sizeApprox: 'Por verificar',
        weightApprox: 'Por verificar',
        coloration: 'Por verificar',
        skinType: 'Por verificar',
        specialFeatures: ['Por verificar'],
        identifyingTraits: ['Por verificar'],
        variationNote: 'Indicar si varía por sexo, edad o población.',
      },
      diet: {
        dietType: 'Otro',
        primaryDiet: 'Por verificar',
        foods: ['Por verificar'],
        foragingMethod: 'Por verificar',
        foodChainRole: 'Por verificar',
      },
      behavior: {
        socialBehavior: 'Por verificar',
        activityPattern: 'Por verificar',
        movementHabits: 'Por verificar',
        communication: 'Por verificar',
        territoriality: 'Por verificar',
        interspeciesRelations: 'Por verificar',
      },
      reproduction: {
        reproductionType: 'Por verificar',
        matingSystem: 'Por verificar',
        gestationOrIncubation: 'Por verificar',
        offspringCount: 'Por verificar',
        parentalCare: 'Por verificar',
        offspringDevelopment: 'Por verificar',
        populationVariationNote: 'Por verificar',
      },
      adaptations: {
        structural: [{ title: 'Por verificar', description: 'Documentar adaptación anatómica confirmada.' }],
        physiological: [{ title: 'Por verificar', description: 'Documentar adaptación fisiológica confirmada.' }],
        behavioral: [{ title: 'Por verificar', description: 'Documentar adaptación conductual confirmada.' }],
      },
      conservation: {
        category: 'PENDING',
        categoryFullName: IUCN_META.PENDING.name,
        assessmentDate: 'Pendiente de verificación',
        populationTrend: 'Por verificar',
        meaning: 'Requiere consulta directa en la Lista Roja de la UICN.',
      },
      threats: ['Por verificar en fuentes oficiales'],
      conservationActions: {
        individual: ['Promover la educación ambiental basada en fuentes verificadas.'],
        community: ['Por verificar según el hábitat de la especie.'],
        ecosystemProtection: ['Proteger los ecosistemas naturales asociados.'],
        environmentalEducation: ['Por verificar'],
        initiatives: ['Por verificar'],
      },
      funFacts: ['Dato curioso pendiente de verificación científica.'],
      sources: [],
    };
  };

  const handleGenerateWithAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commonName.trim()) {
      setErrorMsg('Introduce al menos el nombre común de la especie para investigar y generar la ficha.');
      return;
    }
    setErrorMsg(null);
    setIsGenerating(true);

    try {
      const res = await fetch('/api/generate-sheet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          commonName: commonName.trim(),
          scientificName: scientificName.trim(),
          habitat,
          animalGroup,
          additionalInfo: additionalInfo.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'No se pudo generar la ficha.');
        return;
      }

      const d = data.sheetDraft;
      const groundedSources: ScientificSource[] = Array.isArray(data.groundedSources)
        ? data.groundedSources
        : [];
      const today = new Date().toISOString().slice(0, 10);
      const slugBase = (d.commonName || commonName)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-');

      const rawCategory = (d.conservation?.category || 'PENDING') as IucnCategory;
      const validCategory: IucnCategory = IUCN_META[rawCategory] ? rawCategory : 'PENDING';

      const built: AnimalSheet = {
        id: `${slugBase}-${Date.now()}`,
        slug: `${slugBase}-${Date.now().toString().slice(-4)}`,
        commonName: d.commonName || commonName.trim(),
        scientificName: d.scientificName || scientificName.trim() || 'Por verificar',
        speciesScopeNote: d.speciesScopeNote || undefined,
        habitat,
        status: 'En revisión', // Nunca se marca Verificada automáticamente
        isFavorite: false,
        isCustom: true,
        createdAt: today,
        updatedAt: today,
        needsVerificationFields: Array.isArray(d.needsVerificationFields)
          ? d.needsVerificationFields
          : [],
        modificationHistory: [
          {
            date: today,
            note: 'Borrador generado con asistencia de búsqueda científica (pendiente de verificación editorial).',
          },
        ],
        studentSummary: d.studentSummary || 'Por verificar',
        general: {
          kingdom: d.general?.kingdom || 'Animalia',
          phylum: d.general?.phylum || 'Por verificar',
          className: d.general?.className || 'Por verificar',
          order: d.general?.order || 'Por verificar',
          family: d.general?.family || 'Por verificar',
          genus: d.general?.genus || 'Por verificar',
          species: d.general?.species || 'Por verificar',
          animalGroup: d.general?.animalGroup || animalGroup,
          primaryHabitat: d.general?.primaryHabitat || 'Por verificar',
        },
        distribution: {
          continents: d.distribution?.continents || ['Por verificar'],
          regions: d.distribution?.regions || ['Por verificar'],
          ecosystems: d.distribution?.ecosystems || ['Por verificar'],
          hasVerifiedMapData: Boolean(d.distribution?.hasVerifiedMapData),
          mapSummary: d.distribution?.mapSummary || 'Por verificar',
          explanation: d.distribution?.explanation || 'Por verificar',
        },
        physical: {
          sizeApprox: d.physical?.sizeApprox || 'Por verificar',
          weightApprox: d.physical?.weightApprox || 'Por verificar',
          coloration: d.physical?.coloration || 'Por verificar',
          skinType: d.physical?.skinType || 'Por verificar',
          specialFeatures: d.physical?.specialFeatures || ['Por verificar'],
          identifyingTraits: d.physical?.identifyingTraits || ['Por verificar'],
          variationNote: d.physical?.variationNote || 'Por verificar',
        },
        diet: {
          dietType: d.diet?.dietType || 'Otro',
          primaryDiet: d.diet?.primaryDiet || 'Por verificar',
          foods: d.diet?.foods || ['Por verificar'],
          foragingMethod: d.diet?.foragingMethod || 'Por verificar',
          foodChainRole: d.diet?.foodChainRole || 'Por verificar',
        },
        behavior: {
          socialBehavior: d.behavior?.socialBehavior || 'Por verificar',
          activityPattern: d.behavior?.activityPattern || 'Por verificar',
          movementHabits: d.behavior?.movementHabits || 'Por verificar',
          communication: d.behavior?.communication || 'Por verificar',
          territoriality: d.behavior?.territoriality || 'Por verificar',
          interspeciesRelations: d.behavior?.interspeciesRelations || 'Por verificar',
        },
        reproduction: {
          reproductionType: d.reproduction?.reproductionType || 'Por verificar',
          matingSystem: d.reproduction?.matingSystem || 'Por verificar',
          gestationOrIncubation: d.reproduction?.gestationOrIncubation || 'Por verificar',
          offspringCount: d.reproduction?.offspringCount || 'Por verificar',
          parentalCare: d.reproduction?.parentalCare || 'Por verificar',
          offspringDevelopment: d.reproduction?.offspringDevelopment || 'Por verificar',
          populationVariationNote: d.reproduction?.populationVariationNote || 'Por verificar',
        },
        adaptations: {
          structural: d.adaptations?.structural?.length
            ? d.adaptations.structural
            : [{ title: 'Por verificar', description: 'Pendiente de revisión' }],
          physiological: d.adaptations?.physiological?.length
            ? d.adaptations.physiological
            : [{ title: 'Por verificar', description: 'Pendiente de revisión' }],
          behavioral: d.adaptations?.behavioral?.length
            ? d.adaptations.behavioral
            : [{ title: 'Por verificar', description: 'Pendiente de revisión' }],
        },
        conservation: {
          category: validCategory,
          categoryFullName: d.conservation?.categoryFullName || IUCN_META[validCategory].name,
          assessmentDate: d.conservation?.assessmentDate || 'Por verificar',
          populationTrend: d.conservation?.populationTrend || 'Por verificar',
          meaning: d.conservation?.meaning || IUCN_META[validCategory].shortDesc,
        },
        threats: d.threats?.length ? d.threats : ['Por verificar'],
        conservationActions: {
          individual: d.conservationActions?.individual || ['Por verificar'],
          community: d.conservationActions?.community || ['Por verificar'],
          ecosystemProtection: d.conservationActions?.ecosystemProtection || ['Por verificar'],
          environmentalEducation: d.conservationActions?.environmentalEducation || ['Por verificar'],
          initiatives: d.conservationActions?.initiatives || ['Por verificar'],
        },
        funFacts: d.funFacts?.length ? d.funFacts : ['Pendiente de verificación científica.'],
        sources: groundedSources,
      };

      setGeneratedPreview(built);
    } catch {
      setErrorMsg(
        'No se pudo conectar con el servidor de generación. Puedes crear la ficha manualmente abajo.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSavePreview = () => {
    if (!generatedPreview) return;
    onCreateSheet(generatedPreview);
    onOpenSheet(generatedPreview);
  };

  const handleManualCreate = () => {
    const manual = buildEmptyManualSheet();
    onCreateSheet(manual);
    onOpenSheet(manual);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border border-[#173D32]/12 p-6 sm:p-8">
        <div className="max-w-3xl space-y-2 mb-6">
          <p className="text-xs font-semibold text-[#398254]">
            GENERADOR INTELIGENTE DE FICHAS · PET WORLD
          </p>
          <h1 className="font-display text-3xl font-bold text-[#173D32]">
            CREAR NUEVA FICHA
          </h1>
          <p className="text-sm text-[#173D32]/80 leading-relaxed">
            Construye una ficha con la estructura oficial (Secciones A–L). Al usar el generador con
            búsqueda web científica, la ficha se guarda inicialmente en estado{' '}
            <strong>En revisión</strong> y conserva los enlaces recuperados para que un editor
            verifique cada afirmación antes de publicar.
          </p>
        </div>

        <form onSubmit={handleGenerateWithAI} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#173D32] mb-1">
                Base o plantilla inicial
              </label>
              <select
                value={templateId}
                onChange={(e) => handleTemplateSelect(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#173D32]/20 bg-[#F4EEDC]/40 text-sm"
              >
                <option value="new">Nueva especie desde cero</option>
                {existingAnimals.map((a) => (
                  <option key={a.id} value={a.id}>
                    Usar como plantilla: {a.commonName} ({a.scientificName})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#173D32] mb-1">
                Nombre común *
              </label>
              <input
                type="text"
                required
                value={commonName}
                onChange={(e) => setCommonName(e.target.value)}
                placeholder="Ej. Ajolote mexicano, Narval, Tapir centroamericano..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#173D32]/20 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#173D32] mb-1">
                Nombre científico (si se conoce)
              </label>
              <input
                type="text"
                value={scientificName}
                onChange={(e) => setScientificName(e.target.value)}
                placeholder="Ej. Ambystoma mexicanum"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#173D32]/20 text-sm italic"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#173D32] mb-1">
                Hábitat en PET WORLD
              </label>
              <select
                value={habitat}
                onChange={(e) => setHabitat(e.target.value as HabitatId)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#173D32]/20 bg-white text-sm"
              >
                {HABITAT_LIST.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} — {h.subtitle}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#173D32] mb-1">
                Grupo animal
              </label>
              <select
                value={animalGroup}
                onChange={(e) => setAnimalGroup(e.target.value as AnimalGroup)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#173D32]/20 bg-white text-sm"
              >
                {(['Mamíferos', 'Aves', 'Reptiles', 'Anfibios', 'Peces', 'Invertebrados'] as AnimalGroup[]).map(
                  (g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#173D32] mb-1">
                Información adicional o notas de investigación
              </label>
              <textarea
                rows={3}
                value={additionalInfo}
                onChange={(e) => setAdditionalInfo(e.target.value)}
                placeholder="Notas opcionales sobre subespecie, región de estudio o enfoque educativo para estudiantes..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#173D32]/20 text-sm"
              />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F4EEDC]/70 border border-[#173D32]/12 text-xs text-[#173D32]/85 space-y-1">
            <strong>Reglas científicas obligatorias:</strong>
            <p>
              Ningún dato dudoso se presentará como confirmado. La herramienta diferencia los
              campos verificados de los pendientes, separa el resumen estudiantil de los datos
              técnicos y exige revisión humana de las fuentes antes de aprobar la publicación.
            </p>
          </div>

          {errorMsg && (
            <div className="p-4 rounded-xl bg-[#FFF4ED] border border-[#E58A54] text-sm text-[#9A3412] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={isGenerating}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#173D32] text-white text-sm font-semibold hover:bg-[#173D32]/90 transition-colors cursor-pointer disabled:opacity-60"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Investigando fuentes científicas...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  GENERAR FICHA
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleManualCreate}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#173D32]/20 bg-white text-[#173D32] text-sm font-semibold hover:bg-[#F4EEDC] transition-colors cursor-pointer"
            >
              <FilePlus2 className="w-4 h-4" />
              Crear ficha manualmente (sin IA)
            </button>
          </div>
        </form>
      </div>

      {/* Preview of AI-generated sheet */}
      {generatedPreview && (
        <div className="bg-white rounded-3xl border-2 border-[#398254] p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-[#9A3412] mb-1">
                BORRADOR GENERADO · ESTADO INICIAL: {generatedPreview.status.toUpperCase()}
              </div>
              <h2 className="font-display text-2xl font-bold text-[#173D32]">
                {generatedPreview.commonName}{' '}
                <span className="italic font-normal text-[#173D32]/70">
                  ({generatedPreview.scientificName})
                </span>
              </h2>
            </div>
            <button
              type="button"
              onClick={handleSavePreview}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#398254] text-white text-sm font-semibold hover:bg-[#2F6D46] cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Guardar y abrir ficha para revisar
            </button>
          </div>

          <p className="text-sm text-[#173D32]/85 leading-relaxed bg-[#F4EEDC]/60 p-4 rounded-xl">
            <strong>Resumen educativo:</strong> {generatedPreview.studentSummary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 rounded-xl border border-[#173D32]/10">
              <div className="text-xs text-[#173D32]/60 mb-1">Taxonomía</div>
              <p>
                {generatedPreview.general.phylum} · {generatedPreview.general.className} ·{' '}
                {generatedPreview.general.order} · {generatedPreview.general.family}
              </p>
            </div>
            <div className="p-4 rounded-xl border border-[#173D32]/10">
              <div className="text-xs text-[#173D32]/60 mb-1">Estado UICN detectado</div>
              <p className="font-semibold">
                {generatedPreview.conservation.category} —{' '}
                {generatedPreview.conservation.categoryFullName} (
                {generatedPreview.conservation.assessmentDate})
              </p>
            </div>
            <div className="p-4 rounded-xl border border-[#173D32]/10">
              <div className="text-xs text-[#173D32]/60 mb-1">
                Fuentes recuperadas ({generatedPreview.sources.length})
              </div>
              <p className="text-xs">
                {generatedPreview.sources.length > 0
                  ? `${generatedPreview.sources.length} enlaces científicos listos para verificación humana.`
                  : 'Sin enlaces automáticos; añade fuentes manualmente al revisar.'}
              </p>
            </div>
          </div>

          {generatedPreview.needsVerificationFields.length > 0 && (
            <div className="p-4 rounded-xl bg-[#FFF4ED] text-xs text-[#9A3412]">
              <strong>Campos marcados por verificar:</strong>{' '}
              {generatedPreview.needsVerificationFields.join(', ')}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
