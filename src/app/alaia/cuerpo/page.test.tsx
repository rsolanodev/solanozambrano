import { beforeEach, describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { render } from "@/lib/test-utils";
import BodyPage from "@/app/alaia/cuerpo/page";

const expectedLabels = [
  "Ver el cuerpo",
  "Ver la cabeza",
  "Ver el pelo",
  "Ver el ojo",
  "Ver la oreja",
  "Ver la nariz",
  "Ver la boca",
  "Ver los dientes",
  "Ver la lengua",
  "Ver el brazo",
  "Ver la mano",
  "Ver el dedo",
  "Ver la pierna",
  "Ver el pie",
];

beforeEach(() => {
  window.history.replaceState(null, "", "/alaia/cuerpo");
});

describe("BodyPage", () => {
  it("renders 14 accessible body cards without audio or video", () => {
    render(<BodyPage />);

    expect(screen.getAllByRole("button", { name: /^Ver / })).toHaveLength(14);
    expect(
      screen.getByRole("button", { name: "Ver la nariz" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Ver los dientes" })
    ).toBeInTheDocument();
    expect(document.querySelector("audio")).toBeNull();
    expect(document.querySelector("video")).toBeNull();
  });

  it("links to the MrPotato game", () => {
    render(<BodyPage />);

    expect(
      screen.getByRole("link", { name: "Jugar con MrPotato" })
    ).toHaveAttribute("href", "/alaia/cuerpo/juego");
  });

  it("keeps the catalog order instead of the alphabetical one", () => {
    render(<BodyPage />);

    const labels = screen
      .getAllByRole("button", { name: /^Ver / })
      .map((card) => card.getAttribute("aria-label"));

    expect(labels).toEqual(expectedLabels);
    expect(labels).not.toEqual([...expectedLabels].sort());
  });

  it("opens the detail with the name, prompt, counter and drawing", async () => {
    const user = userEvent.setup();
    render(<BodyPage />);

    await user.click(screen.getByRole("button", { name: "Ver la nariz" }));

    const dialog = screen.getByRole("dialog");
    expect(
      within(dialog).getByRole("heading", { name: "Nariz" })
    ).toBeInTheDocument();
    expect(
      within(dialog).getByText("Ahora, señala tu nariz")
    ).toBeInTheDocument();
    expect(within(dialog).getByText("6 de 14")).toBeInTheDocument();
    expect(
      within(dialog).getByRole("img", { name: /dibujo del signo de «nariz»/i })
    ).toHaveAttribute("src", "/alaia/cuerpo/dibujos/nariz.png");
    expect(within(dialog).getByRole("button", { name: "Cerrar" })).toHaveFocus();
    expect(document.querySelector("audio")).toBeNull();
    expect(document.querySelector("video")).toBeNull();
  });

  it("switches from the drawing to the LSE sign and back", async () => {
    const user = userEvent.setup();
    render(<BodyPage />);

    await user.click(screen.getByRole("button", { name: "Ver la nariz" }));
    await user.click(
      screen.getByRole("button", {
        name: "Ver signo en Lengua de Signos Española",
      })
    );

    expect(
      screen.getByRole("img", { name: /signando «nariz» en lengua de signos/i })
    ).toHaveAttribute("src", "/alaia/cuerpo/signos/nariz.jpg");
    expect(
      screen.getByRole("button", { name: "Ver dibujo" })
    ).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: "Ver dibujo" }));

    expect(
      screen.getByRole("img", { name: /dibujo del signo de «nariz»/i })
    ).toHaveAttribute("src", "/alaia/cuerpo/dibujos/nariz.png");
    expect(
      screen.getByRole("button", {
        name: "Ver signo en Lengua de Signos Española",
      })
    ).toHaveAttribute("aria-pressed", "false");
  });

  it("navigates to the next and previous part", async () => {
    const user = userEvent.setup();
    render(<BodyPage />);

    await user.click(screen.getByRole("button", { name: "Ver la nariz" }));
    await user.click(screen.getByRole("button", { name: "Parte siguiente" }));

    expect(screen.getByRole("heading", { name: "Boca" })).toBeInTheDocument();
    expect(screen.getByText("7 de 14")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Parte anterior" }));
    expect(screen.getByRole("heading", { name: "Nariz" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Parte anterior" }));
    expect(screen.getByRole("heading", { name: "Oreja" })).toBeInTheDocument();
  });

  it("wraps around from the first part to the last and back", async () => {
    const user = userEvent.setup();
    render(<BodyPage />);

    await user.click(screen.getByRole("button", { name: "Ver el cuerpo" }));
    await user.click(screen.getByRole("button", { name: "Parte anterior" }));

    expect(screen.getByRole("heading", { name: "Pie" })).toBeInTheDocument();
    expect(screen.getByText("14 de 14")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Parte siguiente" }));
    expect(screen.getByRole("heading", { name: "Cuerpo" })).toBeInTheDocument();
    expect(screen.getByText("1 de 14")).toBeInTheDocument();
  });

  it("closes with the button and restores focus to the origin card", async () => {
    const user = userEvent.setup();
    render(<BodyPage />);

    const card = screen.getByRole("button", { name: "Ver la nariz" });
    await user.click(card);
    await user.click(screen.getByRole("button", { name: "Cerrar" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await waitFor(() => expect(card).toHaveFocus());
  });

  it("closes with Escape", async () => {
    const user = userEvent.setup();
    render(<BodyPage />);

    await user.click(screen.getByRole("button", { name: "Ver la nariz" }));
    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes when the browser back button is used", async () => {
    const user = userEvent.setup();
    render(<BodyPage />);

    await user.click(screen.getByRole("button", { name: "Ver la nariz" }));
    window.dispatchEvent(new PopStateEvent("popstate"));

    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    );
  });

  it("navigates with the arrow keys", async () => {
    const user = userEvent.setup();
    render(<BodyPage />);

    await user.click(screen.getByRole("button", { name: "Ver la nariz" }));
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("heading", { name: "Boca" })).toBeInTheDocument();

    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("heading", { name: "Nariz" })).toBeInTheDocument();
  });

  it("traps focus inside the dialog", async () => {
    const user = userEvent.setup();
    render(<BodyPage />);

    await user.click(screen.getByRole("button", { name: "Ver la nariz" }));
    const next = screen.getByRole("button", { name: "Parte siguiente" });
    next.focus();
    await user.tab();

    expect(screen.getByRole("button", { name: "Cerrar" })).toHaveFocus();
  });

  it("exposes the detail as an accessible modal", async () => {
    const user = userEvent.setup();
    render(<BodyPage />);

    await user.click(screen.getByRole("button", { name: "Ver la nariz" }));

    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAttribute("aria-labelledby", "body-player-title");
    expect(screen.getByText("6 de 14")).toHaveAttribute("aria-live", "polite");
  });

  it("only requests local body images and no media files", async () => {
    const user = userEvent.setup();
    render(<BodyPage />);

    await user.click(screen.getByRole("button", { name: "Ver la nariz" }));
    await user.click(
      screen.getByRole("button", {
        name: "Ver signo en Lengua de Signos Española",
      })
    );

    expect(document.querySelector("audio")).toBeNull();
    expect(document.querySelector("video")).toBeNull();

    for (const image of screen.getAllByRole("img")) {
      expect(image.getAttribute("src")).toMatch(/^\/alaia\/cuerpo\//);
    }

    for (const element of document.querySelectorAll("[src]")) {
      expect(element.getAttribute("src")).not.toMatch(/^https?:\/\//);
    }
  });
});