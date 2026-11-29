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
    <Stack gap="lg">
      {/* 4 Block overview selector */}
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="sm">
        {batchBlocks.map((block) => {
          const stepIds = getBlockStepIds(block.id);
          const done = stepIds.filter((id) => state.checkedSteps[id]).length;
          const pct = stepIds.length > 0 ? Math.round((done / stepIds.length) * 100) : 0;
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
              <Group justify="space-between" gap="xs">
                <Badge color={isSelected ? "coral" : "sky"} variant="light">
                  Bloque {block.id}
                </Badge>
                <Text size="xs" fw={700} c="var(--color-ink-soft)">
                  {block.duration}
                </Text>
              </Group>

              <Text fw={700} size="md">
                {block.shortTitle}
              </Text>

              <Text size="xs" fw={600} c="var(--color-ink-soft)">
                {block.dishIds.length} platos · {done}/{stepIds.length} pasos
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
          <Group gap="md" align="center">
            <ClockIcon size={24} />
            <Stack gap={2}>
              <Text size="xs" fw={700} tt="uppercase" c="var(--color-ink-soft)">
                {timer.remainingSeconds === 0
                  ? "¡Tiempo cumplido!"
                  : "Temporizador activo"}
              </Text>
              <Text fw={700} size="sm">
                {timer.label}
              </Text>
            </Stack>
          </Group>

          <Group gap="xs" align="center">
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
        <Stack gap="lg">
          <Stack gap={6}>
            <Group justify="space-between" align="center" wrap="wrap" gap="xs">
              <Group gap="xs">
                <Badge color="sky" variant="light">
                  {activeBlock.duration}
                </Badge>
                <Badge color="grass" variant="light">
                  {blockDishes.length} platos al congelador
                </Badge>
              </Group>
              <Text size="sm" fw={700} c="var(--color-ink-soft)">
                {completedInBlock} de {blockStepIds.length} pasos hechos
              </Text>
            </Group>

            <Title order={2} className={classes.sectionHeading}>
              {activeBlock.title}
            </Title>
            <Text size="sm" fw={600} c="var(--color-ink-soft)">
              {activeBlock.synergySummary}
            </Text>

            <Group gap={6} wrap="wrap" mt={4}>
              {blockDishes.map((dish) => (
                <button
                  key={dish.id}
                  type="button"
                  onClick={() => onOpenDish(dish)}
                  className={classes.filterChip}
                >
                  {dish.code} · {dish.name}
                </button>
              ))}
            </Group>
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
            <Stack key={phase.id} gap="sm">
              <Group justify="space-between" align="baseline" wrap="wrap">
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
                      <Group
                        align="flex-start"
                        justify="space-between"
                        wrap="nowrap"
                        gap="sm"
                        w="100%"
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
                            flex: 1,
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
                          <Stack gap={4} style={{ flex: 1 }}>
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
                      </Group>

                      <Group gap="xs" wrap="wrap" pl={38}>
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
                      </Group>
                    </Box>
                  );
                })}
              </Stack>
            </Stack>
          ))}

          {/* Finish session CTA */}
          <Box className={classes.panelGrass}>
            <Stack gap="sm">
              <Group justify="space-between" align="center" wrap="wrap" gap="sm">
                <Stack gap={2}>
                  <Text fw={700} size="md">
                    ¿Sesión terminada?
                  </Text>
                  <Text size="sm" fw={600} c="var(--color-ink-soft)">
                    Carga los {blockDishes.length} platos de este bloque al
                    congelador de una vez con la fecha de hoy ({todayStr}).
                  </Text>
                </Stack>

                <Group gap="xs" wrap="wrap">
                  <button
                    type="button"
                    onClick={handleStockBlock}
                    className={classes.primaryBtn}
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
                      Reiniciar pasos del bloque
                    </button>
                  )}
                </Group>
              </Group>

              {stockNotice && (
                <Text role="status" size="sm" fw={700} c="var(--color-ink)">
                  {stockNotice}
                </Text>
              )}
            </Stack>
          </Box>

          {/* Suggested freezer labels table */}
          <Stack gap="xs">
            <Title order={3} className={classes.subHeading}>
              Etiquetas para el congelador · Bloque {activeBlock.id}
            </Title>
            <Box style={{ overflowX: "auto" }}>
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
