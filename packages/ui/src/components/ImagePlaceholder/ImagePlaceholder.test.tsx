import { fireEvent, render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { ImagePlaceholder } from "./ImagePlaceholder.js";
import * as examples from "./ImagePlaceholder.examples.js";

describe("ImagePlaceholder", () => {
  it("renders the empty state with data-slot and defaults to radius=xl", () => {
    render(<ImagePlaceholder data-testid="placeholder" />);
    const el = screen.getByTestId("placeholder");
    expect(el).toHaveAttribute("data-slot", "image-placeholder");
    expect(el).toHaveAttribute("data-radius", "xl");
    expect(el).toHaveAttribute("data-empty");
    expect(el).toHaveAttribute("role", "img");
    expect(el).toHaveAttribute("aria-label", "No image");
  });

  it("reflects the radius prop", () => {
    render(<ImagePlaceholder data-testid="placeholder" radius="full" />);
    expect(screen.getByTestId("placeholder")).toHaveAttribute("data-radius", "full");
  });

  it("accepts a custom aria-label for the empty state", () => {
    render(<ImagePlaceholder data-testid="placeholder" aria-label="Cover photo not uploaded yet" />);
    expect(screen.getByTestId("placeholder")).toHaveAttribute(
      "aria-label",
      "Cover photo not uploaded yet",
    );
  });

  it("shows the image when src is set, with default fit=cover", () => {
    render(<ImagePlaceholder data-testid="placeholder" src="/test.png" alt="A test image" />);
    const root = screen.getByTestId("placeholder");
    expect(root).not.toHaveAttribute("data-empty");
    expect(root).not.toHaveAttribute("role");
    expect(root).toHaveAttribute("data-fit", "cover");
    const img = screen.getByRole("img", { name: "A test image" });
    expect(img.tagName).toBe("IMG");
    expect(img).toHaveAttribute("data-slot", "image-placeholder-image");
    expect(img).toHaveAttribute("src", "/test.png");
  });

  it("reflects the fit prop", () => {
    render(<ImagePlaceholder data-testid="placeholder" src="/test.png" alt="" fit="contain" />);
    expect(screen.getByTestId("placeholder")).toHaveAttribute("data-fit", "contain");
  });

  it("accepts an explicit empty alt for a decorative image", () => {
    const { container } = render(<ImagePlaceholder src="/test.png" alt="" />);
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
  });

  it("falls back to the empty state when the image fails to load, and retries a new src", () => {
    const { rerender } = render(
      <ImagePlaceholder data-testid="placeholder" src="/broken.png" alt="Broken" />,
    );
    fireEvent.error(screen.getByRole("img", { name: "Broken" }));
    const root = screen.getByTestId("placeholder");
    expect(root).toHaveAttribute("data-empty");
    expect(root).toHaveAttribute("aria-label", "No image");

    rerender(<ImagePlaceholder data-testid="placeholder" src="/other.png" alt="Other" />);
    expect(screen.getByRole("img", { name: "Other" }).tagName).toBe("IMG");
  });

  it("forwards a ref to the root div", () => {
    let node: HTMLDivElement | null = null;
    render(
      <ImagePlaceholder
        ref={(el) => {
          node = el;
        }}
      />,
    );
    expect(node).toBeInstanceOf(HTMLDivElement);
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
