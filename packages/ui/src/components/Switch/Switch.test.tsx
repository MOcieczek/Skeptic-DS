import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Switch } from "./Switch.js";
import * as examples from "./Switch.examples.js";

describe("Switch", () => {
  it("renders with data-slot and toggles via click", async () => {
    const user = userEvent.setup();
    render(<Switch aria-label="Notifications" />);
    const el = screen.getByRole("switch", { name: "Notifications" });
    expect(el).toHaveAttribute("data-slot", "switch");
    expect(el).toHaveAttribute("aria-checked", "false");
    await user.click(el);
    expect(el).toHaveAttribute("aria-checked", "true");
  });

  it("toggles via keyboard (Space)", async () => {
    const user = userEvent.setup();
    render(<Switch aria-label="Notifications" />);
    const el = screen.getByRole("switch", { name: "Notifications" });
    el.focus();
    await user.keyboard(" ");
    expect(el).toHaveAttribute("aria-checked", "true");
  });

  it("forwards a ref", () => {
    let node: HTMLElement | null = null;
    render(
      <Switch
        aria-label="Notifications"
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
