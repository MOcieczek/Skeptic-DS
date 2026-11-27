import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ToggleGroup } from "./ToggleGroup.js";
import { Toggle } from "../Toggle/Toggle.js";
import * as examples from "./ToggleGroup.examples.js";

describe("ToggleGroup", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders a button per `items` entry, in order", () => {
    render(
      <ToggleGroup
        aria-label="Example"
        defaultValue={["a"]}
        items={[
          { value: "a", label: "A" },
          { value: "b", label: "B" },
          { value: "c", label: "C" },
        ]}
      />,
    );
    const root = screen.getByRole("group", { name: "Example" });
    expect(root).toHaveAttribute("data-slot", "toggle-group");
    expect(screen.getAllByRole("button").map((el) => el.textContent)).toEqual(["A", "B", "C"]);
  });

  it("changes the number of rendered buttons when `items`'s length changes", () => {
    const { rerender } = render(
      <ToggleGroup
        aria-label="Example"
        items={[
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ]}
      />,
    );
    expect(screen.getAllByRole("button")).toHaveLength(2);

    rerender(
      <ToggleGroup
        aria-label="Example"
        items={[
          { value: "a", label: "A" },
          { value: "b", label: "B" },
          { value: "c", label: "C" },
          { value: "d", label: "D" },
        ]}
      />,
    );
    expect(screen.getAllByRole("button")).toHaveLength(4);
  });

  it("supports composing Toggle children by hand instead of `items`", () => {
    render(
      <ToggleGroup aria-label="Example" defaultValue={["a"]}>
        <Toggle value="a">A</Toggle>
        <Toggle value="b">B</Toggle>
      </ToggleGroup>,
    );
    expect(screen.getAllByRole("button")).toHaveLength(2);
  });

  it("warns in dev when rendered with fewer than 2 buttons", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(<ToggleGroup aria-label="Example" items={[{ value: "a", label: "A" }]} />);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("at least 2"));
  });

  it("does not warn when rendered with 2 or more buttons", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(
      <ToggleGroup
        aria-label="Example"
        items={[
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ]}
      />,
    );
    expect(warn).not.toHaveBeenCalled();
  });

  it("supports multiple pressed values with the multiple prop", async () => {
    const user = userEvent.setup();
    render(
      <ToggleGroup
        aria-label="Example"
        multiple
        defaultValue={["a"]}
        items={[
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ]}
      />,
    );
    const a = screen.getByRole("button", { name: "A" });
    const b = screen.getByRole("button", { name: "B" });
    await user.click(b);
    expect(a).toHaveAttribute("data-pressed");
    expect(b).toHaveAttribute("data-pressed");
  });

  it("forwards a ref to the underlying div", () => {
    let node: HTMLDivElement | null = null;
    render(
      <ToggleGroup
        aria-label="Example"
        items={[
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ]}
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
