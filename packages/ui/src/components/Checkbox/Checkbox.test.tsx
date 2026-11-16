import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Checkbox } from "./Checkbox.js";
import * as examples from "./Checkbox.examples.js";

describe("Checkbox", () => {
  it("renders with data-slot and toggles via click", async () => {
    const user = userEvent.setup();
    render(<Checkbox aria-label="Accept" />);
    const el = screen.getByRole("checkbox", { name: "Accept" });
    expect(el).toHaveAttribute("data-slot", "checkbox");
    expect(el).toHaveAttribute("aria-checked", "false");
    await user.click(el);
    expect(el).toHaveAttribute("aria-checked", "true");
  });

  it("toggles via keyboard (Space)", async () => {
    const user = userEvent.setup();
    render(<Checkbox aria-label="Accept" />);
    const el = screen.getByRole("checkbox", { name: "Accept" });
    el.focus();
    await user.keyboard(" ");
    expect(el).toHaveAttribute("aria-checked", "true");
  });

  it("reflects indeterminate state", () => {
    render(<Checkbox aria-label="Select all" indeterminate />);
    expect(screen.getByRole("checkbox", { name: "Select all" })).toHaveAttribute(
      "data-indeterminate",
    );
  });

  it("forwards a ref", () => {
    let node: HTMLElement | null = null;
    render(
      <Checkbox
        aria-label="Accept"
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
