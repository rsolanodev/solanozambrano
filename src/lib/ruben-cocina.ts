export type MealOrigin =
  | "Mediterránea"
  | "Venezolana"
  | "Ecuatoriana"
  | "Mediterránea / Venezolana";

export type MealMoment = "Comida" | "Cena";

export type WeekDay =
  | "Lunes"
  | "Martes"
  | "Miércoles"
  | "Jueves"
  | "Viernes"
  | "Sábado"
  | "Domingo";

export type MealWeek = 1 | 2 | "Comodín";

export type BlockId = 1 | 2 | 3 | 4;

export type Dish = {
  id: number;
  code: string;
  image: string;
  week: MealWeek;
  day: WeekDay | "Flexible";
  moment: MealMoment;
  name: string;
  origin: MealOrigin;
  appliance: string;
  blockId: BlockId;
  ingredients: string[];
  adaptation: string;
  synergy: string;
  freezeFormat: string;
  freezeLabel: string;
  defrostMethod: string;
  needsOvernightDefrost: boolean;
  quickSide: string;
};

export type BatchStep = {
  id: string;
  title: string;
  appliance?: string;
  dishIds: number[];
  instruction: string;
  timerMinutes?: number;
};

export type BatchPhase = {
  id: string;
  title: string;
  timeRange: string;
  steps: BatchStep[];
};

export type BatchBlock = {
  id: BlockId;
  title: string;
  shortTitle: string;
  duration: string;
  durationMinutes: number;
  synergySummary: string;
  dishIds: number[];
  nightBefore?: {
    id: string;
    text: string;
  };
  phases: BatchPhase[];
};

export type ShoppingItem = {
  id: string;
  label: string;
  note?: string;
};

export type ShoppingGroup = {
  id: string;
  title: string;
  items: ShoppingItem[];
};

export type ShoppingSectionId =
  | "despensa"
  | "bloque-1"
  | "bloque-2"
  | "bloque-3"
  | "bloque-4";

export type ShoppingSection = {
  id: ShoppingSectionId;
  title: string;
  shortTitle: string;
  subtitle: string;
  groups: ShoppingGroup[];
};

export type QuickGuideCard = {
  id: string;
  format: string;
  examples: string;
  defrostAndRegenerate: string;
  quickSide: string;
};

export type GoldenRule = {
  id: string;
  title: string;
  detail: string;
};

export const WEEK_DAYS: WeekDay[] = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
];

export const MEAL_MOMENTS: MealMoment[] = ["Comida", "Cena"];

export const goldenRules: GoldenRule[] = [
  {
    id: "sin-sal-sin-picante",
    title: "Una sola olla para todos",
    detail:
      "Cocina siempre sin sal añadida, sin alcohol y sin picante para que Alaia y Albany (postparto y lactancia) coman de la misma olla; Rubén y Albany ajustan sal o ají en el plato.",
  },
  {
    id: "bolsas-en-plano",
    title: "Bolsas zip en plano («ladrillos»)",
    detail:
      "Congela guisos, cremas y carnes mechadas en plano: ocupan la mitad de espacio en el congelador y se descongelan en 15 min en un bol con agua templada.",
  },
  {
    id: "etiqueta-clara",
    title: "Etiqueta siempre con ID, nombre y fecha",
    detail:
      "Escribe con rotulador permanente el código (ID01–ID30), el nombre y la fecha. Para piezas de Ninja añade temperatura y minutos.",
  },
  {
    id: "caldos-y-tomate",
    title: "Base limpia de supermercado",
    detail:
      "Usa siempre caldos de brick bajos en sal y tomate triturado natural (evita tomate frito y pastillas de caldo).",
  },
];

export function getDishImagePath(id: number): string {
  return `/ruben/cocina/platos/id${String(id).padStart(2, "0")}.webp`;
}

