import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Checkbox } from "../Checkbox/Checkbox.js";
import { CheckboxGroup } from "./CheckboxGroup.js";
import * as examples from "./CheckboxGroup.examples.js";

describe("CheckboxGroup", () => {
  it("renders with data-slot and shares checked state across checkboxes", async () => {
    const user = userEvent.setup();
    render(
      <CheckboxGroup aria-label="Apples" defaultValue={["fuji"]}>
        <Checkbox name="apple" value="fuji" aria-label="Fuji" />
        <Checkbox name="apple" value="gala" aria-label="Gala" />
      </CheckboxGroup>,
    );

    const group = screen.getByRole("group", { name: "Apples" });
    expect(group).toHaveAttribute("data-slot", "checkbox-group");

    const fuji = screen.getByRole("checkbox", { name: "Fuji" });
    const gala = screen.getByRole("checkbox", { name: "Gala" });
    expect(fuji).toHaveAttribute("aria-checked", "true");
    expect(gala).toHaveAttribute("aria-checked", "false");

    await user.click(gala);
    expect(gala).toHaveAttribute("aria-checked", "true");
  });

  it("forwards a ref", () => {
    let node: HTMLElement | null = null;
    render(
      <CheckboxGroup
        aria-label="Apples"
        ref={(el) => {
          node = el;
        }}
      >
        <Checkbox name="apple" value="fuji" aria-label="Fuji" />
      </CheckboxGroup>,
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
