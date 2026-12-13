import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { render } from "@/lib/test-utils";
import AlaiaLauncherPage from "@/app/alaia/page";

describe("AlaiaLauncherPage", () => {
  it("renders the Alaia world launcher with both apps", () => {
    render(<AlaiaLauncherPage />);

    expect(
      screen.getByRole("heading", { name: "Mundo de Alaia" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Animales, cuerpo y signos para tocar, mirar y aprender.")
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: /entrar en/i })
    ).toHaveLength(2);
  });

  it("links Animales and Mi cuerpo to their app routes", () => {
    render(<AlaiaLauncherPage />);

    const animales = screen.getByRole("link", { name: "Entrar en Animales" });
    expect(animales.getAttribute("href")).toBe("/alaia/animales");

    const cuerpo = screen.getByRole("link", { name: "Entrar en Mi cuerpo" });
    expect(cuerpo.getAttribute("href")).toBe("/alaia/cuerpo");
  });

  it("shows the description and chips of each app", () => {
    render(<AlaiaLauncherPage />);

    expect(screen.getByText("22 animales")).toBeInTheDocument();
    expect(screen.getByText("Sonidos reales")).toBeInTheDocument();
    expect(screen.getByText("14 partes")).toBeInTheDocument();
    expect(screen.getByText("Dibujos")).toBeInTheDocument();
    expect(screen.getByText("Juego")).toBeInTheDocument();
    expect(screen.getAllByText("Signos LSE")).toHaveLength(2);

    expect(
      screen.getByText(/toca un animal para verlo en movimiento/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/descubre las partes del cuerpo/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/completar la cara de mrpotato/i)
    ).toBeInTheDocument();
  });

  it("links back to profile selection without placeholders", () => {
    render(<AlaiaLauncherPage />);

    const link = screen.getByRole("link", { name: "Volver a perfiles" });
    expect(link.getAttribute("href")).toBe("/");

    expect(screen.queryByText(/muy pronto/i)).not.toBeInTheDocument();
    for (const anchor of screen.getAllByRole("link")) {
      expect(anchor.getAttribute("href")).not.toMatch(/^https?:\/\//);
    }
  });
});