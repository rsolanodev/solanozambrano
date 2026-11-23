import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  alaiaBodyPartCount,
  alaiaBodyParts,
  bodyPartActionLabel,
  getBodyPart,
  type BodyGroup,
} from "./alaia-body";

const expectedOrder = [
  "cuerpo",
  "cabeza",
  "pelo",
  "ojo",
  "oreja",
  "nariz",
  "boca",
  "dientes",
  "lengua",
  "brazo",
  "mano",
  "dedo",
  "pierna",
  "pie",
];

const groups: BodyGroup[] = ["cabeza", "tronco", "brazos", "piernas"];

const assetPath = (url: string) =>
  path.join(process.cwd(), "public", url.replace(/^\//, ""));

describe("alaiaBodyParts", () => {
  it("has 14 unique parts with complete display data", () => {
    expect(alaiaBodyParts).toHaveLength(14);
    expect(alaiaBodyPartCount).toBe(14);
    expect(new Set(alaiaBodyParts.map((part) => part.id)).size).toBe(14);

    for (const part of alaiaBodyParts) {
      expect(part.id).toMatch(/^[a-z]+$/);
      expect(part.name.length).toBeGreaterThan(0);
      expect(["el", "la", "los", "las"]).toContain(part.article);
      expect(groups).toContain(part.group);
      expect(part.drawing).toBe(`/alaia/cuerpo/dibujos/${part.id}.png`);
      expect(part.drawingAlt).toContain("Lengua de Signos Española");
      expect(part.prompt.length).toBeGreaterThan(0);
      expect(part.sign.image).toBe(`/alaia/cuerpo/signos/${part.id}.jpg`);
      expect(part.sign.alt).toContain("Lengua de Signos Española");
    }
  });

  it("keeps the learning order, from head to toe", () => {
    expect(alaiaBodyParts.map((part) => part.id)).toEqual(expectedOrder);
    expect(alaiaBodyParts.map((part) => part.id)).not.toEqual(
      [...expectedOrder].sort()
    );
  });

  it("leaves the intimate parts out of this delivery", () => {
    const ids = alaiaBodyParts.map((part) => part.id);
    expect(ids).not.toContain("culo");
    expect(ids).not.toContain("pene");
    expect(ids).not.toContain("vulva");
  });

  it("has complete CNSE credits for every drawing and sign", () => {
    for (const part of alaiaBodyParts) {
      const { source } = part.sign;

      expect(source.provider).toBe("Fundación CNSE");
      expect(source.page).toMatch(
        /^https:\/\/www\.fundacioncnse\.org\/educa\/bancolse\/cuerpo-[a-z]+\.php$/
      );
      expect(source.author.length).toBeGreaterThan(0);
      expect(source.license).toBe("CC BY-NC-SA 3.0");
      expect(source.downloadUrl).toMatch(/^https:\/\/www\.fundacioncnse\.org\//);
      expect(source.drawingUrl).toMatch(/^https:\/\/www\.fundacioncnse\.org\//);
    }
  });

  it("uses the singular and plural prompts reviewed for each part", () => {
    expect(getBodyPart("nariz")?.prompt).toBe("Ahora, señala tu nariz");
    expect(getBodyPart("dientes")?.prompt).toBe("Ahora, señala tus dientes");
    expect(getBodyPart("cuerpo")?.prompt).toBe("Ahora, señala tu cuerpo");
    expect(getBodyPart("lengua")?.prompt).toBe("Ahora, saca la lengua");

    for (const part of alaiaBodyParts) {
      expect(part.prompt).toMatch(/^Ahora, /);
    }
  });

  it("builds accessible action labels with the right article", () => {
    expect(bodyPartActionLabel(getBodyPart("nariz")!)).toBe("Ver la nariz");
    expect(bodyPartActionLabel(getBodyPart("dientes")!)).toBe(
      "Ver los dientes"
    );
    expect(bodyPartActionLabel(getBodyPart("cuerpo")!)).toBe("Ver el cuerpo");
  });

  it("exposes getBodyPart for a known id and returns undefined otherwise", () => {
    expect(getBodyPart("mano")?.name).toBe("Mano");
    expect(getBodyPart("no-existe")).toBeUndefined();
  });

  it("serves the 28 local media assets with their expected format and size", () => {
    for (const part of alaiaBodyParts) {
      const drawing = assetPath(part.drawing);
      const sign = assetPath(part.sign.image);

      expect(existsSync(drawing), `missing ${part.drawing}`).toBe(true);
      expect(existsSync(sign), `missing ${part.sign.image}`).toBe(true);
      expect(path.extname(drawing)).toBe(".png");
      expect(path.extname(sign)).toBe(".jpg");
      expect(statSync(drawing).size).toBeLessThan(300 * 1024);
      expect(statSync(sign).size).toBeLessThan(500 * 1024);
    }
  });
});