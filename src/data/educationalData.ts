import { AnimalGroup, HabitatId } from '../types/animal';

export interface TaxonomicGroupInfo {
  id: AnimalGroup | 'Vertebrados' | 'Invertebrados';
  title: string;
  parentCategory: 'Vertebrados' | 'Invertebrados' | 'División principal';
  scientificNote: string;
  keyTraits: string[];
  commonMisconception: string;
  representativeInEncyclopedia: string[];
}

export const TAXONOMY_GROUPS: TaxonomicGroupInfo[] = [
  {
    id: 'Mamíferos',
    title: 'Mamíferos (Clase Mammalia)',
    parentCategory: 'Vertebrados',
    scientificNote:
      'Vertebrados endotérmicos caracterizados por la presencia de glándulas mamarias productoras de leche, pelo (al menos en alguna etapa de su vida), tres huesecillos en el oído medio y neocórtex cerebral desarrollado.',
    keyTraits: [
      'Respiración pulmonar durante toda la vida (incluidos cetáceos marinos)',
      'Temperatura corporal regulada internamente (endotermia)',
      'Mayoría vivíparos placentarios (existen también marsupiales y monotremas ovíparos)',
    ],
    commonMisconception:
      'Las ballenas, delfines, focas y morsas NO son peces: son mamíferos marinos que respiran aire atmosférico y amamantan a sus crías.',
    representativeInEncyclopedia: [
      'Addax',
      'Zorro fénec',
      'Dromedario',
      'Suricata',
      'Órix árabe',
      'Ballena azul',
      'Delfín',
      'Orangután de Borneo',
      'Jaguar',
      'Panda rojo',
      'Elefante africano',
      'Perezoso',
      'Jirafa',
      'Oso polar',
      'Zorro ártico',
      'Foca',
      'Morsa',
    ],
  },
  {
    id: 'Aves',
    title: 'Aves (Clase Aves)',
    parentCategory: 'Vertebrados',
    scientificNote:
      'Vertebrados tetrápodos endotérmicos emplumados, con pico córneo sin dientes, huevos amnióticos con cáscara calcárea, huesos frecuentemente neumatizados y extremidades anteriores modificadas en alas o aletas.',
    keyTraits: [
      'Plumas de queratina exclusivas del grupo (aislamiento, vuelo, hidrodinámica)',
      'Reproducción ovípara y metabolismo elevado',
      'Evolutivamente forman parte del clado de dinosaurios terópodos vivientes',
    ],
    commonMisconception:
      'Los pingüinos SÍ son aves, aunque sus alas se especializaron como aletas rígidas para nadar en lugar de volar por el aire.',
    representativeInEncyclopedia: ['Pingüino emperador', 'Búho nival'],
  },
  {
    id: 'Reptiles',
    title: 'Reptiles (Clase Reptilia / Sauropsida)',
    parentCategory: 'Vertebrados',
    scientificNote:
      'Vertebrados ectotérmicos con piel recubierta de escamas epidérmicas de queratina o placas óseas (que reducen la pérdida de agua), respiración pulmonar y huevos amnióticos resistentes en tierra.',
    keyTraits: [
      'Regulación térmica principalmente mediante fuentes ambientales externas (ectotermia)',
      'Piel seca escamosa sin glándulas mucosas como las de los anfibios',
      'En muchas tortugas, la temperatura del nido determina el sexo de las crías',
    ],
    commonMisconception:
      'Las tortugas marinas como la carey necesitan subir a la superficie para respirar aire y ponen sus huevos en playas terrestres, nunca bajo el agua.',
    representativeInEncyclopedia: ['Tortuga del desierto', 'Tortuga carey'],
  },
  {
    id: 'Anfibios',
    title: 'Anfibios (Clase Amphibia)',
    parentCategory: 'Vertebrados',
    scientificNote:
      'Vertebrados ectotérmicos de piel húmeda, permeable y sin escamas (ranas, sapos, salamandras, tritones y cecilias). Su ciclo vital suele combinar una fase larvaria acuática con respiración branquial y una etapa adulta terrestre o semiacuática.',
    keyTraits: [
      'Intercambio gaseoso cutáneo además de pulmonar/branquial',
      'Huevos gelatinosos sin cáscara dura que requieren agua o humedad constante',
      'Bioindicadores muy sensibles a la contaminación del agua y hongos patógenos',
    ],
    commonMisconception:
      'Aunque aún no hay un anfibio en las 24 fichas iniciales de los cuatro mundos, constituyen una clase fundamental de vertebrados terrestres y dulceacuícolas que puedes añadir desde "Crear ficha".',
    representativeInEncyclopedia: [],
  },
  {
    id: 'Peces',
    title: 'Peces (Actinopterygii / Chondrichthyes)',
    parentCategory: 'Vertebrados',
    scientificNote:
      'Vertebrados acuáticos con respiración branquial, aletas pares e impares y generalmente ectotérmicos. Se dividen principalmente en peces óseos (Actinopterygii, como el pez payaso y el caballito de mar) y cartilaginosos (tiburones y rayas).',
    keyTraits: [
      'Intercambio de oxígeno disuelto mediante branquias',
      'Línea lateral sensorial para detectar vibraciones y presión en el agua',
      'Enorme diversidad morfológica: desde formas hidrodinámicas hasta cuerpos blindados con placas óseas como Hippocampus',
    ],
    commonMisconception:
      'El caballito de mar no es un crustáceo ni un insecto marino: es un pez óseo verdadero con branquias, aleta dorsal y vejiga natatoria.',
    representativeInEncyclopedia: ['Pez payaso', 'Caballito de mar'],
  },
  {
    id: 'Invertebrados',
    title: 'Invertebrados (Animales sin columna vertebral)',
    parentCategory: 'Invertebrados',
    scientificNote:
      'Agrupan más del 95% de todas las especies animales descritas en la Tierra, repartidas en más de 30 filos distintos (Moluscos, Artrópodos, Cnidarios, Equinodermos, Poríferos, Anélidos, etc.).',
    keyTraits: [
      'Ausencia de columna vertebral; pueden presentar exoesqueleto, concha interna o cuerpo hidrostático blando',
      'Incluyen desde esponjas sésiles hasta cefalópodos con sistemas nerviosos altamente complejos',
      'Sostienen la base de casi todas las redes tróficas terrestres y marinas',
    ],
    commonMisconception:
      'Los invertebrados no forman un único grupo evolutivo cerrado ("un filo"): incluyen filos tan diferentes entre sí como un pulpo (Mollusca), un escorpión (Arthropoda) o un coral (Cnidaria).',
    representativeInEncyclopedia: ['Pulpo'],
  },
];

