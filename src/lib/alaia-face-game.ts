import { getBodyPart, type BodyPart } from "./alaia-body";

export type FaceGameRoundId =
  | "ojo-1"
  | "ojo-2"
  | "oreja-1"
  | "oreja-2"
  | "nariz"
  | "boca"
  | "sombrero";

export type FaceGameSpot = {
  /** Centro horizontal, en porcentaje del lienzo 0-100. */
  x: number;
  /** Centro vertical, en porcentaje del lienzo 0-100. */
  y: number;
  /** Ancho del hueco visible, en porcentaje. */
  width: number;
  /** Alto del hueco visible, en porcentaje. */
  height: number;
};

export type FaceGameDropZone = {
  x: number;
  y: number;
  rx: number;
  ry: number;
};

export type FaceGameRound = {
  id: FaceGameRoundId;
  /** Nombre visible, con artículo y número. */
  name: string;
  /** Nombre dentro de una frase: «un ojo», «la nariz». */
  pieceName: string;
  prompt: string;
  instruction: string;
  selectedInstruction: string;
  trayLabel: string;
  targetLabel: string;
  signPart?: BodyPart;
  signNote?: string;
  spot: FaceGameSpot;
  dropZone: FaceGameDropZone;
};

export type FaceGamePoint = {
  x: number;
  y: number;
};

export type FaceGameRect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

function requireBodyPart(id: string): BodyPart {
  const part = getBodyPart(id);
  if (!part) {
    throw new Error(`No existe la parte del cuerpo «${id}» para el juego.`);
  }
  return part;
}

/**
 * Siete piezas, una a una. Los dos ojos y las dos orejas son piezas
 * independientes. Las cuatro partes faciales usan el signo CNSE de Mi cuerpo;
 * el sombrero es un extra lúdico y no tiene signo en el banco.
 */
