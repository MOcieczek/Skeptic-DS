import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { RichTextarea } from "./RichTextarea.js";
import * as examples from "./RichTextarea.examples.js";

describe("RichTextarea", () => {
  it("associates the label with the textarea", () => {
    render(<RichTextarea label="Label" />);
    expect(screen.getByRole("textbox", { name: "Label" })).toBeInTheDocument();
  });

  it("shows the Optional marker only when requested", () => {
    const { rerender } = render(<RichTextarea label="Label" />);
    expect(screen.queryByText("Optional")).not.toBeInTheDocument();
    rerender(<RichTextarea label="Label" optional />);
    expect(screen.getByText("Optional")).toBeInTheDocument();
  });

  it("shows helperText normally and errorMessage in its place when error is true", () => {
    const { rerender } = render(
      <RichTextarea label="Label" helperText="Helper text" errorMessage="Error message" />,
    );
    expect(screen.getByText("Helper text")).toBeInTheDocument();

    rerender(
      <RichTextarea label="Label" error helperText="Helper text" errorMessage="Error message" />,
    );
    expect(screen.getByText("Error message")).toBeInTheDocument();
    expect(screen.queryByText("Helper text")).not.toBeInTheDocument();
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "true");
  });

  it("reports the activated toolbar action without formatting the text itself", async () => {
    const user = userEvent.setup();
    const onToolbarAction = vi.fn();
    render(<RichTextarea label="Label" onToolbarAction={onToolbarAction} />);

    await user.click(screen.getByRole("button", { name: "Bold" }));
    expect(onToolbarAction).toHaveBeenCalledWith("Bold");
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
