import React, { useState } from 'react';
import { ArrowDown, ArrowRight, Info } from 'lucide-react';
import { HABITAT_FOOD_CHAINS } from '../data/educationalData';
import { HABITATS } from '../data/habitats';
import { AnimalSheet, HabitatId } from '../types/animal';

interface FoodChainsViewProps {
  animals: AnimalSheet[];
  onOpenAnimal: (animal: AnimalSheet) => void;
}

export const FoodChainsView: React.FC<FoodChainsViewProps> = ({ animals, onOpenAnimal }) => {
  const [selectedHabitat, setSelectedHabitat] = useState<HabitatId>('desert');

  const activeChain =
    HABITAT_FOOD_CHAINS.find((c) => c.habitat === selectedHabitat) || HABITAT_FOOD_CHAINS[0];
  const habitatMeta = HABITATS[selectedHabitat];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border border-[#173D32]/12 p-6 sm:p-8 space-y-5">
        <div>
          <p className="text-xs font-semibold text-[#398254]">ECOLOGÍA Y FLUJO DE ENERGÍA</p>
          <h1 className="font-display text-3xl font-bold text-[#173D32]">
            Cadenas alimenticias y redes tróficas
          </h1>
          <p className="text-sm text-[#173D32]/80 max-w-3xl leading-relaxed mt-1">
            Visualiza el flujo de energía desde los productores hasta los depredadores superiores y
            descomponedores en cada uno de los cuatro mundos de PET WORLD, respetando la
            distribución geográfica real de las especies.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {HABITAT_FOOD_CHAINS.map((fc) => {
            const hab = HABITATS[fc.habitat];
            const active = selectedHabitat === fc.habitat;
            return (
              <button
                key={fc.habitat}
                type="button"
                onClick={() => setSelectedHabitat(fc.habitat)}
                className="px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? hab.color : hab.softBg,
                  color: '#173D32',
                  border: `1px solid ${hab.borderColor}`,
                }}
              >
                {hab.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Trophic Diagram */}
      <div
        className="bg-white rounded-3xl border p-6 sm:p-8 space-y-6"
        style={{ borderColor: habitatMeta.borderColor, borderTop: `6px solid ${habitatMeta.color}` }}
      >
        <div>
          <h2 className="font-display text-2xl font-bold text-[#173D32]">
            {activeChain.ecosystemTitle}
          </h2>
          <p className="text-sm text-[#173D32]/75 mt-1">
            <strong>Fuente de energía inicial:</strong> {activeChain.energySource}
          </p>
        </div>

        <div className="space-y-3">
          {activeChain.chain.map((node, index) => {
            const linkedAnimals = (node.encyclopediaIds || [])
              .map((id) => animals.find((a) => a.id === id))
              .filter((a): a is AnimalSheet => Boolean(a));

            return (
              <React.Fragment key={node.role}>
                <div
                  className="rounded-2xl border p-5"
                  style={{
                    backgroundColor: index % 2 === 0 ? habitatMeta.softBg : '#FFFFFF',
                    borderColor: habitatMeta.borderColor,
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-display text-lg font-bold text-[#173D32]">
                      {node.role}
                    </span>
                    <span
                      className="text-xs font-mono-tabular font-semibold"
                      style={{ color: habitatMeta.textColor }}
                    >
                      {node.levelLabel}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#173D32] mb-1">{node.organisms}</p>
                  <p className="text-xs text-[#173D32]/80 leading-relaxed">
                    {node.scientificNote}
                  </p>

                  {linkedAnimals.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-[#173D32]/10">
                      {linkedAnimals.map((a) => (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => onOpenAnimal(a)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#173D32]/15 text-xs font-semibold text-[#173D32] hover:bg-[#173D32] hover:text-white transition-colors cursor-pointer"
                        >
                          {a.commonName}
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {index < activeChain.chain.length - 1 && (
                  <div className="flex items-center justify-center gap-2 py-1 text-xs font-semibold text-[#173D32]/65">
                    <ArrowDown className="w-4 h-4" style={{ color: habitatMeta.textColor }} />
                    <span>
                      {index === activeChain.chain.length - 2
                        ? 'Materia orgánica y nutrientes hacia descomponedores'
                        : 'Flujo de energía y materia hacia el siguiente nivel trófico'}
                    </span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Cadena vs Red Trófica Note */}
        <div className="p-5 rounded-2xl bg-[#F4EEDC] border border-[#173D32]/12 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#398254] shrink-0 mt-0.5" />
          <div className="text-sm text-[#173D32]/90 space-y-1">
            <div className="font-bold">Diferencia entre cadena alimenticia y red trófica</div>
            <p className="leading-relaxed">{activeChain.foodWebContext}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
