import {
  formatTodayShort,
  getBlockById,
  getDefaultDishForSlot,
  getDishById,
  MEAL_MOMENTS,
  WEEK_DAYS,
  type BlockId,
  type Dish,
  type MealMoment,
  type WeekDay,
} from "./ruben-cocina";

export const COCINA_STORAGE_KEY = "solanozambrano.ruben.cocina.v1";

export type FreezerEntry = {
  portions: number;
  updatedAt: string;
};

export type CocinaState = {
  version: 1;
  activeWeek: 1 | 2;
  completedSlots: Record<string, boolean>;
  defrostChecked: Record<string, boolean>;
  slotSwaps: Record<string, number>;
  freezerStock: Record<number, FreezerEntry>;
  checkedSteps: Record<string, boolean>;
  checkedShopping: Record<string, boolean>;
};

export function createInitialCocinaState(): CocinaState {
  return {
    version: 1,
    activeWeek: 1,
    completedSlots: {},
    defrostChecked: {},
    slotSwaps: {},
    freezerStock: {},
    checkedSteps: {},
    checkedShopping: {},
  };
}

export function makeSlotKey(
  week: 1 | 2,
  day: WeekDay,
  moment: MealMoment
): string {
  return `w${week}-${day}-${moment}`;
}

export function getEffectiveDishForSlot(
  state: CocinaState,
  week: 1 | 2,
  day: WeekDay,
  moment: MealMoment
): Dish | undefined {
  const key = makeSlotKey(week, day, moment);
  const swappedId = state.slotSwaps[key];
  if (typeof swappedId === "number") {
    const swapped = getDishById(swappedId);
    if (swapped) return swapped;
  }
  return getDefaultDishForSlot(week, day, moment);
}

export function getFreezerPortions(state: CocinaState, dishId: number): number {
  return Math.max(0, state.freezerStock[dishId]?.portions ?? 0);
}

export function getTotalFreezerPortions(state: CocinaState): number {
  return Object.values(state.freezerStock).reduce(
    (sum, entry) => sum + Math.max(0, entry.portions),
    0
  );
}

export function getStockedDishCount(state: CocinaState): number {
  return Object.values(state.freezerStock).filter((entry) => entry.portions > 0)
    .length;
}

export function setFreezerPortions(
  state: CocinaState,
  dishId: number,
  portions: number,
  dateLabel: string = formatTodayShort()
): CocinaState {
  const safePortions = Math.max(0, Math.min(20, Math.floor(portions)));
  const nextStock = { ...state.freezerStock };
  if (safePortions === 0) {
    delete nextStock[dishId];
  } else {
    nextStock[dishId] = {
      portions: safePortions,
      updatedAt: dateLabel,
    };
  }
  return {
    ...state,
    freezerStock: nextStock,
  };
}

export function adjustFreezerPortions(
  state: CocinaState,
  dishId: number,
  delta: number,
  dateLabel: string = formatTodayShort()
): CocinaState {
  const current = getFreezerPortions(state, dishId);
  return setFreezerPortions(state, dishId, current + delta, dateLabel);
}

export function stockBlockInFreezer(
  state: CocinaState,
  blockId: BlockId,
  portionsPerDish: number = 1,
  dateLabel: string = formatTodayShort()
): CocinaState {
  const block = getBlockById(blockId);
  if (!block) return state;
  let next = state;
  for (const dishId of block.dishIds) {
    next = adjustFreezerPortions(next, dishId, portionsPerDish, dateLabel);
  }
  return next;
}

export function toggleSlotCompleted(
  state: CocinaState,
  week: 1 | 2,
  day: WeekDay,
  moment: MealMoment,
  consumeFreezerIfAvailable: boolean = true,
  dateLabel: string = formatTodayShort()
): CocinaState {
  const key = makeSlotKey(week, day, moment);
  const wasCompleted = Boolean(state.completedSlots[key]);
  const nextCompleted = { ...state.completedSlots };
  if (wasCompleted) {
    delete nextCompleted[key];
  } else {
    nextCompleted[key] = true;
  }

  let nextState: CocinaState = {
    ...state,
    completedSlots: nextCompleted,
  };

  if (!wasCompleted && consumeFreezerIfAvailable) {
    const dish = getEffectiveDishForSlot(state, week, day, moment);
    if (dish && getFreezerPortions(state, dish.id) > 0) {
      nextState = adjustFreezerPortions(nextState, dish.id, -1, dateLabel);
    }
  }

  return nextState;
}

