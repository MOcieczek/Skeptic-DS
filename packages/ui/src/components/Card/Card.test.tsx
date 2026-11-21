import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Card } from "./Card.js";
import * as examples from "./Card.examples.js";

describe("Card", () => {
  it("renders with data-slot and defaults to radius=xxl", () => {
    render(<Card>Content</Card>);
    const el = screen.getByText("Content");
    expect(el).toHaveAttribute("data-slot", "card");
    expect(el).toHaveAttribute("data-radius", "xxl");
  });

  it("reflects the radius prop", () => {
    render(<Card radius="xl">Content</Card>);
    expect(screen.getByText("Content")).toHaveAttribute("data-radius", "xl");
  });

  it("forwards a ref to the underlying div", () => {
    let node: HTMLDivElement | null = null;
    render(
      <Card
        ref={(el) => {
          node = el;
        }}
      >
        Content
      </Card>,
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
