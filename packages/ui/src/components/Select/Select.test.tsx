import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import * as examples from "./Select.examples.js";

describe("Select", () => {
  it("renders a trigger with data-slot and a placeholder value", () => {
    render(<examples.Standalone />);
    const trigger = screen.getByRole("combobox", { name: "Apple" });
    expect(trigger).toHaveAttribute("data-slot", "select-trigger");
    expect(screen.getByText("Select apple")).toBeInTheDocument();
  });

  it("opens the popup and selects an item via click", async () => {
    const user = userEvent.setup();
    render(<examples.Standalone />);

    const trigger = screen.getByRole("combobox", { name: "Apple" });
    await user.click(trigger);

    const option = await screen.findByRole("option", { name: "Fuji" });
    await user.click(option);

    await waitFor(() => {
      expect(trigger).toHaveTextContent("Fuji");
    });
  });

  it("opens via keyboard and navigates with arrow keys", async () => {
    const user = userEvent.setup();
    render(<examples.Standalone />);

    const trigger = screen.getByRole("combobox", { name: "Apple" });
    trigger.focus();
    await user.keyboard("{Enter}");

    expect(await screen.findByRole("listbox")).toBeInTheDocument();
    await user.keyboard("{ArrowDown}{Enter}");

    await waitFor(() => {
      expect(trigger).toHaveTextContent("Fuji");
    });
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