export function toggleDefrostChecked(
  state: CocinaState,
  week: 1 | 2,
  day: WeekDay,
  moment: MealMoment
): CocinaState {
  const key = makeSlotKey(week, day, moment);
  const next = { ...state.defrostChecked };
  if (next[key]) {
    delete next[key];
  } else {
    next[key] = true;
  }
  return {
    ...state,
    defrostChecked: next,
  };
}

export function setSlotSwap(
  state: CocinaState,
  week: 1 | 2,
  day: WeekDay,
  moment: MealMoment,
  dishId: number | null
): CocinaState {
  const key = makeSlotKey(week, day, moment);
  const defaultDish = getDefaultDishForSlot(week, day, moment);
  const nextSwaps = { ...state.slotSwaps };

  if (dishId === null || (defaultDish && defaultDish.id === dishId)) {
    delete nextSwaps[key];
  } else if (getDishById(dishId)) {
    nextSwaps[key] = dishId;
  }

  return {
    ...state,
    slotSwaps: nextSwaps,
  };
}

export function toggleCheckedStep(state: CocinaState, stepId: string): CocinaState {
  const next = { ...state.checkedSteps };
  if (next[stepId]) {
    delete next[stepId];
  } else {
    next[stepId] = true;
  }
  return { ...state, checkedSteps: next };
}

export function clearBlockSteps(state: CocinaState, stepIds: string[]): CocinaState {
  const next = { ...state.checkedSteps };
  for (const id of stepIds) {
    delete next[id];
  }
  return { ...state, checkedSteps: next };
}

export function toggleCheckedShopping(
  state: CocinaState,
  itemId: string
): CocinaState {
  const next = { ...state.checkedShopping };
  if (next[itemId]) {
    delete next[itemId];
  } else {
    next[itemId] = true;
  }
  return { ...state, checkedShopping: next };
}

export function clearShoppingItems(
  state: CocinaState,
  itemIds: string[]
): CocinaState {
  const next = { ...state.checkedShopping };
  for (const id of itemIds) {
    delete next[id];
  }
  return { ...state, checkedShopping: next };
}

export function resetWeekProgress(state: CocinaState, week: 1 | 2): CocinaState {
  const prefix = `w${week}-`;
  const completedSlots: Record<string, boolean> = {};
  const defrostChecked: Record<string, boolean> = {};
  const slotSwaps: Record<string, number> = {};

  for (const [k, v] of Object.entries(state.completedSlots)) {
    if (!k.startsWith(prefix)) completedSlots[k] = v;
  }
  for (const [k, v] of Object.entries(state.defrostChecked)) {
    if (!k.startsWith(prefix)) defrostChecked[k] = v;
  }
  for (const [k, v] of Object.entries(state.slotSwaps)) {
    if (!k.startsWith(prefix)) slotSwaps[k] = v;
  }

  return {
    ...state,
    completedSlots,
    defrostChecked,
    slotSwaps,
  };
}

export function countWeekCompletedSlots(
  state: CocinaState,
  week: 1 | 2
): number {
  let count = 0;
  for (const day of WEEK_DAYS) {
    for (const moment of MEAL_MOMENTS) {
      if (state.completedSlots[makeSlotKey(week, day, moment)]) {
        count += 1;
      }
    }
  }
  return count;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function sanitizeBooleanMap(input: unknown): Record<string, boolean> {
  if (!isPlainRecord(input)) return {};
  const out: Record<string, boolean> = {};
  for (const [k, v] of Object.entries(input)) {
    if (v === true) out[k] = true;
  }
  return out;
}

function sanitizeSlotSwaps(input: unknown): Record<string, number> {
  if (!isPlainRecord(input)) return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(input)) {
    if (typeof v === "number" && Number.isInteger(v) && getDishById(v)) {
      out[k] = v;
    }
  }
  return out;
}

