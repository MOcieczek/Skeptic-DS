import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { VisuallyHidden } from "./VisuallyHidden.js";
import * as examples from "./VisuallyHidden.examples.js";

describe("VisuallyHidden", () => {
  it("renders its text so it's reachable by accessible-name computation", () => {
    render(<VisuallyHidden>Close</VisuallyHidden>);
    expect(screen.getByText("Close")).toBeInTheDocument();
    expect(screen.getByText("Close")).toHaveAttribute("data-slot", "visually-hidden");
  });

  it("gives an icon-only button an accessible name", () => {
    render(<examples.IconButtonLabel />);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
