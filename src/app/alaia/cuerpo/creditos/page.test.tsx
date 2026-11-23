import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { render } from "@/lib/test-utils";
import BodyCreditsPage from "@/app/alaia/cuerpo/creditos/page";

const partNames = [
  "Cuerpo",
  "Cabeza",
  "Pelo",
  "Ojo",
  "Oreja",
  "Nariz",
  "Boca",
  "Dientes",
  "Lengua",
  "Brazo",
  "Mano",
  "Dedo",
  "Pierna",
  "Pie",
];

describe("BodyCreditsPage", () => {
  it("lists the 14 CNSE sources with author and license", () => {
    render(<BodyCreditsPage />);

    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(14);
    for (const name of partNames) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    }

    expect(screen.getAllByText(/CC BY-NC-SA 3\.0/)).toHaveLength(14);
    expect(screen.getAllByText(/Fundación CNSE/).length).toBeGreaterThan(0);
    expect(screen.getAllByText("Dibujo y signo LSE")).toHaveLength(14);
  });

  it("marks every external source link as external and accessible", () => {
    render(<BodyCreditsPage />);

    const externalLinks = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("https://"));

    expect(externalLinks).toHaveLength(14);
    for (const link of externalLinks) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noreferrer");
      expect(link.getAttribute("aria-label")).toMatch(
        /abre en una pestaña nueva/
      );
    }

    expect(
      screen.getByRole("link", {
        name: /dibujo y signo de nariz en fundación cnse/i,
      })
    ).toHaveAttribute(
      "href",
      "https://www.fundacioncnse.org/educa/bancolse/cuerpo-nariz.php"
    );
  });

  it("links back to Mi cuerpo", () => {
    render(<BodyCreditsPage />);

    const back = screen.getByRole("link", { name: "Volver a Mi cuerpo" });
    expect(back.getAttribute("href")).toBe("/alaia/cuerpo");
  });
});