import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Avatar } from "./Avatar.js";
import * as examples from "./Avatar.examples.js";

describe("Avatar", () => {
  it("renders with data-slot and defaults to size=lg", () => {
    render(
      <Avatar.Root aria-label="User avatar">
        <Avatar.Fallback>AB</Avatar.Fallback>
      </Avatar.Root>,
    );
    const el = screen.getByText("AB").closest('[data-slot="avatar"]');
    expect(el).toHaveAttribute("data-size", "lg");
  });

  it("reflects the size prop", () => {
    render(
      <Avatar.Root aria-label="User avatar" size="xl">
        <Avatar.Fallback>AB</Avatar.Fallback>
      </Avatar.Root>,
    );
    expect(screen.getByText("AB").closest('[data-slot="avatar"]')).toHaveAttribute("data-size", "xl");
  });

  it("reflects the color prop", () => {
    render(
      <Avatar.Root aria-label="User avatar" color="purple">
        <Avatar.Fallback>AB</Avatar.Fallback>
      </Avatar.Root>,
    );
    expect(screen.getByText("AB").closest('[data-slot="avatar"]')).toHaveAttribute("data-color", "purple");
  });

  it("renders the fallback's data-slot when there's no image", () => {
    render(
      <Avatar.Root aria-label="User avatar">
        <Avatar.Fallback>AB</Avatar.Fallback>
      </Avatar.Root>,
    );
    expect(screen.getByText("AB")).toHaveAttribute("data-slot", "avatar-fallback");
  });

  it("forwards a ref", () => {
    let node: HTMLElement | null = null;
    render(
      <Avatar.Root
        aria-label="User avatar"
        ref={(el) => {
          node = el;
        }}
      >
        <Avatar.Fallback>AB</Avatar.Fallback>
      </Avatar.Root>,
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
