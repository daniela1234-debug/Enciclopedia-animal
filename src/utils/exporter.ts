import { HABITATS, IUCN_META } from '../data/habitats';
import { AnimalSheet, ExportLayoutMode } from '../types/animal';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildGoogleSitesHtml(
  animal: AnimalSheet,
  mode: ExportLayoutMode,
  svgMarkup?: string
): string {
  const habitat = HABITATS[animal.habitat];
  const iucn = IUCN_META[animal.conservation.category];
  const illustrationHtml = svgMarkup
    ? `<div class="pw-illus">${svgMarkup}</div>`
    : `<div class="pw-illus-placeholder">${escapeHtml(animal.commonName)}</div>`;

  const commonCss = `
  <style>
    .pw-card { font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; color: #173D32; background: #F4EEDC; border: 1px solid ${habitat.borderColor}; border-radius: 18px; overflow: hidden; max-width: 920px; margin: 0 auto; box-sizing: border-box; }
    .pw-card * { box-sizing: border-box; }
    .pw-head { display: flex; flex-wrap: wrap; gap: 24px; padding: 24px; background: #FFFFFF; border-bottom: 1px solid ${habitat.borderColor}; align-items: center; }
    .pw-illus { width: 260px; max-width: 100%; border-radius: 14px; overflow: hidden; border: 1px solid ${habitat.borderColor}; flex-shrink: 0; }
    .pw-illus svg { display: block; width: 100%; height: auto; }
    .pw-meta { font-size: 13px; font-weight: 600; color: ${habitat.textColor}; margin-bottom: 6px; }
    .pw-title { font-size: 30px; line-height: 1.15; margin: 0 0 4px 0; color: #173D32; }
    .pw-sci { font-style: italic; font-size: 17px; color: #4A635A; margin: 0 0 12px 0; }
    .pw-iucn { display: inline-block; padding: 4px 10px; border-radius: 8px; background: ${iucn.bgColor}; color: ${iucn.textColor}; font-size: 13px; font-weight: 700; }
    .pw-body { padding: 24px; display: grid; gap: 18px; }
    .pw-box { background: #FFFFFF; border: 1px solid rgba(23,61,50,0.12); border-radius: 14px; padding: 18px; }
    .pw-box h3 { margin: 0 0 10px 0; font-size: 16px; color: ${habitat.textColor}; border-bottom: 1px solid rgba(23,61,50,0.08); padding-bottom: 6px; }
    .pw-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; }
    .pw-kv { font-size: 14px; line-height: 1.5; margin: 4px 0; }
    .pw-kv strong { color: #173D32; }
    .pw-list { margin: 6px 0 0 18px; padding: 0; font-size: 14px; line-height: 1.55; }
    .pw-foot { padding: 14px 24px; background: #173D32; color: #F4EEDC; font-size: 12px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
  </style>`;

  if (mode === 'summary') {
    return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1" />${commonCss}</head><body>
<article class="pw-card">
  <div class="pw-head">
    ${illustrationHtml}
    <div style="flex:1;min-width:240px;">
      <div class="pw-meta">${escapeHtml(habitat.name)} · ${escapeHtml(animal.general.animalGroup)}</div>
      <h1 class="pw-title">${escapeHtml(animal.commonName)}</h1>
      <p class="pw-sci">${escapeHtml(animal.scientificName)}</p>
      <div class="pw-iucn">${escapeHtml(iucn.code)} — ${escapeHtml(iucn.name)}</div>
      <p style="margin:14px 0 0 0;font-size:15px;line-height:1.6;">${escapeHtml(animal.studentSummary)}</p>
    </div>
  </div>
  <div class="pw-body">
    <div class="pw-grid">
      <div class="pw-box"><h3>Datos esenciales</h3>
        <p class="pw-kv"><strong>Distribución:</strong> ${escapeHtml(animal.distribution.continents.join(', '))}</p>
        <p class="pw-kv"><strong>Tamaño:</strong> ${escapeHtml(animal.physical.sizeApprox)}</p>
        <p class="pw-kv"><strong>Alimentación:</strong> ${escapeHtml(animal.diet.dietType)} — ${escapeHtml(animal.diet.primaryDiet)}</p>
      </div>
      <div class="pw-box"><h3>Dato curioso destacado</h3>
        <p class="pw-kv">${escapeHtml(animal.funFacts[0] || 'Especie documentada en PET WORLD.')}</p>
      </div>
    </div>
  </div>
  <footer class="pw-foot"><span>PET WORLD — Animal Encyclopedia</span><span>FOUR WORLDS. ONE PLANET.</span></footer>
</article></body></html>`;
  }

  if (mode === 'habitat') {
    return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1" />${commonCss}</head><body>
<article class="pw-card" style="border-top:6px solid ${habitat.color};">
  <div class="pw-head">
    ${illustrationHtml}
    <div style="flex:1;min-width:240px;">
      <div class="pw-meta">${escapeHtml(habitat.name)} — ${escapeHtml(habitat.subtitle)}</div>
      <h1 class="pw-title">${escapeHtml(animal.commonName)}</h1>
      <p class="pw-sci">${escapeHtml(animal.scientificName)}</p>
      <p class="pw-kv"><strong>Ecosistemas:</strong> ${escapeHtml(animal.distribution.ecosystems.join(', '))}</p>
      <p class="pw-kv"><strong>Papel ecológico:</strong> ${escapeHtml(animal.diet.foodChainRole)}</p>
    </div>
  </div>
  <div class="pw-body">
    <div class="pw-box"><h3>Adaptaciones al ecosistema</h3>
      <ul class="pw-list">
        ${[...animal.adaptations.structural, ...animal.adaptations.physiological, ...animal.adaptations.behavioral]
          .slice(0, 4)
          .map((a) => `<li><strong>${escapeHtml(a.title)}:</strong> ${escapeHtml(a.description)}</li>`)
          .join('')}
      </ul>
    </div>
  </div>
  <footer class="pw-foot"><span>${escapeHtml(habitat.name)} · PET WORLD</span><span>EXPLORE. DISCOVER. PROTECT.</span></footer>
</article></body></html>`;
  }

  if (mode === 'fun-facts') {
    return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1" />${commonCss}</head><body>
<article class="pw-card">
  <div class="pw-head">
    ${illustrationHtml}
    <div style="flex:1;min-width:240px;">
      <div class="pw-meta">Datos curiosos verificados · ${escapeHtml(habitat.name)}</div>
      <h1 class="pw-title">¿Sabías esto sobre: ${escapeHtml(animal.commonName)}?</h1>
      <p class="pw-sci">${escapeHtml(animal.scientificName)}</p>
    </div>
  </div>
  <div class="pw-body">
    <div class="pw-box">
      <ol class="pw-list" style="margin-left:20px;font-size:15px;">
        ${animal.funFacts.map((f) => `<li style="margin-bottom:8px;">${escapeHtml(f)}</li>`).join('')}
      </ol>
    </div>
  </div>
  <footer class="pw-foot"><span>PET WORLD — Animal Encyclopedia</span><span>Contenido educativo verificado</span></footer>
</article></body></html>`;
  }

  if (mode === 'conservation') {
    return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1" />${commonCss}</head><body>
<article class="pw-card" style="border-top:6px solid #E58A54;">
  <div class="pw-head">
    ${illustrationHtml}
    <div style="flex:1;min-width:240px;">
      <div class="pw-meta">PROTECT OUR WILDLIFE · ${escapeHtml(habitat.name)}</div>
      <h1 class="pw-title">${escapeHtml(animal.commonName)}</h1>
      <p class="pw-sci">${escapeHtml(animal.scientificName)}</p>
      <div class="pw-iucn">${escapeHtml(iucn.code)} — ${escapeHtml(animal.conservation.categoryFullName)} (${escapeHtml(animal.conservation.assessmentDate)})</div>
      <p class="pw-kv" style="margin-top:10px;">${escapeHtml(animal.conservation.meaning)}</p>
    </div>
  </div>
  <div class="pw-body">
    <div class="pw-grid">
      <div class="pw-box"><h3>Principales amenazas</h3><ul class="pw-list">${animal.threats.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul></div>
      <div class="pw-box"><h3>Cómo podemos ayudar</h3><ul class="pw-list">${[...animal.conservationActions.individual, ...animal.conservationActions.community].map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul></div>
    </div>
  </div>
  <footer class="pw-foot"><span>PROTECT OUR WILDLIFE · PET WORLD</span><span>Tendencia: ${escapeHtml(animal.conservation.populationTrend)}</span></footer>
</article></body></html>`;
  }

  // Full Sheet ('full')
  return `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1" />${commonCss}</head><body>
<article class="pw-card" style="border-top:6px solid ${habitat.color};">
  <div class="pw-head">
    ${illustrationHtml}
    <div style="flex:1;min-width:260px;">
      <div class="pw-meta">${escapeHtml(habitat.name)} · ${escapeHtml(animal.general.animalGroup)} · Estado editorial: ${escapeHtml(animal.status)}</div>
      <h1 class="pw-title">${escapeHtml(animal.commonName)}</h1>
      <p class="pw-sci">${escapeHtml(animal.scientificName)}</p>
      <div class="pw-iucn">${escapeHtml(iucn.code)} — ${escapeHtml(animal.conservation.categoryFullName)} (${escapeHtml(animal.conservation.assessmentDate)})</div>
      <p style="margin:12px 0 0 0;font-size:15px;line-height:1.6;">${escapeHtml(animal.studentSummary)}</p>
    </div>
  </div>
  <div class="pw-body">
    <div class="pw-box"><h3>A. Clasificación y ficha general</h3>
      <div class="pw-grid">
        <p class="pw-kv"><strong>Reino:</strong> ${escapeHtml(animal.general.kingdom)}</p>
        <p class="pw-kv"><strong>Filo:</strong> ${escapeHtml(animal.general.phylum)}</p>
        <p class="pw-kv"><strong>Clase:</strong> ${escapeHtml(animal.general.className)}</p>
        <p class="pw-kv"><strong>Orden:</strong> ${escapeHtml(animal.general.order)}</p>
        <p class="pw-kv"><strong>Familia:</strong> ${escapeHtml(animal.general.family)}</p>
        <p class="pw-kv"><strong>Género y especie:</strong> <em>${escapeHtml(animal.general.genus)} / ${escapeHtml(animal.general.species)}</em></p>
      </div>
    </div>
    <div class="pw-box"><h3>B. Distribución geográfica</h3>
      <p class="pw-kv"><strong>Continentes:</strong> ${escapeHtml(animal.distribution.continents.join(', '))}</p>
      <p class="pw-kv"><strong>Regiones:</strong> ${escapeHtml(animal.distribution.regions.join(', '))}</p>
      <p class="pw-kv"><strong>Ecosistemas:</strong> ${escapeHtml(animal.distribution.ecosystems.join(', '))}</p>
      <p class="pw-kv">${escapeHtml(animal.distribution.explanation)}</p>
    </div>
    <div class="pw-grid">
      <div class="pw-box"><h3>C. Características físicas</h3>
        <p class="pw-kv"><strong>Tamaño:</strong> ${escapeHtml(animal.physical.sizeApprox)}</p>
        <p class="pw-kv"><strong>Peso:</strong> ${escapeHtml(animal.physical.weightApprox)}</p>
        <p class="pw-kv"><strong>Coloración:</strong> ${escapeHtml(animal.physical.coloration)}</p>
        <p class="pw-kv"><strong>Cobertura:</strong> ${escapeHtml(animal.physical.skinType)}</p>
      </div>
      <div class="pw-box"><h3>D. Alimentación</h3>
        <p class="pw-kv"><strong>Tipo:</strong> ${escapeHtml(animal.diet.dietType)}</p>
        <p class="pw-kv"><strong>Dieta principal:</strong> ${escapeHtml(animal.diet.primaryDiet)}</p>
        <p class="pw-kv"><strong>Rol trófico:</strong> ${escapeHtml(animal.diet.foodChainRole)}</p>
      </div>
    </div>
    <div class="pw-grid">
      <div class="pw-box"><h3>E. Comportamiento</h3>
        <p class="pw-kv"><strong>Social:</strong> ${escapeHtml(animal.behavior.socialBehavior)}</p>
        <p class="pw-kv"><strong>Actividad:</strong> ${escapeHtml(animal.behavior.activityPattern)}</p>
        <p class="pw-kv"><strong>Comunicación:</strong> ${escapeHtml(animal.behavior.communication)}</p>
      </div>
      <div class="pw-box"><h3>F. Reproducción</h3>
        <p class="pw-kv"><strong>Tipo:</strong> ${escapeHtml(animal.reproduction.reproductionType)}</p>
        <p class="pw-kv"><strong>Gestación / incubación:</strong> ${escapeHtml(animal.reproduction.gestationOrIncubation)}</p>
        <p class="pw-kv"><strong>Crías / huevos:</strong> ${escapeHtml(animal.reproduction.offspringCount)}</p>
      </div>
    </div>
    <div class="pw-box"><h3>G. Adaptaciones</h3>
      <ul class="pw-list">
        ${animal.adaptations.structural.map((a) => `<li><strong>Estructural — ${escapeHtml(a.title)}:</strong> ${escapeHtml(a.description)}</li>`).join('')}
        ${animal.adaptations.physiological.map((a) => `<li><strong>Fisiológica — ${escapeHtml(a.title)}:</strong> ${escapeHtml(a.description)}</li>`).join('')}
        ${animal.adaptations.behavioral.map((a) => `<li><strong>Conductual — ${escapeHtml(a.title)}:</strong> ${escapeHtml(a.description)}</li>`).join('')}
      </ul>
    </div>
    <div class="pw-grid">
      <div class="pw-box"><h3>H–I. Conservación y amenazas</h3>
        <p class="pw-kv">${escapeHtml(animal.conservation.meaning)}</p>
        <ul class="pw-list">${animal.threats.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
      </div>
      <div class="pw-box"><h3>J–K. Acciones y datos curiosos</h3>
        <ul class="pw-list">${animal.conservationActions.individual.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul>
        <ul class="pw-list">${animal.funFacts.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>
      </div>
    </div>
    <div class="pw-box"><h3>L. Fuentes científicas</h3>
      <ul class="pw-list">${animal.sources.map((s) => `<li><strong>${escapeHtml(s.institution)}</strong>: ${escapeHtml(s.title)} (${escapeHtml(s.url)}) — Consultado: ${escapeHtml(s.accessedDate)}</li>`).join('')}</ul>
    </div>
  </div>
  <footer class="pw-foot"><span>PET WORLD — Animal Encyclopedia</span><span>FOUR WORLDS. ONE PLANET. EXPLORE. DISCOVER. PROTECT.</span></footer>
</article></body></html>`;
}

