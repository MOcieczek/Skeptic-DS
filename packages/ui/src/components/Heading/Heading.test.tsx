import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Heading } from "./Heading.js";
import * as examples from "./Heading.examples.js";

describe("Heading", () => {
  it("defaults to level 2 (h2) with data-size clamped from level", () => {
    render(<Heading data-testid="h">Title</Heading>);
    const el = screen.getByTestId("h");
    expect(el.tagName).toBe("H2");
    expect(el).toHaveAttribute("data-slot", "heading");
    expect(el).toHaveAttribute("data-size", "2");
  });

  it("renders the tag matching `level`", () => {
    render(
      <Heading level={5} data-testid="h">
        Title
      </Heading>,
    );
    expect(screen.getByTestId("h").tagName).toBe("H5");
  });

  it("decouples visual `size` from semantic `level`", () => {
    render(
      <Heading level={5} size={1} data-testid="h">
        Title
      </Heading>,
    );
    const el = screen.getByTestId("h");
    expect(el.tagName).toBe("H5");
    expect(el).toHaveAttribute("data-size", "1");
  });

  it("forwards a ref", () => {
    let node: HTMLHeadingElement | null = null;
    render(
      <Heading
        ref={(el) => {
          node = el;
        }}
      >
        Title
      </Heading>,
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
