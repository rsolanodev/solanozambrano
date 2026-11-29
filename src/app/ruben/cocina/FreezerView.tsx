"use client";

import { useMemo, useState, type ChangeEvent } from "react";
import { Badge, Box, Group, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import {
  batchBlocks,
  dishes,
  quickGuideCards,
  type BlockId,
  type Dish,
} from "@/lib/ruben-cocina";
import {
  getFreezerPortions,
  getStockedDishCount,
  getTotalFreezerPortions,
  parseCocinaState,
  serializeCocinaState,
  type CocinaState,
} from "@/lib/ruben-cocina-storage";
import {
  CopyIcon,
  DownloadIcon,
  MinusIcon,
  PlusIcon,
  SnowflakeIcon,
  UploadIcon,
} from "../icons";
import classes from "./cocina.module.css";

type FreezerViewProps = {
  state: CocinaState;
  onAdjustFreezer: (dishId: number, delta: number) => void;
  onStockBlock: (blockId: BlockId) => void;
  onOpenDish: (dish: Dish) => void;
  onImportState: (nextState: CocinaState) => void;
  onResetWeek: (week: 1 | 2) => void;
  onResetAll: () => void;
};

export function FreezerView({
  state,
  onAdjustFreezer,
  onStockBlock,
  onOpenDish,
  onImportState,
  onResetWeek,
  onResetAll,
}: FreezerViewProps) {
  const [showAll, setShowAll] = useState(true);
  const [query, setQuery] = useState("");
  const [importText, setImportText] = useState("");
  const [backupFeedback, setBackupFeedback] = useState<{
    tone: "ok" | "error";
    text: string;
  } | null>(null);
  const [confirmResetAll, setConfirmResetAll] = useState(false);

  const totalPortions = getTotalFreezerPortions(state);
  const stockedCount = getStockedDishCount(state);

  const visibleDishes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return dishes.filter((dish) => {
      const stock = getFreezerPortions(state, dish.id);
      if (!showAll && stock === 0) return false;
      if (q.length > 0) {
        return (
          dish.name.toLowerCase().includes(q) ||
          dish.code.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [state, showAll, query]);

  const handleCopyBackup = async () => {
    const json = serializeCocinaState(state);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(json);
        setBackupFeedback({
          tone: "ok",
          text: "Copia de seguridad copiada al portapapeles. Puedes enviársela a Albany o guardarla.",
        });
        return;
      }
    } catch {
      // Fallback below
    }
    setImportText(json);
    setBackupFeedback({
      tone: "ok",
      text: "Copia generada abajo en el cuadro de texto para que puedas copiarla manualmente.",
    });
  };

  const handleDownloadBackup = () => {
    const json = serializeCocinaState(state);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `cocina-familiar-backup.json`;
    link.click();
    URL.revokeObjectURL(url);
    setBackupFeedback({
      tone: "ok",
      text: "Archivo cocina-familiar-backup.json descargado.",
    });
  };

  const handleImportText = () => {
    const result = parseCocinaState(importText);
    if (!result.ok) {
      setBackupFeedback({ tone: "error", text: result.error });
      return;
    }
    onImportState(result.state);
    setImportText("");
    setBackupFeedback({
      tone: "ok",
      text: "Copia restaurada correctamente. Todo tu progreso está actualizado.",
    });
  };

  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const result = parseCocinaState(text);
      if (!result.ok) {
        setBackupFeedback({ tone: "error", text: result.error });
      } else {
        onImportState(result.state);
        setBackupFeedback({
          tone: "ok",
          text: `Archivo «${file.name}» importado correctamente.`,
        });
      }
    } catch {
      setBackupFeedback({
        tone: "error",
        text: "No se pudo leer el archivo seleccionado.",
      });
    }
    event.target.value = "";
  };

  return (
    <Stack gap="lg">
      {/* Summary + quick block load */}
      <Box className={classes.panel}>
        <Stack gap="md">
          <Group justify="space-between" align="center" wrap="wrap" gap="sm">
            <Stack gap={2}>
              <Group gap={6}>
                <SnowflakeIcon size={18} />
                <Text className="text-label" c="var(--color-coral-strong)">
                  Inventario real del congelador
                </Text>
              </Group>
              <Title order={2} className={classes.sectionHeading}>
                {totalPortions} raciones en {stockedCount} platos
              </Title>
            </Stack>

            <Group gap="xs" wrap="wrap">
              <button
                type="button"
                aria-pressed={!showAll}
                onClick={() => setShowAll(false)}
                className={`${classes.filterChip} ${
                  !showAll ? classes.filterChipActive : ""
                }`}
              >
                Solo con stock ({stockedCount})
              </button>
              <button
                type="button"
                aria-pressed={showAll}
                onClick={() => setShowAll(true)}
                className={`${classes.filterChip} ${
                  showAll ? classes.filterChipActive : ""
                }`}
              >
                Todos los 30 platos
              </button>
            </Group>
          </Group>

          <Stack gap={6}>
            <Text size="xs" fw={700} tt="uppercase" c="var(--color-ink-soft)">
              Carga rápida por bloque (+1 tanda a todos los platos del bloque)
            </Text>
            <Group gap="xs" wrap="wrap">
              {batchBlocks.map((block) => (
                <button
                  key={block.id}
                  type="button"
                  onClick={() => onStockBlock(block.id)}
                  className={classes.secondaryBtn}
                >
                  <PlusIcon size={15} />
                  Bloque {block.id} ({block.dishIds.length})
                </button>
              ))}
            </Group>
          </Stack>

          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filtrar inventario por nombre o código (ej. ID18)..."
            aria-label="Filtrar platos en el congelador"
            className={classes.searchInput}
          />
        </Stack>
      </Box>

      {/* Inventory list */}
      {visibleDishes.length === 0 ? (
        <Box className={classes.panel}>
          <Stack gap="xs" align="center" py="md">
            <Text fw={700}>
              {showAll
                ? "No hay platos que coincidan con esa búsqueda."
                : "Todavía no has cargado raciones en el congelador."}
            </Text>
            {!showAll && (
              <button
                type="button"
                className={classes.secondaryBtn}
                onClick={() => setShowAll(true)}
              >
                Ver los 30 platos para añadir stock
              </button>
            )}
          </Stack>
        </Box>
      ) : (
        <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
          {visibleDishes.map((dish) => {
            const entry = state.freezerStock[dish.id];
            const portions = entry?.portions ?? 0;

            return (
              <Box
                key={dish.id}
                className={classes.panel}
                style={{
                  padding: "16px",
                  borderColor:
                    portions > 0 ? "var(--color-grass)" : "var(--color-line)",
                }}
              >
                <Group justify="space-between" align="center" wrap="nowrap" gap="sm">
                  <button
                    type="button"
                    onClick={() => onOpenDish(dish)}
                    style={{
                      flex: 1,
                      background: "transparent",
                      border: 0,
                      padding: 0,
                      textAlign: "left",
                      color: "inherit",
                      cursor: "pointer",
                    }}
                  >
                    <Stack gap={4}>
                      <Group gap={6} wrap="wrap">
                        <Badge color="sky" variant="light" size="xs">
                          {dish.code}
                        </Badge>
                        <Badge color="sun" variant="light" size="xs">
                          Bloque {dish.blockId}
                        </Badge>
                        {entry && (
                          <Badge color="grass" variant="light" size="xs">
                            Congelado {entry.updatedAt}
                          </Badge>
                        )}
                      </Group>
                      <Text fw={700} size="sm">
                        {dish.name}
                      </Text>
                      <Text size="xs" fw={600} c="var(--color-ink-soft)">
                        {dish.freezeFormat}
                      </Text>
                    </Stack>
                  </button>

                  <Box className={classes.stepper}>
                    <button
                      type="button"
                      onClick={() => onAdjustFreezer(dish.id, -1)}
                      disabled={portions === 0}
                      aria-label={`Restar ración de ${dish.name}`}
                      className={classes.stepperBtn}
                    >
                      <MinusIcon size={16} />
                    </button>
                    <span className={classes.stepperValue}>{portions}</span>
                    <button
                      type="button"
                      onClick={() => onAdjustFreezer(dish.id, 1)}
                      aria-label={`Sumar ración de ${dish.name}`}
                      className={classes.stepperBtn}
                    >
                      <PlusIcon size={16} />
                    </button>
                  </Box>
                </Group>
              </Box>
            );
          })}
        </SimpleGrid>
      )}

      {/* Quick Guide: Freezer to table (PDF page 10) */}
      <Box className={classes.panelSky}>
        <Stack gap="md">
          <Stack gap={4}>
            <Text className="text-label" c="var(--color-ink)">
              Referencia rápida · Modo Sync Ninja Foodi FlexDrawer
            </Text>
            <Title order={2} className={classes.sectionHeading}>
              Del congelador a la mesa
            </Title>
            <Text size="sm" fw={600} c="var(--color-ink-soft)">
              Usa el modo Sync de la Ninja para cocinar la proteína en una zona
              mientras haces patatas gajo, boniato o brócoli en la otra y que
              todo termine al mismo segundo.
            </Text>
          </Stack>

          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="sm">
            {quickGuideCards.map((card) => (
              <Box key={card.id} className={classes.infoBox}>
                <Text fw={700} size="sm">
                  {card.format}
                </Text>
                <Text size="xs" fw={700} c="var(--color-coral-strong)">
                  {card.examples}
                </Text>
                <Text size="xs" fw={600} c="var(--color-ink)">
                  {card.defrostAndRegenerate}
                </Text>
                <Text size="xs" fw={600} c="var(--color-ink-soft)">
                  <strong>Acompañamiento (5–10 min):</strong> {card.quickSide}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Stack>
      </Box>

      {/* Export / Import & Cycle reset */}
      <Box className={classes.panel}>
        <Stack gap="md">
          <Stack gap={4}>
            <Text className="text-label" c="var(--color-coral-strong)">
              Sincronización y copia de seguridad
            </Text>
            <Title order={3} className={classes.subHeading}>
              Pasar el estado entre móviles o reiniciar ciclo
            </Title>
            <Text size="sm" fw={600} c="var(--color-ink-soft)">
              Todo se guarda automáticamente en este dispositivo. Si quieres
              pasarle el estado actual a Albany o cambiar de móvil, copia o
              descarga el archivo JSON e impórtalo allí.
            </Text>
          </Stack>

          <Group gap="xs" wrap="wrap">
            <button
              type="button"
              onClick={handleCopyBackup}
              className={classes.secondaryBtn}
            >
              <CopyIcon size={16} />
              Copiar estado (JSON)
            </button>

            <button
              type="button"
              onClick={handleDownloadBackup}
              className={classes.secondaryBtn}
            >
              <DownloadIcon size={16} />
              Descargar copia (.json)
            </button>

            <label className={classes.secondaryBtn} style={{ cursor: "pointer" }}>
              <UploadIcon size={16} />
              Subir archivo (.json)
              <input
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                style={{ display: "none" }}
              />
            </label>
          </Group>

          <Stack gap="xs">
            <label htmlFor="cocina-import-json" className={classes.infoLabel}>
              Importar pegando texto JSON
            </label>
            <textarea
              id="cocina-import-json"
              value={importText}
              onChange={(event) => setImportText(event.target.value)}
              placeholder='Pega aquí el JSON exportado (empieza por { "version": 1 ... })'
              className={classes.backupTextarea}
            />
            <Group gap="xs" wrap="wrap">
              <button
                type="button"
                onClick={handleImportText}
                className={classes.primaryBtn}
              >
                Restaurar copia pegada
              </button>
            </Group>
          </Stack>

          {backupFeedback && (
            <Box
              role="status"
              className={
                backupFeedback.tone === "ok"
                  ? classes.panelGrass
                  : classes.panelSoft
              }
              style={{ padding: "12px 16px" }}
            >
              <Text size="sm" fw={700}>
                {backupFeedback.text}
              </Text>
            </Box>
          )}

          <Box
            style={{
              borderTop: "2px solid var(--color-line)",
              paddingTop: "16px",
            }}
          >
            <Group justify="space-between" align="center" wrap="wrap" gap="sm">
              <Group gap="xs" wrap="wrap">
                <button
                  type="button"
                  onClick={() => onResetWeek(state.activeWeek)}
                  className={classes.secondaryBtn}
                >
                  Reiniciar Semana {state.activeWeek} (conserva congelador)
                </button>
              </Group>

              {!confirmResetAll ? (
                <button
                  type="button"
                  onClick={() => setConfirmResetAll(true)}
                  className={classes.secondaryBtn}
                >
                  Restablecer todo
                </button>
              ) : (
                <Group gap="xs">
                  <button
                    type="button"
                    onClick={() => {
                      onResetAll();
                      setConfirmResetAll(false);
                      setBackupFeedback({
                        tone: "ok",
                        text: "Se ha restablecido todo el progreso a cero.",
                      });
                    }}
                    className={classes.primaryBtn}
                  >
                    Confirmar borrado total
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmResetAll(false)}
                    className={classes.secondaryBtn}
                  >
                    Cancelar
                  </button>
                </Group>
              )}
            </Group>
          </Box>
        </Stack>
      </Box>
    </Stack>
  );
}
