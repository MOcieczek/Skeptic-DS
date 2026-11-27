import { AlignCenter, AlignJustify, AlignLeft, AlignRight } from "iconoir-react";
import { ToggleGroup } from "./ToggleGroup.js";
import { Toggle } from "../Toggle/Toggle.js";
import { Icon } from "../Icon/Icon.js";

/** `items`' length is the number of buttons — add or remove entries for as many as you need. */
export function TwoItems() {
  return (
    <ToggleGroup
      aria-label="View"
      defaultValue={["list"]}
      items={[
        { value: "list", label: "List" },
        { value: "grid", label: "Grid" },
      ]}
    />
  );
}

export function ThreeItems() {
  return (
    <ToggleGroup
      aria-label="Range"
      defaultValue={["week"]}
      items={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
    />
  );
}

export function FiveItems() {
  return (
    <ToggleGroup
      aria-label="Section"
      defaultValue={["general"]}
      items={[
        { value: "general", label: "General" },
        { value: "attributes", label: "Attributes" },
        { value: "activity", label: "Activity" },
        { value: "permissions", label: "Permissions" },
        { value: "other", label: "Other" },
      ]}
    />
  );
}

/** `multiple` lets more than one item be pressed at once. */
export function Multiple() {
  return (
    <ToggleGroup
      aria-label="Text formatting"
      multiple
      defaultValue={["bold"]}
      items={[
        { value: "bold", label: "Bold" },
        { value: "italic", label: "Italic" },
        { value: "underline", label: "Underline" },
      ]}
    />
  );
}

export function WithDisabledItem() {
  return (
    <ToggleGroup
      aria-label="Plan"
      defaultValue={["monthly"]}
      items={[
        { value: "monthly", label: "Monthly" },
        { value: "yearly", label: "Yearly" },
        { value: "lifetime", label: "Lifetime", disabled: true },
      ]}
    />
  );
}

/** Icon-only items, or anything `items` can't express, compose `Toggle` by hand instead. */
export function IconItems() {
  return (
    <ToggleGroup aria-label="Text alignment" defaultValue={["left"]}>
      <Toggle value="left" aria-label="Align left">
        <Icon size="sm">
          <AlignLeft />
        </Icon>
      </Toggle>
      <Toggle value="center" aria-label="Align center">
        <Icon size="sm">
          <AlignCenter />
        </Icon>
      </Toggle>
      <Toggle value="right" aria-label="Align right">
        <Icon size="sm">
          <AlignRight />
        </Icon>
      </Toggle>
      <Toggle value="justify" aria-label="Justify">
        <Icon size="sm">
          <AlignJustify />
        </Icon>
      </Toggle>
    </ToggleGroup>
  );
}
