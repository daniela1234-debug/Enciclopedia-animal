import React, { useMemo, useState } from 'react';
import { Heart, Pencil, Copy, Trash2, ArrowRight, History } from 'lucide-react';
import { HABITATS } from '../data/habitats';
import { AnimalSheet, HabitatId, SheetStatus } from '../types/animal';

interface LibraryViewProps {
  animals: AnimalSheet[];
  onOpenAnimal: (animal: AnimalSheet) => void;
  onEditAnimal: (animal: AnimalSheet) => void;
  onDuplicateAnimal: (animal: AnimalSheet) => void;
  onDeleteAnimal: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

type LibraryTab = 'all' | SheetStatus | 'favorites';

export const LibraryView: React.FC<LibraryViewProps> = ({
  animals,
  onOpenAnimal,
  onEditAnimal,
  onDuplicateAnimal,
  onDeleteAnimal,
  onToggleFavorite,
}) => {
  const [tab, setTab] = useState<LibraryTab>('all');
  const [habitatFilter, setHabitatFilter] = useState<'all' | HabitatId>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [historyAnimal, setHistoryAnimal] = useState<AnimalSheet | null>(null);

  const filtered = useMemo(() => {
    return animals.filter((a) => {
      if (habitatFilter !== 'all' && a.habitat !== habitatFilter) return false;
      if (tab === 'favorites') return a.isFavorite;
      if (tab !== 'all') return a.status === tab;
      return true;
    });
  }, [animals, tab, habitatFilter]);

  const counts = {
    all: animals.length,
    Borrador: animals.filter((a) => a.status === 'Borrador').length,
    'En revisión': animals.filter((a) => a.status === 'En revisión').length,
    Verificada: animals.filter((a) => a.status === 'Verificada').length,
    'Lista para publicar': animals.filter((a) => a.status === 'Lista para publicar').length,
    favorites: animals.filter((a) => a.isFavorite).length,
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl border border-[#173D32]/12 p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#398254]">GESTIÓN EDITORIAL Y ARCHIVO</p>
            <h1 className="font-display text-3xl font-bold text-[#173D32]">
              Biblioteca de fichas
            </h1>
            <p className="text-sm text-[#173D32]/80">
              Administra borradores, fichas pendientes de revisión, favoritas, fichas verificadas y
              material listo para publicar en el sitio web de PET WORLD.
            </p>
          </div>
        </div>

        {/* Status tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: `Todas (${counts.all})` },
              { id: 'Borrador', label: `Borradores (${counts.Borrador})` },
              { id: 'En revisión', label: `En revisión (${counts['En revisión']})` },
              { id: 'Verificada', label: `Verificadas (${counts.Verificada})` },
              { id: 'Lista para publicar', label: `Listas para publicar (${counts['Lista para publicar']})` },
              { id: 'favorites', label: `Favoritas (${counts.favorites})` },
            ] as { id: LibraryTab; label: string }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                tab === t.id
                  ? 'bg-[#173D32] text-white'
                  : 'bg-[#F4EEDC] text-[#173D32] hover:bg-[#E7DEC1]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Habitat filter */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#173D32]/10">
          <span className="text-xs font-semibold text-[#173D32]/70">Organización por hábitat:</span>
          {(['all', 'desert', 'ocean', 'wild', 'ice'] as const).map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => setHabitatFilter(h)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                habitatFilter === h ? 'bg-[#398254] text-white' : 'bg-[#F4EEDC]/70 text-[#173D32]'
              }`}
            >
              {h === 'all' ? 'Todos' : HABITATS[h].name}
            </button>
          ))}
        </div>
      </div>

      {/* Table / List */}
      <div className="bg-white rounded-2xl border border-[#173D32]/12 divide-y divide-[#173D32]/10 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#173D32]/75">
            No hay fichas en esta categoría actualmente.
          </div>
        ) : (
          filtered.map((animal) => {
            const hab = HABITATS[animal.habitat];
            return (
              <div
                key={animal.id}
                className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold" style={{ color: hab.textColor }}>
                      {hab.name}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#173D32]">{animal.status}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#173D32]/65">
                      Actualizada: {animal.updatedAt} · {animal.sources.length} fuentes
                    </span>
                  </div>
                  <div className="font-display text-lg font-bold text-[#173D32]">
                    {animal.commonName}{' '}
                    <span className="text-sm font-normal italic text-[#173D32]/65">
                      ({animal.scientificName})
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(animal.id)}
                    aria-label="Alternar favorito"
                    className="p-2 rounded-lg border border-[#173D32]/15 hover:bg-[#F4EEDC] cursor-pointer"
                  >
                    <Heart
                      className="w-4 h-4"
                      fill={animal.isFavorite ? '#E58A54' : 'none'}
                      stroke={animal.isFavorite ? '#E58A54' : '#173D32'}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setHistoryAnimal(animal)}
                    title="Ver historial de modificaciones"
                    className="p-2 rounded-lg border border-[#173D32]/15 text-[#173D32] hover:bg-[#F4EEDC] cursor-pointer"
                  >
                    <History className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEditAnimal(animal)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#173D32]/15 text-xs font-semibold text-[#173D32] hover:bg-[#F4EEDC] cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => onDuplicateAnimal(animal)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#173D32]/15 text-xs font-semibold text-[#173D32] hover:bg-[#F4EEDC] cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    Duplicar
                  </button>
                  {confirmDeleteId === animal.id ? (
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteAnimal(animal.id);
                          setConfirmDeleteId(null);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-[#991B1B] text-white text-xs font-semibold cursor-pointer"
                      >
                        Confirmar
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2 py-1.5 rounded-lg bg-[#F4EEDC] text-xs cursor-pointer"
                      >
                        No
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(animal.id)}
                      className="p-2 rounded-lg border border-[#B91C1C]/25 text-[#991B1B] hover:bg-[#FEE2E2]/50 cursor-pointer"
                      aria-label={`Eliminar ${animal.commonName}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenAnimal(animal)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#173D32] text-white text-xs font-semibold cursor-pointer"
                  >
                    Abrir
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modification History Panel */}
      {historyAnimal && (
        <div className="bg-white rounded-2xl border border-[#173D32]/20 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#173D32]">
              Historial de modificaciones — {historyAnimal.commonName}
            </h2>
            <button
              type="button"
              onClick={() => setHistoryAnimal(null)}
              className="text-xs font-semibold text-[#173D32]/70 hover:underline cursor-pointer"
            >
              Cerrar historial
            </button>
          </div>
          <ul className="space-y-2 text-xs">
            {historyAnimal.modificationHistory.map((h, idx) => (
              <li key={idx} className="p-2.5 rounded-lg bg-[#F4EEDC]/55">
                <strong className="font-mono-tabular">{h.date}</strong> — {h.note}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
