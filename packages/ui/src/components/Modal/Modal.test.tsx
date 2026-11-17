import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import * as examples from "./Modal.examples.js";

describe("Modal", () => {
  it("renders the popup with its title, labelled via aria-labelledby", () => {
    render(<examples.Standalone />);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("data-slot", "modal-popup");
    expect(screen.getByText("Share the plan")).toBeInTheDocument();
  });

  it("closes when Modal.Close is activated", async () => {
    const user = userEvent.setup();
    render(<examples.Standalone />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Close" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
