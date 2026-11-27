import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { ImagePlaceholder } from "./ImagePlaceholder.js";
import * as examples from "./ImagePlaceholder.examples.js";

describe("ImagePlaceholder", () => {
  it("renders with data-slot and defaults to radius=xl", () => {
    render(<ImagePlaceholder data-testid="placeholder" />);
    const el = screen.getByTestId("placeholder");
    expect(el).toHaveAttribute("data-slot", "image-placeholder");
    expect(el).toHaveAttribute("data-radius", "xl");
    expect(el).toHaveAttribute("role", "img");
    expect(el).toHaveAttribute("aria-label", "No image");
  });

  it("reflects the radius prop", () => {
    render(<ImagePlaceholder data-testid="placeholder" radius="full" />);
    expect(screen.getByTestId("placeholder")).toHaveAttribute("data-radius", "full");
  });

  it("accepts a custom aria-label", () => {
    render(<ImagePlaceholder data-testid="placeholder" aria-label="Cover photo not uploaded yet" />);
    expect(screen.getByTestId("placeholder")).toHaveAttribute(
      "aria-label",
      "Cover photo not uploaded yet",
    );
  });

  it("forwards a ref to the underlying div", () => {
    let node: HTMLDivElement | null = null;
    render(
      <ImagePlaceholder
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
