import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Search } from "./Search.js";
import * as examples from "./Search.examples.js";

describe("Search", () => {
  it("sets the accessible name from `label`", () => {
    render(<Search label="Search" />);
    expect(screen.getByRole("searchbox", { name: "Search" })).toBeInTheDocument();
  });

  it("marks the box disabled via data-disabled", () => {
    render(<Search label="Search" disabled />);
    expect(screen.getByRole("searchbox")).toBeDisabled();
    expect(screen.getByRole("searchbox").closest("[data-slot='search']")).toHaveAttribute(
      "data-disabled",
    );
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
