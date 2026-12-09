import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { HABITATS, IUCN_META } from '../data/habitats';
import { AnimalSheet } from '../types/animal';
import { AnimalIllustration } from './AnimalIllustration';

interface AnimalCardProps {
  animal: AnimalSheet;
  onOpen: (animal: AnimalSheet) => void;
  onToggleFavorite: (id: string) => void;
}

export const AnimalCard: React.FC<AnimalCardProps> = ({
  animal,
  onOpen,
  onToggleFavorite,
}) => {
  const habitat = HABITATS[animal.habitat];
  const iucn = IUCN_META[animal.conservation.category];

  return (
    <article
      className="group bg-white rounded-2xl border border-[#173D32]/12 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
      style={{ borderTop: `4px solid ${habitat.color}` }}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EEDC]">
        <AnimalIllustration
          id={animal.id}
          habitat={animal.habitat}
          animalGroup={animal.general.animalGroup}
          commonName={animal.commonName}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(animal.id);
          }}
          aria-label={
            animal.isFavorite
              ? `Quitar ${animal.commonName} de favoritos`
              : `Marcar ${animal.commonName} como favorito`
          }
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 border border-[#173D32]/15 flex items-center justify-center text-[#173D32] hover:bg-white transition-colors focus-visible:outline-2 focus-visible:outline-[#173D32]"
        >
          <Heart
            className="w-4 h-4"
            fill={animal.isFavorite ? '#E58A54' : 'none'}
            stroke={animal.isFavorite ? '#E58A54' : '#173D32'}
          />
        </button>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-1.5 text-xs font-medium text-[#173D32]/70 mb-1.5">
          <span style={{ color: habitat.textColor }}>{habitat.name}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular font-semibold" style={{ color: iucn.textColor }}>
            {iucn.code}
          </span>
          <span className="truncate">{animal.conservation.categoryFullName}</span>
        </div>

        <h3 className="font-display text-xl font-semibold text-[#173D32] leading-snug">
          {animal.commonName}
        </h3>
        <p className="text-sm italic text-[#173D32]/70 mb-3">
          {animal.scientificName}
        </p>

        <p className="text-sm text-[#173D32]/85 leading-relaxed line-clamp-2 mb-4 flex-1">
          {animal.studentSummary}
        </p>

        <div className="pt-3 border-t border-[#173D32]/10 flex items-center justify-between gap-2">
          <span className="text-xs text-[#173D32]/65 truncate">
            {animal.general.animalGroup} · {animal.status}
          </span>
          <button
            type="button"
            onClick={() => onOpen(animal)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white bg-[#173D32] hover:bg-[#173D32]/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Ver ficha completa
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
