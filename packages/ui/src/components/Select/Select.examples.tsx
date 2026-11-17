import { Check, NavArrowDown } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Select } from "./Select.js";

const apples = [
  { label: "Gala", value: "gala" },
  { label: "Fuji", value: "fuji" },
  { label: "Honeycrisp", value: "honeycrisp" },
  { label: "Granny Smith", value: "granny-smith" },
];

export function Standalone() {
  return (
    <Select.Root items={apples}>
      <Select.Trigger aria-label="Apple">
        <Select.Value placeholder="Select apple" />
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
              {apples.map(({ label, value }) => (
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