function sanitizeFreezerStock(input: unknown): Record<number, FreezerEntry> {
  if (!isPlainRecord(input)) return {};
  const out: Record<number, FreezerEntry> = {};
  for (const [k, v] of Object.entries(input)) {
    const id = Number(k);
    if (!Number.isInteger(id) || !getDishById(id) || !isPlainRecord(v)) {
      continue;
    }
    const rawPortions = v.portions;
    const rawUpdatedAt = v.updatedAt;
    if (
      typeof rawPortions === "number" &&
      Number.isFinite(rawPortions) &&
      rawPortions > 0
    ) {
      out[id] = {
        portions: Math.min(20, Math.floor(rawPortions)),
        updatedAt:
          typeof rawUpdatedAt === "string" && rawUpdatedAt.trim().length > 0
            ? rawUpdatedAt.trim().slice(0, 20)
            : formatTodayShort(),
      };
    }
  }
  return out;
}

export function serializeCocinaState(state: CocinaState): string {
  return JSON.stringify(state, null, 2);
}

export type ParseResult =
  | { ok: true; state: CocinaState }
  | { ok: false; error: string };

export function parseCocinaState(raw: string): ParseResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: "Pega primero el texto de la copia de seguridad." };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return {
      ok: false,
      error: "El formato no es un JSON válido. Revisa que esté copiado completo.",
    };
  }

  if (!isPlainRecord(parsed) || parsed.version !== 1) {
    return {
      ok: false,
      error: "Este archivo no corresponde a una copia de Cocina familiar (v1).",
    };
  }

  const activeWeek: 1 | 2 = parsed.activeWeek === 2 ? 2 : 1;

  return {
    ok: true,
    state: {
      version: 1,
      activeWeek,
      completedSlots: sanitizeBooleanMap(parsed.completedSlots),
      defrostChecked: sanitizeBooleanMap(parsed.defrostChecked),
      slotSwaps: sanitizeSlotSwaps(parsed.slotSwaps),
      freezerStock: sanitizeFreezerStock(parsed.freezerStock),
      checkedSteps: sanitizeBooleanMap(parsed.checkedSteps),
      checkedShopping: sanitizeBooleanMap(parsed.checkedShopping),
    },
  };
}

export function loadCocinaState(): CocinaState {
  if (typeof window === "undefined") {
    return createInitialCocinaState();
  }
  try {
    const raw = window.localStorage.getItem(COCINA_STORAGE_KEY);
    if (!raw) return createInitialCocinaState();
    const result = parseCocinaState(raw);
    return result.ok ? result.state : createInitialCocinaState();
  } catch {
    return createInitialCocinaState();
  }
}

export function saveCocinaState(state: CocinaState): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(state);
    window.localStorage.setItem(COCINA_STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedState = state;
  } catch {
    // Ignore storage quota / private mode failures cleanly.
  }
  notifyCocinaListeners();
}

const SERVER_SNAPSHOT: CocinaState = createInitialCocinaState();
const cocinaListeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedState: CocinaState = SERVER_SNAPSHOT;

function notifyCocinaListeners(): void {
  for (const listener of cocinaListeners) {
    listener();
  }
}

export function getCocinaServerSnapshot(): CocinaState {
  return SERVER_SNAPSHOT;
}

export function getCocinaClientSnapshot(): CocinaState {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }
  try {
    const raw = window.localStorage.getItem(COCINA_STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedState;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedState = SERVER_SNAPSHOT;
      return cachedState;
    }
    const parsed = parseCocinaState(raw);
    cachedState = parsed.ok ? parsed.state : SERVER_SNAPSHOT;
    return cachedState;
  } catch {
    return SERVER_SNAPSHOT;
  }
}

export function subscribeCocinaState(listener: () => void): () => void {
  cocinaListeners.add(listener);
  if (typeof window === "undefined") {
    return () => {
      cocinaListeners.delete(listener);
    };
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === COCINA_STORAGE_KEY) {
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    cocinaListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}
