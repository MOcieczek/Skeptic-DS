import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Thumbnail } from "./Thumbnail.js";
import * as examples from "./Thumbnail.examples.js";

describe("Thumbnail", () => {
  it("renders with data-slot and defaults to size=lg, shape=square", () => {
    render(
      <Thumbnail.Root aria-label="OpenPurpose">
        <Thumbnail.Fallback>OP</Thumbnail.Fallback>
      </Thumbnail.Root>,
    );
    const el = screen.getByText("OP").closest('[data-slot="thumbnail"]');
    expect(el).toHaveAttribute("data-size", "lg");
    expect(el).toHaveAttribute("data-shape", "square");
  });

  it("reflects the size prop", () => {
    render(
      <Thumbnail.Root aria-label="OpenPurpose" size="xl">
        <Thumbnail.Fallback>OP</Thumbnail.Fallback>
      </Thumbnail.Root>,
    );
    expect(screen.getByText("OP").closest('[data-slot="thumbnail"]')).toHaveAttribute("data-size", "xl");
  });

  it("reflects the shape prop", () => {
    render(
      <Thumbnail.Root aria-label="Jordan Lee" shape="circle">
        <Thumbnail.Fallback>JL</Thumbnail.Fallback>
      </Thumbnail.Root>,
    );
    expect(screen.getByText("JL").closest('[data-slot="thumbnail"]')).toHaveAttribute("data-shape", "circle");
  });

  it("renders the fallback's data-slot when there's no image", () => {
    render(
      <Thumbnail.Root aria-label="OpenPurpose">
        <Thumbnail.Fallback>OP</Thumbnail.Fallback>
      </Thumbnail.Root>,
    );
    expect(screen.getByText("OP")).toHaveAttribute("data-slot", "thumbnail-fallback");
  });

  it("forwards a ref", () => {
    let node: HTMLElement | null = null;
    render(
      <Thumbnail.Root
        aria-label="OpenPurpose"
        ref={(el) => {
          node = el;
        }}
      >
        <Thumbnail.Fallback>OP</Thumbnail.Fallback>
      </Thumbnail.Root>,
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
