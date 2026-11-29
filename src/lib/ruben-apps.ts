import { blockCount, dishCount } from "./ruben-cocina";

export type RubenAppLogo = "cocina";

export type RubenChipColor = "coral" | "sun" | "grass" | "sky";

export type RubenAppChip = {
  label: string;
  color: RubenChipColor;
};

export type RubenApp = {
  key: string;
  name: string;
  href: string;
  description: string;
  logo: RubenAppLogo;
  chips: RubenAppChip[];
};

export const rubenApps: RubenApp[] = [
  {
    key: "cocina",
    name: "Cocina familiar",
    href: "/ruben/cocina",
    description:
      "Menú quincenal sin sal añadida, sesiones de batch cooking cronometradas, lista de Mercadona Online y control del congelador.",
    logo: "cocina",
    chips: [
      { label: `${dishCount} platos`, color: "grass" },
      { label: `${blockCount} sesiones`, color: "sky" },
      { label: "Sin sal añadida", color: "sun" },
    ],
  },
];
