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
  onOpenSwap: (week: 1 | 2, day: WeekDay, moment: MealMoment, currentDishId: number) => void;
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
    <Stack gap="lg">
      {/* Week selector + 7-day strip */}
      <Box className={classes.panel}>
        <Stack gap="md">
          <Group justify="space-between" align="center" wrap="wrap" gap="sm">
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

          <Box className={classes.dayStrip} role="group" aria-label="Días de la semana">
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

          <Stack gap={6}>
            <Group justify="space-between">
              <Text size="sm" fw={700}>
                Progreso Semana {week}: {completedCount} de 14 comidas
              </Text>
              <Text size="sm" fw={700} c="var(--color-ink-soft)">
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
      <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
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
              <Group justify="space-between" align="center" wrap="wrap" gap="xs">
                <Group gap={6}>
                  {moment === "Comida" ? (
                    <SunIcon size={18} />
                  ) : (
                    <MoonIcon size={18} />
                  )}
                  <Text className="text-label" c="var(--color-coral-strong)">
                    {moment} · {dish.code}
                  </Text>
                </Group>

                <Group gap={6}>
                  {isSwapped && (
                    <Badge color="coral" variant="light" size="sm">
                      Cambiado
                    </Badge>
                  )}
                  <Badge
                    color={stock > 0 ? "grass" : "sun"}
                    variant="light"
                    size="sm"
                  >
                    {stock > 0
                      ? `En congelador: ${stock}`
                      : "Sin stock en congelador"}
                  </Badge>
                </Group>
              </Group>

              <Stack gap={6}>
                <Title order={3} className={classes.mealTitle}>
                  {dish.name}
                </Title>
                <Group gap={6}>
                  <Badge color="sky" variant="light" size="sm">
                    {dish.appliance}
                  </Badge>
                  <Badge color="sun" variant="light" size="sm">
                    {dish.origin}
                  </Badge>
                  <Badge color="grass" variant="light" size="sm">
                    Bloque {dish.blockId}
                  </Badge>
                </Group>
              </Stack>

              <Box className={classes.infoBox}>
                <span className={classes.infoLabel}>Cómo regenerar</span>
                <span className={classes.infoValue}>{dish.defrostMethod}</span>
                <span className={classes.infoValue}>
                  <strong>Acompaña con:</strong> {dish.quickSide}
                </span>
              </Box>

              <Text size="sm" fw={600} c="var(--color-ink-soft)">
                <strong>Postparto y Alaia:</strong> {dish.adaptation}
              </Text>

              <Group gap="xs" wrap="wrap" mt="auto">
                <button
                  type="button"
                  onClick={() => onToggleSlotDone(week, selectedDay, moment)}
                  className={isDone ? classes.doneBtn : classes.primaryBtn}
                  style={{ flex: "1 1 190px" }}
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
              </Group>
            </Box>
          );
        })}
      </SimpleGrid>

      {/* Tonight's Defrost Reminder for Tomorrow */}
      <Box className={classes.panelSky}>
        <Stack gap="md">
          <Group justify="space-between" align="center" wrap="wrap" gap="xs">
            <Stack gap={2}>
              <Group gap={6}>
                <SnowflakeIcon size={18} />
                <Text className="text-label" c="var(--color-ink)">
                  Antes de acostarte · Bajar a nevera
                </Text>
              </Group>
              <Title order={3} className={classes.subHeading}>
                Para mañana ({tomorrow.day} · Semana {tomorrow.week})
              </Title>
            </Stack>
          </Group>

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
                    style={{ cursor: "default" }}
                  >
                    <Stack gap={4} style={{ flex: 1 }}>
                      <Group justify="space-between" gap="xs">
                        <Text size="xs" fw={700} tt="uppercase" c="var(--color-ink-soft)">
                          {moment} · {dish.code}
                        </Text>
                        <Badge color="grass" variant="light" size="sm">
                          Directo a Ninja
                        </Badge>
                      </Group>
                      <Text fw={700} size="sm">
                        {dish.name}
                      </Text>
                      <Text size="xs" fw={600} c="var(--color-ink-soft)">
                        No hace falta sacarlo esta noche. {dish.defrostMethod}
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
                  <Stack gap={3} style={{ flex: 1 }}>
                    <Group justify="space-between" gap="xs">
                      <Text size="xs" fw={700} tt="uppercase" c="var(--color-ink-soft)">
                        {moment} · {dish.code}
                      </Text>
                      <Badge
                        color={checked ? "grass" : stock > 0 ? "sky" : "sun"}
                        variant="light"
                        size="sm"
                      >
                        {checked
                          ? "Ya en nevera"
                          : stock > 0
                            ? `Bajar a nevera (${stock} en cong.)`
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
