import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Panel } from "./Panel.js";
import * as examples from "./Panel.examples.js";

describe("Panel", () => {
  it("renders with data-slot and a region role", () => {
    render(<Panel aria-label="Layers">Content</Panel>);
    const el = screen.getByRole("region", { name: "Layers" });
    expect(el).toHaveAttribute("data-slot", "panel");
  });

  it("forwards a ref to the underlying div", () => {
    let node: HTMLDivElement | null = null;
    render(
      <Panel
        ref={(el) => {
          node = el;
        }}
      >
        Content
      </Panel>,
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
