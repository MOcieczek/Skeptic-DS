import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Form } from "./Form.js";
import * as examples from "./Form.examples.js";

describe("Form", () => {
  it("renders a native <form> with data-slot", () => {
    render(
      <Form aria-label="Example">
        <button type="submit">Submit</button>
      </Form>,
    );
    expect(screen.getByRole("form", { name: "Example" })).toHaveAttribute("data-slot", "form");
  });

  it("forwards a ref", () => {
    let node: HTMLFormElement | null = null;
    render(
      <Form
        aria-label="Example"
        ref={(el) => {
          node = el;
        }}
      >
        <button type="submit">Submit</button>
      </Form>,
    );
    expect(node).not.toBeNull();
  });

  it("surfaces server-provided errors via the errors prop", async () => {
    const user = userEvent.setup();
    render(<examples.WithServerErrors />);
    await user.click(screen.getByRole("button", { name: "Submit" }));
    expect(await screen.findByText("This email is already taken.")).toBeInTheDocument();
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
