import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { IconButton } from "./IconButton.js";
import * as examples from "./IconButton.examples.js";

describe("IconButton", () => {
  it("uses `label` as the accessible name and sets data-slot", () => {
    render(
      <IconButton label="Close">
        <svg />
      </IconButton>,
    );
    const el = screen.getByRole("button", { name: "Close" });
    expect(el).toHaveAttribute("data-slot", "icon-button");
    expect(el).toHaveAttribute("data-variant", "ghost");
    expect(el).toHaveAttribute("data-size", "md");
  });

  it("fires onClick on click and keyboard activation", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <IconButton label="Close" onClick={onClick}>
        <svg />
      </IconButton>,
    );
    const el = screen.getByRole("button", { name: "Close" });
    await user.click(el);
    el.focus();
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("forwards a ref", () => {
    let node: HTMLButtonElement | null = null;
    render(
      <IconButton
        label="Close"
        ref={(el) => {
          node = el;
        }}
      >
        <svg />
      </IconButton>,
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
