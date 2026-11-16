import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Text } from "./Text.js";
import * as examples from "./Text.examples.js";

describe("Text", () => {
  it("renders a span by default with data-slot and variant/size/weight attributes", () => {
    render(<Text data-testid="text">Hello</Text>);
    const el = screen.getByTestId("text");
    expect(el.tagName).toBe("SPAN");
    expect(el).toHaveAttribute("data-slot", "text");
    expect(el).toHaveAttribute("data-variant", "body");
    expect(el).toHaveAttribute("data-size", "md");
    expect(el).toHaveAttribute("data-weight", "normal");
  });

  it("supports the render prop to change the rendered tag", () => {
    render(
      <Text render={<p />} data-testid="text">
        Hello
      </Text>,
    );
    expect(screen.getByTestId("text").tagName).toBe("P");
  });

  it("forwards a ref to the rendered element", () => {
    let node: HTMLElement | null = null;
    render(
      <Text
        ref={(el) => {
          node = el;
        }}
      >
        Hello
      </Text>,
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
