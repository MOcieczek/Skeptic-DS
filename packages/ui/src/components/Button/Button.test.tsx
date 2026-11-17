import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./Button.js";
import * as examples from "./Button.examples.js";

describe("Button", () => {
  it("renders a native <button> with data-slot/variant/size", () => {
    render(<Button>Click me</Button>);
    const el = screen.getByRole("button", { name: "Click me" });
    expect(el.tagName).toBe("BUTTON");
    expect(el).toHaveAttribute("data-slot", "button");
    expect(el).toHaveAttribute("data-variant", "default");
    expect(el).toHaveAttribute("data-size", "md");
  });

  it("fires onClick on click and on keyboard activation (Enter/Space)", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    const el = screen.getByRole("button", { name: "Click me" });

    await user.click(el);
    expect(onClick).toHaveBeenCalledTimes(1);

    el.focus();
    await user.keyboard("{Enter}");
    expect(onClick).toHaveBeenCalledTimes(2);

    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it("does not fire onClick when disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Click me
      </Button>,
    );
    await user.click(screen.getByRole("button", { name: "Click me" }));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("uses `label` as the accessible name and defaults icon variant to ghost", () => {
    render(
      <Button icon label="Close">
        <svg />
      </Button>,
    );
    const el = screen.getByRole("button", { name: "Close" });
    expect(el).toHaveAttribute("data-slot", "button");
    expect(el).toHaveAttribute("data-icon", "");
    expect(el).toHaveAttribute("data-variant", "ghost");
    expect(el).toHaveAttribute("data-size", "md");
  });

  it("forwards a ref to the underlying button element", () => {
    let node: HTMLButtonElement | null = null;
    render(
      <Button
        ref={(el) => {
          node = el;
        }}
      >
        Click me
      </Button>,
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
