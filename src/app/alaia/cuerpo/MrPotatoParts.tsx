import type { FaceGameRoundId } from "@/lib/alaia-face-game";
import classes from "./MrPotatoParts.module.css";

/*
 * Paleta propia de la ilustración, inspirada en el Mr. Potato Head clásico.
 * El resto de la interfaz sigue usando los tokens Crayon.
 */
const POTATO = "#b9782e";
const POTATO_LIGHT = "#d99a4a";
const POTATO_DARK = "#6d3f0d";
const HAT = "#2e3033";
const HAT_LIGHT = "#5a5d62";
const HAT_DARK = "#1b1c1e";
const EAR = "#c23616";
const EAR_LIGHT = "#e05a3a";
const EAR_DARK = "#7e1f0b";
const NOSE = "#e89a3c";
const NOSE_LIGHT = "#ffc46b";
const NOSE_DARK = "#a8621a";
const GLOVE = "#fffdf7";
const GLOVE_LINE = "#8a8a86";
const SHOE = "#3f6fa8";
const SHOE_LIGHT = "#78a4d6";
const SHOE_DARK = "#1e3a5f";

type MrPotatoFigureProps = {
  placed: ReadonlySet<FaceGameRoundId>;
  justPlaced?: FaceGameRoundId | null;
  className?: string;
  /** El preview del launcher es decorativo; la figura del juego sí se describe. */
  decorative?: boolean;
};

type EyeShapeProps = {
  x: number;
  y: number;
  look?: -1 | 1;
};

function EyeShape({ x, y, look = 1 }: EyeShapeProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M0 28C-22 14-34-2-30-18-26-34-6-36 0-22 6-36 26-34 30-18 34-2 22 14 0 28Z"
        fill={GLOVE}
        stroke={POTATO_DARK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <circle cx={look * 5} cy="-2" r="13" fill="#111214" />
      <circle cx={look * 5 + 4} cy="-6" r="4" fill="#ffffff" />
    </g>
  );
}

function EarShape({
  x,
  y,
  flip = false,
}: {
  x: number;
  y: number;
  flip?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})${flip ? " scale(-1 1)" : ""}`}>
      <path
        d="M0-40C30-44 50-20 46 6 42 32 18 44-4 36-26 28-36 6-30-16-26-32-14-40 0-40Z"
        fill={EAR}
        stroke={EAR_DARK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <ellipse cx="2" cy="0" rx="18" ry="25" fill={EAR_LIGHT} opacity="0.9" />
      <path
        d="M-8-18C-18-12-20 0-15 10"
        fill="none"
        stroke={EAR_DARK}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.45"
      />
    </g>
  );
}

function NoseShape({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M0-34C-14-28-24-10-22 8-20 26-4 36 12 32 28 28 34 12 30-4 26-18 14-28 0-34Z"
        fill={NOSE}
        stroke={NOSE_DARK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <ellipse cx="-8" cy="-9" rx="9" ry="7" fill={NOSE_LIGHT} opacity="0.85" />
      <path
        d="M4 18C-2 22-10 20-14 14"
        fill="none"
        stroke={NOSE_DARK}
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.45"
      />
    </g>
  );
}

function MouthShape({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M-38 6C-24 34 24 34 38 6 24 18-24 18-38 6Z"
        fill={GLOVE}
        stroke={POTATO_DARK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M-60 0C-46-18-26-20-10-4-2 4 2 4 10-4 26-20 46-18 60 0 50 14 34 18 18 11 8 6 2 6-8 11-24 18-50 14-60 0Z"
        fill={HAT}
        stroke={HAT_DARK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M-38-4C-26-14-12-14-2-6"
        fill="none"
        stroke={HAT_LIGHT}
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.5"
      />
    </g>
  );
}

function HatShape({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M-70 40L-64-10C-60-58 60-58 64-10L70 40Z"
        fill={HAT}
        stroke={HAT_DARK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <ellipse
        cx="0"
        cy="40"
        rx="110"
        ry="16"
        fill={HAT}
        stroke={HAT_DARK}
        strokeWidth="5"
      />
      <path
        d="M-38-38C-22-50 0-52 20-46"
        fill="none"
        stroke={HAT_LIGHT}
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M-60 30H60"
        fill="none"
        stroke={HAT_LIGHT}
        strokeWidth="4"
        opacity="0.22"
      />
    </g>
  );
}

function GloveShape({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(1.12)`}>
      <path
        d="M-18-14C-6-24 14-18 18-2 20 8 16 18 6 20L-8 20C-20 18-24 6-22-4Z"
        fill={GLOVE}
        stroke={GLOVE_LINE}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M-22-4C-30-8-32-18-24-22-18-24-14-18-14-10"
        fill={GLOVE}
        stroke={GLOVE_LINE}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M-10 2C-2-2 8-2 14 2"
        fill="none"
        stroke={GLOVE_LINE}
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.5"
      />
    </g>
  );
}

function ArmShape({ side }: { side: "left" | "right" }) {
  const flip = side === "right";
  return (
    <g transform={flip ? "translate(400 0) scale(-1 1)" : undefined}>
      <path
        d="M92 355C62 368 42 394 36 424"
        fill="none"
        stroke={POTATO_DARK}
        strokeWidth="30"
        strokeLinecap="round"
      />
      <path
        d="M92 355C62 368 42 394 36 424"
        fill="none"
        stroke={POTATO}
        strokeWidth="22"
        strokeLinecap="round"
      />
      <GloveShape x={36} y={432} />
    </g>
  );
}

