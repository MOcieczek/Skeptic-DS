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
      aria-label="Options"
      defaultValue={["option-1"]}
      items={[
        { value: "option-1", label: "Option 1" },
        { value: "option-2", label: "Option 2" },
        { value: "option-3", label: "Option 3" },
        { value: "option-4", label: "Option 4" },
        { value: "option-5", label: "Option 5" },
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
      aria-label="Options"
      defaultValue={["option-1"]}
      items={[
        { value: "option-1", label: "Option 1" },
        { value: "option-2", label: "Option 2" },
        { value: "option-3", label: "Option 3", disabled: true },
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
