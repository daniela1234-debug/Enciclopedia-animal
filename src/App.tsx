import React, { useEffect, useMemo, useState } from 'react';
import {
  Home,
  Compass,
  Sun,
  Waves,
  Trees,
  Snowflake,
  PlusCircle,
  ArrowLeftRight,
  GitFork,
  Dna,
  Network,
  ShieldAlert,
  BookMarked,
  FolderKanban,
  Settings,
  Menu,
  X,
} from 'lucide-react';
import { AnimalSheet, AppSection, ScientificSource, SheetStatus } from './types/animal';
import {
  getDeterministicDailyAnimal,
  loadFeaturedOffset,
  localEncyclopediaStorage,
  saveFeaturedOffset,
} from './utils/storage';
import { HomeView } from './components/HomeView';
import { ExploreView } from './components/ExploreView';
import { WorldView } from './components/WorldView';
import { AnimalSheetView } from './components/AnimalSheetView';
import { AnimalEditorModal } from './components/AnimalEditorModal';
import { CreateSheetView } from './components/CreateSheetView';
import { CompareView } from './components/CompareView';
import { TaxonomyView } from './components/TaxonomyView';
import { AdaptationsView } from './components/AdaptationsView';
import { FoodChainsView } from './components/FoodChainsView';
import { ConservationView } from './components/ConservationView';
import { SourcesLibraryView } from './components/SourcesLibraryView';
import { LibraryView } from './components/LibraryView';
import { SettingsView } from './components/SettingsView';

interface NavItem {
  id: AppSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  dotColor?: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Inicio', icon: Home },
  { id: 'explore', label: 'Explorar animales', icon: Compass },
  { id: 'world-desert', label: 'Desert World', icon: Sun, dotColor: '#D6A044' },
  { id: 'world-ocean', label: 'Ocean World', icon: Waves, dotColor: '#2187A5' },
  { id: 'world-wild', label: 'Wild Earth', icon: Trees, dotColor: '#398254' },
  { id: 'world-ice', label: 'Ice World', icon: Snowflake, dotColor: '#A8D9E8' },
  { id: 'create', label: 'Crear ficha', icon: PlusCircle },
  { id: 'compare', label: 'Comparador de animales', icon: ArrowLeftRight },
  { id: 'taxonomy', label: 'Clasificación animal', icon: GitFork },
  { id: 'adaptations', label: 'Adaptaciones', icon: Dna },
  { id: 'food-chains', label: 'Cadenas alimenticias', icon: Network },
  { id: 'conservation', label: 'Conservación', icon: ShieldAlert },
  { id: 'sources', label: 'Fuentes científicas', icon: BookMarked },
  { id: 'library', label: 'Biblioteca de fichas', icon: FolderKanban },
  { id: 'settings', label: 'Configuración', icon: Settings },
];

