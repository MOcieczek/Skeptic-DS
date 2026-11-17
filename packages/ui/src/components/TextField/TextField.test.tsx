import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { TextField } from "./TextField.js";
import * as examples from "./TextField.examples.js";

describe("TextField", () => {
  it("associates the label with the input", () => {
    render(<TextField label="Label" />);
    expect(screen.getByRole("textbox", { name: "Label" })).toBeInTheDocument();
  });

  it("shows the Optional marker only when requested", () => {
    const { rerender } = render(<TextField label="Label" />);
    expect(screen.queryByText("Optional")).not.toBeInTheDocument();
    rerender(<TextField label="Label" optional />);
    expect(screen.getByText("Optional")).toBeInTheDocument();
  });

  it("shows helperText normally and errorMessage in its place when error is true", () => {
    const { rerender } = render(
      <TextField label="Label" helperText="Helper text" errorMessage="Error message" />,
    );
    expect(screen.getByText("Helper text")).toBeInTheDocument();
    expect(screen.queryByText("Error message")).not.toBeInTheDocument();

    rerender(
      <TextField
        label="Label"
        error
        helperText="Helper text"
        errorMessage="Error message"
      />,
    );
    expect(screen.getByText("Error message")).toBeInTheDocument();
    expect(screen.queryByText("Helper text")).not.toBeInTheDocument();
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
  });

  it("calls onClear when the clear button is activated, and hides it when disabled", async () => {
    const user = userEvent.setup();
    const onClear = vi.fn();
    const { rerender } = render(<TextField label="Label" onClear={onClear} />);

    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect(onClear).toHaveBeenCalledTimes(1);

    rerender(<TextField label="Label" onClear={onClear} disabled />);
    expect(screen.queryByRole("button", { name: "Clear" })).not.toBeInTheDocument();
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
