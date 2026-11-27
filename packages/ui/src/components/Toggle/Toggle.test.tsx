import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Toggle } from "./Toggle.js";
import { ToggleGroup } from "../ToggleGroup/ToggleGroup.js";
import * as examples from "./Toggle.examples.js";

describe("Toggle", () => {
  it("renders a native <button> with data-slot=toggle", () => {
    render(
      <ToggleGroup aria-label="Example">
        <Toggle value="a">A</Toggle>
        <Toggle value="b">B</Toggle>
      </ToggleGroup>,
    );
    const el = screen.getByRole("button", { name: "A" });
    expect(el.tagName).toBe("BUTTON");
    expect(el).toHaveAttribute("data-slot", "toggle");
  });

  it("toggles data-pressed on click when part of a group", async () => {
    const user = userEvent.setup();
    render(
      <ToggleGroup aria-label="Example" defaultValue={["a"]}>
        <Toggle value="a">A</Toggle>
        <Toggle value="b">B</Toggle>
      </ToggleGroup>,
    );
    const a = screen.getByRole("button", { name: "A" });
    const b = screen.getByRole("button", { name: "B" });
    expect(a).toHaveAttribute("data-pressed");
    expect(b).not.toHaveAttribute("data-pressed");

    await user.click(b);
    expect(b).toHaveAttribute("data-pressed");
  });

  it("forwards a ref to the underlying button", () => {
    let node: HTMLButtonElement | null = null;
    render(
      <ToggleGroup aria-label="Example">
        <Toggle
          value="a"
          ref={(el) => {
            node = el;
          }}
        >
          A
        </Toggle>
        <Toggle value="b">B</Toggle>
      </ToggleGroup>,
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