export function buildFormattedText(animal: AnimalSheet, mode: ExportLayoutMode): string {
  const habitat = HABITATS[animal.habitat];
  const iucn = IUCN_META[animal.conservation.category];

  if (mode === 'fun-facts') {
    return `${animal.commonName.toUpperCase()} (${animal.scientificName})\nHábitat: ${habitat.name}\n\nDATOS CURIOSOS VERIFICADOS:\n${animal.funFacts.map((f, i) => `${i + 1}. ${f}`).join('\n')}`;
  }
  if (mode === 'conservation') {
    return `PROTECT OUR WILDLIFE — ${animal.commonName.toUpperCase()} (${animal.scientificName})\nEstado UICN: ${iucn.code} (${animal.conservation.categoryFullName}) · Evaluación: ${animal.conservation.assessmentDate}\nTendencia: ${animal.conservation.populationTrend}\n\nAMENAZAS:\n${animal.threats.map((t) => `- ${t}`).join('\n')}\n\nCÓMO AYUDAR:\n${[...animal.conservationActions.individual, ...animal.conservationActions.community].map((a) => `- ${a}`).join('\n')}`;
  }

  return [
    `PET WORLD — FICHA OFICIAL: ${animal.commonName.toUpperCase()} (${animal.scientificName})`,
    `Hábitat: ${habitat.name} (${habitat.subtitle})`,
    `Estado UICN: ${iucn.code} — ${animal.conservation.categoryFullName} (${animal.conservation.assessmentDate})`,
    ``,
    `RESUMEN PARA ESTUDIANTES:`,
    animal.studentSummary,
    ``,
    `A. TAXONOMÍA: Reino ${animal.general.kingdom} | Filo ${animal.general.phylum} | Clase ${animal.general.className} | Orden ${animal.general.order} | Familia ${animal.general.family}`,
    `B. DISTRIBUCIÓN: ${animal.distribution.continents.join(', ')} (${animal.distribution.regions.join(', ')}). ${animal.distribution.explanation}`,
    `C. FÍSICO: Tamaño ${animal.physical.sizeApprox} | Peso ${animal.physical.weightApprox} | ${animal.physical.coloration}`,
    `D. ALIMENTACIÓN: ${animal.diet.dietType}. ${animal.diet.primaryDiet}.`,
    `E. COMPORTAMIENTO: ${animal.behavior.socialBehavior} ${animal.behavior.activityPattern}`,
    `F. REPRODUCCIÓN: ${animal.reproduction.reproductionType} · Gestación/Incubación: ${animal.reproduction.gestationOrIncubation} · Crías: ${animal.reproduction.offspringCount}`,
    `G. ADAPTACIONES:`,
    ...animal.adaptations.structural.map((a) => `  - [Estructural] ${a.title}: ${a.description}`),
    ...animal.adaptations.physiological.map((a) => `  - [Fisiológica] ${a.title}: ${a.description}`),
    ...animal.adaptations.behavioral.map((a) => `  - [Conductual] ${a.title}: ${a.description}`),
    `H–I. CONSERVACIÓN Y AMENAZAS: ${animal.threats.join(' · ')}`,
    `J. ACCIONES: ${[...animal.conservationActions.individual, ...animal.conservationActions.ecosystemProtection].join(' · ')}`,
    `K. DATOS CURIOSOS:`,
    ...animal.funFacts.map((f) => `  - ${f}`),
    `L. FUENTES:`,
    ...animal.sources.map((s) => `  - ${s.institution}: ${s.title} (${s.url})`),
  ].join('\n');
}

