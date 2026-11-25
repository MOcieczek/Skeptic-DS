import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { Chip } from "./Chip.js";
import * as examples from "./Chip.examples.js";

describe("Chip", () => {
  it("renders the label and toggles data-selected", () => {
    const { rerender } = render(<Chip>Item</Chip>);
    expect(screen.getByText("Item")).toBeInTheDocument();
    expect(screen.getByText("Item").closest("[data-slot='chip']")).not.toHaveAttribute(
      "data-selected",
    );

    rerender(<Chip selected>Item</Chip>);
    expect(screen.getByText("Item").closest("[data-slot='chip']")).toHaveAttribute(
      "data-selected",
    );
  });

  it("calls onRemove without also triggering a click on the chip itself", async () => {
    const user = userEvent.setup();
    const onRemove = vi.fn();
    const onChipClick = vi.fn();
    render(
      <Chip render={<button type="button" onClick={onChipClick} />} onRemove={onRemove}>
        Item
      </Chip>,
    );

    await user.click(screen.getByRole("button", { name: "Remove" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onChipClick).not.toHaveBeenCalled();
  });

  it("renders trailingIcon only when onRemove is absent", () => {
    const { container, rerender } = render(
      <Chip trailingIcon={<svg data-testid="chevron" />}>Item</Chip>,
    );
    expect(container.querySelector("[data-testid='chevron']")).toBeInTheDocument();

    rerender(
      <Chip trailingIcon={<svg data-testid="chevron" />} onRemove={() => {}}>
        Item
      </Chip>,
    );
    expect(container.querySelector("[data-testid='chevron']")).not.toBeInTheDocument();
  });

  it("renders a status dot instead of leadingIcon when statusColor is set", () => {
    const { container } = render(
      <Chip statusColor="green" leadingIcon={<svg data-testid="icon" />}>
        Active
      </Chip>,
    );
    const dot = container.querySelector("[data-slot='chip-status']");
    expect(dot).toHaveAttribute("data-color", "green");
    expect(container.querySelector("[data-testid='icon']")).not.toBeInTheDocument();
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