export const faceGameRounds: FaceGameRound[] = [
  {
    id: "ojo-1",
    name: "Un ojo",
    pieceName: "un ojo",
    prompt: "Mira este ojo. ¿Dónde va?",
    instruction: "Arrastra el ojo hasta su sitio.",
    selectedInstruction: "Ahora toca el sitio del ojo en la cara.",
    trayLabel: "Coger un ojo",
    targetLabel: "Poner un ojo en la cara",
    signPart: requireBodyPart("ojo"),
    spot: { x: 42, y: 31.667, width: 15, height: 11 },
    dropZone: { x: 42, y: 31.667, rx: 10, ry: 8.5 },
  },
  {
    id: "ojo-2",
    name: "El otro ojo",
    pieceName: "el otro ojo",
    prompt: "Ahora, el otro ojo. ¿Dónde va?",
    instruction: "Arrastra el otro ojo hasta su sitio.",
    selectedInstruction: "Ahora toca el sitio del otro ojo en la cara.",
    trayLabel: "Coger el otro ojo",
    targetLabel: "Poner el otro ojo en la cara",
    signPart: requireBodyPart("ojo"),
    spot: { x: 58, y: 31.667, width: 15, height: 11 },
    dropZone: { x: 58, y: 31.667, rx: 10, ry: 8.5 },
  },
  {
    id: "oreja-1",
    name: "Una oreja",
    pieceName: "una oreja",
    prompt: "Mira esta oreja. ¿Dónde va?",
    instruction: "Arrastra la oreja hasta su sitio.",
    selectedInstruction: "Ahora toca el sitio de la oreja en la cara.",
    trayLabel: "Coger una oreja",
    targetLabel: "Poner una oreja en la cara",
    signPart: requireBodyPart("oreja"),
    spot: { x: 12, y: 39.167, width: 18, height: 15 },
    dropZone: { x: 12, y: 39.167, rx: 10, ry: 10 },
  },
  {
    id: "oreja-2",
    name: "La otra oreja",
    pieceName: "la otra oreja",
    prompt: "Ahora, la otra oreja. ¿Dónde va?",
    instruction: "Arrastra la otra oreja hasta su sitio.",
    selectedInstruction: "Ahora toca el sitio de la otra oreja en la cara.",
    trayLabel: "Coger la otra oreja",
    targetLabel: "Poner la otra oreja en la cara",
    signPart: requireBodyPart("oreja"),
    spot: { x: 88, y: 39.167, width: 18, height: 15 },
    dropZone: { x: 88, y: 39.167, rx: 10, ry: 10 },
  },
  {
    id: "nariz",
    name: "La nariz",
    pieceName: "la nariz",
    prompt: "Mira la nariz. ¿Dónde va?",
    instruction: "Arrastra la nariz hasta su sitio.",
    selectedInstruction: "Ahora toca el sitio de la nariz en la cara.",
    trayLabel: "Coger la nariz",
    targetLabel: "Poner la nariz en la cara",
    signPart: requireBodyPart("nariz"),
    spot: { x: 50, y: 45, width: 16, height: 13 },
    dropZone: { x: 50, y: 45, rx: 10, ry: 8.5 },
  },
  {
    id: "boca",
    name: "La boca",
    pieceName: "la boca",
    prompt: "Mira la boca. ¿Dónde va?",
    instruction: "Arrastra la boca hasta su sitio.",
    selectedInstruction: "Ahora toca el sitio de la boca en la cara.",
    trayLabel: "Coger la boca",
    targetLabel: "Poner la boca en la cara",
    signPart: requireBodyPart("boca"),
    spot: { x: 50, y: 56.333, width: 30, height: 11 },
    dropZone: { x: 50, y: 56.333, rx: 17, ry: 8 },
  },
  {
    id: "sombrero",
    name: "El sombrero",
    pieceName: "el sombrero",
    prompt: "¡Sorpresa! ¿Dónde va el sombrero?",
    instruction: "Arrastra el sombrero hasta su sitio.",
    selectedInstruction: "Ahora toca el sitio del sombrero en la cara.",
    trayLabel: "Coger el sombrero",
    targetLabel: "Poner el sombrero en la cara",
    signNote:
      "El sombrero es un extra: no tiene signo en el banco CNSE.",
    spot: { x: 50, y: 16.667, width: 52, height: 22 },
    dropZone: { x: 50, y: 16.667, rx: 24, ry: 12 },
  },
];

export const faceGameTotal = faceGameRounds.length;

export function getFaceGameRound(id: FaceGameRoundId): FaceGameRound {
  const round = faceGameRounds.find((item) => item.id === id);
  if (!round) {
    throw new Error(`No existe la ronda «${id}» del juego de MrPotato.`);
  }
  return round;
}

/**
 * Comprueba si el centro de la pieza arrastrada cae dentro de la zona
 * elíptica de destino. Las coordenadas del lienzo se guardan en porcentaje
 * para que el juego funcione igual en móvil y en escritorio.
 */
export function isDropOnFace(
  point: FaceGamePoint,
  stage: FaceGameRect,
  zone: FaceGameDropZone
): boolean {
  if (
    !Number.isFinite(point.x) ||
    !Number.isFinite(point.y) ||
    !Number.isFinite(stage.left) ||
    !Number.isFinite(stage.top) ||
    !Number.isFinite(stage.width) ||
    !Number.isFinite(stage.height) ||
    stage.width <= 0 ||
    stage.height <= 0
  ) {
    return false;
  }

  const centerX = stage.left + (zone.x / 100) * stage.width;
  const centerY = stage.top + (zone.y / 100) * stage.height;
  const radiusX = (zone.rx / 100) * stage.width;
  const radiusY = (zone.ry / 100) * stage.height;

  if (radiusX <= 0 || radiusY <= 0) return false;

  const distanceX = (point.x - centerX) / radiusX;
  const distanceY = (point.y - centerY) / radiusY;

  return distanceX * distanceX + distanceY * distanceY <= 1;
}