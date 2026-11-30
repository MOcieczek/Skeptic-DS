import { Check, NavArrowDown } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Select } from "./Select.js";

const options = [
  { label: "Option 1", value: "option-1" },
  { label: "Option 2", value: "option-2" },
  { label: "Option 3", value: "option-3" },
  { label: "Option 4", value: "option-4" },
];

export function Standalone() {
  return (
    <Select.Root items={options}>
      <Select.Trigger aria-label="Label">
        <Select.Value placeholder="Select an option" />
        <Select.Icon>
          <Icon size="lg">
            <NavArrowDown />
          </Icon>
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={4}>
          <Select.Popup>
            <Select.List>
              {options.map(({ label, value }) => (
                <Select.Item key={value} value={value}>
                  <Select.ItemText>{label}</Select.ItemText>
                  <Select.ItemIndicator>
                    <Icon size="sm">
                      <Check />
                    </Icon>
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}