function LegShape({ side }: { side: "left" | "right" }) {
  const flip = side === "right";
  return (
    <g transform={flip ? "translate(400 0) scale(-1 1)" : undefined}>
      <path
        d="M148 470C146 505 143 545 140 576"
        fill="none"
        stroke={POTATO_DARK}
        strokeWidth="30"
        strokeLinecap="round"
      />
      <path
        d="M148 470C146 505 143 545 140 576"
        fill="none"
        stroke={POTATO}
        strokeWidth="22"
        strokeLinecap="round"
      />
      <ellipse
        cx="132"
        cy="582"
        rx="34"
        ry="15"
        fill={SHOE}
        stroke={SHOE_DARK}
        strokeWidth="4"
      />
      <path
        d="M104 578C116 570 136 570 150 578"
        fill="none"
        stroke={SHOE_LIGHT}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.7"
      />
    </g>
  );
}

function FeatureShape({ id }: { id: FaceGameRoundId }) {
  switch (id) {
    case "ojo-1":
      return <EyeShape x={0} y={0} look={1} />;
    case "ojo-2":
      return <EyeShape x={0} y={0} look={-1} />;
    case "oreja-1":
      return <EarShape x={0} y={0} />;
    case "oreja-2":
      return <EarShape x={0} y={0} flip />;
    case "nariz":
      return <NoseShape x={0} y={0} />;
    case "boca":
      return <MouthShape x={0} y={0} />;
    case "sombrero":
      return <HatShape x={0} y={0} />;
  }
}

function placedLabel(placed: ReadonlySet<FaceGameRoundId>): string {
  const count = placed.size;
  if (count === 0) return "MrPotato sin piezas";
  if (count === 7) return "MrPotato completo";
  return `MrPotato con ${count} de 7 piezas`;
}

export function MrPotatoFigure({
  placed,
  justPlaced,
  className,
  decorative = false,
}: MrPotatoFigureProps) {
  return (
    <svg
      viewBox="0 0 400 600"
      className={className}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : placedLabel(placed)}
      focusable="false"
    >
      {placed.has("oreja-1") ? (
        <g
          data-figure-part="oreja-1"
          className={justPlaced === "oreja-1" ? classes.pop : undefined}
        >
          <EarShape x={48} y={235} />
        </g>
      ) : null}
      {placed.has("oreja-2") ? (
        <g
          data-figure-part="oreja-2"
          className={justPlaced === "oreja-2" ? classes.pop : undefined}
        >
          <EarShape x={352} y={235} flip />
        </g>
      ) : null}

      <g data-mrpotato-base="limbs" aria-hidden="true">
        <ArmShape side="left" />
        <ArmShape side="right" />
        <LegShape side="left" />
        <LegShape side="right" />
      </g>

      <ellipse
        cx="200"
        cy="290"
        rx="165"
        ry="205"
        fill={POTATO}
        stroke={POTATO_DARK}
        strokeWidth="6"
      />
      <ellipse
        cx="200"
        cy="290"
        rx="153"
        ry="193"
        fill="none"
        stroke={POTATO_LIGHT}
        strokeWidth="10"
        opacity="0.35"
      />
      <ellipse
        cx="170"
        cy="175"
        rx="45"
        ry="24"
        fill={POTATO_LIGHT}
        opacity="0.35"
      />

      {placed.has("ojo-1") ? (
        <g
          data-figure-part="ojo-1"
          className={justPlaced === "ojo-1" ? classes.pop : undefined}
        >
          <EyeShape x={168} y={190} look={1} />
        </g>
      ) : null}
      {placed.has("ojo-2") ? (
        <g
          data-figure-part="ojo-2"
          className={justPlaced === "ojo-2" ? classes.pop : undefined}
        >
          <EyeShape x={232} y={190} look={-1} />
        </g>
      ) : null}
      {placed.has("nariz") ? (
        <g
          data-figure-part="nariz"
          className={justPlaced === "nariz" ? classes.pop : undefined}
        >
          <NoseShape x={200} y={270} />
        </g>
      ) : null}
      {placed.has("boca") ? (
        <g
          data-figure-part="boca"
          className={justPlaced === "boca" ? classes.pop : undefined}
        >
          <MouthShape x={200} y={338} />
        </g>
      ) : null}
      {placed.has("sombrero") ? (
        <g
          data-figure-part="sombrero"
          className={justPlaced === "sombrero" ? classes.pop : undefined}
        >
          <HatShape x={200} y={100} />
        </g>
      ) : null}
    </svg>
  );
}

const featureViewBoxes: Record<FaceGameRoundId, string> = {
  "ojo-1": "-40 -46 80 84",
  "ojo-2": "-40 -46 80 84",
  "oreja-1": "-50 -48 100 92",
  "oreja-2": "-50 -48 100 92",
  nariz: "-44 -40 88 80",
  boca: "-68 -26 136 72",
  sombrero: "-120 -68 240 136",
};

export function MrPotatoPiece({
  id,
  className,
}: {
  id: FaceGameRoundId;
  className?: string;
}) {
  return (
    <svg
      viewBox={featureViewBoxes[id]}
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      <FeatureShape id={id} />
    </svg>
  );
}

export function MrPotatoGhost({
  id,
  className,
}: {
  id: FaceGameRoundId;
  className?: string;
}) {
  return (
    <svg
      viewBox={featureViewBoxes[id]}
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      <FeatureShape id={id} />
    </svg>
  );
}
