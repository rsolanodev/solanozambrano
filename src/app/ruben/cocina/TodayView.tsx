"use client";

import { Badge, Box, Group, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import {
  getDefaultDishForSlot,
  getNextDaySlot,
  goldenRules,
  MEAL_MOMENTS,
  WEEK_DAYS,
  type Dish,
  type MealMoment,
  type WeekDay,
} from "@/lib/ruben-cocina";
import {
  countWeekCompletedSlots,
  getEffectiveDishForSlot,
  getFreezerPortions,
  makeSlotKey,
  type CocinaState,
} from "@/lib/ruben-cocina-storage";
import {
  CheckIcon,
  MoonIcon,
  SnowflakeIcon,
  SunIcon,
  SwapIcon,
} from "../icons";
import classes from "./cocina.module.css";

const SHORT_DAY: Record<WeekDay, string> = {
  Lunes: "Lun",
  Martes: "Mar",
  Miércoles: "Mié",
  Jueves: "Jue",
  Viernes: "Vie",
  Sábado: "Sáb",
  Domingo: "Dom",
};

type TodayViewProps = {
  state: CocinaState;
  selectedDay: WeekDay;
  todayWeekday: WeekDay;
  onSelectDay: (day: WeekDay) => void;
  onChangeWeek: (week: 1 | 2) => void;
  onToggleSlotDone: (week: 1 | 2, day: WeekDay, moment: MealMoment) => void;
  onToggleDefrost: (week: 1 | 2, day: WeekDay, moment: MealMoment) => void;
  onOpenDish: (dish: Dish) => void;
  onOpenSwap: (
    week: 1 | 2,
    day: WeekDay,
    moment: MealMoment,
    currentDishId: number
  ) => void;
};

export function TodayView({
  state,
  selectedDay,
  todayWeekday,
  onSelectDay,
  onChangeWeek,
  onToggleSlotDone,
  onToggleDefrost,
  onOpenDish,
  onOpenSwap,
}: TodayViewProps) {
  const week = state.activeWeek;
  const completedCount = countWeekCompletedSlots(state, week);
  const progressPercent = Math.round((completedCount / 14) * 100);
  const tomorrow = getNextDaySlot(week, selectedDay);

  return (
    <Stack gap="md">
      {/* Week selector + 7-day strip */}
      <Box className={classes.panel}>
        <Stack gap="sm">
          <Group justify="space-between" align="center" wrap="wrap" gap="xs">
            <Stack gap={2}>
              <Text className="text-label" c="var(--color-coral-strong)">
                Rutina diaria · Semana {week}
              </Text>
              <Title order={2} className={classes.sectionHeading}>
                {selectedDay}
                {selectedDay === todayWeekday ? " (hoy)" : ""}
              </Title>
            </Stack>

            <Group gap="xs" role="group" aria-label="Elegir semana activa">
              {([1, 2] as const).map((w) => (
                <button
                  key={w}
                  type="button"
                  aria-pressed={week === w}
                  onClick={() => onChangeWeek(w)}
                  className={`${classes.filterChip} ${
                    week === w ? classes.filterChipActive : ""
                  }`}
                >
                  Semana {w}
                </button>
              ))}
            </Group>
          </Group>

          <Box
            className={classes.dayStrip}
            role="group"
            aria-label="Días de la semana"
          >
            {WEEK_DAYS.map((day) => {
              const lunchDone = Boolean(
                state.completedSlots[makeSlotKey(week, day, "Comida")]
              );
              const dinnerDone = Boolean(
                state.completedSlots[makeSlotKey(week, day, "Cena")]
              );
              const isSelected = day === selectedDay;
              return (
                <button
                  key={day}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`${day}${day === todayWeekday ? " (hoy)" : ""}`}
                  onClick={() => onSelectDay(day)}
                  className={`${classes.dayPill} ${
                    isSelected ? classes.dayPillActive : ""
                  }`}
                >
                  <span>{SHORT_DAY[day]}</span>
                  <span className={classes.dayDots} aria-hidden="true">
                    <span
                      className={`${classes.dayDot} ${
                        lunchDone ? classes.dayDotDone : ""
                      }`}
                    />
                    <span
                      className={`${classes.dayDot} ${
                        dinnerDone ? classes.dayDotDone : ""
                      }`}
                    />
                  </span>
                </button>
              );
            })}
          </Box>

          <Stack gap={4}>
            <Group justify="space-between">
              <Text size="xs" fw={700}>
                Progreso Semana {week}: {completedCount} de 14 comidas
              </Text>
              <Text size="xs" fw={700} c="var(--color-ink-soft)">
                {progressPercent}%
              </Text>
            </Group>
            <Box className={classes.progressTrack} aria-hidden="true">
              <Box
                className={classes.progressFill}
                style={{ width: `${progressPercent}%` }}
              />
            </Box>
          </Stack>
        </Stack>
      </Box>

      {/* Today's Lunch & Dinner */}
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
        {MEAL_MOMENTS.map((moment) => {
          const dish = getEffectiveDishForSlot(state, week, selectedDay, moment);
          if (!dish) return null;

          const defaultDish = getDefaultDishForSlot(week, selectedDay, moment);
          const isSwapped = defaultDish && defaultDish.id !== dish.id;
          const slotKey = makeSlotKey(week, selectedDay, moment);
          const isDone = Boolean(state.completedSlots[slotKey]);
          const stock = getFreezerPortions(state, dish.id);

          return (
            <Box
              key={moment}
              component="article"
              className={`${classes.mealCard} ${
                isDone ? classes.mealCardDone : ""
              }`}
            >
              <Box className={classes.mealPhotoWrap}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dish.image}
                  alt={dish.name}
                  className={classes.mealPhoto}
                  loading="eager"
                />
                <Box className={classes.photoOverlayRow}>
                  <span className={classes.photoPill}>
                    {moment === "Comida" ? (
                      <SunIcon size={13} />
                    ) : (
                      <MoonIcon size={13} />
                    )}
                    {moment} · {dish.code}
                  </span>

                  <span
                    className={`${classes.photoPill} ${
                      stock > 0 ? classes.photoPillGrass : classes.photoPillSun
                    }`}
                  >
                    {stock > 0 ? `Congelador: ${stock}` : "Sin stock"}
                  </span>
                </Box>
              </Box>

              <Stack gap={4}>
                <Group justify="space-between" align="flex-start" gap="xs">
                  <Title order={3} className={classes.mealTitle}>
                    {dish.name}
                  </Title>
                  {isSwapped && (
                    <Badge color="coral" variant="light" size="sm">
                      Cambiado
                    </Badge>
                  )}
                </Group>
                <Text size="xs" fw={700} c="var(--color-ink-soft)">
                  {dish.appliance} · {dish.origin} · Bloque {dish.blockId}
                </Text>
              </Stack>

              <Box className={classes.infoBox}>
                <span className={classes.infoLabel}>Cómo regenerar</span>
                <span className={classes.infoValue}>{dish.defrostMethod}</span>
                <span className={classes.infoValue}>
                  <strong>Acompaña con:</strong> {dish.quickSide}
                </span>
              </Box>

              <Text size="xs" fw={600} c="var(--color-ink-soft)">
                <strong>Postparto y Alaia:</strong> {dish.adaptation}
              </Text>

              <Box className={classes.mealActions}>
                <button
                  type="button"
                  onClick={() => onToggleSlotDone(week, selectedDay, moment)}
                  className={`${
                    isDone ? classes.doneBtn : classes.primaryBtn
                  } ${classes.mealPrimaryAction}`}
                >
                  <CheckIcon size={18} />
                  {isDone
                    ? `${moment} hecha`
                    : stock > 0
                      ? `Marcar hecha (-1 cong.)`
                      : `Marcar ${moment.toLowerCase()} hecha`}
                </button>

                <button
                  type="button"
                  onClick={() => onOpenDish(dish)}
                  className={classes.secondaryBtn}
                >
                  Ver ficha
                </button>

                <button
                  type="button"
                  onClick={() => onOpenSwap(week, selectedDay, moment, dish.id)}
                  className={classes.secondaryBtn}
                  aria-label={`Cambiar plato de ${moment} del ${selectedDay}`}
                >
                  <SwapIcon size={16} />
                  Cambiar
                </button>
              </Box>
            </Box>
          );
        })}
      </SimpleGrid>

      {/* Tonight's Defrost Reminder for Tomorrow */}
      <Box className={classes.panelSky}>
        <Stack gap="sm">
          <Stack gap={2}>
            <Group gap={6}>
              <SnowflakeIcon size={16} />
              <Text className="text-label" c="var(--color-ink)">
                Antes de acostarte · Bajar a nevera
              </Text>
            </Group>
            <Title order={3} className={classes.subHeading}>
              Para mañana ({tomorrow.day} · Semana {tomorrow.week})
            </Title>
          </Stack>

          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="sm">
            {MEAL_MOMENTS.map((moment) => {
              const dish = getEffectiveDishForSlot(
                state,
                tomorrow.week,
                tomorrow.day,
                moment
              );
              if (!dish) return null;

              const key = makeSlotKey(tomorrow.week, tomorrow.day, moment);
              const checked = Boolean(state.defrostChecked[key]);
              const stock = getFreezerPortions(state, dish.id);

              if (!dish.needsOvernightDefrost) {
                return (
                  <Box
                    key={moment}
                    className={classes.checkRow}
                    style={{ cursor: "default", alignItems: "center" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={dish.image}
                      alt=""
                      className={classes.dishThumbSm}
                      loading="lazy"
                    />
                    <Stack gap={3} style={{ flex: 1, minWidth: 0 }}>
                      <Group justify="space-between" gap="xs" wrap="wrap">
                        <Text
                          size="xs"
                          fw={700}
                          tt="uppercase"
                          c="var(--color-ink-soft)"
                        >
                          {moment} · {dish.code}
                        </Text>
                        <Badge color="grass" variant="light" size="xs">
                          Directo a Ninja
                        </Badge>
                      </Group>
                      <Text fw={700} size="sm">
                        {dish.name}
                      </Text>
                      <Text size="xs" fw={600} c="var(--color-ink-soft)">
                        No hace falta sacarlo esta noche.
                      </Text>
                    </Stack>
                  </Box>
                );
              }

              return (
                <button
                  key={moment}
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  onClick={() =>
                    onToggleDefrost(tomorrow.week, tomorrow.day, moment)
                  }
                  className={`${classes.checkRow} ${
                    checked ? classes.checkRowChecked : ""
                  }`}
                >
                  <span
                    className={`${classes.checkBox} ${
                      checked ? classes.checkBoxChecked : ""
                    }`}
                    aria-hidden="true"
                  >
                    {checked && <CheckIcon size={16} />}
                  </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={dish.image}
                    alt=""
                    className={classes.dishThumbSm}
                    loading="lazy"
                  />
                  <Stack gap={3} style={{ flex: 1, minWidth: 0 }}>
                    <Group justify="space-between" gap="xs" wrap="wrap">
                      <Text
                        size="xs"
                        fw={700}
                        tt="uppercase"
                        c="var(--color-ink-soft)"
                      >
                        {moment} · {dish.code}
                      </Text>
                      <Badge
                        color={checked ? "grass" : stock > 0 ? "sky" : "sun"}
                        variant="light"
                        size="xs"
                      >
                        {checked
                          ? "Ya en nevera"
                          : stock > 0
                            ? `Bajar (${stock} cong.)`
                            : "Bajar a nevera"}
                      </Badge>
                    </Group>
                    <Text
                      fw={700}
                      size="sm"
                      className={checked ? classes.checkedText : undefined}
                    >
                      {dish.name}
                    </Text>
                    <Text size="xs" fw={600} c="var(--color-ink-soft)">
                      {dish.defrostMethod}
                    </Text>
                  </Stack>
                </button>
              );
            })}
          </SimpleGrid>
        </Stack>
      </Box>

      {/* Golden Rules */}
      <Box className={classes.panelSoft}>
        <Stack gap="sm">
          <Text className="text-label" c="var(--color-ink)">
            Reglas de oro de los próximos 4 meses
          </Text>
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
            {goldenRules.map((rule) => (
              <Box key={rule.id} className={classes.infoBox}>
                <Text fw={700} size="sm">
                  {rule.title}
                </Text>
                <Text size="xs" fw={600} c="var(--color-ink-soft)">
                  {rule.detail}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Stack>
      </Box>
    </Stack>
  );
}
