import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Image } from "./Image.js";
import * as examples from "./Image.examples.js";

describe("Image", () => {
  it("renders a native <img> with data-slot and default fit/radius", () => {
    render(<Image src="/test.png" alt="A test image" />);
    const el = screen.getByRole("img", { name: "A test image" });
    expect(el.tagName).toBe("IMG");
    expect(el).toHaveAttribute("data-slot", "image");
    expect(el).toHaveAttribute("data-fit", "cover");
    expect(el).toHaveAttribute("data-radius", "xl");
  });

  it("reflects the fit and radius props", () => {
    render(<Image src="/test.png" alt="A test image" fit="contain" radius="full" />);
    const el = screen.getByRole("img", { name: "A test image" });
    expect(el).toHaveAttribute("data-fit", "contain");
    expect(el).toHaveAttribute("data-radius", "full");
  });

  it("accepts an explicit empty alt for a decorative image", () => {
    render(<Image src="/test.png" alt="" data-testid="decorative" />);
    expect(screen.getByTestId("decorative")).toHaveAttribute("alt", "");
  });

  it("forwards a ref to the underlying img element", () => {
    let node: HTMLImageElement | null = null;
    render(
      <Image
        src="/test.png"
        alt="A test image"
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
