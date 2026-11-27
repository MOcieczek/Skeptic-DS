import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { TopBar } from "./TopBar.js";
import * as examples from "./TopBar.examples.js";

describe("TopBar", () => {
  it("renders each part with its data-slot", () => {
    render(
      <TopBar.Root data-testid="root">
        <TopBar.Leading data-testid="leading">Leading</TopBar.Leading>
        <TopBar.Center data-testid="center">Center</TopBar.Center>
        <TopBar.Trailing data-testid="trailing">Trailing</TopBar.Trailing>
      </TopBar.Root>,
    );
    expect(screen.getByTestId("root")).toHaveAttribute("data-slot", "top-bar");
    expect(screen.getByTestId("leading")).toHaveAttribute("data-slot", "top-bar-leading");
    expect(screen.getByTestId("center")).toHaveAttribute("data-slot", "top-bar-center");
    expect(screen.getByTestId("trailing")).toHaveAttribute("data-slot", "top-bar-trailing");
  });

  it("renders Root as a header element by default", () => {
    render(<TopBar.Root data-testid="root">Content</TopBar.Root>);
    expect(screen.getByTestId("root").tagName).toBe("HEADER");
  });

  it("forwards a ref on Root", () => {
    let node: HTMLElement | null = null;
    render(
      <TopBar.Root
        ref={(el) => {
          node = el;
        }}
      >
        Content
      </TopBar.Root>,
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
