"use client";

import { useEffect, useState } from "react";
import { Badge, Box, Group, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import {
  batchBlocks,
  formatTodayShort,
  getBlockById,
  getBlockStepIds,
  getDishById,
  getDishesByBlock,
  type BlockId,
  type Dish,
} from "@/lib/ruben-cocina";
import type { CocinaState } from "@/lib/ruben-cocina-storage";
import { CheckIcon, ClockIcon, CloseIcon, SnowflakeIcon } from "../icons";
import classes from "./cocina.module.css";

type ActiveTimer = {
  label: string;
  totalSeconds: number;
  remainingSeconds: number;
  running: boolean;
};

type SessionsViewProps = {
  state: CocinaState;
  onToggleStep: (stepId: string) => void;
  onClearBlockSteps: (stepIds: string[]) => void;
  onStockBlock: (blockId: BlockId) => void;
  onOpenDish: (dish: Dish) => void;
};

function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function SessionsView({
  state,
  onToggleStep,
  onClearBlockSteps,
  onStockBlock,
  onOpenDish,
}: SessionsViewProps) {
  const [selectedBlockId, setSelectedBlockId] = useState<BlockId>(1);
  const [timer, setTimer] = useState<ActiveTimer | null>(null);
  const [stockNotice, setStockNotice] = useState<string | null>(null);

  const activeBlock = getBlockById(selectedBlockId) ?? batchBlocks[0];
  const blockDishes = getDishesByBlock(activeBlock.id);
  const blockStepIds = getBlockStepIds(activeBlock.id);
  const completedInBlock = blockStepIds.filter(
    (id) => state.checkedSteps[id]
  ).length;
  const todayStr = formatTodayShort();

  const timerRunning = Boolean(timer?.running && timer.remainingSeconds > 0);

  useEffect(() => {
    if (!timerRunning) return;
    const intervalId = window.setInterval(() => {
      setTimer((prev) => {
        if (!prev || !prev.running) return prev;
        if (prev.remainingSeconds <= 1) {
          return { ...prev, remainingSeconds: 0, running: false };
        }
        return { ...prev, remainingSeconds: prev.remainingSeconds - 1 };
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [timerRunning]);

  const startTimer = (label: string, minutes: number) => {
    const totalSeconds = minutes * 60;
    setTimer({
      label,
      totalSeconds,
      remainingSeconds: totalSeconds,
      running: true,
    });
  };

  const handleStockBlock = () => {
    onStockBlock(activeBlock.id);
    setStockNotice(
      `Añadida 1 tanda de los ${blockDishes.length} platos del Bloque ${activeBlock.id} al congelador.`
    );
  };

  return (
    <Stack gap="md">
      {/* 2x2 on mobile, 4 columns on desktop */}
      <SimpleGrid cols={{ base: 2, lg: 4 }} spacing="xs">
        {batchBlocks.map((block) => {
          const stepIds = getBlockStepIds(block.id);
          const done = stepIds.filter((id) => state.checkedSteps[id]).length;
          const pct =
            stepIds.length > 0 ? Math.round((done / stepIds.length) * 100) : 0;
          const isSelected = block.id === activeBlock.id;

          return (
            <button
              key={block.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                setSelectedBlockId(block.id);
                setStockNotice(null);
              }}
              className={`${classes.blockCard} ${
                isSelected ? classes.blockCardActive : ""
              }`}
            >
              <Group justify="space-between" gap={4} wrap="wrap">
                <Badge
                  color={isSelected ? "coral" : "sky"}
                  variant="light"
                  size="sm"
                >
                  Bloque {block.id}
                </Badge>
                <Text size="xs" fw={700} c="var(--color-ink-soft)">
                  {block.duration}
                </Text>
              </Group>

              <Text fw={700} size="sm" lh={1.25}>
                {block.shortTitle}
              </Text>

              <Text size="xs" fw={600} c="var(--color-ink-soft)">
                {block.dishIds.length} platos · {done}/{stepIds.length}
              </Text>

              <Box className={classes.progressTrack} aria-hidden="true">
                <Box
                  className={classes.progressFill}
                  style={{ width: `${pct}%` }}
                />
              </Box>
            </button>
          );
        })}
      </SimpleGrid>

      {/* Active visual kitchen timer */}
      {timer && (
        <Box
          role="status"
          aria-live="polite"
          className={`${classes.timerBar} ${
            timer.remainingSeconds === 0 ? classes.timerBarDone : ""
          }`}
        >
          <Group gap="sm" align="center" wrap="nowrap">
            <ClockIcon size={22} />
            <Stack gap={1}>
              <Text
                size="xs"
                fw={700}
                tt="uppercase"
                c="var(--color-ink-soft)"
              >
                {timer.remainingSeconds === 0
                  ? "¡Tiempo cumplido!"
                  : "Temporizador activo"}
              </Text>
              <Text fw={700} size="sm">
                {timer.label}
              </Text>
            </Stack>
          </Group>

          <Group gap="xs" align="center" wrap="wrap">
            <span className={classes.timerDigits}>
              {formatCountdown(timer.remainingSeconds)}
            </span>

            {timer.remainingSeconds > 0 && (
              <button
                type="button"
                className={classes.secondaryBtn}
                onClick={() =>
                  setTimer((prev) =>
                    prev ? { ...prev, running: !prev.running } : null
                  )
                }
              >
                {timer.running ? "Pausar" : "Reanudar"}
              </button>
            )}

            <button
              type="button"
              className={classes.secondaryBtn}
              onClick={() =>
                setTimer((prev) =>
                  prev
                    ? {
                        ...prev,
                        remainingSeconds: prev.totalSeconds,
                        running: true,
                      }
                    : null
                )
              }
            >
              Reiniciar
            </button>

            <button
              type="button"
              className={classes.secondaryBtn}
              onClick={() => setTimer(null)}
              aria-label="Cerrar temporizador"
            >
              <CloseIcon size={16} />
            </button>
          </Group>
        </Box>
      )}

      {/* Selected block script */}
      <Box className={classes.panel}>
        <Stack gap="md">
          <Stack gap={6}>
            <Group justify="space-between" align="center" wrap="wrap" gap="xs">
              <Group gap={6}>
                <Badge color="sky" variant="light" size="sm">
                  {activeBlock.duration}
                </Badge>
                <Badge color="grass" variant="light" size="sm">
                  {blockDishes.length} platos
                </Badge>
              </Group>
              <Text size="xs" fw={700} c="var(--color-ink-soft)">
                {completedInBlock} de {blockStepIds.length} pasos hechos
              </Text>
            </Group>

            <Title order={2} className={classes.sectionHeading}>
              {activeBlock.title}
            </Title>
            <Text size="sm" fw={600} c="var(--color-ink-soft)">
              {activeBlock.synergySummary}
            </Text>

            {/* Compact visual dish photo rail */}
            <Box
              className={classes.sessionDishRail}
              aria-label={`Platos del Bloque ${activeBlock.id}`}
            >
              {blockDishes.map((dish) => (
                <button
                  key={dish.id}
                  type="button"
                  onClick={() => onOpenDish(dish)}
                  className={classes.sessionDishCard}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={dish.image}
                    alt=""
                    className={classes.sessionDishPhoto}
                    loading="lazy"
                  />
                  <Text
                    size="xs"
                    fw={700}
                    c="var(--color-coral-strong)"
                    lh={1.1}
                  >
                    {dish.code}
                  </Text>
                  <span className={classes.sessionDishName}>{dish.name}</span>
                </button>
              ))}
            </Box>
          </Stack>

          {/* Night before callout */}
          {activeBlock.nightBefore && (
            <Box className={classes.panelSoft}>
              <Stack gap="xs">
                <Text className="text-label" c="var(--color-ink)">
                  Preparación la noche anterior
                </Text>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={Boolean(
                    state.checkedSteps[activeBlock.nightBefore.id]
                  )}
                  onClick={() => onToggleStep(activeBlock.nightBefore!.id)}
                  className={`${classes.checkRow} ${
                    state.checkedSteps[activeBlock.nightBefore.id]
                      ? classes.checkRowChecked
                      : ""
                  }`}
                >
                  <span
                    className={`${classes.checkBox} ${
                      state.checkedSteps[activeBlock.nightBefore.id]
                        ? classes.checkBoxChecked
                        : ""
                    }`}
                    aria-hidden="true"
                  >
                    {state.checkedSteps[activeBlock.nightBefore.id] && (
                      <CheckIcon size={16} />
                    )}
                  </span>
                  <Text
                    fw={700}
                    size="sm"
                    className={
                      state.checkedSteps[activeBlock.nightBefore.id]
                        ? classes.checkedText
                        : undefined
                    }
                  >
                    {activeBlock.nightBefore.text}
                  </Text>
                </button>
              </Stack>
            </Box>
          )}

          {/* Phases */}
          {activeBlock.phases.map((phase) => (
            <Stack key={phase.id} gap="xs">
              <Group justify="space-between" align="baseline" wrap="wrap" gap={6}>
                <Title order={3} className={classes.subHeading}>
                  {phase.title}
                </Title>
                <Badge color="sun" variant="light" size="sm">
                  {phase.timeRange}
                </Badge>
              </Group>

              <Stack gap="xs">
                {phase.steps.map((step) => {
                  const checked = Boolean(state.checkedSteps[step.id]);
                  return (
                    <Box
                      key={step.id}
                      className={`${classes.checkRow} ${
                        checked ? classes.checkRowChecked : ""
                      }`}
                      style={{ cursor: "default", flexDirection: "column" }}
                    >
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => onToggleStep(step.id)}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 12,
                          width: "100%",
                          background: "transparent",
                          border: 0,
                          padding: 0,
                          textAlign: "left",
                          color: "inherit",
                          cursor: "pointer",
                        }}
                      >
                        <span
                          className={`${classes.checkBox} ${
                            checked ? classes.checkBoxChecked : ""
                          }`}
                          aria-hidden="true"
                        >
                          {checked && <CheckIcon size={16} />}
                        </span>
                        <Stack gap={4} style={{ flex: 1, minWidth: 0 }}>
                          <Group gap={6} wrap="wrap">
                            <Text
                              fw={700}
                              size="sm"
                              className={
                                checked ? classes.checkedText : undefined
                              }
                            >
                              {step.title}
                            </Text>
                            {step.appliance && (
                              <Badge color="sky" variant="light" size="xs">
                                {step.appliance}
                              </Badge>
                            )}
                          </Group>
                          <Text
                            size="sm"
                            fw={600}
                            c="var(--color-ink-soft)"
                            className={
                              checked ? classes.checkedText : undefined
                            }
                          >
                            {step.instruction}
                          </Text>
                        </Stack>
                      </button>

                      <Box className={classes.stepMetaRow}>
                        {step.timerMinutes && (
                          <button
                            type="button"
                            onClick={() =>
                              startTimer(step.title, step.timerMinutes!)
                            }
                            className={classes.secondaryBtn}
                            style={{ minHeight: 38, padding: "4px 12px" }}
                          >
                            <ClockIcon size={15} />
                            Temporizador {step.timerMinutes} min
                          </button>
                        )}
                        {step.dishIds.map((id) => {
                          const dish = getDishById(id);
                          if (!dish) return null;
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => onOpenDish(dish)}
                              className={classes.labelCode}
                              style={{ cursor: "pointer" }}
                              title={`Ver ficha de ${dish.name}`}
                            >
                              {dish.code}
                            </button>
                          );
                        })}
                      </Box>
                    </Box>
                  );
                })}
              </Stack>
            </Stack>
          ))}

          {/* Finish session CTA */}
          <Box className={classes.panelGrass}>
            <Stack gap="sm">
              <Stack gap={2}>
                <Text fw={700} size="md">
                  ¿Sesión terminada?
                </Text>
                <Text size="sm" fw={600} c="var(--color-ink-soft)">
                  Carga los {blockDishes.length} platos del Bloque{" "}
                  {activeBlock.id} al congelador de una vez con fecha {todayStr}.
                </Text>
              </Stack>

              <Group gap="xs" wrap="wrap">
                <button
                  type="button"
                  onClick={handleStockBlock}
                  className={classes.primaryBtn}
                  style={{ flex: "1 1 240px" }}
                >
                  <SnowflakeIcon size={18} />
                  Cargar Bloque {activeBlock.id} al congelador (+1 tanda)
                </button>

                {completedInBlock > 0 && (
                  <button
                    type="button"
                    onClick={() => onClearBlockSteps(blockStepIds)}
                    className={classes.secondaryBtn}
                  >
                    Reiniciar pasos
                  </button>
                )}
              </Group>

              {stockNotice && (
                <Text role="status" size="sm" fw={700} c="var(--color-ink)">
                  {stockNotice}
                </Text>
              )}
            </Stack>
          </Box>

          {/* Suggested freezer labels: Cards on mobile, Table on desktop */}
          <Stack gap="xs">
            <Title order={3} className={classes.subHeading}>
              Etiquetas para el congelador · Bloque {activeBlock.id}
            </Title>

            <Box className={classes.labelCardsMobile}>
              {blockDishes.map((dish) => (
                <Box key={dish.id} className={classes.labelCardItem}>
                  <Text fw={700} size="sm">
                    {dish.name}
                  </Text>
                  <Text size="xs" fw={600} c="var(--color-ink-soft)">
                    {dish.freezeFormat}
                  </Text>
                  <span className={classes.labelCode}>
                    {dish.freezeLabel} - {todayStr}
                  </span>
                </Box>
              ))}
            </Box>

            <Box className={classes.labelTableWrap}>
              <table className={classes.labelTable}>
                <thead>
                  <tr>
                    <th>Plato</th>
                    <th>Formato</th>
                    <th>Etiqueta sugerida</th>
                  </tr>
                </thead>
                <tbody>
                  {blockDishes.map((dish) => (
                    <tr key={dish.id}>
                      <td>
                        <strong>{dish.name}</strong>
                      </td>
                      <td>{dish.freezeFormat}</td>
                      <td>
                        <span className={classes.labelCode}>
                          {dish.freezeLabel} - {todayStr}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Box>
          </Stack>
        </Stack>
      </Box>
    </Stack>
  );
}
