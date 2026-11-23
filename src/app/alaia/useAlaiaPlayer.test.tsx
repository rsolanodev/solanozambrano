import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAlaiaPlayer } from "./useAlaiaPlayer";

const items = [{ id: "uno" }, { id: "dos" }, { id: "tres" }];

describe("useAlaiaPlayer", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/alaia/cuerpo");
  });

  it("opens the overlay, writes the hash and calls onOpen", () => {
    const onOpen = vi.fn();
    const { result } = renderHook(() =>
      useAlaiaPlayer(items, { onOpen })
    );

    act(() => result.current.openPlayer(1));

    expect(result.current.openIndex).toBe(1);
    expect(result.current.currentItem?.id).toBe("dos");
    expect(result.current.isOpen).toBe(true);
    expect(onOpen).toHaveBeenCalledWith(1);
    expect(window.location.hash).toBe("#dos");
    expect(window.history.state).toMatchObject({
      alaiaPlayer: true,
      item: "dos",
    });
  });

  it("navigates circularly and replaces the history entry", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useAlaiaPlayer(items, { onChange })
    );

    act(() => result.current.openPlayer(0));
    act(() => result.current.move(-1));

    expect(result.current.currentItem?.id).toBe("tres");
    expect(onChange).toHaveBeenLastCalledWith(2);
    expect(window.location.hash).toBe("#tres");

    act(() => result.current.move(1));
    expect(result.current.currentItem?.id).toBe("uno");
  });

  it("closes, calls onClose and skips history when asked", () => {
    const onClose = vi.fn();
    const back = vi.spyOn(window.history, "back").mockImplementation(() => {});
    const { result } = renderHook(() => useAlaiaPlayer(items, { onClose }));

    act(() => result.current.openPlayer(0));
    act(() => result.current.closePlayer({ skipHistory: true }));

    expect(result.current.isOpen).toBe(false);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(back).not.toHaveBeenCalled();
  });

  it("uses the browser history when closing an open overlay", () => {
    const back = vi.spyOn(window.history, "back").mockImplementation(() => {});
    const { result } = renderHook(() => useAlaiaPlayer(items));

    act(() => result.current.openPlayer(0));
    act(() => result.current.closePlayer());

    expect(back).toHaveBeenCalledTimes(1);
  });

  it("ignores unknown indexes and navigation while closed", () => {
    const onOpen = vi.fn();
    const onChange = vi.fn();
    const { result } = renderHook(() =>
      useAlaiaPlayer(items, { onOpen, onChange })
    );

    act(() => result.current.openPlayer(9));
    act(() => result.current.move(1));

    expect(result.current.openIndex).toBeNull();
    expect(onOpen).not.toHaveBeenCalled();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("restores focus to the trigger on close", () => {
    const trigger = document.createElement("button");
    trigger.textContent = "abrir";
    document.body.append(trigger);

    const { result } = renderHook(() => useAlaiaPlayer(items));

    act(() => result.current.openPlayer(0, trigger));
    act(() => result.current.closePlayer({ skipHistory: true }));

    expect(trigger).toHaveFocus();
    trigger.remove();
  });
});