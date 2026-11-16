import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { RadioGroup } from "../RadioGroup/RadioGroup.js";
import { Radio } from "./Radio.js";
import * as examples from "./Radio.examples.js";

describe("Radio", () => {
  it("renders with data-slot and selects via click within a group", async () => {
    const user = userEvent.setup();
    render(
      <RadioGroup aria-label="Apples" defaultValue="fuji">
        <Radio value="fuji" aria-label="Fuji" />
        <Radio value="gala" aria-label="Gala" />
      </RadioGroup>,
    );

    const fuji = screen.getByRole("radio", { name: "Fuji" });
    const gala = screen.getByRole("radio", { name: "Gala" });
    expect(fuji).toHaveAttribute("data-slot", "radio");
    expect(fuji).toHaveAttribute("aria-checked", "true");
    expect(gala).toHaveAttribute("aria-checked", "false");

    await user.click(gala);
    expect(gala).toHaveAttribute("aria-checked", "true");
    expect(fuji).toHaveAttribute("aria-checked", "false");
  });

  it("navigates between radios with arrow keys", async () => {
    const user = userEvent.setup();
    render(
      <RadioGroup aria-label="Apples" defaultValue="fuji">
        <Radio value="fuji" aria-label="Fuji" />
        <Radio value="gala" aria-label="Gala" />
      </RadioGroup>,
    );

    screen.getByRole("radio", { name: "Fuji" }).focus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("radio", { name: "Gala" })).toHaveAttribute("aria-checked", "true");
  });

  it("forwards a ref", () => {
    let node: HTMLElement | null = null;
    render(
      <RadioGroup aria-label="Apples">
        <Radio
          value="fuji"
          aria-label="Fuji"
          ref={(el) => {
            node = el;
          }}
        />
      </RadioGroup>,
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