export interface TrophicLevelNode {
  role: string;
  levelLabel: string;
  organisms: string;
  encyclopediaIds?: string[];
  scientificNote: string;
}

export interface HabitatFoodChain {
  habitat: HabitatId;
  ecosystemTitle: string;
  energySource: string;
  chain: TrophicLevelNode[];
  foodWebContext: string;
}

export const HABITAT_FOOD_CHAINS: HabitatFoodChain[] = [
  {
    habitat: 'desert',
    ecosystemTitle: 'Cadena trófica del desierto árido (Sahara / Kalahari)',
    energySource: 'Radiación solar intensa aprovechada por plantas xerófilas y suculentas',
    chain: [
      {
        role: 'Productores',
        levelLabel: 'Nivel trófico 1',
        organisms: 'Acacias desérticas (Vachellia), pastos Aristida, arbustos xerófilos y plantas efímeras',
        scientificNote: 'Fijan energía solar y almacenan agua en tejidos especializados o raíces profundas.',
      },
      {
        role: 'Consumidores primarios',
        levelLabel: 'Nivel trófico 2',
        organisms: 'Addax, órix árabe, tortuga del desierto, escarabajos y langostas herbívoras',
        encyclopediaIds: ['addax', 'arabian-oryx', 'desert-tortoise'],
        scientificNote: 'Transforman fibra vegetal árida en biomasa animal; obtienen humedad directamente del forraje.',
      },
      {
        role: 'Consumidores secundarios',
        levelLabel: 'Nivel trófico 3',
        organisms: 'Zorro fénec, suricata y lagartos insectívoros',
        encyclopediaIds: ['fennec-fox', 'meerkat'],
        scientificNote: 'Controlan poblaciones de artrópodos, escorpiones y pequeños roedores del desierto.',
      },
      {
        role: 'Depredadores superiores',
        levelLabel: 'Nivel trófico 4',
        organisms: 'Águila marcial, búho real del desierto y chacal dorado / lomo negro',
        scientificNote: 'Regulan a mesodepredadores como suricatas y pequeños zorros en ecosistemas africanos.',
      },
      {
        role: 'Descomponedores',
        levelLabel: 'Reciclaje de materia',
        organisms: 'Escarabajos peloteros, termitas del desierto, hongos y bacterias del suelo',
        scientificNote: 'Devuelven nitrógeno y minerales escasos al suelo arenoso para reiniciar el ciclo vegetal.',
      },
    ],
    foodWebContext:
      'En la naturaleza, estas relaciones forman una red trófica: por ejemplo, el zorro fénec y la suricata también consumen frutos y bulbos (nivel primario), actuando como omnívoros en múltiples eslabones.',
  },
  {
    habitat: 'ocean',
    ecosystemTitle: 'Cadena trófica marina (Arrecife coralino y océano abierto)',
    energySource: 'Luz solar en la zona fótica captada por fitoplancton, algas y zooxantelas simbióticas',
    chain: [
      {
        role: 'Productores',
        levelLabel: 'Nivel trófico 1',
        organisms: 'Fitoplancton microscópico, algas bentónicas y praderas de fanerógamas marinas',
        scientificNote: 'Generan aproximadamente la mitad del oxígeno fotosintético del planeta y sostienen la producción primaria marina.',
      },
      {
        role: 'Consumidores primarios',
        levelLabel: 'Nivel trófico 2',
        organisms: 'Zooplancton (krill, copépodos), esponjas filtradoras y peces herbívoros',
        scientificNote: 'El krill conecta directamente la producción microscópica con los animales más grandes de la Tierra.',
      },
      {
        role: 'Consumidores secundarios',
        levelLabel: 'Nivel trófico 3',
        organisms: 'Ballena azul (filtradora de krill), pez payaso, caballito de mar y tortuga carey (sobre esponjas)',
        encyclopediaIds: ['blue-whale', 'clownfish', 'seahorse', 'hawksbill-turtle'],
        scientificNote: 'Incluye tanto filtradores gigantes de plancton como especialistas de arrecife y praderas marinas.',
      },
      {
        role: 'Consumidores terciarios y depredadores',
        levelLabel: 'Nivel trófico 4',
        organisms: 'Pulpo común (sobre crustáceos/bivalvos), delfín nariz de botella y grandes tiburones / orcas',
        encyclopediaIds: ['octopus', 'dolphin'],
        scientificNote: 'Mantienen el equilibrio de poblaciones de peces medianos y cefalópodos en mares costeros y pelágicos.',
      },
      {
        role: 'Descomponedores y detritívoros',
        levelLabel: 'Reciclaje de materia',
        organisms: 'Bacterias marinas, poliquetos, pepinos de mar y cangrejos carroñeros',
        scientificNote: 'Descomponen materia orgánica hundida ("nieve marina") y liberan nutrientes hacia corrientes ascendentes.',
      },
    ],
    foodWebContext:
      'Una cadena lineal simplifica una ruta de energía; en el océano real existen dos grandes vías conectadas: la pelágica (fitoplancton → krill → ballena azul) y la bentónica/arrecifal (algas/esponjas → tortuga carey / pulpo → delfín y tiburones).',
  },
  {
    habitat: 'wild',
    ecosystemTitle: 'Cadena trófica terrestre (Selva neotropical y sabana arbolada)',
    energySource: 'Luz solar en estratos arbóreos y pastizales tropicales',
    chain: [
      {
        role: 'Productores',
        levelLabel: 'Nivel trófico 1',
        organisms: 'Árboles tropicales (Cecropia, dipterocarpáceas), bambú de montaña y acacias de sabana',
        scientificNote: 'Sostienen la mayor biomasa vegetal terrestre en selvas y sabanas arboladas.',
      },
      {
        role: 'Consumidores primarios',
        levelLabel: 'Nivel trófico 2',
        organisms: 'Perezoso tridáctilo, elefante africano, jirafa, panda rojo y capibaras / pecaríes',
        encyclopediaIds: ['sloth', 'african-elephant', 'giraffe', 'red-panda'],
        scientificNote: 'Herbívoros especializados en hojas del dosel, brotes de bambú o copas altas de acacia.',
      },
      {
        role: 'Consumidores secundarios',
        levelLabel: 'Nivel trófico 3',
        organisms: 'Orangután de Borneo (omnívoro frugívoro/insectívoro), caimanes jóvenes y aves rapaces medianas',
        encyclopediaIds: ['bornean-orangutan'],
        scientificNote: 'Muchos primates actúan simultáneamente como consumidores primarios (frutas/hojas) y secundarios (insectos), además de dispersar semillas.',
      },
      {
        role: 'Depredadores ápice',
        levelLabel: 'Nivel trófico 4',
        organisms: 'Jaguar (América tropical), águila harpía (sobre perezosos/monos) y león (sabanas africanas)',
        encyclopediaIds: ['jaguar'],
        scientificNote: 'Cada continente tiene su propio conjunto de especies: el jaguar caza presas neotropicales, nunca en África ni Borneo.',
      },
      {
        role: 'Descomponedores',
        levelLabel: 'Reciclaje de materia',
        organisms: 'Hongos saprófitos, hormigas cortadoras/detritívoras, termitas y bacterias edáficas',
        scientificNote: 'En selvas húmedas reciclan la hojarasca con extrema rapidez porque casi todos los nutrientes residen en la vegetación viva.',
      },
    ],
    foodWebContext:
      'Es fundamental no mezclar continentes en una misma cadena alimentaria real: Wild Earth agrupa biomas análogos de Sudamérica (jaguar, perezoso), África (elefante, jirafa) y Asia (orangután, panda rojo), cada uno con su red trófica propia.',
  },
  {
    habitat: 'ice',
    ecosystemTitle: 'Cadena trófica polar (Ártico y Antártida por separado)',
    energySource: 'Fitoplancton y algas bajo el hielo marino durante el verano polar de luz prolongada',
    chain: [
      {
        role: 'Productores',
        levelLabel: 'Nivel trófico 1',
        organisms: 'Algas eponticas bajo el hielo, fitoplancton polar y líquenes/musgos de tundra',
        scientificNote: 'Al derretirse parcialmente el hielo en primavera florecen explosivamente, alimentando toda la red polar.',
      },
      {
        role: 'Consumidores primarios',
        levelLabel: 'Nivel trófico 2',
        organisms: 'Krill antártico y copépodos árticos (mar), más lemmings y liebres árticas (tundra)',
        scientificNote: 'Convierten microalgas y vegetación de tundra en energía concentrada rica en lípidos.',
      },
      {
        role: 'Consumidores secundarios',
        levelLabel: 'Nivel trófico 3',
        organisms: 'Peces polares (bacalao polar, capelán), morsa (bivalvos), pingüino emperador (Antártida) y zorro ártico (Ártico)',
        encyclopediaIds: ['walrus', 'emperor-penguin', 'arctic-fox'],
        scientificNote: 'Nótese la separación geográfica: pingüino emperador solo en Antártida; zorro ártico y morsa solo en el Ártico.',
      },
      {
        role: 'Depredadores superiores',
        levelLabel: 'Nivel trófico 4',
        organisms: 'Oso polar y búho nival (Ártico, sobre focas y lemmings); foca leopardo y orca (Antártida y mares polares)',
        encyclopediaIds: ['polar-bear', 'snowy-owl', 'seal'],
        scientificNote: 'Los osos polares cazan focas sobre la banquisa ártica; en la Antártida ese nicho marino lo ocupan orcas y focas leopardo.',
      },
      {
        role: 'Descomponedores',
        levelLabel: 'Reciclaje de materia',
        organisms: 'Bacterias psicrófilas (amantes del frío), anfípodos carroñeros marinos y hongos de tundra',
        scientificNote: 'Trabajan a bajas temperaturas degradando materia orgánica en fondos polares y suelos de tundra.',
      },
    ],
    foodWebContext:
      'El Ártico (hemisferio norte) y la Antártida (hemisferio sur) presentan ecosistemas polares simétricos pero con especies distintas que nunca interactúan entre sí en estado silvestre.',
  },
];
