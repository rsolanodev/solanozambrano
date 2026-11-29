import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { render } from "@/lib/test-utils";
import RubenLauncherPage from "@/app/ruben/page";

describe("RubenLauncherPage", () => {
  it("renders the launcher heading and back link to profiles", () => {
    render(<RubenLauncherPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /espacio de rubén/i })
    ).toBeDefined();

    const backLink = screen.getByRole("link", { name: /volver a perfiles/i });
    expect(backLink.getAttribute("href")).toBe("/");
  });

  it("links to Cocina familiar with its summary chips", () => {
    render(<RubenLauncherPage />);

    const cocinaLink = screen.getByRole("link", {
      name: /entrar en cocina familiar/i,
    });
    expect(cocinaLink.getAttribute("href")).toBe("/ruben/cocina");
    expect(screen.getByText(/^30 platos$/i)).toBeDefined();
    expect(screen.getByText(/^4 sesiones$/i)).toBeDefined();
    expect(screen.getByText(/^sin sal añadida$/i)).toBeDefined();
  });
});
