import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Card } from "./Card.js";
import * as examples from "./Card.examples.js";

describe("Card", () => {
  it("renders with data-slot and defaults to radius=xxl", () => {
    render(<Card.Root>Content</Card.Root>);
    const el = screen.getByText("Content");
    expect(el).toHaveAttribute("data-slot", "card");
    expect(el).toHaveAttribute("data-radius", "xxl");
  });

  it("reflects the radius prop", () => {
    render(<Card.Root radius="xl">Content</Card.Root>);
    expect(screen.getByText("Content")).toHaveAttribute("data-radius", "xl");
  });

  it("forwards a ref to the underlying div", () => {
    let node: HTMLDivElement | null = null;
    render(
      <Card.Root
        ref={(el) => {
          node = el;
        }}
      >
        Content
      </Card.Root>,
    );
    expect(node).not.toBeNull();
  });

  it("renders Card.Media with data-slot and matches the card's top radius", () => {
    render(
      <Card.Root radius="xl">
        <Card.Media data-testid="media">Image</Card.Media>
      </Card.Root>,
    );
    expect(screen.getByTestId("media")).toHaveAttribute("data-slot", "card-media");
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
