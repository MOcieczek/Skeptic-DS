import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../Button/Button.js";
import { Menu } from "./Menu.js";
import * as examples from "./Menu.examples.js";

describe("Menu", () => {
  it("opens the popup on trigger click and shows its items", async () => {
    const user = userEvent.setup();
    render(
      <Menu.Root>
        <Menu.Trigger render={<Button>Open</Button>} />
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item>First</Menu.Item>
              <Menu.Item>Second</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    );

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Open" }));
    expect(await screen.findByRole("menu")).toBeInTheDocument();
    expect(screen.getByRole("menuitem", { name: "First" })).toHaveAttribute("data-slot", "menu-item");
  });

  it("fires onClick when an item is activated", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Menu.Root>
        <Menu.Trigger render={<Button>Open</Button>} />
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.Item onClick={onClick}>First</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    );
    await user.click(screen.getByRole("button", { name: "Open" }));
    await user.click(await screen.findByRole("menuitem", { name: "First" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("marks the checked option in a radio group", async () => {
    const user = userEvent.setup();
    render(
      <Menu.Root defaultOpen>
        <Menu.Trigger render={<Button>Open</Button>} />
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.RadioGroup defaultValue="a">
                <Menu.RadioItem value="a">Option A</Menu.RadioItem>
                <Menu.RadioItem value="b">Option B</Menu.RadioItem>
              </Menu.RadioGroup>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    );
    expect(await screen.findByRole("menuitemradio", { name: "Option A" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    expect(screen.getByRole("menuitemradio", { name: "Option B" })).toHaveAttribute(
      "aria-checked",
      "false",
    );
  });

  it("toggles checkbox items independently and keeps the menu open", async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <Menu.Root>
        <Menu.Trigger render={<Button>Open</Button>} />
        <Menu.Portal>
          <Menu.Positioner>
            <Menu.Popup>
              <Menu.CheckboxItem defaultChecked>
                <Menu.CheckboxItemIndicator />
                First
              </Menu.CheckboxItem>
              <Menu.CheckboxItem onCheckedChange={onCheckedChange}>
                <Menu.CheckboxItemIndicator />
                Second
              </Menu.CheckboxItem>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>,
    );
    await user.click(screen.getByRole("button", { name: "Open" }));
    const first = await screen.findByRole("menuitemcheckbox", { name: "First" });
    const second = screen.getByRole("menuitemcheckbox", { name: "Second" });
    expect(first).toHaveAttribute("data-slot", "menu-checkbox-item");
    expect(first).toHaveAttribute("aria-checked", "true");
    expect(second).toHaveAttribute("aria-checked", "false");

    // The unticked item's indicator stays mounted so labels line up.
    const indicator = second.querySelector('[data-slot="menu-checkbox-item-indicator"]');
    expect(indicator).toHaveAttribute("data-unchecked");

    await user.click(second);
    expect(onCheckedChange).toHaveBeenCalledWith(true, expect.anything());
    expect(second).toHaveAttribute("aria-checked", "true");
    expect(first).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
