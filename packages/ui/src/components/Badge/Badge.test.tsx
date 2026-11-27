import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Badge } from "./Badge.js";
import * as examples from "./Badge.examples.js";

describe("Badge", () => {
  it("renders with data-slot and defaults to variant=default/color=gray", () => {
    render(<Badge data-testid="root">Label</Badge>);
    const root = screen.getByTestId("root");
    expect(root).toHaveAttribute("data-slot", "badge");
    expect(root).toHaveAttribute("data-variant", "default");
    expect(root).toHaveAttribute("data-color", "gray");
    expect(screen.getByText("Label")).toBeInTheDocument();
  });

  it("reflects the variant and color props", () => {
    render(
      <Badge data-testid="root" variant="tag" color="blue">
        Label
      </Badge>,
    );
    const root = screen.getByTestId("root");
    expect(root).toHaveAttribute("data-variant", "tag");
    expect(root).toHaveAttribute("data-color", "blue");
  });

  it("renders a status dot only when variant is status", () => {
    const { container, rerender } = render(
      <Badge variant="status" color="green">
        Active
      </Badge>,
    );
    const dot = container.querySelector('[data-slot="badge-status"]');
    expect(dot).toHaveAttribute("data-color", "green");

    rerender(
      <Badge variant="tag" color="green">
        Active
      </Badge>,
    );
    expect(container.querySelector('[data-slot="badge-status"]')).not.toBeInTheDocument();
  });

  it("forwards a ref to the underlying span", () => {
    let node: HTMLElement | null = null;
    render(
      <Badge
        ref={(el) => {
          node = el;
        }}
      >
        Label
      </Badge>,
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
