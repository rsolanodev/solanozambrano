"use client";

import { useMemo, useRef, useState } from "react";
import { Badge, Box, Stack, Text, Title } from "@mantine/core";
import { useDialogFocus } from "@/app/alaia/useDialogFocus";
import {
  dishes,
  getComodinDishes,
  getDefaultDishForSlot,
  type MealMoment,
  type WeekDay,
} from "@/lib/ruben-cocina";
import {
  getFreezerPortions,
  type CocinaState,
} from "@/lib/ruben-cocina-storage";
import { CloseIcon } from "../icons";
import modalClasses from "./DishDetailModal.module.css";
import classes from "./cocina.module.css";

type SwapDishModalProps = {
  state: CocinaState;
  week: 1 | 2;
  day: WeekDay;
  moment: MealMoment;
  currentDishId: number;
  onSelectDish: (dishId: number | null) => void;
  onClose: () => void;
};

export function SwapDishModal({
  state,
  week,
  day,
  moment,
  currentDishId,
  onSelectDish,
  onClose,
}: SwapDishModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { dialogRef } = useDialogFocus({
    onClose,
    initialFocusRef: closeButtonRef,
  });

  const [query, setQuery] = useState("");
  const defaultDish = getDefaultDishForSlot(week, day, moment);
  const comodines = useMemo(() => getComodinDishes(), []);

  const stockedDishes = useMemo(
    () =>
      dishes.filter(
        (d) =>
          getFreezerPortions(state, d.id) > 0 &&
          d.week !== "Comodín" &&
          d.id !== currentDishId
      ),
    [state, currentDishId]
  );

  const filteredDishes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return dishes.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q) ||
        d.ingredients.some((ing) => ing.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <Box
      className={modalClasses.overlay}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <Box
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="swap-modal-title"
        className={modalClasses.dialog}
      >
        <Box className={modalClasses.header}>
          <Stack gap={4}>
            <Text className="text-label" c="var(--color-coral-strong)">
              Semana {week} · {day} · {moment}
            </Text>
            <Title id="swap-modal-title" order={2} className={modalClasses.title}>
              Cambiar plato
            </Title>
          </Stack>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar selector de cambio"
            className={modalClasses.closeBtn}
          >
            <CloseIcon size={22} />
          </button>
        </Box>

        {defaultDish && defaultDish.id !== currentDishId && (
          <button
            type="button"
            className={classes.secondaryBtn}
            onClick={() => onSelectDish(null)}
          >
            Restaurar plato original ({defaultDish.name})
          </button>
        )}

        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar entre los 30 platos o por ingrediente..."
          aria-label="Buscar plato para sustituir"
          className={classes.searchInput}
        />

        {query.trim().length > 0 ? (
          <Stack gap="xs">
            <Text className={classes.infoLabel}>
              Resultados ({filteredDishes.length})
            </Text>
            {filteredDishes.length === 0 ? (
              <Text size="sm" c="var(--color-ink-soft)" fw={600}>
                No hay platos que coincidan con «{query}».
              </Text>
            ) : (
              filteredDishes.map((dish) => {
                const stock = getFreezerPortions(state, dish.id);
                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => onSelectDish(dish.id)}
                    className={modalClasses.swapOption}
                  >
                    <Box className={modalClasses.swapOptionMain}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={dish.image}
                        alt=""
                        className={classes.dishThumbSm}
                        loading="lazy"
                      />
                      <Stack gap={2} style={{ minWidth: 0 }}>
                        <Text fw={700} size="sm">
                          {dish.code} · {dish.name}
                        </Text>
                        <Text size="xs" c="var(--color-ink-soft)" fw={600}>
                          {dish.appliance} · {dish.origin}
                        </Text>
                      </Stack>
                    </Box>
                    {stock > 0 && (
                      <Badge color="grass" variant="light" size="sm">
                        {stock}
                      </Badge>
                    )}
                  </button>
                );
              })
            )}
          </Stack>
        ) : (
          <Stack gap="md">
            <Stack gap="xs">
              <Text className={classes.infoLabel}>Platos comodín</Text>
              {comodines.map((dish) => {
                const stock = getFreezerPortions(state, dish.id);
                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => onSelectDish(dish.id)}
                    className={modalClasses.swapOption}
                  >
                    <Box className={modalClasses.swapOptionMain}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={dish.image}
                        alt=""
                        className={classes.dishThumbSm}
                        loading="lazy"
                      />
                      <Stack gap={2} style={{ minWidth: 0 }}>
                        <Text fw={700} size="sm">
                          {dish.code} · {dish.name}
                        </Text>
                        <Text size="xs" c="var(--color-ink-soft)" fw={600}>
                          {dish.moment} comodín · {dish.defrostMethod}
                        </Text>
                      </Stack>
                    </Box>
                    <Badge color={stock > 0 ? "grass" : "sun"} variant="light" size="sm">
                      {stock > 0 ? `${stock} cong.` : "Comodín"}
                    </Badge>
                  </button>
                );
              })}
            </Stack>

            {stockedDishes.length > 0 && (
              <Stack gap="xs">
                <Text className={classes.infoLabel}>
                  Otros platos con stock en el congelador
                </Text>
                {stockedDishes.map((dish) => {
                  const stock = getFreezerPortions(state, dish.id);
                  return (
                    <button
                      key={dish.id}
                      type="button"
                      onClick={() => onSelectDish(dish.id)}
                      className={modalClasses.swapOption}
                    >
                      <Box className={modalClasses.swapOptionMain}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={dish.image}
                          alt=""
                          className={classes.dishThumbSm}
                          loading="lazy"
                        />
                        <Stack gap={2} style={{ minWidth: 0 }}>
                          <Text fw={700} size="sm">
                            {dish.code} · {dish.name}
                          </Text>
                          <Text size="xs" c="var(--color-ink-soft)" fw={600}>
                            {dish.defrostMethod}
                          </Text>
                        </Stack>
                      </Box>
                      <Badge color="grass" variant="light" size="sm">
                        {stock} cong.
                      </Badge>
                    </button>
                  );
                })}
              </Stack>
            )}
          </Stack>
        )}
      </Box>
    </Box>
  );
}
