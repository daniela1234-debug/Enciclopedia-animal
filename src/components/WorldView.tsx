import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HABITATS } from '../data/habitats';
import { AnimalSheet, AppSection, HabitatId } from '../types/animal';
import { AnimalCard } from './AnimalCard';

interface WorldViewProps {
  habitatId: HabitatId;
  animals: AnimalSheet[];
  onOpenAnimal: (animal: AnimalSheet) => void;
  onToggleFavorite: (id: string) => void;
  onNavigate: (section: AppSection) => void;
}

export const WorldView: React.FC<WorldViewProps> = ({
  habitatId,
  animals,
  onOpenAnimal,
  onToggleFavorite,
  onNavigate,
}) => {
  const habitat = HABITATS[habitatId];
  const worldAnimals = animals.filter((a) => a.habitat === habitatId);

  return (
    <div className="space-y-8">
      <section
        className="bg-white rounded-3xl border overflow-hidden"
        style={{ borderColor: habitat.borderColor, borderTop: `6px solid ${habitat.color}` }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <div className="text-xs font-semibold tracking-wide" style={{ color: habitat.textColor }}>
              ECOSISTEMA OFICIAL PET WORLD · {worldAnimals.length} ESPECIES REGISTRADAS
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#173D32]">
              {habitat.name}
            </h1>
            <p className="text-base font-medium text-[#173D32]/85">{habitat.subtitle}</p>
            <p className="text-sm text-[#173D32]/80 leading-relaxed">{habitat.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-xl" style={{ backgroundColor: habitat.softBg }}>
                <div className="text-xs font-semibold mb-1" style={{ color: habitat.textColor }}>
                  Condiciones climáticas
                </div>
                <div className="text-xs text-[#173D32]/85 leading-relaxed">{habitat.climate}</div>
              </div>
              <div className="p-3.5 rounded-xl" style={{ backgroundColor: habitat.softBg }}>
                <div className="text-xs font-semibold mb-1" style={{ color: habitat.textColor }}>
                  Retos ecológicos principales
                </div>
                <div className="text-xs text-[#173D32]/85 leading-relaxed">
                  {habitat.keyChallenges}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('food-chains')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#173D32] text-white text-xs font-semibold cursor-pointer"
              >
                Ver cadena alimenticia de {habitat.name}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('adaptations')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#173D32]/20 text-[#173D32] text-xs font-semibold hover:bg-[#F4EEDC] cursor-pointer"
              >
                Explorar adaptaciones
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[240px] bg-[#F4EEDC]">
            <img
              src={habitat.imagePath}
              alt={`Ecosistema ${habitat.name}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl font-bold text-[#173D32] mb-5">
          Fauna de {habitat.name}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {worldAnimals.map((animal) => (
            <AnimalCard
              key={animal.id}
              animal={animal}
              onOpen={onOpenAnimal}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
