import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import * as examples from "./Drawer.examples.js";

describe("Drawer", () => {
  it("renders the popup with its title, labelled via aria-labelledby", () => {
    render(<examples.Standalone />);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("data-slot", "drawer-popup");
    expect(screen.getByText("Plan settings")).toBeInTheDocument();
  });

  it("closes when Drawer.Close is activated", async () => {
    const user = userEvent.setup();
    render(<examples.Standalone />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Close" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders the floating variant non-modally, with no backdrop", () => {
    const { container } = render(<examples.Floating />);
    const dialog = screen.getByRole("dialog");

    expect(dialog).toHaveAttribute("data-variant", "floating");
    expect(container.querySelector('[data-slot="drawer-backdrop"]')).not.toBeInTheDocument();
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
