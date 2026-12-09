import React, { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { TAXONOMY_GROUPS } from '../data/educationalData';
import { AnimalGroup, AnimalSheet } from '../types/animal';
import { AnimalIllustration } from './AnimalIllustration';

interface TaxonomyViewProps {
  animals: AnimalSheet[];
  onOpenAnimal: (animal: AnimalSheet) => void;
}

export const TaxonomyView: React.FC<TaxonomyViewProps> = ({ animals, onOpenAnimal }) => {
  const [selectedGroup, setSelectedGroup] = useState<AnimalGroup>('Mamíferos');
  const [divisionFilter, setDivisionFilter] = useState<'all' | 'Vertebrados' | 'Invertebrados'>('all');

  const visibleGroups = TAXONOMY_GROUPS.filter((g) =>
    divisionFilter === 'all' ? true : g.parentCategory === divisionFilter
  );

  const activeInfo =
    TAXONOMY_GROUPS.find((g) => g.id === selectedGroup) || TAXONOMY_GROUPS[0];

  const matchingAnimals = animals.filter((a) => a.general.animalGroup === selectedGroup);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border border-[#173D32]/12 p-6 sm:p-8 space-y-5">
        <div>
          <p className="text-xs font-semibold text-[#398254]">BIODIVERSIDAD Y TAXONOMÍA</p>
          <h1 className="font-display text-3xl font-bold text-[#173D32]">
            Clasificación animal
          </h1>
          <p className="text-sm text-[#173D32]/80 max-w-3xl leading-relaxed mt-1">
            Explora los grandes grupos de vertebrados e invertebrados del reino Animalia con
            criterios biológicos rigurosos y descubre qué especies de PET WORLD pertenecen a cada
            grupo.
          </p>
        </div>

        {/* Vertebrados vs Invertebrados overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-[#F4EEDC]/65 border border-[#173D32]/12">
            <h2 className="font-display text-lg font-bold text-[#173D32] mb-1">
              Vertebrados (Subfilo Vertebrata, Filo Chordata)
            </h2>
            <p className="text-sm text-[#173D32]/85 leading-relaxed">
              Animales con columna vertebral o notocorda reemplazada por vértebras cartilaginosas u
              óseas que protegen la médula espinal, además de cráneo definido. Incluyen mamíferos,
              aves, reptiles, anfibios y peces.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#F4EEDC]/65 border border-[#173D32]/12">
            <h2 className="font-display text-lg font-bold text-[#173D32] mb-1">
              Invertebrados (Más de 30 filos sin columna vertebral)
            </h2>
            <p className="text-sm text-[#173D32]/85 leading-relaxed">
              Representan más del 95% de las especies animales conocidas. Abarcan desde moluscos
              cefalópodos como el pulpo hasta artrópodos, cnidarios y equinodermos.
            </p>
          </div>
        </div>

        {/* Filter & Group Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#173D32]/10">
          <div className="flex flex-wrap gap-2">
            {(['all', 'Vertebrados', 'Invertebrados'] as const).map((div) => (
              <button
                key={div}
                type="button"
                onClick={() => setDivisionFilter(div)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  divisionFilter === div
                    ? 'bg-[#173D32] text-white'
                    : 'bg-[#F4EEDC] text-[#173D32] hover:bg-[#E7DEC1]'
                }`}
              >
                {div === 'all' ? 'Todos los grupos' : div}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {visibleGroups.map((grp) => {
            const count = animals.filter((a) => a.general.animalGroup === grp.id).length;
            const active = selectedGroup === grp.id;
            return (
              <button
                key={grp.id}
                type="button"
                onClick={() => setSelectedGroup(grp.id as AnimalGroup)}
                className={`p-3.5 rounded-2xl border text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#173D32] text-white border-[#173D32]'
                    : 'bg-white text-[#173D32] border-[#173D32]/15 hover:bg-[#F4EEDC]/60'
                }`}
              >
                <div className="text-xs opacity-75">{grp.parentCategory}</div>
                <div className="font-display text-base font-bold">{grp.id}</div>
                <div className="text-xs font-mono-tabular mt-1 opacity-85">{count} fichas</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Taxonomic Group Details */}
      <div className="bg-white rounded-3xl border border-[#173D32]/12 p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="font-display text-2xl font-bold text-[#173D32]">
              {activeInfo.title}
            </h2>
            <p className="text-sm text-[#173D32]/85 leading-relaxed">
              {activeInfo.scientificNote}
            </p>
            <div>
              <h3 className="text-xs font-bold text-[#398254] mb-1.5">
                Rasgos diagnósticos principales
              </h3>
              <ul className="list-disc pl-5 text-sm text-[#173D32]/85 space-y-1">
                {activeInfo.keyTraits.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 p-5 rounded-2xl bg-[#FFF4ED] border border-[#E58A54]/50 space-y-2">
            <div className="text-xs font-bold text-[#9A3412] flex items-center gap-1.5">
              <Info className="w-4 h-4" />
              Precisión científica frente a mitos comunes
            </div>
            <p className="text-sm text-[#173D32]/90 leading-relaxed">
              {activeInfo.commonMisconception}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-[#173D32]/10">
          <h3 className="font-display text-lg font-bold text-[#173D32] mb-4">
            Especies de {selectedGroup} en la enciclopedia ({matchingAnimals.length})
          </h3>
          {matchingAnimals.length === 0 ? (
            <p className="text-sm text-[#173D32]/75 bg-[#F4EEDC]/60 p-4 rounded-xl">
              Actualmente no hay especies registradas de este grupo en el catálogo inicial. Puedes
              agregar especies de {selectedGroup} desde la sección &quot;Crear ficha&quot;.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {matchingAnimals.map((animal) => (
                <button
                  key={animal.id}
                  type="button"
                  onClick={() => onOpenAnimal(animal)}
                  className="bg-[#F4EEDC]/45 hover:bg-[#F4EEDC] border border-[#173D32]/12 rounded-2xl p-3 text-left transition-colors flex flex-col cursor-pointer"
                >
                  <div className="aspect-[4/3] rounded-xl overflow-hidden mb-2.5 bg-white">
                    <AnimalIllustration
                      id={animal.id}
                      habitat={animal.habitat}
                      animalGroup={animal.general.animalGroup}
                      commonName={animal.commonName}
                    />
                  </div>
                  <div className="font-display text-base font-bold text-[#173D32]">
                    {animal.commonName}
                  </div>
                  <div className="text-xs italic text-[#173D32]/70 mb-2">
                    {animal.scientificName}
                  </div>
                  <div className="mt-auto text-xs font-semibold text-[#398254] inline-flex items-center gap-1">
                    Ver ficha <ArrowRight className="w-3 h-3" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
