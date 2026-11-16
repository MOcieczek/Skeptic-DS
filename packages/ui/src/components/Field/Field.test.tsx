import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Field } from "./Field.js";
import * as examples from "./Field.examples.js";

describe("Field", () => {
  it("renders root/label/control/description with data-slot attributes", () => {
    render(
      <Field.Root name="email">
        <Field.Label>Email</Field.Label>
        <Field.Control type="email" />
        <Field.Description>Help text</Field.Description>
      </Field.Root>,
    );

    expect(screen.getByText("Email")).toHaveAttribute("data-slot", "field-label");
    expect(screen.getByRole("textbox")).toHaveAttribute("data-slot", "input");
    expect(screen.getByText("Help text")).toHaveAttribute("data-slot", "field-description");
  });

  it("associates the label with the control", () => {
    render(
      <Field.Root name="email">
        <Field.Label>Email</Field.Label>
        <Field.Control type="email" />
      </Field.Root>,
    );
    expect(screen.getByRole("textbox", { name: "Email" })).toBeInTheDocument();
  });

  it("forwards a ref on Field.Control", () => {
    let node: HTMLInputElement | null = null;
    render(
      <Field.Root name="email">
        <Field.Control
          ref={(el: HTMLInputElement | null) => {
            node = el;
          }}
        />
      </Field.Root>,
    );
    expect(node).not.toBeNull();
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
