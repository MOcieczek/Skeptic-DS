import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import * as examples from "./Popover.examples.js";

describe("Popover", () => {
  it("renders the popup content", () => {
    render(<examples.Standalone />);
    const popup = screen.getByRole("dialog", { name: "Assign to" });
    expect(popup).toHaveAttribute("data-slot", "popover-popup");
    expect(screen.getByText("Eugene Olefir")).toBeInTheDocument();
  });

  it("closes on outside click", async () => {
    const user = userEvent.setup();
    render(<examples.Standalone />);

    expect(screen.getByRole("dialog", { name: "Assign to" })).toBeInTheDocument();
    await user.click(document.body);

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Assign to" })).not.toBeInTheDocument();
    });
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
