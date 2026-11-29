"use client";

import { useRef } from "react";
import { Badge, Box, Group, Stack, Text, Title } from "@mantine/core";
import { useDialogFocus } from "@/app/alaia/useDialogFocus";
import { formatTodayShort, type Dish } from "@/lib/ruben-cocina";
import type { FreezerEntry } from "@/lib/ruben-cocina-storage";
import { CloseIcon, MinusIcon, PlusIcon, SnowflakeIcon } from "../icons";
import modalClasses from "./DishDetailModal.module.css";
import classes from "./cocina.module.css";

type DishDetailModalProps = {
  dish: Dish;
  freezerEntry?: FreezerEntry;
  onClose: () => void;
  onAdjustFreezer: (dishId: number, delta: number) => void;
};

export function DishDetailModal({
  dish,
  freezerEntry,
  onClose,
  onAdjustFreezer,
}: DishDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const { dialogRef } = useDialogFocus({
    onClose,
    initialFocusRef: closeButtonRef,
  });

  const portions = freezerEntry?.portions ?? 0;
  const dateTag = freezerEntry?.updatedAt ?? formatTodayShort();
  const scheduleLabel =
    dish.week === "Comodín"
      ? `Comodín · ${dish.moment}`
      : `Semana ${dish.week} · ${dish.day} · ${dish.moment}`;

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
        aria-labelledby="dish-modal-title"
        className={modalClasses.dialog}
      >
        <Box className={modalClasses.header}>
          <Stack gap={6} style={{ minWidth: 0 }}>
            <Group gap={6} wrap="wrap">
              <Badge color="sky" variant="light" size="sm">
                {dish.code}
              </Badge>
              <Badge color="sun" variant="light" size="sm">
                {dish.origin}
              </Badge>
              <Badge color="grass" variant="light" size="sm">
                Bloque {dish.blockId}
              </Badge>
            </Group>
            <Title id="dish-modal-title" order={2} className={modalClasses.title}>
              {dish.name}
            </Title>
            <Text size="sm" fw={600} c="var(--color-ink-soft)">
              {scheduleLabel} · {dish.appliance}
            </Text>
          </Stack>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha del plato"
            className={modalClasses.closeBtn}
          >
            <CloseIcon size={22} />
          </button>
        </Box>

        <Box className={modalClasses.heroPhotoWrap}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={dish.image}
            alt={dish.name}
            className={modalClasses.heroPhoto}
            loading="eager"
          />
        </Box>

        <Box className={modalClasses.stockBar}>
          <Stack gap={4} style={{ minWidth: 0, flex: "1 1 200px" }}>
            <Group gap={6}>
              <SnowflakeIcon size={16} />
              <Text size="sm" fw={700}>
                Stock en congelador
              </Text>
            </Group>
            <Text size="xs" fw={600} c="var(--color-ink-soft)">
              Etiqueta:{" "}
              <span className={classes.labelCode}>
                {dish.freezeLabel} - {dateTag}
              </span>
            </Text>
          </Stack>

          <Box className={classes.stepper}>
            <button
              type="button"
              onClick={() => onAdjustFreezer(dish.id, -1)}
              disabled={portions === 0}
              aria-label={`Restar ración de ${dish.name}`}
              className={classes.stepperBtn}
            >
              <MinusIcon size={18} />
            </button>
            <span className={classes.stepperValue} aria-live="polite">
              {portions}
            </span>
            <button
              type="button"
              onClick={() => onAdjustFreezer(dish.id, 1)}
              aria-label={`Añadir ración de ${dish.name}`}
              className={classes.stepperBtn}
            >
              <PlusIcon size={18} />
            </button>
          </Box>
        </Box>

        <Stack gap="sm">
          <Box className={classes.infoBox}>
            <span className={classes.infoLabel}>Del congelador a la mesa</span>
            <span className={classes.infoValue}>{dish.defrostMethod}</span>
            <span className={classes.infoValue}>
              <strong>Acompañamiento rápido:</strong> {dish.quickSide}
            </span>
          </Box>

          <Box className={classes.infoBox}>
            <span className={classes.infoLabel}>
              Adaptación sin sal · Postparto y Alaia
            </span>
            <span className={classes.infoValue}>{dish.adaptation}</span>
          </Box>

          <Box className={classes.infoBox}>
            <span className={classes.infoLabel}>Sinergia y congelación</span>
            <span className={classes.infoValue}>{dish.synergy}</span>
            <span className={classes.infoValue}>
              <strong>Formato:</strong> {dish.freezeFormat}
            </span>
          </Box>

          <Stack gap={8}>
            <Text className={classes.infoLabel}>
              Ingredientes (Mercadona / Aldi / Lidl)
            </Text>
            <ul className={modalClasses.ingredientList}>
              {dish.ingredients.map((item) => (
                <li key={item} className={modalClasses.ingredientItem}>
                  {item}
                </li>
              ))}
            </ul>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
