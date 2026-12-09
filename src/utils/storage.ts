import { INITIAL_ANIMALS } from '../data/animals';
import { AnimalSheet } from '../types/animal';

const STORAGE_KEY_ANIMALS = 'pet_world_encyclopedia_animals_v1';
const STORAGE_KEY_RECENT = 'pet_world_encyclopedia_recent_v1';
const STORAGE_KEY_FEATURED_OFFSET = 'pet_world_encyclopedia_aotd_offset_v1';

/**
 * Interfaz abstracta para permitir conectar almacenamiento compartido en la nube en el futuro
 * sin acoplar los componentes de UI al proveedor de persistencia.
 */
export interface EncyclopediaStorageAdapter {
  loadAnimals(): AnimalSheet[];
  saveAnimals(animals: AnimalSheet[]): void;
  resetAnimals(): AnimalSheet[];
  loadRecentIds(): string[];
  saveRecentIds(ids: string[]): void;
}

export const localEncyclopediaStorage: EncyclopediaStorageAdapter = {
  loadAnimals(): AnimalSheet[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_ANIMALS);
      if (!raw) return INITIAL_ANIMALS;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_ANIMALS;
      return parsed as AnimalSheet[];
    } catch {
      return INITIAL_ANIMALS;
    }
  },

  saveAnimals(animals: AnimalSheet[]): void {
    try {
      localStorage.setItem(STORAGE_KEY_ANIMALS, JSON.stringify(animals));
    } catch (e) {
      console.error('No se pudo guardar en localStorage:', e);
    }
  },

  resetAnimals(): AnimalSheet[] {
    try {
      localStorage.setItem(STORAGE_KEY_ANIMALS, JSON.stringify(INITIAL_ANIMALS));
    } catch {
      // ignore
    }
    return INITIAL_ANIMALS;
  },

  loadRecentIds(): string[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_RECENT);
      if (!raw) return ['fennec-fox', 'hawksbill-turtle', 'red-panda', 'polar-bear'];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return ['fennec-fox', 'hawksbill-turtle', 'red-panda', 'polar-bear'];
    }
  },

  saveRecentIds(ids: string[]): void {
    try {
      localStorage.setItem(STORAGE_KEY_RECENT, JSON.stringify(ids.slice(0, 8)));
    } catch {
      // ignore
    }
  },
};

export function loadFeaturedOffset(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_FEATURED_OFFSET);
    return raw ? parseInt(raw, 10) || 0 : 0;
  } catch {
    return 0;
  }
}

export function saveFeaturedOffset(offset: number): void {
  try {
    localStorage.setItem(STORAGE_KEY_FEATURED_OFFSET, String(offset));
  } catch {
    // ignore
  }
}

/**
 * Selección determinista diaria basada en la fecha local (YYYY-MM-DD) para evitar cambios aleatorios al recargar.
 */
export function getDeterministicDailyAnimal(animals: AnimalSheet[], manualOffset = 0): AnimalSheet {
  if (animals.length === 0) return INITIAL_ANIMALS[0];
  const now = new Date();
  const dateSeed =
    now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  const idx = (dateSeed + Math.abs(manualOffset)) % animals.length;
  return animals[idx];
}
