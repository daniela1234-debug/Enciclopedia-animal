import React, { useState } from 'react';
import {
  Search,
  ArrowRight,
  PlusCircle,
  RefreshCw,
  ShieldAlert,
  BookOpen,
  Clock,
} from 'lucide-react';
import {
  CONSERVATION_IMAGE_PATH,
  HABITAT_LIST,
  HERO_IMAGE_PATH,
  HABITATS,
  IUCN_META,
} from '../data/habitats';
import { AnimalSheet, AppSection } from '../types/animal';
import { AnimalIllustration } from './AnimalIllustration';
import { AnimalCard } from './AnimalCard';

interface HomeViewProps {
  animals: AnimalSheet[];
  recentIds: string[];
  animalOfTheDay: AnimalSheet;
  onRotateAnimalOfDay: () => void;
  onNavigate: (section: AppSection) => void;
  onSearchSubmit: (query: string) => void;
  onOpenAnimal: (animal: AnimalSheet) => void;
  onToggleFavorite: (id: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  animals,
  recentIds,
  animalOfTheDay,
  onRotateAnimalOfDay,
  onNavigate,
  onSearchSubmit,
  onOpenAnimal,
  onToggleFavorite,
}) => {
  const [heroSearch, setHeroSearch] = useState('');

  const featuredAnimals = animals.filter((a) => a.isFavorite).slice(0, 3);
  const displayFeatured =
    featuredAnimals.length >= 3
      ? featuredAnimals
      : [
          ...featuredAnimals,
          ...animals.filter((a) => !featuredAnimals.some((f) => f.id === a.id)),
        ].slice(0, 3);

  const recentAnimals = recentIds
    .map((id) => animals.find((a) => a.id === id))
    .filter((a): a is AnimalSheet => Boolean(a))
    .slice(0, 4);

  const threatenedCount = animals.filter((a) =>
    ['CR', 'EN', 'VU'].includes(a.conservation.category)
  ).length;
  const verifiedCount = animals.filter(
    (a) => a.status === 'Verificada' || a.status === 'Lista para publicar'
  ).length;

  const aotdHabitat = HABITATS[animalOfTheDay.habitat];
  const aotdIucn = IUCN_META[animalOfTheDay.conservation.category];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(heroSearch);
  };

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="bg-white rounded-3xl border border-[#173D32]/12 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wider text-[#398254] mb-2">
              PET WORLD — ANIMAL ENCYCLOPEDIA · FOUR WORLDS. ONE PLANET.
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#173D32] leading-tight mb-4">
              Explora el mundo animal
            </h1>
            <p className="text-base text-[#173D32]/85 leading-relaxed max-w-2xl mb-6">
              Biblioteca científica, organizador de biodiversidad y generador oficial de fichas
              educativas de PET WORLD para investigar, verificar fuentes y publicar contenido sobre
              la fauna de los cuatro grandes ecosistemas de la Tierra.
            </p>

            {/* Main Search */}
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#173D32]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Buscar por nombre común o científico (ej. Zorro fénec, Panthera onca)..."
                  aria-label="Buscar animales en la enciclopedia"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F4EEDC]/60 border border-[#173D32]/20 text-sm text-[#173D32] placeholder:text-[#173D32]/50 focus:outline-none focus:ring-2 focus:ring-[#398254]"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-[#173D32] text-white text-sm font-semibold hover:bg-[#173D32]/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explorar animales
              </button>
              <button
                type="button"
                onClick={() => onNavigate('create')}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#398254] text-white text-sm font-semibold hover:bg-[#2F6D46] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                Crear ficha
              </button>
            </form>

            {/* Compact Quantitative Summary Strip */}
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[#173D32]/10">
              <div>
                <div className="font-mono-tabular text-2xl font-bold text-[#173D32]">
                  {animals.length}
                </div>
                <div className="text-xs text-[#173D32]/70">Animales registrados</div>
              </div>
              <div>
                <div className="font-mono-tabular text-2xl font-bold text-[#398254]">
                  {verifiedCount}
                </div>
                <div className="text-xs text-[#173D32]/70">Fichas verificadas</div>
              </div>
              <div>
                <div className="font-mono-tabular text-2xl font-bold text-[#E58A54]">
                  {threatenedCount}
                </div>
                <div className="text-xs text-[#173D32]/70">Especies amenazadas (CR/EN/VU)</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[260px] bg-[#F4EEDC]">
            <img
              src={HERO_IMAGE_PATH}
              alt="Ilustración 2D de los cuatro mundos de PET WORLD: Desert World, Ocean World, Wild Earth e Ice World"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Four Worlds Grid */}
      <section aria-labelledby="habitats-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
          <div>
            <h2 id="habitats-heading" className="font-display text-2xl font-bold text-[#173D32]">
              Los cuatro mundos de PET WORLD
            </h2>
            <p className="text-sm text-[#173D32]/75">
              Explora especies organizadas en sus ecosistemas naturales y revisa sus adaptaciones.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="text-sm font-semibold text-[#173D32] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Ver biblioteca completa ({animals.length})
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {HABITAT_LIST.map((hab) => {
            const count = animals.filter((a) => a.habitat === hab.id).length;
            const targetSection: AppSection =
              hab.id === 'desert'
                ? 'world-desert'
                : hab.id === 'ocean'
                  ? 'world-ocean'
                  : hab.id === 'wild'
                    ? 'world-wild'
                    : 'world-ice';
            return (
              <article
                key={hab.id}
                className="bg-white rounded-2xl border border-[#173D32]/12 overflow-hidden flex flex-col"
                style={{ borderTop: `5px solid ${hab.color}` }}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4EEDC]">
                  <img
                    src={hab.imagePath}
                    alt={`Ilustración 2D de ${hab.name}: ${hab.subtitle}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs font-semibold mb-1" style={{ color: hab.textColor }}>
                    {hab.subtitle} · <span className="font-mono-tabular">{count}</span> especies
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#173D32] mb-2">
                    {hab.name}
                  </h3>
                  <p className="text-sm text-[#173D32]/80 leading-relaxed mb-4 flex-1">
                    {hab.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate(targetSection)}
                    className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    style={{
                      backgroundColor: hab.softBg,
                      color: hab.textColor,
                      border: `1px solid ${hab.borderColor}`,
                    }}
                  >
                    Explorar animales
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Animal of the Day + Recently Viewed */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Animal del Día */}
        <div
          className="lg:col-span-7 bg-white rounded-2xl border border-[#173D32]/12 p-6 flex flex-col justify-between"
          style={{ borderTop: `5px solid ${aotdHabitat.color}` }}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="text-xs font-semibold tracking-wide text-[#173D32]/70">
                ANIMAL DEL DÍA · SELECCIÓN DIARIA ESTABLE
              </div>
              <button
                type="button"
                onClick={onRotateAnimalOfDay}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#F4EEDC] text-[#173D32] hover:bg-[#E9DFC4] transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Cambiar animal destacado
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-[#173D32]/12 bg-[#F4EEDC]">
                <AnimalIllustration
                  id={animalOfTheDay.id}
                  habitat={animalOfTheDay.habitat}
                  animalGroup={animalOfTheDay.general.animalGroup}
                  commonName={animalOfTheDay.commonName}
                />
              </div>
              <div className="sm:col-span-7 space-y-2.5">
                <div className="text-xs font-semibold" style={{ color: aotdHabitat.textColor }}>
                  {aotdHabitat.name} ·{' '}
                  <span className="font-mono-tabular" style={{ color: aotdIucn.textColor }}>
                    {aotdIucn.code} ({animalOfTheDay.conservation.categoryFullName})
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#173D32]">
                  {animalOfTheDay.commonName}
                </h3>
                <p className="text-sm italic text-[#173D32]/70">
                  {animalOfTheDay.scientificName}
                </p>
                <div className="p-3.5 rounded-xl bg-[#F4EEDC]/70 text-sm text-[#173D32]/90 leading-relaxed">
                  <strong className="font-semibold">Dato curioso:</strong>{' '}
                  {animalOfTheDay.funFacts[0] || animalOfTheDay.studentSummary}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#173D32]/10 flex items-center justify-between gap-3">
            <span className="text-xs text-[#173D32]/65">
              Evaluación UICN: {animalOfTheDay.conservation.assessmentDate}
            </span>
            <button
              type="button"
              onClick={() => onOpenAnimal(animalOfTheDay)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#173D32] text-white text-sm font-semibold hover:bg-[#173D32]/90 transition-colors cursor-pointer"
            >
              Ver ficha completa
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Últimas fichas consultadas */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#173D32]/12 p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-[#398254]" />
            <h3 className="font-display text-lg font-bold text-[#173D32]">
              Últimas fichas consultadas
            </h3>
          </div>
          {recentAnimals.length === 0 ? (
            <p className="text-sm text-[#173D32]/70">
              Aún no has consultado ninguna ficha en esta sesión.
            </p>
          ) : (
            <ul className="divide-y divide-[#173D32]/10 flex-1">
              {recentAnimals.map((item) => {
                const h = HABITATS[item.habitat];
                return (
                  <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => onOpenAnimal(item)}
                      className="w-full flex items-center gap-3 text-left group cursor-pointer"
                    >
                      <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0 border border-[#173D32]/10">
                        <AnimalIllustration
                          id={item.id}
                          habitat={item.habitat}
                          animalGroup={item.general.animalGroup}
                          commonName={item.commonName}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold text-[#173D32] group-hover:underline truncate">
                          {item.commonName}
                        </div>
                        <div className="text-xs italic text-[#173D32]/65 truncate">
                          {item.scientificName} ·{' '}
                          <span className="not-italic" style={{ color: h.textColor }}>
                            {h.name}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#173D32]/40 group-hover:text-[#173D32] shrink-0" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="mt-4 pt-4 border-t border-[#173D32]/10 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="text-xs font-semibold text-[#398254] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Ir a Biblioteca editorial
            </button>
            <button
              type="button"
              onClick={() => onNavigate('create')}
              className="text-xs font-semibold text-[#173D32] hover:underline cursor-pointer"
            >
              + Nueva ficha
            </button>
          </div>
        </div>
      </section>

      {/* Featured Animals */}
      <section aria-labelledby="featured-heading">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2 id="featured-heading" className="font-display text-2xl font-bold text-[#173D32]">
              Animales destacados
            </h2>
            <p className="text-sm text-[#173D32]/75">
              Especies emblemáticas seleccionadas de tus favoritos y de la colección oficial.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('compare')}
            className="text-sm font-semibold text-[#173D32] hover:underline cursor-pointer"
          >
            Comparar especies →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {displayFeatured.map((animal) => (
            <AnimalCard
              key={animal.id}
              animal={animal}
              onOpen={onOpenAnimal}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>

      {/* Conservation Callout */}
      <section className="bg-[#173D32] text-[#F4EEDC] rounded-3xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E58A54]">
              <ShieldAlert className="w-4 h-4" />
              PROTECT OUR WILDLIFE · CONSERVACIÓN BASADA EN EVIDENCIA
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Explorar y descubrir para proteger la biodiversidad
            </h2>
            <p className="text-sm sm:text-base text-[#F4EEDC]/85 leading-relaxed max-w-2xl">
              Actualmente {threatenedCount} especies registradas en esta enciclopedia presentan
              categorías de amenaza global (CR, EN o VU) en la Lista Roja de la UICN. Consulta sus
              amenazas reales, fechas de evaluación y acciones concretas para estudiantes y
              comunidades.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('conservation')}
                className="px-5 py-2.5 rounded-xl bg-[#E58A54] text-[#173D32] font-semibold text-sm hover:bg-[#ee9966] transition-colors cursor-pointer"
              >
                Abrir sección de conservación
              </button>
              <button
                type="button"
                onClick={() => onNavigate('sources')}
                className="px-5 py-2.5 rounded-xl border border-[#F4EEDC]/30 text-[#F4EEDC] font-semibold text-sm hover:bg-white/10 transition-colors cursor-pointer"
              >
                Revisar fuentes científicas
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 h-56 lg:h-full bg-[#123128]">
            <img
              src={CONSERVATION_IMAGE_PATH}
              alt="Emblema de conservación Protect Our Wildlife de PET WORLD"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
