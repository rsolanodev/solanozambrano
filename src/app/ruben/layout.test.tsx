import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { render } from "@/lib/test-utils";
import RubenLayout, { metadata } from "@/app/ruben/layout";

describe("RubenLayout", () => {
  it("exports Rubén scoped metadata", () => {
    expect(metadata.title).toContain("Rubén");
  });

  it("wraps children in the ruben app shell", () => {
    const { container } = render(
      <RubenLayout>
        <p>Contenido de Rubén</p>
      </RubenLayout>
    );

    expect(screen.getByText("Contenido de Rubén")).toBeDefined();
    expect(container.querySelector('[data-app-shell="ruben"]')).not.toBeNull();
  });
});
