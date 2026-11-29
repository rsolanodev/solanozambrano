"use client";

import { useState } from "react";
import { Badge, Box, Group, Stack, Text, Title } from "@mantine/core";
import {
  shoppingSections,
  shoppingTip,
  type ShoppingSectionId,
} from "@/lib/ruben-cocina";
import type { CocinaState } from "@/lib/ruben-cocina-storage";
import { CheckIcon, CopyIcon } from "../icons";
import classes from "./cocina.module.css";

type ShoppingViewProps = {
  state: CocinaState;
  onToggleItem: (itemId: string) => void;
  onClearSection: (itemIds: string[]) => void;
};

export function ShoppingView({
  state,
  onToggleItem,
  onClearSection,
}: ShoppingViewProps) {
  const [sectionId, setSectionId] = useState<ShoppingSectionId>("despensa");
  const [hideChecked, setHideChecked] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);

  const activeSection =
    shoppingSections.find((s) => s.id === sectionId) ?? shoppingSections[0];
  const sectionItems = activeSection.groups.flatMap((g) => g.items);
  const checkedCount = sectionItems.filter(
    (item) => state.checkedShopping[item.id]
  ).length;
  const pendingItems = sectionItems.filter(
    (item) => !state.checkedShopping[item.id]
  );

  const handleCopyPending = async () => {
    const lines: string[] = [activeSection.title, ""];
    for (const group of activeSection.groups) {
      const pendingInGroup = group.items.filter(
        (item) => !state.checkedShopping[item.id]
      );
      if (pendingInGroup.length === 0) continue;
      lines.push(group.title.toUpperCase());
      for (const item of pendingInGroup) {
        lines.push(`- ${item.label}${item.note ? ` (${item.note})` : ""}`);
      }
      lines.push("");
    }

    const text =
      pendingItems.length === 0
        ? `${activeSection.title}: todo en el carrito.`
        : lines.join("\n").trim();

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        setCopyFeedback(
          `Lista copiada (${pendingItems.length} pendientes). Lista para pegar.`
        );
        return;
      }
    } catch {
      // Fallback below
    }
    setCopyFeedback("No se pudo acceder al portapapeles en este navegador.");
  };

  return (
    <Stack gap="md">
      {/* Tip banner */}
      <Box className={classes.panelSoft}>
        <Text size="sm" fw={600} c="var(--color-ink)">
          {shoppingTip}
        </Text>
      </Box>

      {/* Section picker */}
      <Box className={classes.panel}>
        <Stack gap="sm">
          <Box
            className={classes.chipRail}
            role="group"
            aria-label="Elegir lista de compra"
          >
            {shoppingSections.map((sec) => {
              const items = sec.groups.flatMap((g) => g.items);
              const done = items.filter(
                (item) => state.checkedShopping[item.id]
              ).length;
              const isSelected = sec.id === activeSection.id;

              return (
                <button
                  key={sec.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSectionId(sec.id);
                    setCopyFeedback(null);
                  }}
                  className={`${classes.filterChip} ${
                    isSelected ? classes.filterChipActive : ""
                  }`}
                >
                  <span>{sec.shortTitle}</span>
                  <Badge
                    color={
                      done === items.length && items.length > 0
                        ? "grass"
                        : "sun"
                    }
                    variant="light"
                    size="xs"
                  >
                    {done}/{items.length}
                  </Badge>
                </button>
              );
            })}
          </Box>

          <Stack gap={2}>
            <Title order={2} className={classes.sectionHeading}>
              {activeSection.title}
            </Title>
            <Text size="sm" fw={600} c="var(--color-ink-soft)">
              {activeSection.subtitle}
            </Text>
          </Stack>

          <Group justify="space-between" align="center" wrap="wrap" gap="xs">
            <Text size="sm" fw={700}>
              {checkedCount} de {sectionItems.length} en el carrito
            </Text>

            <Group gap="xs" wrap="wrap">
              <button
                type="button"
                aria-pressed={hideChecked}
                onClick={() => setHideChecked((prev) => !prev)}
                className={`${classes.filterChip} ${
                  hideChecked ? classes.filterChipActive : ""
                }`}
              >
                {hideChecked ? "Mostrando pendientes" : "Ocultar comprados"}
              </button>

              <button
                type="button"
                onClick={handleCopyPending}
                className={classes.secondaryBtn}
              >
                <CopyIcon size={16} />
                Copiar pendientes
              </button>

              {checkedCount > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onClearSection(sectionItems.map((item) => item.id))
                  }
                  className={classes.secondaryBtn}
                >
                  Desmarcar
                </button>
              )}
            </Group>
          </Group>

          {copyFeedback && (
            <Text role="status" size="sm" fw={700} c="var(--color-ink)">
              {copyFeedback}
            </Text>
          )}
        </Stack>
      </Box>

      {/* Checklist groups */}
      {hideChecked && pendingItems.length === 0 ? (
        <Box className={classes.panelGrass}>
          <Stack gap="xs" align="center" py="sm">
            <Text fw={700} size="md">
              ¡Sección completa! Todo está en el carrito.
            </Text>
            <button
              type="button"
              className={classes.secondaryBtn}
              onClick={() => setHideChecked(false)}
            >
              Ver artículos marcados
            </button>
          </Stack>
        </Box>
      ) : (
        <Stack gap="sm">
          {activeSection.groups.map((group) => {
            const visibleItems = hideChecked
              ? group.items.filter((item) => !state.checkedShopping[item.id])
              : group.items;

            if (visibleItems.length === 0) return null;

            return (
              <Box key={group.id} className={classes.panel}>
                <Stack gap="sm">
                  <Group justify="space-between" align="center">
                    <Title order={3} className={classes.subHeading}>
                      {group.title}
                    </Title>
                    <Text size="xs" fw={700} c="var(--color-ink-soft)">
                      {
                        group.items.filter(
                          (item) => state.checkedShopping[item.id]
                        ).length
                      }
                      /{group.items.length}
                    </Text>
                  </Group>

                  <Stack gap="xs">
                    {visibleItems.map((item) => {
                      const checked = Boolean(state.checkedShopping[item.id]);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => onToggleItem(item.id)}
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
                          <Stack gap={2} style={{ flex: 1, minWidth: 0 }}>
                            <Text
                              fw={700}
                              size="sm"
                              className={
                                checked ? classes.checkedText : undefined
                              }
                            >
                              {item.label}
                            </Text>
                            {item.note && (
                              <Text
                                size="xs"
                                fw={600}
                                c="var(--color-ink-soft)"
                              >
                                {item.note}
                              </Text>
                            )}
                          </Stack>
                        </button>
                      );
                    })}
                  </Stack>
                </Stack>
              </Box>
            );
          })}
        </Stack>
      )}
    </Stack>
  );
}
