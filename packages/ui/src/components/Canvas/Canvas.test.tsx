import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Canvas } from "./Canvas.js";
import * as examples from "./Canvas.examples.js";

describe("Canvas", () => {
  it("renders with data-slot, nested scroll/content slots, and defaults to align=center/attach=bottom", () => {
    render(
      <Canvas data-testid="root">
        <span>Content</span>
      </Canvas>,
    );
    const root = screen.getByTestId("root");
    expect(root).toHaveAttribute("data-slot", "canvas");
    expect(root).toHaveAttribute("data-align", "center");
    expect(root).toHaveAttribute("data-attach", "bottom");

    const content = screen.getByText("Content");
    expect(content.closest('[data-slot="canvas-content"]')).not.toBeNull();
    expect(content.closest('[data-slot="canvas-scroll"]')).not.toBeNull();
  });

  it("reflects the align prop", () => {
    render(<Canvas data-testid="root" align="start" />);
    expect(screen.getByTestId("root")).toHaveAttribute("data-align", "start");
  });

  it("reflects the attach prop", () => {
    render(<Canvas data-testid="root" attach="none" />);
    expect(screen.getByTestId("root")).toHaveAttribute("data-attach", "none");
  });

  it("forwards a ref to the underlying div", () => {
    let node: HTMLElement | null = null;
    render(
      <Canvas
        ref={(el) => {
          node = el;
        }}
      />,
    );
    expect(node).not.toBeNull();
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