export function triggerFileDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Renderiza una tarjeta visual limpia en Canvas HTML5 e incluye la ilustración SVG del animal
 * para descargar un PNG de alta resolución sin dependencias frágiles.
 */
export async function exportSheetToPng(
  animal: AnimalSheet,
  mode: ExportLayoutMode,
  svgElement: SVGSVGElement | null
): Promise<void> {
  const habitat = HABITATS[animal.habitat];
  const iucn = IUCN_META[animal.conservation.category];

  const width = 1200;
  const height = 820;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas no disponible');

  // Background cream
  ctx.fillStyle = '#F4EEDC';
  ctx.fillRect(0, 0, width, height);

  // Top habitat accent bar
  ctx.fillStyle = habitat.color;
  ctx.fillRect(0, 0, width, 18);

  // Card container
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(40, 46, width - 80, height - 110, 24);
  ctx.fill();
  ctx.strokeStyle = habitat.borderColor;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Draw SVG illustration on left
  if (svgElement) {
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svgElement);
    const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    await new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(76, 86, 380, 285, 18);
        ctx.clip();
        ctx.drawImage(img, 76, 86, 380, 285);
        ctx.restore();
        URL.revokeObjectURL(url);
        resolve();
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve();
      };
      img.src = url;
    });
  }

  // Header text
  ctx.fillStyle = habitat.textColor;
  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`${habitat.name.toUpperCase()}  ·  ${animal.general.animalGroup.toUpperCase()}`, 490, 118);

  ctx.fillStyle = '#173D32';
  ctx.font = '700 44px "Bricolage Grotesque", sans-serif';
  ctx.fillText(animal.commonName, 490, 168);

  ctx.fillStyle = '#4A635A';
  ctx.font = 'italic 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(animal.scientificName, 490, 204);

  // IUCN badge box
  ctx.fillStyle = iucn.bgColor;
  ctx.beginPath();
  ctx.roundRect(490, 226, 360, 40, 10);
  ctx.fill();
  ctx.fillStyle = iucn.textColor;
  ctx.font = '700 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`UICN: ${iucn.code} — ${animal.conservation.categoryFullName}`, 508, 252);

  // Helper to wrap text
  const wrapText = (text: string, x: number, y: number, maxWidth: number, lineHeight: number, maxLines = 4) => {
    const words = text.split(' ');
    let line = '';
    let curY = y;
    let linesDrawn = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i] + ' ';
      if (ctx.measureText(test).width > maxWidth && i > 0) {
        ctx.fillText(line.trim(), x, curY);
        line = words[i] + ' ';
        curY += lineHeight;
        linesDrawn++;
        if (linesDrawn >= maxLines) return curY;
      } else {
        line = test;
      }
    }
    if (line.trim() && linesDrawn < maxLines) {
      ctx.fillText(line.trim(), x, curY);
      curY += lineHeight;
    }
    return curY;
  };

  ctx.fillStyle = '#173D32';
  ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
  wrapText(animal.studentSummary, 490, 304, 620, 26, 4);

  // Lower columns depending on mode
  ctx.strokeStyle = 'rgba(23,61,50,0.12)';
  ctx.beginPath();
  ctx.moveTo(76, 412);
  ctx.lineTo(width - 76, 412);
  ctx.stroke();

  if (mode === 'fun-facts') {
    ctx.fillStyle = habitat.textColor;
    ctx.font = '700 22px "Bricolage Grotesque", sans-serif';
    ctx.fillText('Datos curiosos verificados', 76, 452);
    ctx.fillStyle = '#173D32';
    ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
    let y = 490;
    animal.funFacts.slice(0, 4).forEach((fact, idx) => {
      y = wrapText(`${idx + 1}. ${fact}`, 76, y, width - 160, 26, 3) + 12;
    });
  } else if (mode === 'conservation') {
    ctx.fillStyle = '#9A3412';
    ctx.font = '700 22px "Bricolage Grotesque", sans-serif';
    ctx.fillText('Amenazas documentadas', 76, 452);
    ctx.fillStyle = '#173D32';
    ctx.font = '400 17px "Plus Jakarta Sans", sans-serif';
    let y1 = 488;
    animal.threats.slice(0, 3).forEach((t) => {
      y1 = wrapText(`• ${t}`, 76, y1, 490, 24, 3) + 8;
    });
    ctx.fillStyle = '#166534';
    ctx.font = '700 22px "Bricolage Grotesque", sans-serif';
    ctx.fillText('Cómo ayudar', 610, 452);
    ctx.fillStyle = '#173D32';
    ctx.font = '400 17px "Plus Jakarta Sans", sans-serif';
    let y2 = 488;
    [...animal.conservationActions.individual, ...animal.conservationActions.community]
      .slice(0, 3)
      .forEach((a) => {
        y2 = wrapText(`• ${a}`, 610, y2, 500, 24, 3) + 8;
      });
  } else {
    ctx.fillStyle = habitat.textColor;
    ctx.font = '700 20px "Bricolage Grotesque", sans-serif';
    ctx.fillText('Datos científicos clave', 76, 450);
    ctx.fillStyle = '#173D32';
    ctx.font = '400 17px "Plus Jakarta Sans", sans-serif';
    let yL = 484;
    yL = wrapText(`Distribución: ${animal.distribution.continents.join(', ')} (${animal.distribution.regions.slice(0, 2).join(', ')})`, 76, yL, 490, 24, 3) + 6;
    yL = wrapText(`Tamaño y peso: ${animal.physical.sizeApprox} · ${animal.physical.weightApprox}`, 76, yL, 490, 24, 3) + 6;
    wrapText(`Alimentación: ${animal.diet.dietType} — ${animal.diet.primaryDiet}`, 76, yL, 490, 24, 3);

    ctx.fillStyle = habitat.textColor;
    ctx.font = '700 20px "Bricolage Grotesque", sans-serif';
    ctx.fillText('Adaptaciones y dato curioso', 610, 450);
    ctx.fillStyle = '#173D32';
    ctx.font = '400 17px "Plus Jakarta Sans", sans-serif';
    const firstAdapt =
      animal.adaptations.structural[0] ||
      animal.adaptations.physiological[0] ||
      animal.adaptations.behavioral[0];
    let yR = 484;
    if (firstAdapt) {
      yR = wrapText(`${firstAdapt.title}: ${firstAdapt.description}`, 610, yR, 500, 24, 4) + 10;
    }
    if (animal.funFacts[0]) {
      wrapText(`Dato curioso: ${animal.funFacts[0]}`, 610, yR, 500, 24, 4);
    }
  }

  // Footer
  ctx.fillStyle = '#173D32';
  ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PET WORLD — ANIMAL ENCYCLOPEDIA   |   FOUR WORLDS. ONE PLANET. EXPLORE. DISCOVER. PROTECT.', 44, height - 26);

  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `${animal.slug}-${mode}-petworld.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
