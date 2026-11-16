import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { DatePicker } from "./DatePicker.js";
import * as examples from "./DatePicker.examples.js";

describe("DatePicker", () => {
  it("renders the visible month label and weekday headers", () => {
    render(<DatePicker defaultMonth={new Date(2022, 4, 1)} />);
    expect(screen.getByText("May 2022")).toBeInTheDocument();
    expect(screen.getByText("Su")).toBeInTheDocument();
    expect(screen.getByText("Sa")).toBeInTheDocument();
  });

  it("marks the given value as selected and lets the user pick a new date", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <DatePicker
        defaultMonth={new Date(2022, 4, 1)}
        value={new Date(2022, 4, 7)}
        onValueChange={onValueChange}
      />,
    );

    expect(screen.getByRole("button", { name: "May 7, 2022" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await user.click(screen.getByRole("button", { name: "May 14, 2022" }));
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange.mock.calls[0][0]).toEqual(new Date(2022, 4, 14));
  });

  it("navigates to the next and previous month", async () => {
    const user = userEvent.setup();
    render(<DatePicker defaultMonth={new Date(2022, 4, 1)} />);

    await user.click(screen.getByRole("button", { name: "Next month" }));
    expect(screen.getByText("June 2022")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Previous month" }));
    await user.click(screen.getByRole("button", { name: "Previous month" }));
    expect(screen.getByText("April 2022")).toBeInTheDocument();
  });

  it("does not select a disabled date", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <DatePicker
        defaultMonth={new Date(2022, 4, 1)}
        onValueChange={onValueChange}
        isDateDisabled={(date) => date.getDay() === 0}
      />,
    );

    const sunday = screen.getByRole("button", { name: "May 1, 2022" });
    expect(sunday).toBeDisabled();
    await user.click(sunday);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
