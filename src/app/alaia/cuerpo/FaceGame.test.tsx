import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { render } from "@/lib/test-utils";
import { faceGameRounds } from "@/lib/alaia-face-game";
import FaceGamePage from "@/app/alaia/cuerpo/juego/page";

function mockRect(element: Element, rect: DOMRect) {
  return vi.spyOn(element, "getBoundingClientRect").mockReturnValue(rect);
}

function rect(
  left: number,
  top: number,
  width: number,
  height: number
): DOMRect {
  return {
    left,
    top,
    width,
    height,
    right: left + width,
    bottom: top + height,
    x: left,
    y: top,
    toJSON: () => ({}),
  } as DOMRect;
}

beforeEach(() => {
  window.history.replaceState(null, "", "/alaia/cuerpo/juego");
});

describe("FaceGamePage", () => {
  it("starts with only the first individual piece and its target", () => {
    render(<FaceGamePage />);

    expect(
      screen.getByRole("heading", { name: "MrPotato" })
    ).toBeInTheDocument();
    expect(screen.getByText("1 de 7")).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "MrPotato sin piezas" })
    ).toBeInTheDocument();
    expect(
      document.querySelector('[data-mrpotato-base="limbs"]')
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Coger un ojo" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Poner un ojo en la cara" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Coger el otro ojo" })
    ).not.toBeInTheDocument();
  });

  it("places the seven pieces one at a time and completes MrPotato", async () => {
    const user = userEvent.setup();
    render(<FaceGamePage />);

    for (const [index, round] of faceGameRounds.entries()) {
      expect(
        screen.getByRole("heading", { name: round.name })
      ).toBeInTheDocument();
      expect(screen.getByText(`${index + 1} de 7`)).toBeInTheDocument();

      await user.click(
        screen.getByRole("button", { name: round.targetLabel })
      );
    }

    expect(
      screen.getByRole("heading", { name: "¡Muy bien, Alaia!" })
    ).toBeInTheDocument();
    expect(
      screen.getByText("MrPotato está completo. Ha quedado muy simpático.")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "MrPotato completo" })
    ).toBeInTheDocument();
    expect(screen.getByText("7 de 7")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Jugar otra vez" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Ver todas las partes" })
    ).toHaveAttribute("href", "/alaia/cuerpo");
    expect(
      screen.queryByRole("button", { name: /^Coger / })
    ).not.toBeInTheDocument();
  });

  it("moves focus to the next individual eye and announces the success", async () => {
    const user = userEvent.setup();
    render(<FaceGamePage />);

    await user.click(
      screen.getByRole("button", { name: "Poner un ojo en la cara" })
    );

    expect(
      screen.getByText("¡Muy bien! Ahora, el otro ojo.")
    ).toBeInTheDocument();
    expect(
      document.querySelector('[data-figure-part="ojo-1"]')
    ).toBeInTheDocument();
    expect(
      document.querySelector('[data-figure-part="ojo-2"]')
    ).not.toBeInTheDocument();
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Coger el otro ojo" })
      ).toHaveFocus()
    );
  });

  it("shows the LSE sign on demand and closes it on the next piece", async () => {
    const user = userEvent.setup();
    render(<FaceGamePage />);

    const signButton = screen.getByRole("button", {
      name: "Ver signo de ojo en Lengua de Signos Española",
    });
    expect(signButton).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByRole("img", { name: /signando «ojo»/i })
    ).not.toBeInTheDocument();

    await user.click(signButton);

    expect(signButton).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("img", { name: /signando «ojo»/i })
    ).toHaveAttribute("src", "/alaia/cuerpo/signos/ojo.jpg");
    expect(screen.getByText("Signo de «ojo»")).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "Ocultar signo de ojo en Lengua de Signos Española",
      })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Poner un ojo en la cara" })
    );

    expect(
      screen.queryByRole("img", { name: /signando «ojo»/i })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "Ver signo de ojo en Lengua de Signos Española",
      })
    ).toHaveAttribute("aria-expanded", "false");

    await user.click(
      screen.getByRole("button", { name: "Poner el otro ojo en la cara" })
    );

    expect(
      screen.getByRole("button", {
        name: "Ver signo de oreja en Lengua de Signos Española",
      })
    ).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps the hat as an extra without a CNSE sign", async () => {
    const user = userEvent.setup();
    render(<FaceGamePage />);

    for (const round of faceGameRounds.slice(0, 6)) {
      await user.click(
        screen.getByRole("button", { name: round.targetLabel })
      );
    }

    expect(
      screen.getByRole("heading", { name: "El sombrero" })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/no tiene signo en el banco CNSE/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /signo de .* en lengua de signos/i })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Poner el sombrero en la cara" })
    ).toBeInTheDocument();
  });

  it("supports selecting the piece and tapping its target", async () => {
    const user = userEvent.setup();
    render(<FaceGamePage />);

    const piece = screen.getByRole("button", { name: "Coger un ojo" });
    await user.click(piece);

    expect(piece).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByText("Ahora toca el sitio del ojo en la cara.")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Has cogido un ojo. Toca su sitio en la cara.")
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Poner un ojo en la cara" })
    );

    expect(
      screen.getByRole("heading", { name: "El otro ojo" })
    ).toBeInTheDocument();
  });

  it("accepts a drag that ends inside the drop zone", () => {
    render(<FaceGamePage />);

    const stage = screen.getByTestId("mrpotato-stage");
    const piece = screen.getByRole("button", { name: "Coger un ojo" });
    mockRect(stage, rect(0, 0, 400, 600));
    mockRect(piece, rect(100, 700, 120, 120));

    fireEvent.pointerDown(piece, {
      pointerId: 1,
      clientX: 160,
      clientY: 760,
    });
    fireEvent.pointerMove(piece, {
      pointerId: 1,
      clientX: 168,
      clientY: 190,
    });
    fireEvent.pointerUp(piece, {
      pointerId: 1,
      clientX: 168,
      clientY: 190,
    });

    expect(
      screen.getByRole("heading", { name: "El otro ojo" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "MrPotato con 1 de 7 piezas" })
    ).toBeInTheDocument();
  });

  it("does not advance when the drag ends outside the zone", () => {
    render(<FaceGamePage />);

    const stage = screen.getByTestId("mrpotato-stage");
    const piece = screen.getByRole("button", { name: "Coger un ojo" });
    mockRect(stage, rect(0, 0, 400, 600));
    mockRect(piece, rect(100, 700, 120, 120));

    fireEvent.pointerDown(piece, {
      pointerId: 1,
      clientX: 160,
      clientY: 760,
    });
    fireEvent.pointerMove(piece, {
      pointerId: 1,
      clientX: 160,
      clientY: 400,
    });
    fireEvent.pointerUp(piece, {
      pointerId: 1,
      clientX: 160,
      clientY: 400,
    });

    expect(
      screen.getByRole("heading", { name: "Un ojo" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "MrPotato sin piezas" })
    ).toBeInTheDocument();
  });

  it("resets the game from the end", async () => {
    const user = userEvent.setup();
    render(<FaceGamePage />);

    for (const round of faceGameRounds) {
      await user.click(
        screen.getByRole("button", { name: round.targetLabel })
      );
    }

    await user.click(screen.getByRole("button", { name: "Jugar otra vez" }));

    expect(
      screen.getByRole("heading", { name: "Un ojo" })
    ).toBeInTheDocument();
    expect(screen.getByText("1 de 7")).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "MrPotato sin piezas" })
    ).toBeInTheDocument();
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Coger un ojo" })
      ).toHaveFocus()
    );
  });

  it("has no audio or video and only serves local body images", async () => {
    const user = userEvent.setup();
    render(<FaceGamePage />);

    await user.click(
      screen.getByRole("button", {
        name: "Ver signo de ojo en Lengua de Signos Española",
      })
    );

    expect(document.querySelector("audio")).toBeNull();
    expect(document.querySelector("video")).toBeNull();
    for (const image of document.querySelectorAll("img")) {
      expect(image.getAttribute("src")).toMatch(/^\/alaia\/cuerpo\//);
    }
    for (const element of document.querySelectorAll("[src]")) {
      expect(element.getAttribute("src")).not.toMatch(/^https?:\/\//);
    }
  });

  it("links back to Mi cuerpo and to the credits", () => {
    render(<FaceGamePage />);

    expect(
      screen.getByRole("link", { name: "Volver a Mi cuerpo" })
    ).toHaveAttribute("href", "/alaia/cuerpo");
    expect(
      screen.getByRole("link", { name: "Créditos y fuentes" })
    ).toHaveAttribute("href", "/alaia/cuerpo/creditos");
  });
});