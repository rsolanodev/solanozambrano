import { describe, expect, it } from "vitest";
import {
  faceGameRounds,
  faceGameTotal,
  getFaceGameRound,
  isDropOnFace,
  type FaceGameDropZone,
  type FaceGameRect,
} from "./alaia-face-game";

const stage: FaceGameRect = { left: 0, top: 0, width: 400, height: 600 };

describe("alaia-face-game", () => {
  it("has seven individual rounds in learning order", () => {
    expect(faceGameTotal).toBe(7);
    expect(faceGameRounds.map((round) => round.id)).toEqual([
      "ojo-1",
      "ojo-2",
      "oreja-1",
      "oreja-2",
      "nariz",
      "boca",
      "sombrero",
    ]);
  });

  it("makes each eye and each ear its own piece", () => {
    const eyes = faceGameRounds.filter((round) => round.id.startsWith("ojo"));
    const ears = faceGameRounds.filter((round) => round.id.startsWith("oreja"));

    expect(eyes).toHaveLength(2);
    expect(ears).toHaveLength(2);
    expect(eyes.map((round) => round.spot.x)).toEqual([42, 58]);
    expect(ears.map((round) => round.spot.x)).toEqual([12, 88]);
    expect(new Set(eyes.map((round) => round.id)).size).toBe(2);
    expect(new Set(ears.map((round) => round.id)).size).toBe(2);
  });

  it("uses the body catalog signs for both eyes, both ears, nose and mouth", () => {
    const signIds = faceGameRounds
      .map((round) => round.signPart?.id)
      .filter(Boolean);

    expect(signIds).toEqual(["ojo", "ojo", "oreja", "oreja", "nariz", "boca"]);

    for (const round of faceGameRounds) {
      if (!round.signPart) continue;
      expect(round.signPart.sign.image).toMatch(/^\/alaia\/cuerpo\/signos\//);
      expect(round.signPart.sign.alt).toMatch(/Lengua de Signos Española/);
      expect(round.signPart.sign.source.license).toBe("CC BY-NC-SA 3.0");
    }
  });

  it("keeps the hat as an extra without inventing a sign", () => {
    const hat = getFaceGameRound("sombrero");

    expect(hat.signPart).toBeUndefined();
    expect(hat.signNote).toMatch(/no tiene signo en el banco CNSE/i);
    expect(hat.name).toBe("El sombrero");
  });

  it("describes each piece with Spanish labels", () => {
    expect(faceGameRounds.map((round) => round.pieceName)).toEqual([
      "un ojo",
      "el otro ojo",
      "una oreja",
      "la otra oreja",
      "la nariz",
      "la boca",
      "el sombrero",
    ]);
    expect(faceGameRounds[0].trayLabel).toBe("Coger un ojo");
    expect(faceGameRounds[0].targetLabel).toBe("Poner un ojo en la cara");
    expect(faceGameRounds[2].trayLabel).toBe("Coger una oreja");
  });

  it("keeps every spot and drop zone inside the canvas", () => {
    for (const round of faceGameRounds) {
      const spot = round.spot;
      expect(spot.x).toBeGreaterThan(0);
      expect(spot.x).toBeLessThan(100);
      expect(spot.y).toBeGreaterThan(0);
      expect(spot.y).toBeLessThan(100);
      expect(spot.width).toBeGreaterThan(0);
      expect(spot.height).toBeGreaterThan(0);

      expect(round.dropZone.x).toBeGreaterThan(0);
      expect(round.dropZone.x).toBeLessThan(100);
      expect(round.dropZone.y).toBeGreaterThan(0);
      expect(round.dropZone.y).toBeLessThan(100);
      expect(round.dropZone.rx).toBeGreaterThan(0);
      expect(round.dropZone.ry).toBeGreaterThan(0);
    }
  });

  it("accepts a drop at the center and near the edge of the zone", () => {
    const zone: FaceGameDropZone = { x: 50, y: 50, rx: 20, ry: 10 };

    expect(isDropOnFace({ x: 200, y: 300 }, stage, zone)).toBe(true);
    expect(isDropOnFace({ x: 280, y: 300 }, stage, zone)).toBe(true);
    expect(isDropOnFace({ x: 200, y: 360 }, stage, zone)).toBe(true);
  });

  it("rejects a drop outside the zone or without a measurable stage", () => {
    const zone: FaceGameDropZone = { x: 50, y: 50, rx: 20, ry: 10 };

    expect(isDropOnFace({ x: 281, y: 300 }, stage, zone)).toBe(false);
    expect(isDropOnFace({ x: 200, y: 361 }, stage, zone)).toBe(false);
    expect(
      isDropOnFace(
        { x: 200, y: 300 },
        { left: 0, top: 0, width: 0, height: 0 },
        zone
      )
    ).toBe(false);
    expect(
      isDropOnFace({ x: Number.NaN, y: 300 }, stage, zone)
    ).toBe(false);
  });

  it("adapts the same percentages to a different viewport", () => {
    const zone: FaceGameDropZone = { x: 50, y: 50, rx: 20, ry: 10 };
    const mobileStage: FaceGameRect = {
      left: 20,
      top: 100,
      width: 300,
      height: 450,
    };

    expect(isDropOnFace({ x: 170, y: 325 }, mobileStage, zone)).toBe(true);
    expect(isDropOnFace({ x: 20, y: 100 }, mobileStage, zone)).toBe(false);
  });
});