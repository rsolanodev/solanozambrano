import bodyData from "./alaia-body.json";

export type BodyGroup = "cabeza" | "tronco" | "brazos" | "piernas";

export type BodyArticle = "el" | "la" | "los" | "las";

export type BodySource = {
  provider: string;
  page: string;
  author: string;
  license: string;
  downloadUrl: string;
  drawingUrl: string;
};

export type BodySign = {
  image: string;
  alt: string;
  source: BodySource;
};

export type BodyPart = {
  id: string;
  name: string;
  article: BodyArticle;
  group: BodyGroup;
  drawing: string;
  drawingAlt: string;
  prompt: string;
  sign: BodySign;
};

export const alaiaBodyParts = bodyData as BodyPart[];
export const alaiaBodyPartCount = alaiaBodyParts.length;

export function getBodyPart(id: string): BodyPart | undefined {
  return alaiaBodyParts.find((part) => part.id === id);
}

export function bodyPartActionLabel(part: BodyPart): string {
  return `Ver ${part.article} ${part.name.toLocaleLowerCase("es")}`;
}