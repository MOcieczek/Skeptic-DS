import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Icon } from "./Icon.js";
import * as examples from "./Icon.examples.js";

describe("Icon", () => {
  it("is decorative (aria-hidden) by default", () => {
    render(
      <Icon data-testid="icon">
        <svg />
      </Icon>,
    );
    const el = screen.getByTestId("icon");
    expect(el).toHaveAttribute("data-slot", "icon");
    expect(el).toHaveAttribute("data-size", "md");
    expect(el).toHaveAttribute("aria-hidden", "true");
    expect(el).not.toHaveAttribute("role");
  });

  it("exposes role=img and aria-label when given a label", () => {
    render(
      <Icon label="Completed" data-testid="icon">
        <svg />
      </Icon>,
    );
    expect(screen.getByRole("img", { name: "Completed" })).toBeInTheDocument();
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