const rawDishes: Array<Omit<Dish, "image">> = [
  {
    id: 1,
    code: "ID01",
    week: 1,
    day: "Lunes",
    moment: "Comida",
    name: "Lentejas estofadas con verduras y pavo",
    origin: "Mediterránea",
    appliance: "Olla normal",
    blockId: 3,
    ingredients: [
      "Lenteja pardina",
      "Pavo troceado",
      "Cebolla",
      "Zanahoria",
      "Pimiento",
      "Tomate triturado natural",
      "Pimentón dulce",
      "Laurel",
      "AOVE",
    ],
    adaptation:
      "Sin chorizo ni sal añadida; sin patata para evitar textura arenosa; alto en hierro para postparto.",
    synergy: "Bloque 3: picar verduras a la par que la boloñesa (ID 5).",
    freezeFormat: "Bolsas zip planas",
    freezeLabel: "ID01 Lentejas pavo",
    defrostMethod:
      "Nevera noche antes o 15 min agua templada; cazo 6–8 min.",
    needsOvernightDefrost: true,
    quickSide: "Arroz blanco o pan integral",
  },
  {
    id: 2,
    code: "ID02",
    week: 1,
    day: "Martes",
    moment: "Comida",
    name: "Carne mechada venezolana",
    origin: "Venezolana",
    appliance: "Olla a presión",
    blockId: 2,
    ingredients: [
      "Falda o aguja de ternera",
      "Cebolla",
      "Pimiento",
      "Ajo",
      "Tomate triturado natural",
      "Comino",
      "Pimentón dulce",
      "Laurel",
      "AOVE",
    ],
    adaptation:
      "Sin sal añadida ni sazonadores comerciales; carne muy tierna fácil de masticar para Alaia.",
    synergy:
      "Bloque 2: hacer tanda doble y reservar 1/3 para rellenar Empanadillas (ID 26); comparte Gran Refrito.",
    freezeFormat: "Bolsas zip planas por porciones",
    freezeLabel: "ID02 Carne mechada",
    defrostMethod:
      "Nevera noche antes; sartén o cazo 6 min con un chorrito de agua.",
    needsOvernightDefrost: true,
    quickSide: "Arepas de harina P.A.N. o arroz blanco con caraotas",
  },
  {
    id: 3,
    code: "ID03",
    week: 1,
    day: "Miércoles",
    moment: "Comida",
    name: "Potaje de garbanzos con espinacas y merluza",
    origin: "Mediterránea",
    appliance: "Olla a presión",
    blockId: 3,
    ingredients: [
      "Garbanzos secos",
      "Espinacas congeladas",
      "Lomos de merluza sin espinas",
      "Cebolla",
      "Ajo",
      "Pimentón dulce",
      "Laurel",
      "AOVE",
    ],
    adaptation:
      "Merluza en lugar de bacalao salado para controlar el sodio; rico en hierro y proteína.",
    synergy:
      "Bloque 3: remojar la noche anterior a la par que las alubias blancas (ID 8).",
    freezeFormat: "Bolsas zip planas",
    freezeLabel: "ID03 Potaje merluza",
    defrostMethod: "Nevera noche antes; cazo a fuego suave 6–8 min.",
    needsOvernightDefrost: true,
    quickSide: "Huevo duro picado al servir si apetece",
  },
  {
    id: 4,
    code: "ID04",
    week: 1,
    day: "Jueves",
    moment: "Comida",
    name: "Seco de pollo ecuatoriano",
    origin: "Ecuatoriana",
    appliance: "Cazuela",
    blockId: 2,
    ingredients: [
      "Contramuslos de pollo deshuesados",
      "Cebolla",
      "Pimiento",
      "Ajo",
      "Tomate triturado",
      "Zumo de naranja natural",
      "Comino",
      "Cilantro",
      "Caldo brick bajo en sal",
    ],
    adaptation:
      "Sin alcohol (zumo de naranja en vez de cerveza) y sin sal añadida; contramuslos jugosos para Alaia.",
    synergy:
      "Bloque 2: usa 1/5 del Gran Refrito base compartido con ID 2, 9, 12 y 29.",
    freezeFormat: "Bolsas zip planas",
    freezeLabel: "ID04 Seco de pollo",
    defrostMethod: "Nevera noche antes; cazo 6–8 min removiendo.",
    needsOvernightDefrost: true,
    quickSide: "Arroz blanco y aguacate",
  },
  {
    id: 5,
    code: "ID05",
    week: 1,
    day: "Viernes",
    moment: "Comida",
    name: "Salsa boloñesa con verduras ocultas",
    origin: "Mediterránea",
    appliance: "Sartén grande",
    blockId: 3,
    ingredients: [
      "Carne picada mixta o ternera",
      "Cebolla",
      "Zanahoria",
      "Apio",
      "Calabacín",
      "Tomate triturado natural",
      "Albahaca",
      "Orégano",
      "AOVE",
    ],
    adaptation:
      "Tomate triturado natural sin azúcar ni sal; verdura muy picada ideal para Alaia.",
    synergy:
      "Bloque 3: hacer tanda doble para rellenar las Berenjenas rellenas (ID 25).",
    freezeFormat: "Bolsas zip planas",
    freezeLabel: "ID05 Boloñesa",
    defrostMethod: "Nevera noche antes o agua templada; cazo 5 min.",
    needsOvernightDefrost: true,
    quickSide: "Pasta recién cocida (espaguetis o macarrones)",
  },
  {
    id: 6,
    code: "ID06",
    week: 1,
    day: "Sábado",
    moment: "Comida",
    name: "Ternera a la jardinera",
    origin: "Mediterránea",
    appliance: "Olla a presión",
    blockId: 4,
    ingredients: [
      "Morcillo o aguja de ternera en dados",
      "Cebolla",
      "Zanahoria",
      "Guisantes congelados",
      "Tomate triturado",
      "Romero",
      "Caldo brick bajo en sal",
    ],
    adaptation:
      "Caldo de brick bajo en sal; sin vino; carne melosa que se deshace.",
    synergy:
      "Bloque 4: olla a presión en cadena tras Carrilleras (ID 11) y Asado negro (ID 13).",
    freezeFormat: "Bolsas zip planas",
    freezeLabel: "ID06 Ternera jardinera",
    defrostMethod: "Nevera noche antes; cazo 6–8 min.",
    needsOvernightDefrost: true,
    quickSide: "Arroz blanco o patatas gajo en Ninja",
  },
  {
    id: 7,
    code: "ID07",
    week: 1,
    day: "Domingo",
    moment: "Comida",
    name: "Albóndigas en salsa de tomate",
    origin: "Mediterránea",
    appliance: "Ninja FlexDrawer + Olla",
    blockId: 3,
    ingredients: [
      "Carne picada mixta",
      "Huevo",
      "Avena o pan rallado sin sal",
      "Ajo en polvo",
      "Perejil",
      "Tomate triturado",
      "Zanahoria",
      "Caldo brick bajo en sal",
    ],
    adaptation:
      "Doradas en Ninja sin fritura; tamaño bocado para Alaia; sin sal añadida.",
    synergy:
      "Bloque 3: comparte compra de carne picada con ID 5 y uso de Ninja con ID 25.",
    freezeFormat: "Bolsas zip planas con salsa",
    freezeLabel: "ID07 Albóndigas",
    defrostMethod: "Nevera noche antes; cazo 6–8 min a fuego suave.",
    needsOvernightDefrost: true,
    quickSide: "Arroz blanco o puré de patata rápido",
  },
  {
    id: 8,
    code: "ID08",
    week: 2,
    day: "Lunes",
    moment: "Comida",
    name: "Alubias blancas con verduras y pollo",
    origin: "Mediterránea",
    appliance: "Olla a presión",
    blockId: 3,
    ingredients: [
      "Alubias blancas secas",
      "Contramuslos de pollo",
      "Puerro",
      "Zanahoria",
      "Pimiento",
      "Laurel",
      "AOVE",
    ],
    adaptation:
      "Sin embutidos salados; guiso ligero y suave apto para lactancia y 2 años.",
    synergy:
      "Bloque 3: remojar la noche anterior a la par que los garbanzos (ID 3).",
    freezeFormat: "Bolsas zip planas",
    freezeLabel: "ID08 Alubias pollo",
    defrostMethod: "Nevera noche antes; cazo 6–8 min.",
    needsOvernightDefrost: true,
    quickSide: "Pan integral o ensalada verde",
  },
  {
    id: 9,
    code: "ID09",
    week: 2,
    day: "Martes",
    moment: "Comida",
    name: "Caraotas negras",
    origin: "Venezolana",
    appliance: "Olla a presión",
    blockId: 2,
    ingredients: [
      "Alubia negra seca",
      "Cebolla",
      "Pimiento",
      "Ajo",
      "Comino",
      "Cilantro",
      "Pizca de panela",
      "Laurel",
      "AOVE",
    ],
    adaptation:
      "Sin sal añadida y con toque mínimo de panela; gran aporte de hierro y fibra.",
    synergy:
      "Bloque 2: usa 1/5 del Gran Refrito base; ideal para combinar con Carne mechada (ID 2).",
    freezeFormat: "Bolsas zip planas",
    freezeLabel: "ID09 Caraotas negras",
    defrostMethod: "Nevera noche antes; cazo 6–8 min.",
    needsOvernightDefrost: true,
    quickSide: "Arroz blanco y queso fresco sin sal",
  },
  {
    id: 10,
    code: "ID10",
    week: 2,
    day: "Miércoles",
    moment: "Comida",
    name: "Pollo al chilindrón suave",
    origin: "Mediterránea",
    appliance: "Cazuela",
    blockId: 4,
    ingredients: [
      "Contramuslos de pollo deshuesados",
      "Pimiento rojo y verde",
      "Cebolla",
      "Ajo",
      "Tomate triturado natural",
      "Pimentón dulce",
      "Caldo brick bajo en sal",
      "AOVE",
    ],
    adaptation:
      "Sin jamón salado ni vino; salsa de pimientos y tomate suave apta para toda la familia.",
    synergy:
      "Bloque 4: cocinar en cazuela en paralelo mientras funciona la olla a presión (ID 11 y 13).",
    freezeFormat: "Bolsas zip planas",
    freezeLabel: "ID10 Pollo chilindrón",
    defrostMethod: "Nevera noche antes; cazo 6–8 min.",
    needsOvernightDefrost: true,
    quickSide: "Arroz blanco o patatas en Ninja",
  },
  {
    id: 11,
    code: "ID11",
    week: 2,
    day: "Jueves",
    moment: "Comida",
    name: "Carrilleras de cerdo en salsa de verduras",
    origin: "Mediterránea",
    appliance: "Olla a presión",
    blockId: 4,
    ingredients: [
      "Carrilleras de cerdo",
      "Cebolla",
      "Puerro",
      "Zanahoria",
      "Manzana",
      "Ciruelas pasas opcionales",
      "Tomillo",
      "Laurel",
      "Caldo brick bajo en sal",
    ],
    adaptation:
      "Sin vino ni sal añadida; la manzana da dulzor natural y la carne queda ultra blanda para Alaia.",
    synergy:
      "Bloque 4: olla a presión turno 1 usando el mismo caldo de brick que ID 6, 10, 13 y 14.",
    freezeFormat: "Bolsas zip planas",
    freezeLabel: "ID11 Carrilleras",
    defrostMethod: "Nevera noche antes; cazo 8 min a fuego suave.",
    needsOvernightDefrost: true,
    quickSide: "Patatas gajo o puré de boniato en Ninja",
  },
  {
    id: 12,
    code: "ID12",
    week: 2,
    day: "Viernes",
    moment: "Comida",
    name: "Menestra de lentejas ecuatoriana",
    origin: "Ecuatoriana",
    appliance: "Olla normal",
    blockId: 2,
    ingredients: [
      "Lenteja pardina",
      "Cebolla",
      "Pimiento",
      "Ajo",
      "Tomate triturado",
      "Comino",
      "Cilantro",
      "AOVE",
    ],
    adaptation:
      "Sin sal añadida ni refrito graso; textura cremosa muy fácil de comer con cuchara.",
    synergy:
      "Bloque 2: usa 1/5 del Gran Refrito base; se cocina en fuego normal mientras va la olla a presión.",
    freezeFormat: "Bolsas zip planas",
    freezeLabel: "ID12 Menestra lentejas",
    defrostMethod:
      "Nevera noche antes; cazo 6 min con un poco de agua si espesa.",
    needsOvernightDefrost: true,
    quickSide: "Arroz blanco y filete rápido a la plancha",
  },
  {
    id: 13,
    code: "ID13",
    week: 2,
    day: "Sábado",
    moment: "Comida",
    name: "Asado negro sin alcohol",
    origin: "Venezolana",
    appliance: "Olla a presión",
    blockId: 4,
    ingredients: [
      "Redondo de ternera",
      "Panela",
      "Cebolla",
      "Ajo",
      "Tomate triturado",
      "Clavo de olor",
      "Comino",
      "Caldo brick bajo en sal",
      "AOVE",
    ],
    adaptation:
      "Sin vino ni salsa inglesa (alta en sodio); fileteado fino en su salsa para Alaia.",
    synergy: "Bloque 4: olla a presión turno 2 tras Carrilleras (ID 11).",
    freezeFormat: "Bolsa zip plana (fileteado con salsa)",
    freezeLabel: "ID13 Asado negro",
    defrostMethod: "Nevera noche antes; cazo 8 min a fuego muy suave.",
    needsOvernightDefrost: true,
    quickSide: "Arroz blanco y plátano maduro en Ninja",
  },
  {
    id: 14,
    code: "ID14",
    week: 2,
    day: "Domingo",
    moment: "Comida",
    name: "Pollo en pepitoria con champiñones",
    origin: "Mediterránea",
    appliance: "Cazuela",
    blockId: 4,
    ingredients: [
      "Contramuslos de pollo deshuesados",
      "Champiñones laminados",
      "Cebolla",
      "Ajo",
      "Almendra cruda sin sal",
      "Cúrcuma",
      "Caldo brick bajo en sal",
    ],
    adaptation:
      "Sin vino ni sal; almendra natural sin sal triturada para espesar y aportar grasas saludables.",
    synergy:
      "Bloque 4: cocinar en cazuela en paralelo con Pollo al chilindrón (ID 10).",
    freezeFormat: "Bolsas zip planas",
    freezeLabel: "ID14 Pollo pepitoria",
    defrostMethod: "Nevera noche antes; cazo 6–8 min.",
    needsOvernightDefrost: true,
    quickSide: "Arroz basmati o patata cocida",
  },
  {
    id: 15,
    code: "ID15",
    week: 1,
    day: "Lunes",
    moment: "Cena",
    name: "Crema de calabaza y lenteja roja",
    origin: "Mediterránea",
    appliance: "Olla normal",
    blockId: 1,
    ingredients: [
      "Calabaza",
      "Zanahoria",
      "Cebolla",
      "Puerro",
      "Lenteja roja",
      "Nuez moscada",
      "AOVE",
    ],
    adaptation:
      "Lenteja roja en vez de patata (no se corta al congelar y suma proteína y hierro).",
    synergy:
      "Bloque 1: triturar justo después de la Crema de calabacín (ID 22) para lavar la batidora una vez.",
    freezeFormat: "Bolsas zip planas",
    freezeLabel: "ID15 Crema calabaza",
    defrostMethod: "Nevera noche antes; cazo 5 min removiendo.",
    needsOvernightDefrost: true,
    quickSide: "Picatostes sin sal o tortilla francesa",
  },
  {
    id: 16,
    code: "ID16",
    week: 1,
    day: "Martes",
    moment: "Cena",
    name: "Nuggets caseros de pollo y brócoli",
    origin: "Mediterránea",
    appliance: "Picadora + Ninja FlexDrawer",
    blockId: 4,
    ingredients: [
      "Pechuga de pollo",
      "Brócoli cocido",
      "Huevo",
      "Mozzarella rallada suave",
      "Ajo en polvo",
      "Corn Flakes 0% azúcar",
    ],
    adaptation:
      "Sin sal añadida ni rebozados ultraprocesados; formato ideal para las manos de Alaia.",
    synergy:
      "Bloque 4: misma sesión de picadora y bandeja de congelación que Hamburguesas de ternera (ID 23).",
    freezeFormat: "En crudo en bandeja → bolsa zip",
    freezeLabel: "ID16 Nuggets (190°C 12m)",
    defrostMethod:
      "Directo congelado a Ninja 190 °C 12 min con spray de aceite.",
    needsOvernightDefrost: false,
    quickSide: "Bastones de zanahoria o calabacín en Zona 2",
  },
  {
    id: 17,
    code: "ID17",
    week: 1,
    day: "Miércoles",
    moment: "Cena",
    name: "Salmón o merluza marinados al limón y eneldo",
    origin: "Mediterránea",
    appliance: "Ninja FlexDrawer",
    blockId: 4,
    ingredients: [
      "Lomos de salmón fresco o merluza sin espinas",
      "Limón",
      "AOVE",
      "Ajo en polvo",
      "Eneldo",
    ],
    adaptation:
      "Sin salsa de soja; rico en omega-3 excelente para lactancia y desarrollo de Alaia.",
    synergy: "Bloque 4: se prepara en 5 min en crudo al inicio de la sesión.",
    freezeFormat: "En crudo en bolsa zip con marinado",
    freezeLabel: "ID17 Pescado (190°C 10m)",
    defrostMethod:
      "Nevera noche antes (se marina al descongelar); Ninja 190 °C 9–11 min.",
    needsOvernightDefrost: true,
    quickSide: "Arroz blanco o brócoli en Zona 2",
  },
  {
    id: 18,
    code: "ID18",
    week: 1,
    day: "Jueves",
    moment: "Cena",
    name: "Caldo de pollo casero concentrado con fideos",
    origin: "Mediterránea",
    appliance: "Olla a presión",
    blockId: 1,
    ingredients: [
      "Preparado para caldo de pollo",
      "Contramuslos de pollo",
      "Zanahoria",
      "Puerro",
      "Apio",
      "Cebolla",
      "Laurel",
    ],
    adaptation:
      "Sin pastillas de caldo ni sal; cena reconfortante e hidratante para postparto.",
    synergy:
      "Bloque 1 (Receta madre): cocer 1,3 kg de contramuslos aquí para sacar carne para ID 18, 24 y 30.",
    freezeFormat: "Caldo en bolsas zip planas y carne/zanahoria aparte",
    freezeLabel: "ID18 Caldo pollo",
    defrostMethod:
      "Descongelar caldo; hervir con fideos finos 4 min y añadir pollo.",
    needsOvernightDefrost: true,
    quickSide: "Solo añadir fideos cabellín o arroz",
  },
  {
    id: 19,
    code: "ID19",
    week: 1,
    day: "Viernes",
    moment: "Cena",
    name: "Bolones de plátano verde con queso fresco",
    origin: "Ecuatoriana",
    appliance: "Olla + Ninja FlexDrawer",
    blockId: 2,
    ingredients: [
      "Plátano macho verde",
      "Queso fresco de Burgos 0% sal añadida",
      "AOVE",
    ],
    adaptation:
      "Queso 0% sal añadida y cocinados en freidora de aire en vez de fritos.",
    synergy: "Bloque 2: hervir plátanos mientras se pica el Gran Refrito.",
    freezeFormat: "Formados en bandeja → bolsa zip",
    freezeLabel: "ID19 Bolones (190°C 14m)",
    defrostMethod:
      "Directo congelado a Ninja 190 °C 14 min con spray de aceite.",
    needsOvernightDefrost: false,
    quickSide: "Huevo a la plancha o fruta fresca",
  },
  {
    id: 20,
    code: "ID20",
    week: 1,
    day: "Sábado",
    moment: "Cena",
    name: "Relleno de fajitas de pollo y pimientos",
    origin: "Mediterránea",
    appliance: "Sartén o Ninja",
    blockId: 2,
    ingredients: [
      "Pechuga de pollo en tiras",
      "Pimiento tricolor",
      "Cebolla",
      "Comino",
      "Pimentón dulce",
      "Orégano",
      "Limón",
      "AOVE",
    ],
    adaptation: "Sin sobres de sazonador (altos en sodio) y sin picante.",
    synergy:
      "Bloque 2: cortar pimiento y cebolla en tiras a la vez que la picada del Gran Refrito.",
    freezeFormat: "Bolsa zip plana",
    freezeLabel: "ID20 Fajitas pollo",
    defrostMethod: "Nevera noche antes; sartén 5 min.",
    needsOvernightDefrost: true,
    quickSide: "Tortillas de trigo y aguacate",
  },
  {
    id: 21,
    code: "ID21",
    week: 1,
    day: "Domingo",
    moment: "Cena",
    name: "Lasaña de espinacas y ricotta",
    origin: "Mediterránea",
    appliance: "Sartén + Ninja FlexDrawer",
    blockId: 1,
    ingredients: [
      "Placas de lasaña",
      "Espinacas frescas",
      "Ricotta",
      "Cebolla",
      "Tomate triturado natural",
      "Mozzarella fresca",
      "Leche",
      "Harina",
      "AOVE",
      "Nuez moscada",
    ],
    adaptation:
      "Ricotta y mozzarella fresca (muy bajas en sodio) y bechamel ligera sin sal.",
    synergy:
      "Bloque 1: comparte Gran Bechamel y sofrito de cebolla con Canelones (ID 30) y Croquetas (ID 28).",
    freezeFormat: "Bandeja aluminio tapada (tamaño MegaZone Ninja)",
    freezeLabel: "ID21 Lasaña (180°C 20m)",
    defrostMethod:
      "Nevera noche antes; Ninja 180 °C 20 min tapado y 5 min destapado.",
    needsOvernightDefrost: true,
    quickSide: "Ensalada verde sencilla",
  },
  {
    id: 22,
    code: "ID22",
    week: 2,
    day: "Lunes",
    moment: "Cena",
    name: "Crema de calabacín y coliflor",
    origin: "Mediterránea",
    appliance: "Olla normal",
    blockId: 1,
    ingredients: [
      "Calabacín",
      "Coliflor",
      "Puerro",
      "Pimienta blanca",
      "AOVE",
      "Queso fresco batido 0% (solo al servir)",
    ],
    adaptation:
      "Coliflor en vez de patata y quesitos procesados; textura suave que no se corta al congelar.",
    synergy:
      "Bloque 1: cocer y triturar en paralelo con Crema de calabaza (ID 15).",
    freezeFormat: "Bolsas zip planas (añadir queso al servir)",
    freezeLabel: "ID22 Crema calabacín",
    defrostMethod:
      "Nevera noche antes; cazo 5 min y añadir queso fresco batido al servir.",
    needsOvernightDefrost: true,
    quickSide: "Pan tostado o huevo cocido",
  },
  {
    id: 23,
    code: "ID23",
    week: 2,
    day: "Martes",
    moment: "Cena",
    name: "Hamburguesas caseras de ternera",
    origin: "Mediterránea",
    appliance: "Ninja FlexDrawer",
    blockId: 4,
    ingredients: [
      "Carne picada de ternera 100%",
      "Ajo en polvo",
      "Perejil fresco",
      "Pimienta negra",
      "AOVE",
    ],
    adaptation:
      "Carne 100% ternera sin sal ni aditivos; formato normal para adultos y versión pequeña o cortada para Alaia.",
    synergy:
      "Bloque 4: misma bandeja de congelación en crudo que Nuggets (ID 16).",
    freezeFormat: "En crudo separadas con papel de horno → bolsa zip",
    freezeLabel: "ID23 Hamburguesas (190°C 10-12m)",
    defrostMethod:
      "Directo congelado a Ninja 190 °C 10–12 min girando a mitad.",
    needsOvernightDefrost: false,
    quickSide: "Pan de hamburguesa o patatas gajo en Zona 2",
  },
  {
    id: 24,
    code: "ID24",
    week: 2,
    day: "Miércoles",
    moment: "Cena",
    name: "Pollo mechado base (Reina Pepiada)",
    origin: "Venezolana",
    appliance: "Olla a presión",
    blockId: 1,
    ingredients: [
      "Contramuslos de pollo cocidos y desmenuzados",
      "Al servir: aguacate y yogur natural o mayonesa",
    ],
    adaptation:
      "Pollo cocido sin sal; al servir se mezcla con aguacate (grasas buenas para lactancia y Alaia).",
    synergy:
      "Bloque 1: sale directamente del Caldo madre (ID 18) sin cocinar nada aparte.",
    freezeFormat: "Bolsa zip plana",
    freezeLabel: "ID24 Pollo mechado",
    defrostMethod:
      "Nevera noche antes; mezclar en frío con aguacate chafado y yogur/mayonesa.",
    needsOvernightDefrost: true,
    quickSide: "Arepas recién hechas en sartén",
  },
  {
    id: 25,
    code: "ID25",
    week: 2,
    day: "Jueves",
    moment: "Cena",
    name: "Berenjenas rellenas de carne y mozzarella",
    origin: "Mediterránea",
    appliance: "Ninja FlexDrawer",
    blockId: 3,
    ingredients: [
      "Berenjenas",
      "Salsa boloñesa (segunda mitad de ID 5)",
      "Mozzarella fresca",
      "Orégano",
      "AOVE",
    ],
    adaptation:
      "Sin sal añadida y gratinadas con mozzarella fresca baja en sodio; textura muy tierna para Alaia.",
    synergy:
      "Bloque 3: usa la segunda mitad de la Salsa boloñesa (ID 5) sin hacer relleno extra.",
    freezeFormat: "Bandeja aluminio tapada (para Ninja)",
    freezeLabel: "ID25 Berenjenas (180°C 18-20m)",
    defrostMethod:
      "Nevera noche antes; Ninja 180 °C 18–20 min hasta gratinar.",
    needsOvernightDefrost: true,
    quickSide: "Ensalada de tomate cherry",
  },
  {
    id: 26,
    code: "ID26",
    week: 2,
    day: "Viernes",
    moment: "Cena",
    name: "Empanadillas caseras de carne mechada y atún",
    origin: "Mediterránea / Venezolana",
    appliance: "Ninja FlexDrawer",
    blockId: 2,
    ingredients: [
      "Obleas de empanadillas",
      "Carne mechada (de ID 2)",
      "Atún claro al natural bajo en sal",
      "Tomate triturado natural",
      "Orégano",
    ],
    adaptation: "Horneadas en Ninja sin fritura; atún bajo en sal.",
    synergy:
      "Bloque 2: aprovecha 1/3 de la Carne mechada (ID 2) como relleno instantáneo.",
    freezeFormat: "En crudo en bandeja → bolsa zip",
    freezeLabel: "ID26 Empanadillas (190°C 12m)",
    defrostMethod:
      "Directo congelado a Ninja 190 °C 12 min con spray de aceite.",
    needsOvernightDefrost: false,
    quickSide: "Ensalada verde o crema de verduras",
  },
  {
    id: 27,
    code: "ID27",
    week: 2,
    day: "Sábado",
    moment: "Cena",
    name: "San Jacobos caseros de pavo y mozzarella",
    origin: "Mediterránea",
    appliance: "Ninja FlexDrawer",
    blockId: 3,
    ingredients: [
      "Pechuga de pavo en lonchas reducida en sal",
      "Mozzarella fresca bien escurrida",
      "Huevo",
      "Pan rallado bajo en sal",
      "Spray de aceite",
    ],
    adaptation:
      "Pavo reducido en sal y mozzarella fresca; hechos en Ninja sin aceite de fritura; muy fáciles de comer para Alaia.",
    synergy:
      "Bloque 3: montaje rápido en paralelo mientras cuecen las legumbres y la boloñesa.",
    freezeFormat: "En crudo empanados en bandeja → bolsa zip",
    freezeLabel: "ID27 San Jacobos (190°C 12m)",
    defrostMethod:
      "Directo congelado a Ninja 190 °C 12 min con spray de aceite.",
    needsOvernightDefrost: false,
    quickSide: "Patatas gajo o brócoli en Zona 2",
  },
  {
    id: 28,
    code: "ID28",
    week: 2,
    day: "Domingo",
    moment: "Cena",
    name: "Croquetas caseras de jamón",
    origin: "Mediterránea",
    appliance: "Olla + Ninja FlexDrawer",
    blockId: 1,
    ingredients: [
      "Jamón cocido extra bajo en sal (o jamón serrano picado fino)",
      "Leche",
      "Harina",
      "AOVE",
      "Nuez moscada",
      "Huevo",
      "Pan rallado bajo en sal",
    ],
    adaptation:
      "Bechamel sin sal añadida; jamón cocido extra bajo en sal (o poca cantidad de serrano) y cocinadas en Ninja.",
    synergy:
      "Bloque 1: salen de la misma Gran Bechamel que Lasaña (ID 21) y Canelones (ID 30).",
    freezeFormat: "En crudo rebozadas en bandeja → bolsa zip",
    freezeLabel: "ID28 Croquetas jamón (200°C 12m)",
    defrostMethod:
      "Directo congelado a Ninja 200 °C 12 min con spray de aceite.",
    needsOvernightDefrost: false,
    quickSide: "Ensalada o crema de calabacín",
  },
  {
    id: 29,
    code: "ID29",
    week: "Comodín",
    day: "Flexible",
    moment: "Comida",
    name: "Estofado de carne ecuatoriano",
    origin: "Ecuatoriana",
    appliance: "Olla a presión",
    blockId: 2,
    ingredients: [
      "Ternera en dados para guisar",
      "Cebolla",
      "Pimiento",
      "Ajo",
      "Tomate triturado",
      "Zanahoria",
      "Guisantes congelados",
      "Comino",
      "Cilantro",
      "Caldo brick bajo en sal",
    ],
    adaptation:
      "Sin patata para congelar bien y sin sal añadida; alto en hierro.",
    synergy:
      "Bloque 2: usa el último 1/5 del Gran Refrito base en olla a presión turno 3.",
    freezeFormat: "Bolsas zip planas",
    freezeLabel: "ID29 Estofado carne",
    defrostMethod: "Nevera noche antes; cazo 6–8 min.",
    needsOvernightDefrost: true,
    quickSide: "Arroz blanco",
  },
  {
    id: 30,
    code: "ID30",
    week: "Comodín",
    day: "Flexible",
    moment: "Cena",
    name: "Canelones de pollo y verduras",
    origin: "Mediterránea",
    appliance: "Sartén + Ninja FlexDrawer",
    blockId: 1,
    ingredients: [
      "Placas de canelones",
      "Pollo desmenuzado (de ID 18)",
      "Cebolla",
      "Calabacín",
      "Zanahoria",
      "Bechamel ligera",
      "Mozzarella fresca",
    ],
    adaptation:
      "Bechamel ligera sin sal y mozzarella fresca; muy jugosos para Alaia.",
    synergy:
      "Bloque 1: aprovecha pollo del Caldo madre (ID 18) y la Gran Bechamel de ID 21 y 28.",
    freezeFormat: "Bandeja aluminio tapada (tamaño MegaZone Ninja)",
    freezeLabel: "ID30 Canelones (180°C 20m)",
    defrostMethod:
      "Nevera noche antes; Ninja 180 °C 20 min tapado y 5 min destapado.",
    needsOvernightDefrost: true,
    quickSide: "Ensalada verde sencilla",
  },
];

