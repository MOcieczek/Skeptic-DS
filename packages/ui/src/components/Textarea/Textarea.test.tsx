import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Textarea } from "./Textarea.js";
import * as examples from "./Textarea.examples.js";

describe("Textarea", () => {
  it("renders a native <textarea> with data-slot", () => {
    render(<Textarea aria-label="Message" />);
    const el = screen.getByRole("textbox", { name: "Message" });
    expect(el.tagName).toBe("TEXTAREA");
    expect(el).toHaveAttribute("data-slot", "textarea");
  });

  it("accepts keyboard typing", async () => {
    const user = userEvent.setup();
    render(<Textarea aria-label="Message" />);
    const el = screen.getByRole("textbox", { name: "Message" });
    await user.type(el, "hello");
    expect(el).toHaveValue("hello");
  });

  it("marks disabled state", () => {
    render(<Textarea aria-label="Message" disabled />);
    expect(screen.getByRole("textbox", { name: "Message" })).toBeDisabled();
  });

  it("forwards a ref", () => {
    let node: HTMLTextAreaElement | null = null;
    render(
      <Textarea
        aria-label="Message"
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
