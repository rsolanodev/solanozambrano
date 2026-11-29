"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";
import { Badge, Box, Container, Stack, Text, Title } from "@mantine/core";
import { BackButton } from "@/components/BackButton";
import { Marker } from "@/components/Marker";
import { PageDoodles } from "@/components/PageDoodles";
import {
  getAllShoppingItems,
  getCurrentWeekdayEs,
  type BlockId,
  type Dish,
  type MealMoment,
  type WeekDay,
} from "@/lib/ruben-cocina";
import {
  adjustFreezerPortions,
  clearBlockSteps,
  clearShoppingItems,
  countWeekCompletedSlots,
  createInitialCocinaState,
  getCocinaClientSnapshot,
  getCocinaServerSnapshot,
  getTotalFreezerPortions,
  resetWeekProgress,
  saveCocinaState,
  setSlotSwap,
  stockBlockInFreezer,
  subscribeCocinaState,
  toggleCheckedShopping,
  toggleCheckedStep,
  toggleDefrostChecked,
  toggleSlotCompleted,
  type CocinaState,
} from "@/lib/ruben-cocina-storage";
import {
  BasketIcon,
  CalendarIcon,
  PotIcon,
  SnowflakeIcon,
  SunIcon,
} from "../icons";
import { DishDetailModal } from "./DishDetailModal";
import { FreezerView } from "./FreezerView";
import { PlanView } from "./PlanView";
import { SessionsView } from "./SessionsView";
import { ShoppingView } from "./ShoppingView";
import { SwapDishModal } from "./SwapDishModal";
import { TodayView } from "./TodayView";
import classes from "./cocina.module.css";

type CocinaTab = "hoy" | "plan" | "sesiones" | "compra" | "congelador";

type SwapTarget = {
  week: 1 | 2;
  day: WeekDay;
  moment: MealMoment;
  currentDishId: number;
};

