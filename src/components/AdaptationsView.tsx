import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HABITAT_LIST, HABITATS } from '../data/habitats';
import { AnimalSheet, HabitatId } from '../types/animal';
import { AnimalIllustration } from './AnimalIllustration';

interface AdaptationsViewProps {
  animals: AnimalSheet[];
  onOpenAnimal: (animal: AnimalSheet) => void;
}

type AdaptType = 'structural' | 'physiological' | 'behavioral';

interface AdaptationEntry {
  key: string;
  type: AdaptType;
  typeLabel: string;
  title: string;
  description: string;
  animal: AnimalSheet;
}

export const AdaptationsView: React.FC<AdaptationsViewProps> = ({ animals, onOpenAnimal }) => {
  const [typeFilter, setTypeFilter] = useState<'all' | AdaptType>('all');
  const [habitatFilter, setHabitatFilter] = useState<'all' | HabitatId>('all');

  const allEntries = useMemo<AdaptationEntry[]>(() => {
    const out: AdaptationEntry[] = [];
    animals.forEach((animal) => {
      animal.adaptations.structural.forEach((a, idx) =>
        out.push({
          key: `${animal.id}-str-${idx}`,
          type: 'structural',
          typeLabel: 'Estructural o física',
          title: a.title,
          description: a.description,
          animal,
        })
      );
      animal.adaptations.physiological.forEach((a, idx) =>
        out.push({
          key: `${animal.id}-phy-${idx}`,
          type: 'physiological',
          typeLabel: 'Fisiológica',
          title: a.title,
          description: a.description,
          animal,
        })
      );
      animal.adaptations.behavioral.forEach((a, idx) =>
        out.push({
          key: `${animal.id}-beh-${idx}`,
          type: 'behavioral',
          typeLabel: 'Conductual',
          title: a.title,
          description: a.description,
          animal,
        })
      );
    });
    return out;
  }, [animals]);

  const filtered = useMemo(() => {
    return allEntries.filter((e) => {
      if (typeFilter !== 'all' && e.type !== typeFilter) return false;
      if (habitatFilter !== 'all' && e.animal.habitat !== habitatFilter) return false;
      return true;
    });
  }, [allEntries, typeFilter, habitatFilter]);

  const [selectedKey, setSelectedKey] = useState<string>(allEntries[0]?.key || '');
  const activeEntry = filtered.find((e) => e.key === selectedKey) || filtered[0];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border border-[#173D32]/12 p-6 sm:p-8 space-y-5">
        <div>
          <p className="text-xs font-semibold text-[#398254]">EVOLUCIÓN Y SUPERVIVENCIA</p>
          <h1 className="font-display text-3xl font-bold text-[#173D32]">
            Adaptaciones animales
          </h1>
          <p className="text-sm text-[#173D32]/80 max-w-3xl leading-relaxed mt-1">
            Explora cómo las características estructurales, fisiológicas y conductuales
            documentadas permiten a cada especie sobrevivir en su ecosistema específico.
          </p>
        </div>

        {/* Category + Habitat Filter Controls */}
        <div className="flex flex-wrap gap-3 pt-2 border-t border-[#173D32]/10 items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: 'Todas' },
                { id: 'structural', label: 'Estructurales' },
                { id: 'physiological', label: 'Fisiológicas' },
                { id: 'behavioral', label: 'Conductuales' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTypeFilter(t.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                  typeFilter === t.id
                    ? 'bg-[#173D32] text-white'
                    : 'bg-[#F4EEDC] text-[#173D32] hover:bg-[#E7DEC1]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setHabitatFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                habitatFilter === 'all' ? 'bg-[#398254] text-white' : 'bg-[#F4EEDC] text-[#173D32]'
              }`}
            >
              4 Mundos
            </button>
            {HABITAT_LIST.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setHabitatFilter(h.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  habitatFilter === h.id ? 'text-white' : 'bg-[#F4EEDC] text-[#173D32]'
                }`}
                style={habitatFilter === h.id ? { backgroundColor: h.color, color: '#173D32' } : undefined}
              >
                {h.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Split Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[640px] overflow-y-auto pr-1">
          {filtered.map((entry) => {
            const hab = HABITATS[entry.animal.habitat];
            const isSelected = activeEntry?.key === entry.key;
            return (
              <button
                key={entry.key}
                type="button"
                onClick={() => setSelectedKey(entry.key)}
                className={`text-left p-4 rounded-2xl border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#173D32] text-white border-[#173D32]'
                    : 'bg-white text-[#173D32] border-[#173D32]/12 hover:bg-[#F4EEDC]/60'
                }`}
              >
                <div
                  className="text-[11px] font-semibold mb-1"
                  style={{ color: isSelected ? '#A8D9E8' : hab.textColor }}
                >
                  {entry.typeLabel} · {hab.name}
                </div>
                <div className="font-display text-base font-bold leading-snug mb-1">
                  {entry.title}
                </div>
                <div className="text-xs opacity-75">
                  Presente en: <strong>{entry.animal.commonName}</strong>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Detail Panel */}
        {activeEntry && (
          <div
            className="lg:col-span-5 bg-white rounded-3xl border p-6 space-y-4 lg:sticky lg:top-6"
            style={{
              borderColor: HABITATS[activeEntry.animal.habitat].borderColor,
              borderTop: `6px solid ${HABITATS[activeEntry.animal.habitat].color}`,
            }}
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#173D32]/12 bg-[#F4EEDC]">
              <AnimalIllustration
                id={activeEntry.animal.id}
                habitat={activeEntry.animal.habitat}
                animalGroup={activeEntry.animal.general.animalGroup}
                commonName={activeEntry.animal.commonName}
              />
            </div>

            <div>
              <div
                className="text-xs font-semibold mb-1"
                style={{ color: HABITATS[activeEntry.animal.habitat].textColor }}
              >
                {activeEntry.typeLabel} · {HABITATS[activeEntry.animal.habitat].name}
              </div>
              <h2 className="font-display text-2xl font-bold text-[#173D32]">
                {activeEntry.title}
              </h2>
            </div>

            <div className="space-y-3 text-sm text-[#173D32]/90">
              <div>
                <div className="text-xs font-bold text-[#173D32]/65">
                  En qué consiste y qué función cumple
                </div>
                <p className="leading-relaxed mt-0.5">{activeEntry.description}</p>
              </div>
              <div>
                <div className="text-xs font-bold text-[#173D32]/65">Especie que la presenta</div>
                <p className="mt-0.5">
                  <strong>{activeEntry.animal.commonName}</strong> (
                  <em>{activeEntry.animal.scientificName}</em>)
                </p>
              </div>
              <div>
                <div className="text-xs font-bold text-[#173D32]/65">
                  En qué ambiente resulta útil
                </div>
                <p className="mt-0.5">
                  {activeEntry.animal.general.primaryHabitat} —{' '}
                  {HABITATS[activeEntry.animal.habitat].keyChallenges}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenAnimal(activeEntry.animal)}
              className="w-full py-2.5 px-4 rounded-xl bg-[#173D32] text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Ver ficha de {activeEntry.animal.commonName}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
