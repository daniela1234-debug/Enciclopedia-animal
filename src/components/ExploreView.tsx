import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { HABITAT_LIST, IUCN_META } from '../data/habitats';
import { AnimalGroup, AnimalSheet, DietCategory, HabitatId, IucnCategory } from '../types/animal';
import { AnimalCard } from './AnimalCard';

interface ExploreViewProps {
  animals: AnimalSheet[];
  initialSearch?: string;
  onOpenAnimal: (animal: AnimalSheet) => void;
  onToggleFavorite: (id: string) => void;
}

type AdaptationFilter = 'all' | 'structural' | 'physiological' | 'behavioral';
type SortOption = 'name-asc' | 'name-desc' | 'habitat' | 'conservation';

export const ExploreView: React.FC<ExploreViewProps> = ({
  animals,
  initialSearch = '',
  onOpenAnimal,
  onToggleFavorite,
}) => {
  const [search, setSearch] = useState(initialSearch);
  const [habitatFilter, setHabitatFilter] = useState<'all' | HabitatId>('all');
  const [groupFilter, setGroupFilter] = useState<'all' | AnimalGroup>('all');
  const [iucnFilter, setIucnFilter] = useState<'all' | IucnCategory>('all');
  const [dietFilter, setDietFilter] = useState<'all' | DietCategory>('all');
  const [adaptationFilter, setAdaptationFilter] = useState<AdaptationFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');

  const filteredAnimals = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = animals.filter((a) => {
      if (q) {
        const matchesQuery =
          a.commonName.toLowerCase().includes(q) ||
          a.scientificName.toLowerCase().includes(q) ||
          a.general.family.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }
      if (habitatFilter !== 'all' && a.habitat !== habitatFilter) return false;
      if (groupFilter !== 'all' && a.general.animalGroup !== groupFilter) return false;
      if (iucnFilter !== 'all' && a.conservation.category !== iucnFilter) return false;
      if (dietFilter !== 'all' && a.diet.dietType !== dietFilter) return false;
      if (adaptationFilter === 'structural' && a.adaptations.structural.length === 0) return false;
      if (adaptationFilter === 'physiological' && a.adaptations.physiological.length === 0) return false;
      if (adaptationFilter === 'behavioral' && a.adaptations.behavioral.length === 0) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'name-asc') return a.commonName.localeCompare(b.commonName, 'es');
      if (sortBy === 'name-desc') return b.commonName.localeCompare(a.commonName, 'es');
      if (sortBy === 'habitat') return a.habitat.localeCompare(b.habitat);
      if (sortBy === 'conservation') {
        return (
          IUCN_META[a.conservation.category].priority -
          IUCN_META[b.conservation.category].priority
        );
      }
      return 0;
    });
  }, [
    animals,
    search,
    habitatFilter,
    groupFilter,
    iucnFilter,
    dietFilter,
    adaptationFilter,
    sortBy,
  ]);

  const hasActiveFilters =
    search.trim() !== '' ||
    habitatFilter !== 'all' ||
    groupFilter !== 'all' ||
    iucnFilter !== 'all' ||
    dietFilter !== 'all' ||
    adaptationFilter !== 'all';

  const resetFilters = () => {
    setSearch('');
    setHabitatFilter('all');
    setGroupFilter('all');
    setIucnFilter('all');
    setDietFilter('all');
    setAdaptationFilter('all');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#173D32]/12 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <h1 className="font-display text-3xl font-bold text-[#173D32]">
              Explorar animales
            </h1>
            <p className="text-sm text-[#173D32]/75">
              Filtra por hábitat, grupo taxonómico, estado de conservación, alimentación o tipo de
              adaptación.
            </p>
          </div>
          <div className="text-sm font-medium text-[#173D32]/80 font-mono-tabular">
            Mostrando {filteredAnimals.length} de {animals.length} especies
          </div>
        </div>

        {/* Search & Sort Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 mb-4">
          <div className="md:col-span-8 relative">
            <Search className="w-4 h-4 text-[#173D32]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre común o científico..."
              aria-label="Buscar por nombre común o científico"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F4EEDC]/50 border border-[#173D32]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#398254]"
            />
          </div>
          <div className="md:col-span-4 flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs font-semibold text-[#173D32]/70 shrink-0">
              Ordenar:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F4EEDC]/50 border border-[#173D32]/20 text-sm text-[#173D32]"
            >
              <option value="name-asc">Nombre (A–Z)</option>
              <option value="name-desc">Nombre (Z–A)</option>
              <option value="habitat">Hábitat</option>
              <option value="conservation">Estado de conservación (Mayor riesgo)</option>
            </select>
          </div>
        </div>

        {/* Filters Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-4 border-t border-[#173D32]/10">
          <div>
            <label className="block text-xs font-semibold text-[#173D32]/70 mb-1">Hábitat</label>
            <select
              value={habitatFilter}
              onChange={(e) => setHabitatFilter(e.target.value as 'all' | HabitatId)}
              className="w-full px-3 py-2 rounded-xl border border-[#173D32]/18 text-sm bg-white"
            >
              <option value="all">Todos los mundos</option>
              {HABITAT_LIST.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#173D32]/70 mb-1">
              Grupo taxonómico
            </label>
            <select
              value={groupFilter}
              onChange={(e) => setGroupFilter(e.target.value as 'all' | AnimalGroup)}
              className="w-full px-3 py-2 rounded-xl border border-[#173D32]/18 text-sm bg-white"
            >
              <option value="all">Todos los grupos</option>
              <option value="Mamíferos">Mamíferos</option>
              <option value="Aves">Aves</option>
              <option value="Reptiles">Reptiles</option>
              <option value="Anfibios">Anfibios</option>
              <option value="Peces">Peces</option>
              <option value="Invertebrados">Invertebrados</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#173D32]/70 mb-1">
              Conservación UICN
            </label>
            <select
              value={iucnFilter}
              onChange={(e) => setIucnFilter(e.target.value as 'all' | IucnCategory)}
              className="w-full px-3 py-2 rounded-xl border border-[#173D32]/18 text-sm bg-white"
            >
              <option value="all">Todas las categorías</option>
              <option value="CR">CR — En peligro crítico</option>
              <option value="EN">EN — En peligro</option>
              <option value="VU">VU — Vulnerable</option>
              <option value="NT">NT — Casi amenazado</option>
              <option value="LC">LC — Preocupación menor</option>
              <option value="DD">DD — Datos insuficientes</option>
              <option value="NE">NE — No evaluado</option>
              <option value="PENDING">Estado por verificar</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#173D32]/70 mb-1">
              Alimentación
            </label>
            <select
              value={dietFilter}
              onChange={(e) => setDietFilter(e.target.value as 'all' | DietCategory)}
              className="w-full px-3 py-2 rounded-xl border border-[#173D32]/18 text-sm bg-white"
            >
              <option value="all">Todas las dietas</option>
              <option value="Herbívoro">Herbívoro</option>
              <option value="Carnívoro">Carnívoro</option>
              <option value="Omnívoro">Omnívoro</option>
              <option value="Planctívoro">Planctívoro</option>
              <option value="Otro">Otro</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#173D32]/70 mb-1">
              Adaptaciones
            </label>
            <select
              value={adaptationFilter}
              onChange={(e) => setAdaptationFilter(e.target.value as AdaptationFilter)}
              className="w-full px-3 py-2 rounded-xl border border-[#173D32]/18 text-sm bg-white"
            >
              <option value="all">Cualquier tipo</option>
              <option value="structural">Estructurales / físicas</option>
              <option value="physiological">Fisiológicas</option>
              <option value="behavioral">Conductuales</option>
            </select>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#173D32]/10">
            <span className="text-xs text-[#173D32]/70 inline-flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filtros activos aplicados
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#E58A54] hover:underline cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Limpiar filtros
            </button>
          </div>
        )}
      </div>

      {filteredAnimals.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#173D32]/12 p-10 text-center">
          <p className="font-display text-xl font-semibold text-[#173D32] mb-2">
            No hay especies que coincidan con esos criterios
          </p>
          <p className="text-sm text-[#173D32]/75 mb-4">
            Prueba ampliando la búsqueda o limpiando alguno de los filtros seleccionados.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl bg-[#173D32] text-white text-sm font-semibold cursor-pointer"
          >
            Restablecer filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredAnimals.map((animal) => (
            <AnimalCard
              key={animal.id}
              animal={animal}
              onOpen={onOpenAnimal}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
};