export default function RubenCocinaPage() {
  const state = useSyncExternalStore(
    subscribeCocinaState,
    getCocinaClientSnapshot,
    getCocinaServerSnapshot
  );

  const updateState = useCallback(
    (updater: CocinaState | ((prev: CocinaState) => CocinaState)) => {
      const current = getCocinaClientSnapshot();
      const next = typeof updater === "function" ? updater(current) : updater;
      saveCocinaState(next);
    },
    []
  );

  const [activeTab, setActiveTab] = useState<CocinaTab>("hoy");
  const todayWeekday = useMemo(() => getCurrentWeekdayEs(), []);
  const [selectedDay, setSelectedDay] = useState<WeekDay>(todayWeekday);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [swapTarget, setSwapTarget] = useState<SwapTarget | null>(null);

  const totalFreezerPortions = getTotalFreezerPortions(state);
  const weekDoneCount = countWeekCompletedSlots(state, state.activeWeek);
  const allShopping = useMemo(() => getAllShoppingItems(), []);
  const pendingShoppingCount = allShopping.filter(
    (item) => !state.checkedShopping[item.id]
  ).length;

  const tabs: Array<{
    id: CocinaTab;
    label: string;
    badge?: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "hoy",
      label: "Hoy",
      badge: `${weekDoneCount}/14`,
      icon: <SunIcon size={18} />,
    },
    {
      id: "plan",
      label: "Plan",
      icon: <CalendarIcon size={18} />,
    },
    {
      id: "sesiones",
      label: "Sesiones",
      icon: <PotIcon size={18} />,
    },
    {
      id: "compra",
      label: "Compra",
      badge: pendingShoppingCount > 0 ? String(pendingShoppingCount) : undefined,
      icon: <BasketIcon size={18} />,
    },
    {
      id: "congelador",
      label: "Congelador",
      badge: totalFreezerPortions > 0 ? String(totalFreezerPortions) : undefined,
      icon: <SnowflakeIcon size={18} />,
    },
  ];

  const handleAdjustFreezer = (dishId: number, delta: number) => {
    updateState((prev) => adjustFreezerPortions(prev, dishId, delta));
  };

  const handleStockBlock = (blockId: BlockId) => {
    updateState((prev) => stockBlockInFreezer(prev, blockId, 1));
  };

  return (
    <Box component="main" className={classes.main}>
      <PageDoodles variant="app" />

      <Container size={1140} className={classes.shell}>
        <Box component="header" className={classes.topbar}>
          <BackButton href="/ruben" label="Volver al espacio de Rubén">
            Rubén
          </BackButton>
          <Badge color="sky" variant="light" size="md" className={classes.context}>
            Cocina familiar
          </Badge>
        </Box>

        <Box className={classes.hero}>
          <Box className={classes.heroRow}>
            <Stack gap={6}>
              <Text className="text-label" c="var(--color-coral-strong)">
                Plan saludable · Sin sal añadida
              </Text>
              <Title order={1} className={classes.title}>
                Cocina <Marker>familiar</Marker>
              </Title>
              <Text component="p" className={classes.lead}>
                30 platos mediterráneos, venezolanos y ecuatorianos en 4
                sesiones de batch cooking para Rubén, Albany y Alaia.
              </Text>
            </Stack>

            <Box className={classes.kpiStrip} aria-label="Resumen rápido">
              <span className={classes.kpiPill}>
                Semana {state.activeWeek} · {weekDoneCount}/14 comidas
              </span>
              <span className={classes.kpiPill}>
                Congelador · {totalFreezerPortions} raciones
              </span>
            </Box>
          </Box>
        </Box>

        <Box
          component="nav"
          aria-label="Secciones de Cocina familiar"
          role="tablist"
          className={classes.tabBar}
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`${classes.tabButton} ${
                  isActive ? classes.tabButtonActive : ""
                }`}
              >
                {tab.icon}
                <span className={classes.tabLabel}>{tab.label}</span>
                {tab.badge && (
                  <span className={classes.tabBadge}>{tab.badge}</span>
                )}
              </button>
            );
          })}
        </Box>

        <Box role="tabpanel" aria-label={activeTab}>
          {activeTab === "hoy" && (
            <TodayView
              state={state}
              selectedDay={selectedDay}
              todayWeekday={todayWeekday}
              onSelectDay={setSelectedDay}
              onChangeWeek={(week) =>
                updateState((prev) => ({ ...prev, activeWeek: week }))
              }
              onToggleSlotDone={(week, day, moment) =>
                updateState((prev) => toggleSlotCompleted(prev, week, day, moment))
              }
              onToggleDefrost={(week, day, moment) =>
                updateState((prev) =>
                  toggleDefrostChecked(prev, week, day, moment)
                )
              }
              onOpenDish={setSelectedDish}
              onOpenSwap={(week, day, moment, currentDishId) =>
                setSwapTarget({ week, day, moment, currentDishId })
              }
            />
          )}

          {activeTab === "plan" && (
            <PlanView state={state} onOpenDish={setSelectedDish} />
          )}

          {activeTab === "sesiones" && (
            <SessionsView
              state={state}
              onToggleStep={(stepId) =>
                updateState((prev) => toggleCheckedStep(prev, stepId))
              }
              onClearBlockSteps={(stepIds) =>
                updateState((prev) => clearBlockSteps(prev, stepIds))
              }
              onStockBlock={handleStockBlock}
              onOpenDish={setSelectedDish}
            />
          )}

          {activeTab === "compra" && (
            <ShoppingView
              state={state}
              onToggleItem={(itemId) =>
                updateState((prev) => toggleCheckedShopping(prev, itemId))
              }
              onClearSection={(itemIds) =>
                updateState((prev) => clearShoppingItems(prev, itemIds))
              }
            />
          )}

          {activeTab === "congelador" && (
            <FreezerView
              state={state}
              onAdjustFreezer={handleAdjustFreezer}
              onStockBlock={handleStockBlock}
              onOpenDish={setSelectedDish}
              onImportState={(nextState) => updateState(nextState)}
              onResetWeek={(week) =>
                updateState((prev) => resetWeekProgress(prev, week))
              }
              onResetAll={() => updateState(createInitialCocinaState())}
            />
          )}
        </Box>

        <Text component="p" className={classes.footer}>
          Una sola olla sin sal ni picante · Batch cooking en 4 bloques
          cronometrados.
        </Text>
      </Container>

      {selectedDish && (
        <DishDetailModal
          dish={selectedDish}
          freezerEntry={state.freezerStock[selectedDish.id]}
          onClose={() => setSelectedDish(null)}
          onAdjustFreezer={handleAdjustFreezer}
        />
      )}

      {swapTarget && (
        <SwapDishModal
          state={state}
          week={swapTarget.week}
          day={swapTarget.day}
          moment={swapTarget.moment}
          currentDishId={swapTarget.currentDishId}
          onSelectDish={(dishId) => {
            updateState((prev) =>
              setSlotSwap(
                prev,
                swapTarget.week,
                swapTarget.day,
                swapTarget.moment,
                dishId
              )
            );
            setSwapTarget(null);
          }}
          onClose={() => setSwapTarget(null)}
        />
      )}
    </Box>
  );
}
