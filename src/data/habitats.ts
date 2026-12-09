import { HabitatId, IucnCategory } from '../types/animal';

export interface HabitatMeta {
  id: HabitatId;
  name: string;
  subtitle: string;
  description: string;
  climate: string;
  keyChallenges: string;
  color: string;
  softBg: string;
  borderColor: string;
  textColor: string;
  imagePath: string;
}

export const HABITATS: Record<HabitatId, HabitatMeta> = {
  desert: {
    id: 'desert',
    name: 'Desert World',
    subtitle: 'Desiertos y ecosistemas áridos',
    description:
      'Regiones de precipitaciones escasas, temperaturas extremas entre el día y la noche, y especies con notables adaptaciones para conservar agua y energía.',
    climate: 'Árido y semiárido · Gran amplitud térmica diaria · Baja humedad atmosférica',
    keyChallenges: 'Escasez de agua, radiación solar intensa y suelos arenosos o rocosos.',
    color: '#D6A044',
    softBg: '#FAF2E1',
    borderColor: '#E8CC96',
    textColor: '#7A5413',
    imagePath: '/src/assets/images/habitat_desert_world_1796765319467.jpg',
  },
  ocean: {
    id: 'ocean',
    name: 'Ocean World',
    subtitle: 'Océanos y ecosistemas marinos',
    description:
      'Desde arrecifes coralinos costeros hasta las profundidades pelágicas; alberga la mayor diversidad de filos animales del planeta.',
    climate: 'Marino tropical, templado y pelágico · Presión hidrostática y corrientes oceánicas',
    keyChallenges: 'Regulación osmótica, flotabilidad, acidificación y sobrepesca.',
    color: '#2187A5',
    softBg: '#E7F3F7',
    borderColor: '#A9D4E2',
    textColor: '#135366',
    imagePath: '/src/assets/images/habitat_ocean_world_1796765319627.jpg',
  },
  wild: {
    id: 'wild',
    name: 'Wild Earth',
    subtitle: 'Bosques, selvas, sabanas y praderas',
    description:
      'Ecosistemas terrestres con alta productividad vegetal, estratos arbóreos complejos, grandes herbívoros y redes tróficas biodiversas.',
    climate: 'Tropical húmedo, templado de montaña y sabana estacional',
    keyChallenges: 'Fragmentación de bosques, competencia por recursos y deforestación.',
    color: '#398254',
    softBg: '#EAF4ED',
    borderColor: '#A7D2B6',
    textColor: '#1D5231',
    imagePath: '/src/assets/images/habitat_wild_earth_1796765320290.jpg',
  },
  ice: {
    id: 'ice',
    name: 'Ice World',
    subtitle: 'Regiones polares del Ártico y la Antártida',
    description:
      'Banquisas marinas, tundras congeladas y plataformas de hielo habitadas por fauna especializada en el aislamiento térmico y ciclos estacionales extremos.',
    climate: 'Polar y subpolar · Temperaturas bajo cero · Fotoperiodos extremos',
    keyChallenges: 'Pérdida de calor corporal, hielo marino inestable y retroceso glaciar.',
    color: '#A8D9E8',
    softBg: '#EDF7FA',
    borderColor: '#9ACDE0',
    textColor: '#1A5266',
    imagePath: '/src/assets/images/habitat_ice_world_1796765320144.jpg',
  },
};

export const HABITAT_LIST: HabitatMeta[] = [
  HABITATS.desert,
  HABITATS.ocean,
  HABITATS.wild,
  HABITATS.ice,
];

export const HERO_IMAGE_PATH = '/src/assets/images/hero_pet_world_habitats_1796765318977.jpg';
export const CONSERVATION_IMAGE_PATH =
  '/src/assets/images/conservation_protect_wildlife_1796765321201.jpg';

export interface IucnMeta {
  code: IucnCategory;
  name: string;
  shortDesc: string;
  color: string;
  bgColor: string;
  textColor: string;
  priority: number;
}

export const IUCN_META: Record<IucnCategory, IucnMeta> = {
  EX: {
    code: 'EX',
    name: 'Extinto',
    shortDesc: 'No existe duda razonable de que el último individuo haya muerto.',
    color: '#1F2937',
    bgColor: '#E5E7EB',
    textColor: '#111827',
    priority: 1,
  },
  EW: {
    code: 'EW',
    name: 'Extinto en estado silvestre',
    shortDesc: 'Solo sobrevive en cautiverio, cultivo o poblaciones naturalizadas fuera de su rango histórico.',
    color: '#4B5563',
    bgColor: '#F3F4F6',
    textColor: '#1F2937',
    priority: 2,
  },
  CR: {
    code: 'CR',
    name: 'En peligro crítico',
    shortDesc: 'Enfrenta un riesgo extremadamente alto de extinción en estado silvestre.',
    color: '#B91C1C',
    bgColor: '#FEE2E2',
    textColor: '#991B1B',
    priority: 3,
  },
  EN: {
    code: 'EN',
    name: 'En peligro',
    shortDesc: 'Enfrenta un riesgo muy alto de extinción en estado silvestre.',
    color: '#D95D24',
    bgColor: '#FFEDD5',
    textColor: '#9A3412',
    priority: 4,
  },
  VU: {
    code: 'VU',
    name: 'Vulnerable',
    shortDesc: 'Enfrenta un riesgo alto de extinción en estado silvestre.',
    color: '#D6A044',
    bgColor: '#FEF3C7',
    textColor: '#92400E',
    priority: 5,
  },
  NT: {
    code: 'NT',
    name: 'Casi amenazado',
    shortDesc: 'Cercano a calificar como amenazado o podría hacerlo en un futuro próximo.',
    color: '#0D9488',
    bgColor: '#CCFBF1',
    textColor: '#115E59',
    priority: 6,
  },
  LC: {
    code: 'LC',
    name: 'Preocupación menor',
    shortDesc: 'Especie evaluada con amplia distribución y poblaciones abundantes que no califica como amenazada.',
    color: '#398254',
    bgColor: '#DCFCE7',
    textColor: '#166534',
    priority: 7,
  },
  DD: {
    code: 'DD',
    name: 'Datos insuficientes',
    shortDesc: 'No hay información adecuada para evaluar directamente su riesgo de extinción.',
    color: '#64748B',
    bgColor: '#F1F5F9',
    textColor: '#334155',
    priority: 8,
  },
  NE: {
    code: 'NE',
    name: 'No evaluado',
    shortDesc: 'Aún no ha sido evaluado conforme a los criterios de la Lista Roja de la UICN.',
    color: '#78716C',
    bgColor: '#F5F5F4',
    textColor: '#44403C',
    priority: 9,
  },
  PENDING: {
    code: 'PENDING',
    name: 'Estado por verificar',
    shortDesc: 'Requiere consulta directa en la Lista Roja de la UICN antes de confirmar categoría.',
    color: '#E58A54',
    bgColor: '#FFF4ED',
    textColor: '#9A3412',
    priority: 10,
  },
};
