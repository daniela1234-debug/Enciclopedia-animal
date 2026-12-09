import { DESERT_AND_OCEAN_ANIMALS } from './animalsDesertOcean';
import { WILD_AND_ICE_ANIMALS } from './animalsWildIce';
import { AnimalSheet } from '../types/animal';

export const INITIAL_ANIMALS: AnimalSheet[] = [
  ...DESERT_AND_OCEAN_ANIMALS,
  ...WILD_AND_ICE_ANIMALS,
];
