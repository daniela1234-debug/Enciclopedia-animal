export type HabitatId = 'desert' | 'ocean' | 'wild' | 'ice';

export type IucnCategory =
  | 'EX'
  | 'EW'
  | 'CR'
  | 'EN'
  | 'VU'
  | 'NT'
  | 'LC'
  | 'DD'
  | 'NE'
  | 'PENDING';

export type SheetStatus =
  | 'Borrador'
  | 'En revisión'
  | 'Verificada'
  | 'Lista para publicar';

export type AnimalGroup =
  | 'Mamíferos'
  | 'Aves'
  | 'Reptiles'
  | 'Anfibios'
  | 'Peces'
  | 'Invertebrados';

export type DietCategory =
  | 'Herbívoro'
  | 'Carnívoro'
  | 'Omnívoro'
  | 'Planctívoro'
  | 'Otro';

export interface AdaptationItem {
  title: string;
  description: string;
}

export interface ScientificSource {
  id: string;
  institution: string;
  title: string;
  url: string;
  sourceType: string;
  accessedDate: string;
  publishedOrAssessedDate: string;
  verified: boolean;
  claimScope: string;
}

export interface ModificationEntry {
  date: string;
  note: string;
}

export interface AnimalSheet {
  id: string;
  slug: string;
  commonName: string;
  scientificName: string;
  speciesScopeNote?: string;
  habitat: HabitatId;
  status: SheetStatus;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
  isCustom?: boolean;
  needsVerificationFields: string[];
  modificationHistory: ModificationEntry[];
  studentSummary: string;

  // A. Información general
  general: {
    kingdom: string;
    phylum: string;
    className: string;
    order: string;
    family: string;
    genus: string;
    species: string;
    animalGroup: AnimalGroup;
    primaryHabitat: string;
  };

  // B. Distribución geográfica
  distribution: {
    continents: string[];
    regions: string[];
    ecosystems: string[];
    hasVerifiedMapData: boolean;
    mapSummary: string;
    explanation: string;
  };

  // C. Características físicas
  physical: {
    sizeApprox: string;
    weightApprox: string;
    coloration: string;
    skinType: string;
    specialFeatures: string[];
    identifyingTraits: string[];
    variationNote: string;
  };

  // D. Alimentación
  diet: {
    dietType: DietCategory;
    primaryDiet: string;
    foods: string[];
    foragingMethod: string;
    foodChainRole: string;
  };

  // E. Comportamiento
  behavior: {
    socialBehavior: string;
    activityPattern: string;
    movementHabits: string;
    communication: string;
    territoriality: string;
    interspeciesRelations: string;
  };

  // F. Reproducción
  reproduction: {
    reproductionType: string;
    matingSystem: string;
    gestationOrIncubation: string;
    offspringCount: string;
    parentalCare: string;
    offspringDevelopment: string;
    populationVariationNote: string;
  };

  // G. Adaptaciones
  adaptations: {
    structural: AdaptationItem[];
    physiological: AdaptationItem[];
    behavioral: AdaptationItem[];
  };

  // H. Estado de conservación
  conservation: {
    category: IucnCategory;
    categoryFullName: string;
    assessmentDate: string;
    populationTrend: 'En aumento' | 'Estable' | 'En descenso' | 'Desconocida' | 'Por verificar';
    meaning: string;
  };

  // I. Amenazas
  threats: string[];

  // J. Conservación y cómo ayudar
  conservationActions: {
    individual: string[];
    community: string[];
    ecosystemProtection: string[];
    environmentalEducation: string[];
    initiatives: string[];
  };

  // K. Datos curiosos
  funFacts: string[];

  // L. Fuentes y referencias
  sources: ScientificSource[];
}

export type AppSection =
  | 'home'
  | 'explore'
  | 'world-desert'
  | 'world-ocean'
  | 'world-wild'
  | 'world-ice'
  | 'create'
  | 'compare'
  | 'taxonomy'
  | 'adaptations'
  | 'food-chains'
  | 'conservation'
  | 'sources'
  | 'library'
  | 'settings';

export type ExportLayoutMode =
  | 'full'
  | 'summary'
  | 'habitat'
  | 'fun-facts'
  | 'conservation';
