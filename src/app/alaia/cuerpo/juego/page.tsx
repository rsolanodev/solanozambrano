import type { Metadata } from "next";
import FaceGame from "../FaceGame";

export const metadata: Metadata = {
  title: "Juega con MrPotato · Mi cuerpo",
  description:
    "Completa la cara de MrPotato pieza a pieza, con los signos LSE de Mi cuerpo.",
};

export default function FaceGamePage() {
  return <FaceGame />;
}