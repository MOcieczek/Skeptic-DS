import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Toolbar } from "./Toolbar.js";
import * as examples from "./Toolbar.examples.js";

describe("Toolbar", () => {
  it("renders with data-slot and a toolbar role", () => {
    render(<Toolbar aria-label="Canvas tools">Content</Toolbar>);
    const el = screen.getByRole("toolbar", { name: "Canvas tools" });
    expect(el).toHaveAttribute("data-slot", "toolbar");
  });

  it("forwards a ref to the underlying div", () => {
    let node: HTMLDivElement | null = null;
    render(
      <Toolbar
        ref={(el) => {
          node = el;
        }}
      >
        Content
      </Toolbar>,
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
