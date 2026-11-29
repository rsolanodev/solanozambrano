import { beforeEach, describe, expect, it } from "vitest";
import {
  adjustFreezerPortions,
  COCINA_STORAGE_KEY,
  countWeekCompletedSlots,
  createInitialCocinaState,
  getEffectiveDishForSlot,
  getFreezerPortions,
  getTotalFreezerPortions,
  loadCocinaState,
  parseCocinaState,
  resetWeekProgress,
  saveCocinaState,
  serializeCocinaState,
  setSlotSwap,
  stockBlockInFreezer,
  toggleCheckedShopping,
  toggleCheckedStep,
  toggleDefrostChecked,
  toggleSlotCompleted,
} from "@/lib/ruben-cocina-storage";

describe("ruben-cocina-storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("stocks a whole batch block in the freezer and consumes portions when marking meals done", () => {
    let state = createInitialCocinaState();
    state = stockBlockInFreezer(state, 3, 1, "29/11");

    // Bloque 3 has 7 dishes, including ID 1 (Lunes Comida Sem 1)
    expect(getTotalFreezerPortions(state)).toBe(7);
    expect(getFreezerPortions(state, 1)).toBe(1);

    state = toggleSlotCompleted(state, 1, "Lunes", "Comida", true, "29/11");
    expect(countWeekCompletedSlots(state, 1)).toBe(1);
    expect(getFreezerPortions(state, 1)).toBe(0);
    expect(getTotalFreezerPortions(state)).toBe(6);
  });

  it("swaps a slot with a Comodín and restores the default dish", () => {
    let state = createInitialCocinaState();
    expect(getEffectiveDishForSlot(state, 1, "Lunes", "Comida")?.id).toBe(1);

    state = setSlotSwap(state, 1, "Lunes", "Comida", 29);
    expect(getEffectiveDishForSlot(state, 1, "Lunes", "Comida")?.id).toBe(29);

    state = setSlotSwap(state, 1, "Lunes", "Comida", null);
    expect(getEffectiveDishForSlot(state, 1, "Lunes", "Comida")?.id).toBe(1);
  });

  it("resets only the selected week while preserving freezer stock and other week progress", () => {
    let state = createInitialCocinaState();
    state = adjustFreezerPortions(state, 2, 3, "29/11");
    state = toggleSlotCompleted(state, 1, "Martes", "Comida", false);
    state = toggleDefrostChecked(state, 1, "Miércoles", "Comida");
    state = toggleSlotCompleted(state, 2, "Lunes", "Comida", false);

    state = resetWeekProgress(state, 1);

    expect(countWeekCompletedSlots(state, 1)).toBe(0);
    expect(Object.keys(state.defrostChecked)).toHaveLength(0);
    expect(countWeekCompletedSlots(state, 2)).toBe(1);
    expect(getFreezerPortions(state, 2)).toBe(3);
  });

  it("serializes, parses, validates, and persists state in localStorage", () => {
    let state = createInitialCocinaState();
    state = { ...state, activeWeek: 2 };
    state = adjustFreezerPortions(state, 18, 2, "29/11");
    state = toggleCheckedStep(state, "b1-s1");
    state = toggleCheckedShopping(state, "d-caldo-pollo");

    saveCocinaState(state);
    expect(window.localStorage.getItem(COCINA_STORAGE_KEY)).toBeTruthy();
    expect(loadCocinaState()).toEqual(state);

    const exported = serializeCocinaState(state);
    const imported = parseCocinaState(exported);
    expect(imported.ok).toBe(true);
    if (imported.ok) {
      expect(imported.state).toEqual(state);
    }

    expect(parseCocinaState("").ok).toBe(false);
    expect(parseCocinaState("{bad json").ok).toBe(false);
    expect(parseCocinaState('{"version": 99}').ok).toBe(false);
  });
});
