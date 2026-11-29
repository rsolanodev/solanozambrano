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
  const [onlyStocked, setOnlyStocked] = useState(false);

  const hasFilters =
    query.trim().length > 0 ||
    originFilter !== "Todas" ||
    blockFilter !== "all" ||
    onlyStocked ||
    scope === "todos";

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
      if (onlyStocked && getFreezerPortions(state, dish.id) === 0) {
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
  }, [query, originFilter, blockFilter, onlyStocked, state]);

  const filteredList = useMemo(() => {
    let base: Dish[] = dishes;
    if (scope === "semana-1") base = dishes.filter((d) => d.week === 1);
    if (scope === "semana-2") base = dishes.filter((d) => d.week === 2);
    if (scope === "comodines") base = getComodinDishes();
    return base.filter(matchesFilters);
  }, [scope, matchesFilters]);

  const weekNumber: 1 | 2 | null =
    scope === "semana-1" ? 1 : scope === "semana-2" ? 2 : null;

  return (
    <Stack gap="lg">
      <Box className={classes.panel}>
        <Stack gap="md">
          <Group justify="space-between" align="center" wrap="wrap" gap="sm">
            <Stack gap={2}>
              <Text className="text-label" c="var(--color-coral-strong)">
                Plan quincenal sin repetir
              </Text>
              <Title order={2} className={classes.sectionHeading}>
                30 platos listos para congelar
              </Title>
            </Stack>

            <Group gap="xs" role="group" aria-label="Elegir vista del plan">
              {(
                [
                  { id: "semana-1", label: "Semana 1 (14)" },
                  { id: "semana-2", label: "Semana 2 (14)" },
                  { id: "comodines", label: "Comodines (2)" },
                  { id: "todos", label: "Todos (30)" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={scope === item.id}
                  onClick={() => setScope(item.id)}
                  className={`${classes.filterChip} ${
                    scope === item.id ? classes.filterChipActive : ""
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </Group>
          </Group>

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar plato, ingrediente, Ninja, olla o código (ej. ID02)..."
            aria-label="Buscar en el catálogo de platos"
            className={classes.searchInput}
          />

          <Stack gap="xs">
            <Group gap="xs" wrap="wrap" role="group" aria-label="Filtrar por cocina">
              {ORIGINS.map((origin) => (
                <button
                  key={origin}
                  type="button"
                  aria-pressed={originFilter === origin}
                  onClick={() => setOriginFilter(origin)}
                  className={`${classes.filterChip} ${
                    originFilter === origin ? classes.filterChipActive : ""
                  }`}
                >
                  {origin === "Todas" ? "Todas las cocinas" : origin}
                </button>
              ))}
            </Group>

            <Group gap="xs" wrap="wrap" role="group" aria-label="Filtrar por bloque y stock">
              <button
                type="button"
                aria-pressed={blockFilter === "all"}
                onClick={() => setBlockFilter("all")}
                className={`${classes.filterChip} ${
                  blockFilter === "all" ? classes.filterChipActive : ""
                }`}
              >
                Todos los bloques
              </button>
              {([1, 2, 3, 4] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  aria-pressed={blockFilter === b}
                  onClick={() => setBlockFilter(b)}
                  className={`${classes.filterChip} ${
                    blockFilter === b ? classes.filterChipActive : ""
                  }`}
                >
                  Bloque {b}
                </button>
              ))}
              <button
                type="button"
                aria-pressed={onlyStocked}
                onClick={() => setOnlyStocked((prev) => !prev)}
                className={`${classes.filterChip} ${
                  onlyStocked ? classes.filterChipActive : ""
                }`}
              >
                Solo en congelador
              </button>
            </Group>
          </Stack>
        </Stack>
      </Box>

      {/* Weekly Calendar View (when viewing Semana 1 or 2 without narrowing filters) */}
      {weekNumber !== null && !hasFilters ? (
        <Stack gap="md">
          {WEEK_DAYS.map((day) => (
            <Box key={day} className={classes.panel}>
              <Stack gap="sm">
                <Title order={3} className={classes.subHeading}>
                  {day}
                </Title>
                <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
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
                        <Group justify="space-between" gap="xs" wrap="wrap">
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
                                {stock} en cong.
                              </Badge>
                            )}
                          </Group>
                        </Group>

                        <Text fw={700} size="md">
                          {dish.name}
                        </Text>

                        <Group gap={6} wrap="wrap">
                          <Badge color="sun" variant="light" size="xs">
                            {dish.origin}
                          </Badge>
                          <Badge color="sky" variant="light" size="xs">
                            {dish.appliance}
                          </Badge>
                          <Badge color="grass" variant="light" size="xs">
                            Bloque {dish.blockId}
                          </Badge>
                        </Group>

                        <Text size="xs" fw={600} c="var(--color-ink-soft)">
                          Acompañamiento: {dish.quickSide}
                        </Text>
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
              onClick={() => {
                setQuery("");
                setOriginFilter("Todas");
                setBlockFilter("all");
                setOnlyStocked(false);
              }}
            >
              Limpiar filtros
            </button>
          </Stack>
        </Box>
      ) : (
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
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
                <Group justify="space-between" gap="xs" wrap="wrap">
                  <Text size="xs" fw={700} tt="uppercase" c="var(--color-coral-strong)">
                    {dish.code} · {scheduleText}
                  </Text>
                  {stock > 0 && (
                    <Badge color="grass" variant="light" size="sm">
                      {stock} en cong.
                    </Badge>
                  )}
                </Group>

                <Text fw={700} size="md">
                  {dish.name}
                </Text>

                <Group gap={6} wrap="wrap">
                  <Badge color="sun" variant="light" size="xs">
                    {dish.origin}
                  </Badge>
                  <Badge color="sky" variant="light" size="xs">
                    {dish.appliance}
                  </Badge>
                  <Badge color="grass" variant="light" size="xs">
                    Bloque {dish.blockId}
                  </Badge>
                </Group>

                <Text size="xs" fw={600} c="var(--color-ink-soft)">
                  {dish.defrostMethod}
                </Text>
              </button>
            );
          })}
        </SimpleGrid>
      )}
    </Stack>
  );
}
