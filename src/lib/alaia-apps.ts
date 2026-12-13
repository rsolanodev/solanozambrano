import { alaiaAnimalCount } from "./alaia-animals";
import { alaiaBodyPartCount } from "./alaia-body";

export type AlaiaAppLogo = "animales" | "cuerpo";

export type AlaiaChipColor = "coral" | "sun" | "grass" | "sky";

export type AlaiaAppChip = {
  label: string;
  color: AlaiaChipColor;
};

export type AlaiaApp = {
  key: string;
  name: string;
  href: string;
  description: string;
  logo: AlaiaAppLogo;
  chips: AlaiaAppChip[];
};

export const alaiaApps: AlaiaApp[] = [
  {
    key: "animales",
    name: "Animales",
    href: "/alaia/animales",
    description:
      "Toca un animal para verlo en movimiento y escuchar su sonido. También puedes descubrir cómo se dice en lengua de signos.",
    logo: "animales",
    chips: [
      { label: `${alaiaAnimalCount} animales`, color: "coral" },
      { label: "Sonidos reales", color: "sun" },
      { label: "Signos LSE", color: "sky" },
    ],
  },
  {
    key: "cuerpo",
    name: "Mi cuerpo",
    href: "/alaia/cuerpo",
    description:
      "Descubre las partes del cuerpo y cómo se dicen en lengua de signos. También puedes jugar a completar la cara de MrPotato.",
    logo: "cuerpo",
    chips: [
      { label: `${alaiaBodyPartCount} partes`, color: "grass" },
      { label: "Dibujos", color: "sun" },
      { label: "Signos LSE", color: "sky" },
      { label: "Juego", color: "coral" },
    ],
  },
];