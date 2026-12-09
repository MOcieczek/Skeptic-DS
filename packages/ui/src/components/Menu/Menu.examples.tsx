import * as React from "react";
import { Check, LogOut, NavArrowDown, Settings, User } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { Icon } from "../Icon/Icon.js";
import { Menu } from "./Menu.js";

export function ActionList() {
  return (
    <Menu.Root>
      <Menu.Trigger
        render={
          <Button variant="outline">
            Account
            <Icon size="sm">
              <NavArrowDown />
            </Icon>
          </Button>
        }
      />
      <Menu.Portal>
        <Menu.Positioner sideOffset={4}>
          <Menu.Popup>
            <Menu.Item>
              <Icon size="sm">
                <User />
              </Icon>
              Profile
            </Menu.Item>
            <Menu.Item>
              <Icon size="sm">
                <Settings />
              </Icon>
              Settings
            </Menu.Item>
            <Menu.Separator />
            <Menu.Item>
              <Icon size="sm">
                <LogOut />
              </Icon>
              Sign out
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

// Matches the account/workspace switcher measured from Figma (node 1:4598,
// COMPOSITION.md §2): a single-select list of workspaces with a trailing
// check on the current one, a divider, then a plain action row.
export function WorkspaceSwitcher() {
  const [workspace, setWorkspace] = React.useState("option-1");

  return (
    <Menu.Root defaultOpen>
      <Menu.Trigger
        render={
          <Button variant="ghost">
            Option 1
            <Icon size="sm">
              <NavArrowDown />
            </Icon>
          </Button>
        }
      />
      <Menu.Portal>
        <Menu.Positioner sideOffset={4} align="start">
          <Menu.Popup style={{ minWidth: 220 }}>
            <Menu.RadioGroup value={workspace} onValueChange={setWorkspace}>
              <Menu.RadioItem value="option-1">
                Option 1
                <Menu.RadioItemIndicator>
                  <Icon size="sm">
                    <Check />
                  </Icon>
                </Menu.RadioItemIndicator>
              </Menu.RadioItem>
              <Menu.RadioItem value="option-2">
                Option 2
                <Menu.RadioItemIndicator>
                  <Icon size="sm">
                    <Check />
                  </Icon>
                </Menu.RadioItemIndicator>
              </Menu.RadioItem>
              <Menu.RadioItem value="option-3">
                Option 3
                <Menu.RadioItemIndicator>
                  <Icon size="sm">
                    <Check />
                  </Icon>
                </Menu.RadioItemIndicator>
              </Menu.RadioItem>
            </Menu.RadioGroup>
            <Menu.Separator />
            <Menu.Item>Menu item</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

/** A multi-select list: each `CheckboxItem` toggles on its own and the menu
 * stays open, so several options can be ticked in a row. The checkbox
 * leads each row — a single-select `RadioItem` trails a check instead. */
export function CheckboxList() {
  const [selected, setSelected] = React.useState<string[]>(["option-1", "option-3"]);
  const toggle = (value: string) => (checked: boolean) =>
    setSelected((current) =>
      checked ? [...current, value] : current.filter((item) => item !== value),
    );

  return (
    <Menu.Root defaultOpen>
      <Menu.Trigger
        render={
          <Button variant="outline">
            Options
            <Icon size="sm">
              <NavArrowDown />
            </Icon>
          </Button>
        }
      />
      <Menu.Portal>
        <Menu.Positioner sideOffset={4} align="start">
          <Menu.Popup style={{ minWidth: 220 }}>
            {["option-1", "option-2", "option-3", "option-4"].map((value, index) => (
              <Menu.CheckboxItem
                key={value}
                checked={selected.includes(value)}
                onCheckedChange={toggle(value)}
                disabled={index === 3}
              >
                <Menu.CheckboxItemIndicator />
                Option {index + 1}
              </Menu.CheckboxItem>
            ))}
            <Menu.Separator />
            <Menu.Item onClick={() => setSelected([])}>Clear</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
