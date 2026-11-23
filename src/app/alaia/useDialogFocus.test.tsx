import { useRef } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { useDialogFocus } from "./useDialogFocus";

type HarnessProps = {
  onClose?: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
  onSpace?: () => void;
};

function Harness({ onClose, onPrevious, onNext, onSpace }: HarnessProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { dialogRef } = useDialogFocus({
    onClose,
    onPrevious,
    onNext,
    onSpace,
    initialFocusRef: closeRef,
  });

  return (
    <div ref={dialogRef} role="dialog">
      <button ref={closeRef} type="button">
        Cerrar
      </button>
      <button type="button">Anterior</button>
      <button type="button">Siguiente</button>
      <div tabIndex={0}>Zona</div>
    </div>
  );
}

describe("useDialogFocus", () => {
  it("focuses the initial element and closes with Escape", async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<Harness onClose={onClose} />);

    expect(screen.getByRole("button", { name: "Cerrar" })).toHaveFocus();

    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("navigates with the arrow keys", async () => {
    const onPrevious = vi.fn();
    const onNext = vi.fn();
    const user = userEvent.setup();
    render(<Harness onPrevious={onPrevious} onNext={onNext} />);

    await user.keyboard("{ArrowLeft}");
    expect(onPrevious).toHaveBeenCalledTimes(1);

    await user.keyboard("{ArrowRight}");
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("uses Space only when the target is not a button or link", () => {
    const onSpace = vi.fn();
    render(<Harness onSpace={onSpace} />);

    fireEvent.keyDown(screen.getByText("Zona"), { key: " " });
    expect(onSpace).toHaveBeenCalledTimes(1);

    fireEvent.keyDown(screen.getByRole("button", { name: "Siguiente" }), {
      key: " ",
    });
    expect(onSpace).toHaveBeenCalledTimes(1);
  });

  it("traps Tab and Shift+Tab inside the dialog", async () => {
    const user = userEvent.setup();
    render(<Harness />);

    const close = screen.getByRole("button", { name: "Cerrar" });
    const last = screen.getByText("Zona");

    last.focus();
    await user.tab();
    expect(close).toHaveFocus();

    await user.tab({ shift: true });
    expect(last).toHaveFocus();
  });
});