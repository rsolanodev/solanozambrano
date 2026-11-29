import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  batchBlocks,
  dishes,
  getAllShoppingItems,
  getBlockStepIds,
  getComodinDishes,
  getDefaultDishForSlot,
  getDishById,
  getNextDaySlot,
  MEAL_MOMENTS,
  WEEK_DAYS,
} from "@/lib/ruben-cocina";

describe("ruben-cocina catalog", () => {
  it("contains 30 unique dishes with sequential IDs 1..30", () => {
    expect(dishes).toHaveLength(30);
    const ids = dishes.map((d) => d.id).sort((a, b) => a - b);
    expect(ids).toEqual(Array.from({ length: 30 }, (_, i) => i + 1));
  });

  it("covers all 14 slots in Semana 1, 14 in Semana 2, and 2 comodines", () => {
    for (const week of [1, 2] as const) {
      for (const day of WEEK_DAYS) {
        for (const moment of MEAL_MOMENTS) {
          expect(getDefaultDishForSlot(week, day, moment)).toBeDefined();
        }
      }
    }
    const comodines = getComodinDishes();
    expect(comodines.map((d) => d.id)).toEqual([29, 30]);
  });

  it("assigns every dish to exactly one of the 4 batch-cooking blocks", () => {
    expect(batchBlocks).toHaveLength(4);
    const blockDishIds = batchBlocks.flatMap((b) => b.dishIds);
    expect(blockDishIds).toHaveLength(30);
    expect(new Set(blockDishIds).size).toBe(30);

    for (const block of batchBlocks) {
      for (const id of block.dishIds) {
        expect(getDishById(id)?.blockId).toBe(block.id);
      }
      expect(getBlockStepIds(block.id).length).toBeGreaterThan(0);
    }
  });

  it("uses the 5 CSV-master dishes and adapted shopping list", () => {
    expect(getDishById(10)?.name).toBe("Pollo al chilindrón suave");
    expect(getDishById(23)?.name).toBe("Hamburguesas caseras de ternera");
    expect(getDishById(25)?.name).toBe(
      "Berenjenas rellenas de carne y mozzarella"
    );
    expect(getDishById(27)?.name).toBe(
      "San Jacobos caseros de pavo y mozzarella"
    );
    expect(getDishById(28)?.name).toBe("Croquetas caseras de jamón");

    const shoppingItems = getAllShoppingItems();
    const ids = shoppingItems.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);

    const labels = shoppingItems.map((i) => i.label.toLowerCase()).join(" | ");
    expect(labels).toContain("jamón cocido extra bajo en sal");
    expect(labels).toContain("pechuga de pavo en lonchas reducida en sal");
    expect(labels).toContain("carne picada de ternera 100%");
    expect(labels).not.toContain("leche de coco");
  });

  it("rolls over Sunday to Monday of the alternate week", () => {
    expect(getNextDaySlot(1, "Lunes")).toEqual({ week: 1, day: "Martes" });
    expect(getNextDaySlot(1, "Domingo")).toEqual({ week: 2, day: "Lunes" });
    expect(getNextDaySlot(2, "Domingo")).toEqual({ week: 1, day: "Lunes" });
  });

  it("provides a local optimized WebP photo for every single dish", () => {
    for (const dish of dishes) {
      expect(dish.image).toMatch(/^\/ruben\/cocina\/platos\/id\d{2}\.webp$/);
      const filePath = path.join(
        process.cwd(),
        "public",
        dish.image.replace(/^\//, "")
      );
      expect(existsSync(filePath), `Missing dish photo: ${dish.image}`).toBe(
        true
      );
      const sizeBytes = statSync(filePath).size;
      expect(sizeBytes).toBeGreaterThan(2_000);
      expect(sizeBytes).toBeLessThan(200_000);
    }
  });
});
