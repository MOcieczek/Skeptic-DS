import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Radio } from "../Radio/Radio.js";
import { RadioGroup } from "./RadioGroup.js";
import * as examples from "./RadioGroup.examples.js";

describe("RadioGroup", () => {
  it("renders with data-slot", () => {
    render(
      <RadioGroup aria-label="Apples">
        <Radio value="fuji" aria-label="Fuji" />
      </RadioGroup>,
    );
    expect(screen.getByRole("radiogroup", { name: "Apples" })).toHaveAttribute(
      "data-slot",
      "radio-group",
    );
  });

  it("forwards a ref", () => {
    let node: HTMLElement | null = null;
    render(
      <RadioGroup
        aria-label="Apples"
        ref={(el) => {
          node = el;
        }}
      >
        <Radio value="fuji" aria-label="Fuji" />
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