export default function App() {
  const [animals, setAnimals] = useState<AnimalSheet[]>(() =>
    localEncyclopediaStorage.loadAnimals()
  );
  const [recentIds, setRecentIds] = useState<string[]>(() =>
    localEncyclopediaStorage.loadRecentIds()
  );
  const [aotdOffset, setAotdOffset] = useState<number>(() => loadFeaturedOffset());

  const [section, setSection] = useState<AppSection>('home');
  const [exploreQuery, setExploreQuery] = useState<string>('');
  const [activeAnimalId, setActiveAnimalId] = useState<string | null>(null);
  const [editingAnimal, setEditingAnimal] = useState<AnimalSheet | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    localEncyclopediaStorage.saveAnimals(animals);
  }, [animals]);

  useEffect(() => {
    localEncyclopediaStorage.saveRecentIds(recentIds);
  }, [recentIds]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const animalOfTheDay = useMemo(
    () => getDeterministicDailyAnimal(animals, aotdOffset),
    [animals, aotdOffset]
  );

  const activeAnimal = useMemo(
    () => animals.find((a) => a.id === activeAnimalId) || null,
    [animals, activeAnimalId]
  );

  const handleNavigate = (target: AppSection) => {
    setSection(target);
    setActiveAnimalId(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAnimal = (animal: AnimalSheet) => {
    setActiveAnimalId(animal.id);
    setRecentIds((prev) => [animal.id, ...prev.filter((id) => id !== animal.id)].slice(0, 8));
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleFavorite = (id: string) => {
    setAnimals((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isFavorite: !a.isFavorite } : a))
    );
  };

  const handleUpdateStatus = (
    id: string,
    newStatus: SheetStatus
  ): { ok: boolean; reason?: string } => {
    const target = animals.find((a) => a.id === id);
    if (!target) return { ok: false, reason: 'Ficha no encontrada.' };

    if (
      (newStatus === 'Verificada' || newStatus === 'Lista para publicar') &&
      !target.sources.some((s) => s.verified)
    ) {
      return {
        ok: false,
        reason:
          'No puedes marcar esta ficha como Verificada o Lista para publicar hasta revisar y confirmar al menos una fuente científica.',
      };
    }

    const today = new Date().toISOString().slice(0, 10);
    setAnimals((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: newStatus,
              updatedAt: today,
              modificationHistory: [
                { date: today, note: `Estado editorial actualizado a "${newStatus}".` },
                ...a.modificationHistory,
              ],
            }
          : a
      )
    );
    showToast(`Estado actualizado a "${newStatus}".`);
    return { ok: true };
  };

  const handleSaveEditedAnimal = (updated: AnimalSheet) => {
    setAnimals((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
    setEditingAnimal(null);
    showToast(`Ficha de ${updated.commonName} guardada.`);
  };

  const handleCreateSheet = (newSheet: AnimalSheet) => {
    setAnimals((prev) => [newSheet, ...prev]);
    showToast(`Ficha "${newSheet.commonName}" creada.`);
  };

  const handleDuplicateAnimal = (source: AnimalSheet) => {
    const today = new Date().toISOString().slice(0, 10);
    const copy: AnimalSheet = {
      ...JSON.parse(JSON.stringify(source)),
      id: `${source.id}-copia-${Date.now()}`,
      slug: `${source.slug}-copia-${Date.now().toString().slice(-4)}`,
      commonName: `${source.commonName} (Copia)`,
      status: 'Borrador',
      isFavorite: false,
      isCustom: true,
      createdAt: today,
      updatedAt: today,
      modificationHistory: [
        { date: today, note: `Duplicada como plantilla desde "${source.commonName}".` },
      ],
    };
    setAnimals((prev) => [copy, ...prev]);
    handleOpenAnimal(copy);
    showToast(`Plantilla duplicada desde ${source.commonName}.`);
  };

  const handleDeleteAnimal = (id: string) => {
    setAnimals((prev) => prev.filter((a) => a.id !== id));
    if (activeAnimalId === id) {
      setActiveAnimalId(null);
    }
    showToast('Ficha eliminada de la biblioteca local.');
  };

  const handleToggleSourceVerified = (animalId: string, sourceId: string) => {
    const today = new Date().toISOString().slice(0, 10);
    setAnimals((prev) =>
      prev.map((a) => {
        if (a.id !== animalId) return a;
        return {
          ...a,
          updatedAt: today,
          sources: a.sources.map((s) =>
            s.id === sourceId ? { ...s, verified: !s.verified } : s
          ),
        };
      })
    );
  };

  const handleAddSourceToAnimal = (
    animalId: string,
    source: Omit<ScientificSource, 'id'>
  ) => {
    const today = new Date().toISOString().slice(0, 10);
    setAnimals((prev) =>
      prev.map((a) => {
        if (a.id !== animalId) return a;
        return {
          ...a,
          updatedAt: today,
          sources: [
            ...a.sources,
            { ...source, id: `src-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` },
          ],
          modificationHistory: [
            { date: today, note: `Fuente añadida: ${source.institution}` },
            ...a.modificationHistory,
          ],
        };
      })
    );
    showToast('Fuente científica asociada a la ficha.');
  };

  const handleRotateAnimalOfDay = () => {
    const next = aotdOffset + 1;
    setAotdOffset(next);
    saveFeaturedOffset(next);
  };

  const renderSidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-5 border-b border-white/10">
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          className="text-left w-full cursor-pointer"
        >
          <div className="font-display text-xl font-bold tracking-tight text-white">
            PET WORLD
          </div>
          <div className="text-[11px] font-medium text-[#A8D9E8] tracking-wide mt-0.5">
            ANIMAL ENCYCLOPEDIA
          </div>
        </button>
      </div>

      <nav aria-label="Menú principal" className="flex-1 overflow-y-auto p-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = !activeAnimal && section === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left cursor-pointer ${
                isActive
                  ? 'bg-[#398254] text-white'
                  : 'text-[#F4EEDC]/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate flex-1">{item.label}</span>
              {item.dotColor && (
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-sm shrink-0"
                  style={{ backgroundColor: item.dotColor }}
                />
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 text-[11px] text-[#F4EEDC]/70 leading-relaxed">
        <div className="font-semibold text-[#F4EEDC]">FOUR WORLDS. ONE PLANET.</div>
        <div>EXPLORE. DISCOVER. PROTECT.</div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4EEDC] text-[#173D32] flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="no-print lg:hidden sticky top-0 z-40 bg-[#173D32] text-[#F4EEDC] px-4 py-3 flex items-center justify-between gap-4 border-b border-white/10">
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
        >
          PET WORLD
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="p-2 rounded-xl bg-white/10 text-white cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="no-print lg:hidden fixed inset-0 z-50 bg-[#173D32]/70 flex">
          <aside className="w-72 bg-[#173D32] text-[#F4EEDC] h-full overflow-y-auto">
            {renderSidebarContent()}
          </aside>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:block w-72 shrink-0 bg-[#173D32] text-[#F4EEDC] sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-[1360px] mx-auto w-full">
        {toast && (
          <div
            role="status"
            className="no-print fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-[#173D32] text-white text-sm font-semibold border border-white/20"
          >
            {toast}
          </div>
        )}

        {activeAnimal ? (
          <AnimalSheetView
            animal={activeAnimal}
            onBack={() => setActiveAnimalId(null)}
            onEdit={(a) => setEditingAnimal(a)}
            onDuplicate={handleDuplicateAnimal}
            onDelete={handleDeleteAnimal}
            onToggleFavorite={handleToggleFavorite}
            onUpdateStatus={handleUpdateStatus}
          />
        ) : (
          <>
            {section === 'home' && (
              <HomeView
                animals={animals}
                recentIds={recentIds}
                animalOfTheDay={animalOfTheDay}
                onRotateAnimalOfDay={handleRotateAnimalOfDay}
                onNavigate={handleNavigate}
                onSearchSubmit={(q) => {
                  setExploreQuery(q);
                  handleNavigate('explore');
                }}
                onOpenAnimal={handleOpenAnimal}
                onToggleFavorite={handleToggleFavorite}
              />
            )}

            {section === 'explore' && (
              <ExploreView
                key={exploreQuery}
                animals={animals}
                initialSearch={exploreQuery}
                onOpenAnimal={handleOpenAnimal}
                onToggleFavorite={handleToggleFavorite}
              />
            )}

            {section === 'world-desert' && (
              <WorldView
                habitatId="desert"
                animals={animals}
                onOpenAnimal={handleOpenAnimal}
                onToggleFavorite={handleToggleFavorite}
                onNavigate={handleNavigate}
              />
            )}

            {section === 'world-ocean' && (
              <WorldView
                habitatId="ocean"
                animals={animals}
                onOpenAnimal={handleOpenAnimal}
                onToggleFavorite={handleToggleFavorite}
                onNavigate={handleNavigate}
              />
            )}

            {section === 'world-wild' && (
              <WorldView
                habitatId="wild"
                animals={animals}
                onOpenAnimal={handleOpenAnimal}
                onToggleFavorite={handleToggleFavorite}
                onNavigate={handleNavigate}
              />
            )}

            {section === 'world-ice' && (
              <WorldView
                habitatId="ice"
                animals={animals}
                onOpenAnimal={handleOpenAnimal}
                onToggleFavorite={handleToggleFavorite}
                onNavigate={handleNavigate}
              />
            )}

            {section === 'create' && (
              <CreateSheetView
                existingAnimals={animals}
                onCreateSheet={handleCreateSheet}
                onOpenSheet={handleOpenAnimal}
              />
            )}

            {section === 'compare' && (
              <CompareView animals={animals} onOpenAnimal={handleOpenAnimal} />
            )}

            {section === 'taxonomy' && (
              <TaxonomyView animals={animals} onOpenAnimal={handleOpenAnimal} />
            )}

            {section === 'adaptations' && (
              <AdaptationsView animals={animals} onOpenAnimal={handleOpenAnimal} />
            )}

            {section === 'food-chains' && (
              <FoodChainsView animals={animals} onOpenAnimal={handleOpenAnimal} />
            )}

            {section === 'conservation' && (
              <ConservationView animals={animals} onOpenAnimal={handleOpenAnimal} />
            )}

            {section === 'sources' && (
              <SourcesLibraryView
                animals={animals}
                onOpenAnimal={handleOpenAnimal}
                onToggleSourceVerified={handleToggleSourceVerified}
                onAddSourceToAnimal={handleAddSourceToAnimal}
              />
            )}

            {section === 'library' && (
              <LibraryView
                animals={animals}
                onOpenAnimal={handleOpenAnimal}
                onEditAnimal={(a) => setEditingAnimal(a)}
                onDuplicateAnimal={handleDuplicateAnimal}
                onDeleteAnimal={handleDeleteAnimal}
                onToggleFavorite={handleToggleFavorite}
              />
            )}

            {section === 'settings' && (
              <SettingsView
                animals={animals}
                onImportAnimals={(imported) => {
                  setAnimals(imported);
                  showToast('Catálogo importado correctamente.');
                }}
                onResetCatalog={() => {
                  const reset = localEncyclopediaStorage.resetAnimals();
                  setAnimals(reset);
                  showToast('Catálogo oficial restablecido.');
                }}
              />
            )}
          </>
        )}
      </main>

      {editingAnimal && (
        <AnimalEditorModal
          animal={editingAnimal}
          onSave={handleSaveEditedAnimal}
          onClose={() => setEditingAnimal(null)}
        />
      )}
    </div>
  );
}
