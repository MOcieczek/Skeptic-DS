import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Input } from "./Input.js";
import * as examples from "./Input.examples.js";

describe("Input", () => {
  it("renders a native <input> with data-slot", () => {
    render(<Input aria-label="Name" />);
    const el = screen.getByRole("textbox", { name: "Name" });
    expect(el.tagName).toBe("INPUT");
    expect(el).toHaveAttribute("data-slot", "input");
  });

  it("accepts keyboard typing", async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Name" />);
    const el = screen.getByRole("textbox", { name: "Name" });
    await user.type(el, "hello");
    expect(el).toHaveValue("hello");
  });

  it("marks data-disabled when disabled", () => {
    render(<Input aria-label="Name" disabled />);
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveAttribute("data-disabled");
  });

  it("forwards a ref", () => {
    let node: HTMLInputElement | null = null;
    render(
      <Input
        aria-label="Name"
        ref={(el) => {
          node = el;
        }}
      />,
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
