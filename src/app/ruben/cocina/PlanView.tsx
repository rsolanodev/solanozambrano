"use client";

import { useMemo, useState } from "react";
import { Badge, Box, Group, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import {
  dishes,
  getComodinDishes,
  getDefaultDishForSlot,
  MEAL_MOMENTS,
  WEEK_DAYS,
  type BlockId,
  type Dish,
  type MealOrigin,
} from "@/lib/ruben-cocina";
import {
  getEffectiveDishForSlot,
  getFreezerPortions,
  makeSlotKey,
  type CocinaState,
} from "@/lib/ruben-cocina-storage";
import classes from "./cocina.module.css";

type PlanScope = "semana-1" | "semana-2" | "comodines" | "todos";
type StockFilter = "all" | "stocked";

type PlanViewProps = {
  state: CocinaState;
  onOpenDish: (dish: Dish) => void;
};

const ORIGINS: Array<"Todas" | MealOrigin> = [
  "Todas",
  "Mediterránea",
  "Venezolana",
  "Ecuatoriana",
];

export function PlanView({ state, onOpenDish }: PlanViewProps) {
  const [scope, setScope] = useState<PlanScope>(
    state.activeWeek === 2 ? "semana-2" : "semana-1"
  );
  const [query, setQuery] = useState("");
  const [originFilter, setOriginFilter] = useState<"Todas" | MealOrigin>("Todas");
  const [blockFilter, setBlockFilter] = useState<BlockId | "all">("all");
  const [stockFilter, setStockFilter] = useState<StockFilter>("all");

  const activeFilterCount =
    (originFilter !== "Todas" ? 1 : 0) +
    (blockFilter !== "all" ? 1 : 0) +
    (stockFilter === "stocked" ? 1 : 0) +
    (query.trim().length > 0 ? 1 : 0);

  const hasFilters = activeFilterCount > 0 || scope === "todos";

  const matchesFilters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (dish: Dish) => {
      if (
        originFilter !== "Todas" &&
        !dish.origin.toLowerCase().includes(originFilter.toLowerCase())
      ) {
        return false;
      }
      if (blockFilter !== "all" && dish.blockId !== blockFilter) {
        return false;
      }
      if (stockFilter === "stocked" && getFreezerPortions(state, dish.id) === 0) {
        return false;
      }
      if (q.length > 0) {
        const inName = dish.name.toLowerCase().includes(q);
        const inCode = dish.code.toLowerCase().includes(q);
        const inIngredients = dish.ingredients.some((ing) =>
          ing.toLowerCase().includes(q)
        );
        const inAppliance = dish.appliance.toLowerCase().includes(q);
        if (!inName && !inCode && !inIngredients && !inAppliance) {
          return false;
        }
      }
      return true;
    };
  }, [query, originFilter, blockFilter, stockFilter, state]);

  const filteredList = useMemo(() => {
    let base: Dish[] = dishes;
    if (scope === "semana-1") base = dishes.filter((d) => d.week === 1);
    if (scope === "semana-2") base = dishes.filter((d) => d.week === 2);
    if (scope === "comodines") base = getComodinDishes();
    return base.filter(matchesFilters);
  }, [scope, matchesFilters]);

  const weekNumber: 1 | 2 | null =
    scope === "semana-1" ? 1 : scope === "semana-2" ? 2 : null;

  const clearFilters = () => {
    setQuery("");
    setOriginFilter("Todas");
    setBlockFilter("all");
    setStockFilter("all");
  };

  return (
    <Stack gap="md">
      <Box className={classes.panel}>
        <Stack gap="sm">
          <Group justify="space-between" align="flex-end" wrap="wrap" gap="xs">
            <Stack gap={2}>
              <Text className="text-label" c="var(--color-coral-strong)">
                Plan quincenal sin repetir
              </Text>
              <Title order={2} className={classes.sectionHeading}>
                30 platos listos para congelar
              </Title>
            </Stack>

            {activeFilterCount > 0 && (
              <Group gap="xs" align="center">
                <Badge color="sun" variant="light" size="sm">
                  {filteredList.length} platos
                </Badge>
                <button
                  type="button"
                  onClick={clearFilters}
                  className={classes.secondaryBtn}
                  style={{ minHeight: 36, padding: "4px 12px", fontSize: 12.5 }}
                >
                  Limpiar filtros
                </button>
              </Group>
            )}
          </Group>

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar plato, ingrediente, Ninja, olla o código..."
            aria-label="Buscar en el catálogo de platos"
            className={classes.searchInput}
          />

          <Box className={classes.filterSelectGrid}>
            <Box className={classes.selectField}>
              <label htmlFor="plan-scope-select" className={classes.selectLabel}>
                Vista
              </label>
              <select
                id="plan-scope-select"
                value={scope}
                onChange={(event) => setScope(event.target.value as PlanScope)}
                className={classes.selectControl}
              >
                <option value="semana-1">Semana 1 (14)</option>
                <option value="semana-2">Semana 2 (14)</option>
                <option value="comodines">Comodines (2)</option>
                <option value="todos">Todos (30)</option>
              </select>
            </Box>

            <Box className={classes.selectField}>
              <label htmlFor="plan-origin-select" className={classes.selectLabel}>
                Cocina
              </label>
              <select
                id="plan-origin-select"
                value={originFilter}
                onChange={(event) =>
                  setOriginFilter(event.target.value as "Todas" | MealOrigin)
                }
                className={`${classes.selectControl} ${
                  originFilter !== "Todas" ? classes.selectControlActive : ""
                }`}
              >
                {ORIGINS.map((origin) => (
                  <option key={origin} value={origin}>
                    {origin === "Todas" ? "Todas" : origin}
                  </option>
                ))}
              </select>
            </Box>

            <Box className={classes.selectField}>
              <label htmlFor="plan-block-select" className={classes.selectLabel}>
                Bloque
              </label>
              <select
                id="plan-block-select"
                value={String(blockFilter)}
                onChange={(event) => {
                  const val = event.target.value;
                  setBlockFilter(
                    val === "all" ? "all" : (Number(val) as BlockId)
                  );
                }}
                className={`${classes.selectControl} ${
                  blockFilter !== "all" ? classes.selectControlActive : ""
                }`}
              >
                <option value="all">Todos</option>
                <option value="1">Bloque 1</option>
                <option value="2">Bloque 2</option>
                <option value="3">Bloque 3</option>
                <option value="4">Bloque 4</option>
              </select>
            </Box>

            <Box className={classes.selectField}>
              <label htmlFor="plan-stock-select" className={classes.selectLabel}>
                Congelador
              </label>
              <select
                id="plan-stock-select"
                value={stockFilter}
                onChange={(event) =>
                  setStockFilter(event.target.value as StockFilter)
                }
                className={`${classes.selectControl} ${
                  stockFilter === "stocked" ? classes.selectControlActive : ""
                }`}
              >
                <option value="all">Todos</option>
                <option value="stocked">Solo con stock</option>
              </select>
            </Box>
          </Box>
        </Stack>
      </Box>

      {/* Weekly Calendar View */}
      {weekNumber !== null && !hasFilters ? (
        <Stack gap="sm">
          {WEEK_DAYS.map((day) => (
            <Box key={day} className={classes.panel}>
              <Stack gap="sm">
                <Title order={3} className={classes.subHeading}>
                  {day}
                </Title>
                <SimpleGrid cols={{ base: 1, md: 2 }} spacing="sm">
                  {MEAL_MOMENTS.map((moment) => {
                    const dish = getEffectiveDishForSlot(
                      state,
                      weekNumber,
                      day,
                      moment
                    );
                    if (!dish) return null;
                    const defaultDish = getDefaultDishForSlot(
                      weekNumber,
                      day,
                      moment
                    );
                    const isSwapped = defaultDish && defaultDish.id !== dish.id;
                    const isDone = Boolean(
                      state.completedSlots[makeSlotKey(weekNumber, day, moment)]
                    );
                    const stock = getFreezerPortions(state, dish.id);

                    return (
                      <button
                        key={moment}
                        type="button"
                        onClick={() => onOpenDish(dish)}
                        className={`${classes.slotCard} ${
                          isDone ? classes.slotCardDone : ""
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={dish.image}
                          alt=""
                          className={classes.dishThumb}
                          loading="lazy"
                        />

                        <Box className={classes.slotBody}>
                          <Group justify="space-between" gap={4} wrap="wrap">
                            <Text
                              size="xs"
                              fw={700}
                              tt="uppercase"
                              c="var(--color-coral-strong)"
                            >
                              {moment} · {dish.code}
                            </Text>
                            <Group gap={4}>
                              {isSwapped && (
                                <Badge color="coral" variant="light" size="xs">
                                  Cambiado
                                </Badge>
                              )}
                              {isDone && (
                                <Badge color="grass" variant="light" size="xs">
                                  Hecha
                                </Badge>
                              )}
                              {stock > 0 && (
                                <Badge color="sky" variant="light" size="xs">
                                  {stock} cong.
                                </Badge>
                              )}
                            </Group>
                          </Group>

                          <Text fw={700} size="sm" lh={1.25}>
                            {dish.name}
                          </Text>

                          <Text size="xs" fw={600} c="var(--color-ink-soft)">
                            {dish.origin} · {dish.appliance} · B{dish.blockId}
                          </Text>
                        </Box>
                      </button>
                    );
                  })}
                </SimpleGrid>
              </Stack>
            </Box>
          ))}
        </Stack>
      ) : filteredList.length === 0 ? (
        <Box className={classes.panel}>
          <Stack gap="xs" align="center" py="md">
            <Text fw={700} size="md">
              No hay platos con esos filtros
            </Text>
            <Text size="sm" fw={600} c="var(--color-ink-soft)">
              Prueba a quitar algún filtro o cambiar la búsqueda.
            </Text>
            <button
              type="button"
              className={classes.secondaryBtn}
              onClick={clearFilters}
            >
              Limpiar filtros
            </button>
          </Stack>
        </Box>
      ) : (
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="sm">
          {filteredList.map((dish) => {
            const stock = getFreezerPortions(state, dish.id);
            const scheduleText =
              dish.week === "Comodín"
                ? `Comodín · ${dish.moment}`
                : `Sem. ${dish.week} · ${dish.day} · ${dish.moment}`;

            return (
              <button
                key={dish.id}
                type="button"
                onClick={() => onOpenDish(dish)}
                className={classes.slotCard}
                style={{ backgroundColor: "var(--color-paper)" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dish.image}
                  alt=""
                  className={classes.dishThumb}
                  loading="lazy"
                />

                <Box className={classes.slotBody}>
                  <Group justify="space-between" gap={4} wrap="wrap">
                    <Text
                      size="xs"
                      fw={700}
                      tt="uppercase"
                      c="var(--color-coral-strong)"
                    >
                      {dish.code} · {scheduleText}
                    </Text>
                    {stock > 0 && (
                      <Badge color="grass" variant="light" size="xs">
                        {stock} cong.
                      </Badge>
                    )}
                  </Group>

                  <Text fw={700} size="sm" lh={1.25}>
                    {dish.name}
                  </Text>

                  <Text size="xs" fw={600} c="var(--color-ink-soft)">
                    {dish.origin} · {dish.appliance} · Bloque {dish.blockId}
                  </Text>
                </Box>
              </button>
            );
          })}
        </SimpleGrid>
      )}
    </Stack>
  );
}
