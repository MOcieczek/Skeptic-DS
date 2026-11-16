import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Stack } from "./Stack.js";
import * as examples from "./Stack.examples.js";

describe("Stack", () => {
  it("defaults to column direction and gap 4", () => {
    render(<Stack data-testid="stack">Content</Stack>);
    const el = screen.getByTestId("stack");
    expect(el.tagName).toBe("DIV");
    expect(el).toHaveAttribute("data-slot", "stack");
    expect(el).toHaveAttribute("data-direction", "column");
    expect(el).toHaveAttribute("data-gap", "4");
    expect(el).not.toHaveAttribute("data-wrap");
  });

  it("reflects direction, align, justify, and wrap", () => {
    render(
      <Stack
        direction="row"
        align="center"
        justify="between"
        wrap
        data-testid="stack"
      >
        Content
      </Stack>,
    );
    const el = screen.getByTestId("stack");
    expect(el).toHaveAttribute("data-direction", "row");
    expect(el).toHaveAttribute("data-align", "center");
    expect(el).toHaveAttribute("data-justify", "between");
    expect(el).toHaveAttribute("data-wrap", "");
  });

  it("forwards a ref", () => {
    let node: HTMLDivElement | null = null;
    render(
      <Stack
        ref={(el) => {
          node = el;
        }}
      >
        Content
      </Stack>,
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
