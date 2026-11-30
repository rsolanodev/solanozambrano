import { beforeEach, describe, expect, it } from "vitest";
import { fireEvent, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { render } from "@/lib/test-utils";
import RubenCocinaPage from "@/app/ruben/cocina/page";
import {
  adjustFreezerPortions,
  createInitialCocinaState,
  serializeCocinaState,
} from "@/lib/ruben-cocina-storage";

describe("RubenCocinaPage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("renders Hoy tab with day selector, meal cards, and tonight defrost reminder", async () => {
    const user = userEvent.setup();
    render(<RubenCocinaPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /cocina familiar/i })
    ).toBeDefined();

    const backLink = screen.getByRole("link", {
      name: /volver al espacio de rubén/i,
    });
    expect(backLink.getAttribute("href")).toBe("/ruben");

    // Pick Lunes in Semana 1 to have deterministic dishes (ID01 & ID15)
    await user.click(screen.getByRole("button", { name: /^lunes/i }));

    expect(
      screen.getByText("Lentejas estofadas con verduras y pavo")
    ).toBeDefined();
    expect(screen.getByText("Crema de calabaza y lenteja roja")).toBeDefined();

    // Mark lunch done
    const markLunchBtn = screen.getByRole("button", {
      name: /marcar comida hecha/i,
    });
    await user.click(markLunchBtn);
    expect(screen.getByText(/progreso semana 1: 1 de 14 comidas/i)).toBeDefined();

    // Tomorrow is Martes: Carne mechada (needs overnight defrost) & Nuggets (directo a Ninja)
    expect(screen.getByText(/directo a ninja/i)).toBeDefined();
    const defrostCheckbox = screen.getByRole("checkbox", {
      name: /carne mechada venezolana/i,
    });
    expect(defrostCheckbox.getAttribute("aria-checked")).toBe("false");
    await user.click(defrostCheckbox);
    expect(defrostCheckbox.getAttribute("aria-checked")).toBe("true");
  });

  it("allows swapping a meal with a Comodín and opening the dish detail modal", async () => {
    const user = userEvent.setup();
    render(<RubenCocinaPage />);

    await user.click(screen.getByRole("button", { name: /^lunes/i }));

    // Swap Monday Comida with Comodín ID29
    await user.click(
      screen.getByRole("button", { name: /cambiar plato de comida del lunes/i })
    );
    const swapDialog = screen.getByRole("dialog", { name: /cambiar plato/i });
    await user.click(
      within(swapDialog).getByRole("button", {
        name: /estofado de carne ecuatoriano/i,
      })
    );

    expect(screen.getByText("Estofado de carne ecuatoriano")).toBeDefined();

    // Open dish detail modal and close with Escape
    const detailButtons = screen.getAllByRole("button", { name: /ver ficha/i });
    await user.click(detailButtons[0]);

    const detailDialog = screen.getByRole("dialog", {
      name: /estofado de carne ecuatoriano/i,
    });
    expect(detailDialog).toBeDefined();

    await user.keyboard("{Escape}");
    expect(
      screen.queryByRole("dialog", { name: /estofado de carne ecuatoriano/i })
    ).toBeNull();
  });

  it("filters the 30 dishes in the Plan tab via compact selectors", async () => {
    const user = userEvent.setup();
    render(<RubenCocinaPage />);

    await user.click(screen.getByRole("tab", { name: /^plan$/i }));
    await user.selectOptions(screen.getByLabelText(/^vista$/i), "todos");

    const search = screen.getByRole("searchbox", {
      name: /buscar en el catálogo de platos/i,
    });
    await user.type(search, "chilindrón");

    expect(screen.getByText("Pollo al chilindrón suave")).toBeDefined();
    expect(
      screen.queryByText("Lentejas estofadas con verduras y pavo")
    ).toBeNull();

    // Clear and filter by Cocina + Bloque selectors
    await user.click(screen.getByRole("button", { name: /limpiar filtros/i }));
    await user.selectOptions(screen.getByLabelText(/^cocina$/i), "Venezolana");
    await user.selectOptions(screen.getByLabelText(/^bloque$/i), "2");

    expect(screen.getByText("Carne mechada venezolana")).toBeDefined();
    expect(screen.queryByText("Asado negro sin alcohol")).toBeNull();
  });

  it("tracks batch cooking steps, starts a timer, and loads a block to the freezer", async () => {
    const user = userEvent.setup();
    render(<RubenCocinaPage />);

    await user.click(screen.getByRole("tab", { name: /^sesiones$/i }));

    const firstStep = screen.getByRole("checkbox", {
      name: /corte de verduras y jamón/i,
    });
    await user.click(firstStep);
    expect(firstStep.getAttribute("aria-checked")).toBe("true");

    // Start a kitchen timer
    const timerBtn = screen.getAllByRole("button", {
      name: /temporizador 25 min/i,
    })[0];
    await user.click(timerBtn);
    expect(screen.getByText("25:00")).toBeDefined();

    // Load Bloque 1 into freezer (7 dishes)
    await user.click(
      screen.getByRole("button", {
        name: /cargar bloque 1 al congelador/i,
      })
    );
    expect(
      screen.getByText(/añadida 1 tanda de los 7 platos del bloque 1/i)
    ).toBeDefined();
    expect(screen.getByText(/congelador · 7 raciones/i)).toBeDefined();
  });

  it("tracks shopping list items and hides checked items", async () => {
    const user = userEvent.setup();
    render(<RubenCocinaPage />);

    await user.click(screen.getByRole("tab", { name: /compra/i }));

    const brothItem = screen.getByRole("checkbox", {
      name: /caldo de pollo bajo en sal hacendado/i,
    });
    await user.click(brothItem);
    expect(brothItem.getAttribute("aria-checked")).toBe("true");

    await user.click(
      screen.getByRole("button", { name: /ocultar comprados/i })
    );
    expect(
      screen.queryByRole("checkbox", {
        name: /caldo de pollo bajo en sal hacendado/i,
      })
    ).toBeNull();
  });

  it("imports a JSON backup in the Congelador tab and updates freezer totals", async () => {
    const user = userEvent.setup();
    render(<RubenCocinaPage />);

    await user.click(screen.getByRole("tab", { name: /congelador/i }));

    let backupState = createInitialCocinaState();
    backupState = adjustFreezerPortions(backupState, 2, 3, "29/11");
    backupState = adjustFreezerPortions(backupState, 18, 2, "29/11");
    const json = serializeCocinaState(backupState);

    const textarea = screen.getByLabelText(/importar pegando texto json/i);
    fireEvent.change(textarea, { target: { value: json } });

    await user.click(
      screen.getByRole("button", { name: /restaurar copia pegada/i })
    );

    expect(screen.getByText(/copia restaurada correctamente/i)).toBeDefined();
    expect(screen.getByText(/5 raciones en 2 platos/i)).toBeDefined();
  });
});
