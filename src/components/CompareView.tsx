import React, { useState } from 'react';
import { ArrowLeftRight, CheckCircle2, Info } from 'lucide-react';
import { HABITATS, IUCN_META } from '../data/habitats';
import { AnimalSheet } from '../types/animal';
import { AnimalIllustration } from './AnimalIllustration';

interface CompareViewProps {
  animals: AnimalSheet[];
  onOpenAnimal: (animal: AnimalSheet) => void;
}

const isConfirmed = (val: string | undefined) =>
  Boolean(val && !val.toLowerCase().includes('por verificar') && !val.toLowerCase().includes('sin datos confirmados'));

export const CompareView: React.FC<CompareViewProps> = ({ animals, onOpenAnimal }) => {
  const [leftId, setLeftId] = useState<string>(animals[1]?.id || animals[0]?.id || '');
  const [rightId, setRightId] = useState<string>(animals[18]?.id || animals[1]?.id || '');

  const left = animals.find((a) => a.id === leftId) || animals[0];
  const right = animals.find((a) => a.id === rightId) || animals[1] || animals[0];

  if (!left || !right) return null;

  const leftHab = HABITATS[left.habitat];
  const rightHab = HABITATS[right.habitat];
  const leftIucn = IUCN_META[left.conservation.category];
  const rightIucn = IUCN_META[right.conservation.category];

  const similarities: string[] = [];
  if (left.habitat === right.habitat) {
    similarities.push(`Ambos pertenecen al ecosistema ${leftHab.name}.`);
  }
  if (left.general.animalGroup === right.general.animalGroup) {
    similarities.push(`Pertenecen al mismo grupo animal (${left.general.animalGroup}).`);
  }
  if (left.diet.dietType === right.diet.dietType) {
    similarities.push(`Comparten categoría de alimentación (${left.diet.dietType}).`);
  }
  if (left.conservation.category === right.conservation.category) {
    similarities.push(
      `Tienen la misma categoría UICN (${left.conservation.category} — ${left.conservation.categoryFullName}).`
    );
  }

  const rows: { label: string; a: string; b: string }[] = [
    {
      label: 'Nombre común y científico',
      a: `${left.commonName} (${left.scientificName})`,
      b: `${right.commonName} (${right.scientificName})`,
    },
    {
      label: 'Hábitat principal',
      a: `${leftHab.name} — ${left.general.primaryHabitat}`,
      b: `${rightHab.name} — ${right.general.primaryHabitat}`,
    },
    {
      label: 'Distribución geográfica',
      a: left.distribution.hasVerifiedMapData
        ? `${left.distribution.continents.join(', ')}: ${left.distribution.mapSummary}`
        : 'Distribución sin datos verificados completos para comparación directa',
      b: right.distribution.hasVerifiedMapData
        ? `${right.distribution.continents.join(', ')}: ${right.distribution.mapSummary}`
        : 'Distribución sin datos verificados completos para comparación directa',
    },
    {
      label: 'Tamaño aproximado',
      a: isConfirmed(left.physical.sizeApprox) ? left.physical.sizeApprox : 'Dato pendiente de verificación',
      b: isConfirmed(right.physical.sizeApprox) ? right.physical.sizeApprox : 'Dato pendiente de verificación',
    },
    {
      label: 'Peso aproximado',
      a: isConfirmed(left.physical.weightApprox) ? left.physical.weightApprox : 'Dato pendiente de verificación',
      b: isConfirmed(right.physical.weightApprox) ? right.physical.weightApprox : 'Dato pendiente de verificación',
    },
    {
      label: 'Alimentación',
      a: `${left.diet.dietType}: ${left.diet.primaryDiet}`,
      b: `${right.diet.dietType}: ${right.diet.primaryDiet}`,
    },
    {
      label: 'Comportamiento',
      a: `${left.behavior.socialBehavior} (${left.behavior.activityPattern})`,
      b: `${right.behavior.socialBehavior} (${right.behavior.activityPattern})`,
    },
    {
      label: 'Adaptaciones destacadas',
      a: [
        ...left.adaptations.structural.slice(0, 1),
        ...left.adaptations.physiological.slice(0, 1),
        ...left.adaptations.behavioral.slice(0, 1),
      ]
        .map((ad) => `${ad.title}: ${ad.description}`)
        .join(' · '),
      b: [
        ...right.adaptations.structural.slice(0, 1),
        ...right.adaptations.physiological.slice(0, 1),
        ...right.adaptations.behavioral.slice(0, 1),
      ]
        .map((ad) => `${ad.title}: ${ad.description}`)
        .join(' · '),
    },
    {
      label: 'Reproducción',
      a: `${left.reproduction.reproductionType} · Gestación/incubación: ${left.reproduction.gestationOrIncubation} · Crías: ${left.reproduction.offspringCount}`,
      b: `${right.reproduction.reproductionType} · Gestación/incubación: ${right.reproduction.gestationOrIncubation} · Crías: ${right.reproduction.offspringCount}`,
    },
    {
      label: 'Estado de conservación (UICN)',
      a: `${leftIucn.code} — ${left.conservation.categoryFullName} (${left.conservation.assessmentDate})`,
      b: `${rightIucn.code} — ${right.conservation.categoryFullName} (${right.conservation.assessmentDate})`,
    },
    {
      label: 'Principales amenazas',
      a: left.threats.join(' · '),
      b: right.threats.join(' · '),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border border-[#173D32]/12 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-semibold text-[#2187A5]">HERRAMIENTA EDUCATIVA</p>
            <h1 className="font-display text-3xl font-bold text-[#173D32]">
              COMPARA ESPECIES
            </h1>
            <p className="text-sm text-[#173D32]/75">
              Selecciona dos animales de la enciclopedia para contrastar sus rasgos biológicos,
              adaptaciones y estado de conservación lado a lado.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const tmp = leftId;
              setLeftId(rightId);
              setRightId(tmp);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F4EEDC] text-[#173D32] text-xs font-semibold hover:bg-[#E7DEC1] cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4" />
            Intercambiar lados
          </button>
        </div>

        {/* Selectors + Visual Portraits */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { selected: left, setSelected: setLeftId, hab: leftHab, iucn: leftIucn, label: 'Especie A' },
            { selected: right, setSelected: setRightId, hab: rightHab, iucn: rightIucn, label: 'Especie B' },
          ].map((col, idx) => (
            <div
              key={idx}
              className="rounded-2xl border p-4 bg-[#F4EEDC]/40 space-y-3"
              style={{ borderColor: col.hab.borderColor, borderTop: `5px solid ${col.hab.color}` }}
            >
              <label className="block text-xs font-semibold text-[#173D32]/70">
                {col.label}
              </label>
              <select
                value={col.selected.id}
                onChange={(e) => col.setSelected(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#173D32]/20 bg-white text-sm font-semibold text-[#173D32]"
              >
                {animals.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.commonName} ({a.scientificName})
                  </option>
                ))}
              </select>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-1">
                <div className="sm:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-[#173D32]/12 bg-white">
                  <AnimalIllustration
                    id={col.selected.id}
                    habitat={col.selected.habitat}
                    animalGroup={col.selected.general.animalGroup}
                    commonName={col.selected.commonName}
                  />
                </div>
                <div className="sm:col-span-7 space-y-1.5">
                  <div className="text-xs font-semibold" style={{ color: col.hab.textColor }}>
                    {col.hab.name} · {col.selected.general.animalGroup}
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#173D32]">
                    {col.selected.commonName}
                  </h2>
                  <p className="text-sm italic text-[#173D32]/70">{col.selected.scientificName}</p>
                  <div
                    className="inline-block px-2.5 py-1 rounded-lg text-xs font-bold"
                    style={{ backgroundColor: col.iucn.bgColor, color: col.iucn.textColor }}
                  >
                    {col.iucn.code} — {col.selected.conservation.categoryFullName}
                  </div>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenAnimal(col.selected)}
                      className="text-xs font-semibold text-[#2187A5] hover:underline cursor-pointer"
                    >
                      Abrir ficha completa →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Similarities & Differences Banner */}
        <div className="mt-6 p-4 rounded-2xl bg-[#EAF4ED] border border-[#398254]/25 space-y-2">
          <div className="text-xs font-bold text-[#1D5231] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            Similitudes y contrastes principales
          </div>
          {similarities.length > 0 ? (
            <ul className="list-disc pl-5 text-sm text-[#173D32] space-y-1">
              {similarities.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#173D32] inline-flex items-center gap-1.5">
              <Info className="w-4 h-4 shrink-0 text-[#398254]" />
              Estas dos especies pertenecen a hábitats, dietas y categorías UICN diferentes, lo que
              destaca la diversidad evolutiva entre ecosistemas.
            </p>
          )}
        </div>
      </div>

      {/* Side-by-side Comparison Matrix */}
      <div className="bg-white rounded-3xl border border-[#173D32]/12 overflow-hidden">
        <div className="divide-y divide-[#173D32]/10">
          {rows.map((row) => {
            const isSame = row.a === row.b;
            return (
              <div key={row.label} className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-3 p-4 bg-[#F4EEDC]/55 font-display text-sm font-bold text-[#173D32] flex items-center justify-between gap-2">
                  <span>{row.label}</span>
                  {isSame && (
                    <span className="text-[11px] font-sans font-semibold text-[#398254]">
                      Coincide
                    </span>
                  )}
                </div>
                <div className="md:col-span-4.5 p-4 text-sm text-[#173D32]/90 leading-relaxed border-t md:border-t-0 md:border-l border-[#173D32]/10 md:col-span-4">
                  {row.a}
                </div>
                <div className="md:col-span-5 p-4 text-sm text-[#173D32]/90 leading-relaxed border-t md:border-t-0 md:border-l border-[#173D32]/10">
                  {row.b}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