export const dishes: Dish[] = rawDishes.map((dish) => ({
  ...dish,
  image: getDishImagePath(dish.id),
}));

export const batchBlocks: BatchBlock[] = [
  {
    id: 1,
    title: "Bloque 1 · Motor de pollo, cremas y bechamel",
    shortTitle: "Pollo, cremas y bechamel",
    duration: "2 h 30 min",
    durationMinutes: 150,
    synergySummary:
      "1 olla de caldo madre (1,3 kg contramuslos para ID 18, 24 y 30) + 1 tanda de bechamel ligera sin sal (Lasaña, Canelones y Croquetas de jamón) + 1 pasada de batidora.",
    dishIds: [18, 24, 28, 30, 21, 15, 22],
    phases: [
      {
        id: "b1-prep",
        title: "Preparación previa",
        timeRange: "Minutos 0 a 15",
        steps: [
          {
            id: "b1-s1",
            title: "Corte de verduras y jamón",
            dishIds: [15, 18, 21, 22, 28, 30],
            instruction:
              "Pica en trozos grandes 1 calabaza, 6 zanahorias, 3 puerros, 2 ramas de apio, 1 coliflor pequeña y 2 calabacines. Pica fino 2 cebollas, 1 calabacín, 2 zanahorias y 250–300 g de jamón cocido extra bajo en sal (para las croquetas ID 28).",
            timerMinutes: 15,
          },
        ],
      },
      {
        id: "b1-f1",
        title: "Fase 1 · Olla a presión y cremas",
        timeRange: "Minutos 15 a 60",
        steps: [
          {
            id: "b1-s2",
            title: "Caldo madre + Pollo base",
            appliance: "Olla a presión",
            dishIds: [18, 24, 30],
            instruction:
              "Mete el preparado de caldo, 1,3 kg de contramuslos deshuesados, 2 zanahorias enteras, 1 puerro, el apio, 1/2 cebolla y 1 hoja de laurel. Cubre con agua sin sal, cierra y cocina 25 min desde que suba la válvula.",
            timerMinutes: 25,
          },
          {
            id: "b1-s3",
            title: "Crema de calabaza y lenteja roja",
            appliance: "Olla grande",
            dishIds: [15],
            instruction:
              "Sofríe 1/2 cebolla y 1 puerro en AOVE. Añade la calabaza, 4 zanahorias y 150 g de lenteja roja lavada. Cubre con agua, pizca de nuez moscada y cuece 25 min tapado.",
            timerMinutes: 25,
          },
          {
            id: "b1-s4",
            title: "Crema de calabacín y coliflor",
            appliance: "Olla normal",
            dishIds: [22],
            instruction:
              "Rehoga 1 puerro en AOVE, añade 2 calabacines y la coliflor. Cubre justo con agua, pimienta blanca y cuece 20 min.",
            timerMinutes: 20,
          },
          {
            id: "b1-s5",
            title: "Sofrito para lasaña y canelones",
            appliance: "Sartén grande",
            dishIds: [21, 30],
            instruction:
              "Pocha las 2 cebollas picadas finas. Saca un tercio a un bol y mézclalo con las espinacas frescas salteadas 2 min, la tarrina de ricotta y pimienta (relleno Lasaña ID 21). Al resto de cebolla en la sartén, añade el calabacín y la zanahoria picados finos y pocha 10 min (base Canelones ID 30).",
            timerMinutes: 12,
          },
        ],
      },
      {
        id: "b1-f2",
        title: "Fase 2 · Triturar, desmenuzar y Gran Bechamel",
        timeRange: "Minutos 60 a 110",
        steps: [
          {
            id: "b1-s6",
            title: "Tritura las dos cremas seguidas",
            appliance: "Batidora",
            dishIds: [22, 15],
            instruction:
              "Pasa la batidora primero por la crema de calabacín/coliflor y luego por la de calabaza/lenteja roja para lavar el brazo una sola vez. Deja templar.",
          },
          {
            id: "b1-s7",
            title: "Despresuriza el caldo y reparte el pollo en 3 montones",
            appliance: "Olla a presión",
            dishIds: [18, 24, 30],
            instruction:
              "Cuela el caldo a una jarra, desecha carcasas y desmenuza los contramuslos: Montón A (~350 g) + 2 zanahorias cocidas (para ID 18); Montón B (~500 g) al natural (para ID 24); Montón C (~450 g) a la sartén de verduras (para ID 30).",
          },
          {
            id: "b1-s8",
            title: "Gran Bechamel ligera sin sal y masa de croquetas de jamón",
            appliance: "Olla limpia",
            dishIds: [21, 28, 30],
            instruction:
              "Cocina 100 ml de AOVE con 100 g de harina 2 min. Añade 1,5 L de leche templada poco a poco con varillas y nuez moscada (~10 min). Reparte en caliente: 3 cucharones al relleno de Canelones (ID 30); reserva ~700 ml para napar Lasaña y Canelones; al resto (~450 ml) añade 2 cucharadas de harina disueltas en leche fría + 250–300 g de jamón cocido extra bajo en sal picado fino y remueve 8–10 min hasta que espese y se despegue (masa Croquetas ID 28). Pasa a una fuente con film a piel y enfría en nevera.",
            timerMinutes: 10,
          },
        ],
      },
      {
        id: "b1-f3",
        title: "Fase 3 · Montaje y empaquetado",
        timeRange: "Minutos 110 a 150",
        steps: [
          {
            id: "b1-s9",
            title: "Monta las bandejas de aluminio para Ninja",
            appliance: "Bandejas MegaZone",
            dishIds: [21, 30],
            instruction:
              "Hidrata las placas. Monta la Lasaña (ID 21) con base fina de tomate triturado natural, capas de espinacas/ricotta, bechamel ligera y mozzarella fresca. Enrolla los Canelones (ID 30) con el pollo y verduras, napa con la bechamel restante y mozzarella fresca. Tapa ambas bandejas con papel de aluminio.",
          },
          {
            id: "b1-s10",
            title: "Envasa en bolsas zip planas y etiqueta",
            dishIds: [18, 24, 15, 22],
            instruction:
              "Envasa el caldo colado (ID 18 en 2–3 bolsas) + bolsa aparte con Montón A y zanahorias; Montón B (ID 24); las dos cremas (ID 15 y ID 22 — añade el queso fresco batido del ID 22 solo al servir).",
          },
          {
            id: "b1-s11",
            title: "Croquetas de jamón (al día siguiente o tras 4 h de frío)",
            appliance: "Bandeja de congelación",
            dishIds: [28],
            instruction:
              "Cuando la masa esté bien fría (mínimo 4 h), forma las croquetas, pásalas por huevo batido y pan rallado bajo en sal, congélalas separadas en bandeja y guárdalas en bolsa zip.",
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Bloque 2 · Refrito latino en cadena",
    shortTitle: "Refrito latino en cadena",
    duration: "2 h 45 min",
    durationMinutes: 165,
    synergySummary:
      "1 gran refrito base (cebolla, pimiento, ajo, tomate, comino, cilantro) repartido en 5 guisos + tanda doble de carne mechada para empanadillas.",
    dishIds: [2, 9, 4, 29, 12, 26, 19, 20],
    nightBefore: {
      id: "b2-night",
      text: "Noche anterior: pon en remojo 500 g de caraotas negras (alubia negra) en abundante agua fría.",
    },
    phases: [
      {
        id: "b2-prep",
        title: "Preparación previa",
        timeRange: "Minutos 0 a 20",
        steps: [
          {
            id: "b2-s1",
            title: "Gran picada (o bolsas congeladas)",
            dishIds: [2, 4, 9, 12, 20, 29],
            instruction:
              "Pica 5 cebollas, 4 pimientos (rojo/verde/amarillo) y 8 dientes de ajo. Corta aparte 2 pimientos y 1 cebolla en tiras para las fajitas. Pica 2 manojos de cilantro fresco y 3 zanahorias en rodajas. Exprime 2 naranjas.",
            timerMinutes: 15,
          },
          {
            id: "b2-s2",
            title: "Pon a hervir los plátanos macho",
            appliance: "Olla normal",
            dishIds: [19],
            instruction:
              "Pela y trocea 3–4 plátanos macho verdes en rodajas gruesas y cuécelos en agua sin sal 20–25 min hasta que estén muy tiernos al pincharlos.",
            timerMinutes: 22,
          },
        ],
      },
      {
        id: "b2-f1",
        title: "Fase 1 · El Gran Refrito + primeras ollas",
        timeRange: "Minutos 20 a 80",
        steps: [
          {
            id: "b2-s3",
            title: "Gran Refrito base (dividir en 5 partes)",
            appliance: "Sartén muy grande",
            dishIds: [2, 4, 9, 12, 29],
            instruction:
              "Pocha a fuego medio 15 min toda la cebolla, pimiento y ajo picados con AOVE, 2 cucharadas de comino molido y 1,5 cucharadas de pimentón dulce. Añade 1 bote grande (800 g) de tomate triturado natural y cocina 10 min más. Reparte en 5 partes.",
            timerMinutes: 25,
          },
          {
            id: "b2-s4",
            title: "Carne mechada — tanda doble (turno 1)",
            appliance: "Olla a presión",
            dishIds: [2, 26],
            instruction:
              "Mete los 1,2 kg de falda/aguja de ternera en 3–4 trozos grandes con 1/2 cebolla, 2 dientes de ajo, laurel y agua que cubra justo. Cierra y cocina 40 min desde que suba la válvula.",
            timerMinutes: 40,
          },
          {
            id: "b2-s5",
            title: "Menestra de lentejas ecuatoriana",
            appliance: "Olla normal",
            dishIds: [12],
            instruction:
              "Mientras va la olla a presión, pon 350 g de lenteja pardina lavada, 1/5 del Gran Refrito, 1 cucharadita extra de comino y agua (3 dedos por encima). Cuece tapado a fuego medio 35–40 min hasta que espese cremosa; añade cilantro al apagar.",
            timerMinutes: 35,
          },
          {
            id: "b2-s6",
            title: "Bolones de plátano verde",
            appliance: "Bol + bandeja",
            dishIds: [19],
            instruction:
              "Escurre los plátanos cocidos (guarda un chorrito de su agua), májalos en caliente con 1 cucharada de AOVE y el queso fresco de Burgos 0% sal desmenuzado. Forma bolas compactas (haz la mitad mini para Alaia) y congela en bandeja con papel de horno.",
          },
          {
            id: "b2-s7",
            title: "Relleno de fajitas de pollo",
            appliance: "Sartén o Ninja",
            dishIds: [20],
            instruction:
              "Saltea las tiras de pimiento y cebolla con AOVE 6 min, añade los 500 g de pechuga de pollo en tiras, comino, pimentón, orégano y un chorrito de limón. Cocina 6–8 min y deja templar.",
            timerMinutes: 14,
          },
        ],
      },
      {
        id: "b2-f2",
        title: "Fase 2 · Desmechar, caraotas, seco y estofado",
        timeRange: "Minutos 80 a 140",
        steps: [
          {
            id: "b2-s8",
            title: "Termina la Carne mechada (reserva 1/3 para empanadillas)",
            appliance: "Sartén amplia",
            dishIds: [2, 26],
            instruction:
              "Despresuriza la olla, saca la carne (guarda 1 taza del caldo) y desméchala. Mézclala en una sartén amplia con 1/5 del Gran Refrito y un poco del caldo reservado; cocina 10 min. Reserva 1/3 aparte para las empanadillas (ID 26).",
            timerMinutes: 10,
          },
          {
            id: "b2-s9",
            title: "Caraotas negras (turno 2)",
            appliance: "Olla a presión",
            dishIds: [9],
            instruction:
              "En la olla a presión enjuagada, echa las caraotas escurridas, 1/5 del Gran Refrito, 1 cucharadita de panela, 1 hoja de laurel y agua (3 dedos por encima). Cocina 30 min desde que suba la válvula. Al abrir, machaca dos cucharones contra la pared para espesar y añade cilantro.",
            timerMinutes: 30,
          },
          {
            id: "b2-s10",
            title: "Seco de pollo ecuatoriano",
            appliance: "Cazuela amplia",
            dishIds: [4],
            instruction:
              "Mientras cuecen las caraotas, dora 800 g de contramuslos deshuesados con AOVE. Añade 1/5 del Gran Refrito, el zumo de las 2 naranjas, 200 ml de caldo bajo en sal y 1/2 taza de cilantro picado. Tapa y guisa 25–30 min a fuego suave.",
            timerMinutes: 25,
          },
          {
            id: "b2-s11",
            title: "Estofado de carne ecuatoriano (turno 3)",
            appliance: "Olla a presión",
            dishIds: [29],
            instruction:
              "En cuanto salgan las caraotas, sella los 600 g de ternera en dados en la olla, añade el último 1/5 del Gran Refrito, las 3 zanahorias en rodajas, 150 g de guisantes congelados y 250 ml de caldo bajo en sal. Cierra y cocina 22 min (sin patata). Añade cilantro al abrir.",
            timerMinutes: 22,
          },
        ],
      },
      {
        id: "b2-f3",
        title: "Fase 3 · Empanadillas y envasado",
        timeRange: "Minutos 140 a 165",
        steps: [
          {
            id: "b2-s12",
            title: "Monta las Empanadillas (carne y atún)",
            appliance: "Encimera + bandeja",
            dishIds: [26],
            instruction:
              "Usa las 2 cajas de obleas. Rellena la mitad con la carne mechada reservada y la otra mitad con 3 latas de atún al natural escurrido mezclado con 4 cucharadas de tomate triturado natural y orégano. Cierra con tenedor, congela separadas en bandeja (1 h) y pásalas a bolsa zip.",
          },
          {
            id: "b2-s13",
            title: "Envasa en plano y etiqueta",
            dishIds: [2, 4, 9, 12, 19, 20, 29],
            instruction:
              "Reparte Carne mechada (ID 2), Caraotas (ID 9), Seco de pollo (ID 4), Estofado (ID 29), Menestra (ID 12) y Relleno de fajitas (ID 20) en bolsas zip planas cuando estén templados. Pasa los Bolones (ID 19) ya firmes a su bolsa zip.",
          },
        ],
      },
    ],
  },
  {
    id: 3,
    title: "Bloque 3 · Legumbres, boloñesa doble y Ninja",
    shortTitle: "Legumbres, boloñesa y Ninja",
    duration: "2 h 30 min",
    durationMinutes: 150,
    synergySummary:
      "Remojo doble la noche anterior + boloñesa tanda doble (pasta + berenjenas rellenas) + cadena de Ninja FlexDrawer (albóndigas + berenjenas) y montaje rápido de San Jacobos.",
    dishIds: [1, 3, 8, 5, 7, 25, 27],
    nightBefore: {
      id: "b3-night",
      text: "Noche anterior: pon en remojo por separado 400 g de garbanzos y 400 g de alubias blancas en agua fría.",
    },
    phases: [
      {
        id: "b3-prep",
        title: "Preparación previa",
        timeRange: "Minutos 0 a 20",
        steps: [
          {
            id: "b3-s1",
            title: "Picado de verduras y preparación de berenjenas",
            dishIds: [1, 3, 5, 8, 25, 27],
            instruction:
              "Pica muy fino (boloñesa, lentejas y alubias): 2 cebollas, 4 zanahorias, 2 ramas de apio, 1 calabacín, 1 puerro y 1 pimiento. Corta 2 berenjenas por la mitad a lo largo, marca la pulpa en rejilla y pincela con AOVE. Escurre bien 2 bolas de mozzarella fresca en papel absorbente.",
            timerMinutes: 15,
          },
          {
            id: "b3-s2",
            title: "Prepara merluza y espinacas",
            dishIds: [3],
            instruction:
              "Descongela ligeramente 4 lomos de merluza en dados (para el potaje) y saca las espinacas congeladas (200 g).",
          },
        ],
      },
      {
        id: "b3-f1",
        title: "Fase 1 · Potaje, boloñesa doble y Ninja en cadena",
        timeRange: "Minutos 20 a 80",
        steps: [
          {
            id: "b3-s3",
            title: "Potaje de garbanzos, espinacas y merluza (turno 1)",
            appliance: "Olla a presión",
            dishIds: [3],
            instruction:
              "Sofríe 1 cebolla, 2 ajos y 1 cucharadita de pimentón dulce en la olla. Añade los garbanzos escurridos, 1 hoja de laurel y agua caliente (3 dedos por encima). Cierra y cocina 30 min. Al abrir, añade las espinacas congeladas y los dados de merluza; cocina 5 min destapado con el calor residual.",
            timerMinutes: 30,
          },
          {
            id: "b3-s4",
            title: "Salsa boloñesa con verduras ocultas — tanda doble",
            appliance: "Sartén grande",
            dishIds: [5, 25],
            instruction:
              "Pocha 1 cebolla, 2 zanahorias, el apio y 1 calabacín picados muy finos 12 min. Sube el fuego, añade 800 g de carne picada y dórala desmenuzando bien. Incorpora 1 bote grande (800 g) de tomate triturado natural, albahaca y orégano; cuece tapado 25 min a fuego suave. Reserva la mitad para rellenar las Berenjenas (ID 25).",
            timerMinutes: 25,
          },
          {
            id: "b3-s5",
            title: "Albóndigas doradas en la Ninja y salsa",
            appliance: "Ninja FlexDrawer + Olla",
            dishIds: [7],
            instruction:
              "Mezcla 500 g de carne picada con 1 huevo, 3 cucharadas de avena o pan rallado sin sal, ajo en polvo y perejil. Forma bolas tamaño bocado para Alaia, pulveriza con spray de aceite y dóralas en modo MegaZone a 200 °C durante 10 min. Mientras, pon en una olla 1 bote de tomate triturado con 200 ml de caldo bajo en sal, orégano y 1 zanahoria rallada; vuelca las albóndigas y cuece 12 min a fuego suave.",
            timerMinutes: 10,
          },
          {
            id: "b3-s6",
            title: "Asa las mitades de berenjena en la Ninja",
            appliance: "Ninja FlexDrawer",
            dishIds: [25],
            instruction:
              "En cuanto salgan las albóndigas, coloca las 4 mitades de berenjena en la Ninja y ásalas a 190 °C durante 16–18 min hasta que la pulpa esté muy tierna.",
            timerMinutes: 17,
          },
        ],
      },
      {
        id: "b3-f2",
        title: "Fase 2 · Alubias, lentejas y montaje de San Jacobos",
        timeRange: "Minutos 80 a 135",
        steps: [
          {
            id: "b3-s7",
            title: "Alubias blancas con verduras y pollo (turno 2)",
            appliance: "Olla a presión",
            dishIds: [8],
            instruction:
              "Enjuaga la olla a presión. Mete las alubias blancas escurridas, 500 g de contramuslos de pollo en trozos, 1 puerro, 2 zanahorias, 1/2 pimiento, 1 hoja de laurel y agua (3 dedos por encima). Cierra y cocina 25 min desde que suba la válvula.",
            timerMinutes: 25,
          },
          {
            id: "b3-s8",
            title: "Lentejas estofadas con verduras y pavo",
            appliance: "Olla normal",
            dishIds: [1],
            instruction:
              "Pon 400 g de lenteja pardina lavada, 500 g de pavo troceado, 1 cebolla, 2 zanahorias, 1/2 pimiento, 1 cucharadita de pimentón dulce, 1 hoja de laurel y 4 cucharadas de tomate triturado natural. Cubre con agua (sin patata) y cuece tapado 40 min a fuego medio-bajo.",
            timerMinutes: 40,
          },
          {
            id: "b3-s9",
            title: "Monta los San Jacobos caseros de pavo y mozzarella",
            appliance: "Encimera + bandeja",
            dishIds: [27],
            instruction:
              "Mientras cuecen las legumbres, coloca una loncha fina de mozzarella fresca bien escurrida entre 2 lonchas de pechuga de pavo reducida en sal. Pásalos por huevo batido y pan rallado bajo en sal. Congela separados en bandeja con papel de horno en crudo.",
          },
        ],
      },
      {
        id: "b3-f3",
        title: "Fase 3 · Relleno de berenjenas y envasado",
        timeRange: "Minutos 135 a 155",
        steps: [
          {
            id: "b3-s10",
            title: "Rellena las Berenjenas con la boloñesa reservada",
            appliance: "Bandeja aluminio",
            dishIds: [25],
            instruction:
              "Vacía suavemente la pulpa asada de las berenjenas, mézclala con la segunda mitad de la Salsa boloñesa (ID 5), rellena las mitades en una bandeja de aluminio apta para Ninja, cubre con mozzarella fresca y orégano, y tapa con papel de aluminio.",
          },
          {
            id: "b3-s11",
            title: "Envasa en plano y etiqueta",
            dishIds: [1, 3, 5, 7, 8, 25, 27],
            instruction:
              "Reparte Lentejas (ID 1), Potaje (ID 3), Alubias (ID 8), Boloñesa (ID 5) y Albóndigas con salsa (ID 7) en bolsas zip planas. Etiqueta la bandeja de Berenjenas (ID 25) y pasa los San Jacobos (ID 27) ya firmes a su bolsa zip.",
          },
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Bloque 4 · Guisos tiernos, chilindrón y picadora",
    shortTitle: "Guisos tiernos y picadora",
    duration: "2 h 45 min",
    durationMinutes: 165,
    synergySummary:
      "3 turnos de olla a presión en cadena + 2 cazuelas de pollo en paralelo (chilindrón y pepitoria) usando el mismo caldo bajo en sal + bandeja de congelación en crudo (nuggets y hamburguesas).",
    dishIds: [6, 11, 13, 14, 10, 16, 23, 17],
    phases: [
      {
        id: "b4-prep",
        title: "Preparación previa",
        timeRange: "Minutos 0 a 20",
        steps: [
          {
            id: "b4-s1",
            title: "Pica verdura para guisos y cuece el brócoli",
            dishIds: [6, 10, 11, 13, 14, 16],
            instruction:
              "Pica 5 cebollas, 1 puerro, 5 zanahorias, 6 dientes de ajo, 1 pimiento rojo y 1 verde en tiras (chilindrón) y 1 manzana pelada (carrilleras). Lava y corta 1 brócoli en ramilletes y cuécelo al vapor o hervido 5 min (escurre y enfría para los nuggets).",
            timerMinutes: 5,
          },
          {
            id: "b4-s2",
            title: "Lomos de salmón o merluza marinados en crudo",
            appliance: "Bolsa zip",
            dishIds: [17],
            instruction:
              "Coloca 4 lomos de salmón (y 4 de merluza si quieres doble tanda) en bolsas zip. Añade un chorrito de AOVE, zumo de 1 limón, ajo en polvo y eneldo. Cierra sacando el aire y mete directo al congelador (se marinan al descongelarse la noche anterior).",
          },
        ],
      },
      {
        id: "b4-f1",
        title: "Fase 1 · Olla a presión en cadena y pollo en paralelo",
        timeRange: "Minutos 20 a 105",
        steps: [
          {
            id: "b4-s3",
            title: "Carrilleras en salsa de verduras (turno 1)",
            appliance: "Olla a presión",
            dishIds: [11],
            instruction:
              "Sella 800 g de carrilleras en la olla con AOVE y retíralas. Pocha 2 cebollas, 1 puerro, 2 zanahorias y 1 manzana 8 min. Devuelve las carrilleras, añade 500 ml de caldo bajo en sal, tomillo, laurel y (opcional) 6 ciruelas pasas. Cierra y cocina 30 min. Al abrir, tritura la salsa y devuelve la carne.",
            timerMinutes: 30,
          },
          {
            id: "b4-s4",
            title: "Pollo al chilindrón suave",
            appliance: "Cazuela",
            dishIds: [10],
            instruction:
              "Dora 700 g de contramuslos troceados con AOVE y retíralos. Pocha 1 cebolla, 2 ajos y los pimientos rojo y verde en tiras 10 min. Añade 1 cucharadita de pimentón dulce, 300 g de tomate triturado natural y 150 ml de caldo bajo en sal. Devuelve el pollo y cuece tapado 20 min a fuego suave.",
            timerMinutes: 20,
          },
          {
            id: "b4-s5",
            title: "Pollo en pepitoria con champiñones",
            appliance: "Cazuela",
            dishIds: [14],
            instruction:
              "Dora 700 g de contramuslos troceados y retíralos. Sofríe 1 cebolla, 2 ajos y las 2 bandejas de champiñones laminados. Añade un majado triturado de 50 g de almendra cruda sin sal + 150 ml de caldo bajo en sal + pizca de cúrcuma. Devuelve el pollo, añade 150 ml más de caldo y cuece 20 min a fuego suave.",
            timerMinutes: 20,
          },
          {
            id: "b4-s6",
            title: "Asado negro sin alcohol (turno 2)",
            appliance: "Olla a presión",
            dishIds: [13],
            instruction:
              "Enjuaga la olla. Derrite 2 cucharadas de panela con 2 cucharadas de AOVE hasta que oscurezca suave (sin quemar) y dora el redondo de ternera (1 kg) por todos lados. Añade 1 cebolla, 2 ajos, 200 g de tomate triturado natural, 2 clavos de olor, comino y 400 ml de caldo bajo en sal. Cierra y cocina 40 min. Deja templar antes de filetear fino y bañar con su salsa triturada.",
            timerMinutes: 40,
          },
        ],
      },
      {
        id: "b4-f2",
        title: "Fase 2 · Ternera a la jardinera + Bandeja en crudo",
        timeRange: "Minutos 105 a 155",
        steps: [
          {
            id: "b4-s7",
            title: "Ternera a la jardinera (turno 3)",
            appliance: "Olla a presión",
            dishIds: [6],
            instruction:
              "Sella 600 g de morcillo/aguja en dados. Añade 1 cebolla, 3 zanahorias en rodajas, 200 g de tomate triturado natural, 200 g de guisantes congelados, romero y 300 ml de caldo bajo en sal. Cierra y cocina 25 min.",
            timerMinutes: 25,
          },
          {
            id: "b4-s8",
            title: "Nuggets caseros de pollo y brócoli",
            appliance: "Picadora + bandeja",
            dishIds: [16],
            instruction:
              "Tritura 500 g de pechuga de pollo en trozos con el brócoli cocido y bien escurrido, 1 huevo, 60 g de mozzarella rallada y ajo en polvo. Forma nuggets, pásalos por Corn Flakes 0% triturados y colócalos separados en bandeja con papel de horno para congelar en crudo.",
          },
          {
            id: "b4-s9",
            title: "Hamburguesas caseras de ternera",
            appliance: "Bol + bandeja",
            dishIds: [23],
            instruction:
              "Mezcla 500 g de carne picada de ternera 100% con ajo en polvo, perejil picado, pimienta negra y 1 cucharada de AOVE (sin sal). Forma hamburguesas normales para adultos y versión pequeña para Alaia. Sepáralas con papel de horno en la misma bandeja de congelación en crudo.",
          },
        ],
      },
      {
        id: "b4-f3",
        title: "Fase 3 · Envasado final",
        timeRange: "Minutos 155 a 165",
        steps: [
          {
            id: "b4-s10",
            title: "Envasa en plano y etiqueta todo el bloque",
            dishIds: [6, 10, 11, 13, 14, 16, 23],
            instruction:
              "Guarda Carrilleras (ID 11), Asado negro fileteado en su salsa (ID 13), Ternera a la jardinera (ID 6), Pollo en pepitoria (ID 14) y Pollo al chilindrón (ID 10) en bolsas zip planas. Pasa Nuggets (ID 16) y Hamburguesas (ID 23) ya firmes a bolsas zip con papel de horno.",
          },
        ],
      },
    ],
  },
];

export const shoppingTip =
  "Truco Mercadona Online: haz un pedido base único de despensa y hogar válido para todo el mes y añade solo los frescos del bloque que vayas a cocinar esa semana. La cebolla troceada congelada y el pimiento tricolor troceado congelado ahorran 30 min de cuchillo en cada sesión.";

export const shoppingSections: ShoppingSection[] = [
  {
    id: "despensa",
    title: "Pedido único: despensa, congelados y hogar",
    shortTitle: "Despensa (mes)",
    subtitle: "Válido para los 4 bloques. Pídelo una vez al mes.",
    groups: [
      {
        id: "desp-legumbres",
        title: "Legumbres, arroz y pasta",
        items: [
          { id: "d-lenteja-pardina", label: "2 paquetes lenteja pardina Hacendado (1 kg)" },
          { id: "d-garbanzos", label: "1 paquete garbanzo pedrosillano o lechoso (500 g)" },
          { id: "d-alubia-blanca", label: "1 paquete alubia blanca (500 g)" },
          { id: "d-caraotas", label: "1 paquete alubia negra / caraotas (500 g)" },
          {
            id: "d-lenteja-roja",
            label: "1 paquete lenteja roja",
            note: "Si no hay stock online, sustituye por pardina bien triturada o cómprala en Aldi",
          },
          { id: "d-placas-lasana", label: "1 caja placas de lasaña" },
          { id: "d-placas-canelones", label: "1 caja placas de canelones" },
          { id: "d-avena", label: "Copos de avena finos" },
          { id: "d-pan-rallado", label: "Pan rallado bajo en sal" },
          { id: "d-corn-flakes", label: "Corn Flakes 0% azúcar (para nuggets)" },
          { id: "d-arroz-pasta-fideos", label: "Arroz, pasta y fideos cabellín" },
        ],
      },
      {
        id: "desp-conservas",
        title: "Conservas, caldos y tomate",
        items: [
          { id: "d-caldo-pollo", label: "4 bricks Caldo de pollo bajo en sal Hacendado (1 L)" },
          {
            id: "d-tomate",
            label: "6 botes grandes (800 g) Tomate triturado natural Hacendado",
            note: "Evitar tomate frito",
          },
          { id: "d-atun", label: "2 packs atún claro al natural bajo en sal" },
          { id: "d-ciruelas", label: "1 bolsa ciruelas pasas sin hueso (opcional carrilleras)" },
        ],
      },
      {
        id: "desp-especias",
        title: "Aceite, harinas y especias",
        items: [
          { id: "d-aove-spray", label: "AOVE + 1 spray de aceite de oliva (para la Ninja)" },
          { id: "d-harina-trigo", label: "Harina de trigo" },
          { id: "d-harina-pan", label: "Harina de maíz precocida P.A.N." },
          { id: "d-panela", label: "Panela" },
          { id: "d-almendra", label: "1 bolsa almendra cruda natural sin sal" },
          {
            id: "d-especias",
            label:
              "Especias: comino molido, pimentón dulce y ahumado, cúrcuma, orégano, albahaca, tomillo, romero, laurel, eneldo, ajo en polvo, nuez moscada, pimienta negra/blanca y clavo",
          },
        ],
      },
      {
        id: "desp-congelados",
        title: "Congelados",
        items: [
          { id: "d-guisantes", label: "1 bolsa guisantes finos (500 g)" },
          { id: "d-espinacas-cong", label: "1 bolsa espinacas en porciones (400 g)" },
          { id: "d-merluza", label: "2 paquetes lomos de merluza sin espinas congelados" },
        ],
      },
      {
        id: "desp-hogar",
        title: "Hogar y envasado",
        items: [
          { id: "d-bolsas-zip", label: "3 cajas bolsas de congelación zip Bosque Verde (medianas y grandes)" },
          {
            id: "d-bandejas-aluminio",
            label: "2 packs bandejas de aluminio Bosque Verde",
            note: "Que quepan en la MegaZone de la Ninja (Lasaña, Canelones y Berenjenas)",
          },
          { id: "d-papeles", label: "Papel de horno, film transparente y papel de aluminio" },
          { id: "d-rotulador", label: "Rotulador permanente para etiquetar" },
        ],
      },
    ],
  },
  {
    id: "bloque-1",
    title: "Frescos · Bloque 1",
    shortTitle: "Bloque 1",
    subtitle: "Motor de pollo, cremas, bechamel y croquetas de jamón (7 platos).",
    groups: [
      {
        id: "b1-carniceria",
        title: "Carnicería y charcutería",
        items: [
          {
            id: "b1-contramuslos",
            label: "~1,3 kg contramuslos de pollo deshuesados",
            note: "Para Caldo (ID 18), Reina Pepiada (ID 24) y Canelones (ID 30)",
          },
          { id: "b1-prep-caldo", label: "1 bandeja preparado para caldo de pollo" },
          {
            id: "b1-jamon",
            label: "250–300 g jamón cocido extra bajo en sal",
            note: "En taquitos o lonchas gruesas para picar (Croquetas ID 28)",
          },
        ],
      },
      {
        id: "b1-frescos",
        title: "Fruta, verdura, lácteos y refrigerados",
        items: [
          { id: "b1-calabaza", label: "1 calabaza mediana" },
          { id: "b1-zanahorias", label: "1 kg zanahorias" },
          { id: "b1-puerros", label: "1 bandeja puerros" },
          { id: "b1-apio", label: "1 apio" },
          { id: "b1-cebollas", label: "2 cebollas" },
          { id: "b1-calabacines", label: "2 calabacines" },
          { id: "b1-coliflor", label: "1 coliflor pequeña" },
          { id: "b1-espinacas", label: "300 g espinacas frescas" },
          { id: "b1-leche", label: "2 L leche" },
          { id: "b1-ricotta", label: "1 tarrina ricotta" },
          { id: "b1-mozzarella", label: "2 bolas mozzarella fresca" },
          { id: "b1-queso-batido", label: "1 queso fresco batido 0% (para servir ID 22)" },
          { id: "b1-huevos", label: "1 docena huevos" },
        ],
      },
    ],
  },
  {
    id: "bloque-2",
    title: "Frescos · Bloque 2",
    shortTitle: "Bloque 2",
    subtitle: "Refrito latino en cadena, bolones y empanadillas (8 platos).",
    groups: [
      {
        id: "b2-carniceria",
        title: "Carnicería",
        items: [
          { id: "b2-falda", label: "1,2 kg falda o aguja de ternera (mechada doble)" },
          { id: "b2-ternera-dados", label: "600 g ternera en dados (estofado)" },
          { id: "b2-contramuslos", label: "800 g contramuslos deshuesados (seco)" },
          { id: "b2-pechuga", label: "500 g pechuga de pollo (fajitas)" },
        ],
      },
      {
        id: "b2-frescos",
        title: "Fruta, verdura, lácteos y refrigerados",
        items: [
          { id: "b2-cebollas", label: "2 mallas cebollas" },
          { id: "b2-ajos", label: "1 malla ajos" },
          { id: "b2-pimientos", label: "2 packs pimiento tricolor" },
          { id: "b2-cilantro", label: "2 manojos cilantro fresco" },
          { id: "b2-naranjas", label: "2 naranjas" },
          { id: "b2-limon", label: "1 limón" },
          { id: "b2-platanos", label: "3–4 plátanos macho verdes" },
          { id: "b2-zanahorias", label: "1 bolsa zanahorias" },
          { id: "b2-obleas", label: "2 packs obleas de empanadillas" },
          { id: "b2-queso-burgos", label: "1 pack queso fresco Burgos 0% sal añadida" },
        ],
      },
    ],
  },
  {
    id: "bloque-3",
    title: "Frescos · Bloque 3",
    shortTitle: "Bloque 3",
    subtitle: "Legumbres, boloñesa doble, berenjenas rellenas y San Jacobos (7 platos).",
    groups: [
      {
        id: "b3-carniceria",
        title: "Carnicería y charcutería",
        items: [
          { id: "b3-pavo-troceado", label: "500 g pavo troceado (lentejas)" },
          { id: "b3-contramuslos", label: "500 g contramuslos pollo (alubias)" },
          {
            id: "b3-carne-picada",
            label: "1,3 kg carne picada mixta o ternera",
            note: "800 g boloñesa doble (ID 5 + ID 25) + 500 g albóndigas (ID 7)",
          },
          {
            id: "b3-pavo-lonchas",
            label: "2 packs pechuga de pavo en lonchas reducida en sal",
            note: "Para San Jacobos (ID 27)",
          },
        ],
      },
      {
        id: "b3-frescos",
        title: "Fruta, verdura, lácteos y refrigerados",
        items: [
          { id: "b3-berenjenas", label: "2 berenjenas medianas (para rellenar)" },
          { id: "b3-calabacin", label: "1 calabacín (para boloñesa)" },
          { id: "b3-pimientos", label: "1 pack pimiento tricolor" },
          { id: "b3-cebollas", label: "1 malla cebollas" },
          { id: "b3-puerro", label: "1 puerro" },
          { id: "b3-zanahorias", label: "1 bolsa zanahorias" },
          { id: "b3-apio", label: "1 apio" },
          { id: "b3-perejil", label: "Perejil fresco" },
          { id: "b3-huevos", label: "Media docena huevos (albóndigas + San Jacobos)" },
          {
            id: "b3-mozzarella",
            label: "2 bolas mozzarella fresca",
            note: "1 para Berenjenas (ID 25) + 1 bien escurrida para San Jacobos (ID 27)",
          },
        ],
      },
    ],
  },
  {
    id: "bloque-4",
    title: "Frescos · Bloque 4",
    shortTitle: "Bloque 4",
    subtitle: "Guisos tiernos, pollo al chilindrón, nuggets y hamburguesas (8 platos).",
    groups: [
      {
        id: "b4-carniceria",
        title: "Carnicería y pescadería",
        items: [
          { id: "b4-morcillo", label: "600 g morcillo o aguja en dados (jardinera)" },
          { id: "b4-carrilleras", label: "800 g carrilleras de cerdo" },
          { id: "b4-redondo", label: "1 kg redondo de ternera (asado negro)" },
          {
            id: "b4-contramuslos",
            label: "1,4 kg contramuslos deshuesados",
            note: "700 g chilindrón (ID 10) + 700 g pepitoria (ID 14)",
          },
          { id: "b4-pechuga", label: "500 g pechuga pollo (nuggets)" },
          { id: "b4-ternera-picada", label: "500 g carne picada de ternera 100% (hamburguesas)" },
          { id: "b4-salmon", label: "4–6 lomos salmón fresco" },
        ],
      },
      {
        id: "b4-frescos",
        title: "Fruta, verdura, lácteos y refrigerados",
        items: [
          { id: "b4-brocoli", label: "1 brócoli" },
          { id: "b4-champinones", label: "2 bandejas champiñones laminados" },
          { id: "b4-pimientos", label: "1 pack pimiento rojo y verde (chilindrón)" },
          { id: "b4-cebollas", label: "1 malla cebollas" },
          { id: "b4-zanahorias", label: "1 bolsa zanahorias" },
          { id: "b4-puerro", label: "1 puerro" },
          { id: "b4-manzana", label: "1 manzana (carrilleras)" },
          { id: "b4-limones", label: "2 limones" },
          { id: "b4-ajos-perejil", label: "Ajos y perejil fresco" },
          { id: "b4-huevos", label: "Media docena huevos" },
          { id: "b4-mozzarella-rallada", label: "1 bolsa mozzarella rallada suave (nuggets)" },
        ],
      },
    ],
  },
];

export const quickGuideCards: QuickGuideCard[] = [
  {
    id: "qg-bolsas",
    format: "Guisos, legumbres, carnes y salsas en bolsa zip plana",
    examples: "Lentejas, mechada, caraotas, seco, boloñesa, chilindrón, carrilleras, cremas",
    defrostAndRegenerate:
      "Nevera desde la noche anterior (o 15 min en bol con agua templada). Calentar en cazo a fuego suave 6–8 min removiendo.",
    quickSide:
      "Arroz blanco/basmati, pasta cocida, arepas de harina P.A.N., fideos finos (en el caldo ID 18) o pan integral.",
  },
  {
    id: "qg-bandejas",
    format: "Bandejas de aluminio (MegaZone Ninja)",
    examples: "Lasaña ID 21, Canelones ID 30, Berenjenas rellenas ID 25",
    defrostAndRegenerate:
      "Pasar a nevera la noche anterior (o directo congelado +10 min). Ninja FlexDrawer MegaZone a 180 °C durante 18–20 min tapado y últimos 5 min destapado para gratinar.",
    quickSide: "Ensalada verde sencilla con tomate cherry y AOVE.",
  },
  {
    id: "qg-crudo",
    format: "Piezas en crudo / precocinadas (directo a Ninja)",
    examples:
      "Croquetas jamón ID 28, Nuggets ID 16, Empanadillas ID 26, Bolones ID 19, Hamburguesas ID 23, San Jacobos ID 27",
    defrostAndRegenerate:
      "Directo sin descongelar a la Ninja con spray de aceite: Croquetas 200 °C 12 min · Nuggets 190 °C 12 min · Empanadillas 190 °C 12 min · San Jacobos 190 °C 12 min · Bolones 190 °C 14 min · Hamburguesas 190 °C 10–12 min. Girar a mitad de tiempo.",
    quickSide:
      "Zona 2 en modo Sync: bastones de calabacín, brócoli o patatas gajo (190 °C 15 min) + aguacate para Alaia.",
  },
  {
    id: "qg-pescado",
    format: "Lomos marinados en crudo",
    examples: "Salmón o merluza al limón y eneldo (ID 17)",
    defrostAndRegenerate:
      "Bajar a la nevera la noche anterior (se marinan mientras descongelan). Ninja a 190 °C durante 9–11 min según grosor.",
    quickSide:
      "Arroz blanco, crema de verduras descongelada o patata cocida rápida al microondas.",
  },
  {
    id: "qg-mechado",
    format: "Pollo mechado natural (Reina Pepiada)",
    examples: "Pollo mechado base (ID 24)",
    defrostAndRegenerate:
      "Descongelar en nevera la noche anterior y mezclar en frío con aguacate chafado y yogur natural o mayonesa (listo en 2 min).",
    quickSide: "Arepas recién hechas en sartén o pan tostado + fruta fresca.",
  },
];

export const dishCount = dishes.length;
export const blockCount = batchBlocks.length;

export function formatDishCode(id: number): string {
  return `ID${String(id).padStart(2, "0")}`;
}

export function getDishById(id: number): Dish | undefined {
  return dishes.find((dish) => dish.id === id);
}

export function getDishesByBlock(blockId: BlockId): Dish[] {
  const block = getBlockById(blockId);
  if (!block) return [];
  return block.dishIds
    .map((id) => getDishById(id))
    .filter((dish): dish is Dish => dish !== undefined);
}

export function getBlockById(blockId: BlockId): BatchBlock | undefined {
  return batchBlocks.find((block) => block.id === blockId);
}

export function getComodinDishes(): Dish[] {
  return dishes.filter((dish) => dish.week === "Comodín");
}

export function getDefaultDishForSlot(
  week: 1 | 2,
  day: WeekDay,
  moment: MealMoment
): Dish | undefined {
  return dishes.find(
    (dish) => dish.week === week && dish.day === day && dish.moment === moment
  );
}

export function getNextDaySlot(
  week: 1 | 2,
  day: WeekDay
): { week: 1 | 2; day: WeekDay } {
  const idx = WEEK_DAYS.indexOf(day);
  if (idx === -1) return { week, day: "Lunes" };
  if (idx === WEEK_DAYS.length - 1) {
    return { week: week === 1 ? 2 : 1, day: "Lunes" };
  }
  return { week, day: WEEK_DAYS[idx + 1] };
}

export function getCurrentWeekdayEs(date: Date = new Date()): WeekDay {
  // JS getDay(): 0 = Sunday, 1 = Monday, ... 6 = Saturday
  const jsDay = date.getDay();
  const mappedIndex = jsDay === 0 ? 6 : jsDay - 1;
  return WEEK_DAYS[mappedIndex];
}

export function formatTodayShort(date: Date = new Date()): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}/${month}`;
}

export function getAllShoppingItems(): ShoppingItem[] {
  return shoppingSections.flatMap((section) =>
    section.groups.flatMap((group) => group.items)
  );
}

export function getBlockStepIds(blockId: BlockId): string[] {
  const block = getBlockById(blockId);
  if (!block) return [];
  const ids: string[] = [];
  if (block.nightBefore) ids.push(block.nightBefore.id);
  for (const phase of block.phases) {
    for (const step of phase.steps) {
      ids.push(step.id);
    }
  }
  return ids;
}
