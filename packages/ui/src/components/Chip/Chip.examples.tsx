import { NavArrowDown, User } from "iconoir-react";
import { Chip } from "./Chip.js";

export function Default() {
  return <Chip leadingIcon={<User />}>Item</Chip>;
}

export function Selected() {
  return (
    <Chip leadingIcon={<User />} selected>
      Item
    </Chip>
  );
}

export function Removable() {
  return (
    <Chip leadingIcon={<User />} onRemove={() => {}}>
      Item
    </Chip>
  );
}

export function Dropdown() {
  return (
    <Chip leadingIcon={<User />} trailingIcon={<NavArrowDown />}>
      Item
    </Chip>
  );
}

export function TextOnly() {
  return <Chip>Item</Chip>;
}

/** A status dot in place of the leading icon — the same saturated
 * `--sk-color-swatch-*` fill `Thumbnail`'s `color` prop uses, not Badge's
 * pale tag tint. */
export function Status() {
  return (
    <div style={{ display: "flex", gap: "var(--sk-space-4)" }}>
      <Chip statusColor="green">Status</Chip>
      <Chip statusColor="gray">Status</Chip>
    </div>
  );
}

/** Dots that identify items instead of showing a status — one arbitrary
 * colour per item (a project, a category), kept stable wherever that item
 * appears (COMPOSITION.md §13). */
export function IdentityColors() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--sk-space-4)" }}>
      <Chip statusColor="purple">Item 1</Chip>
      <Chip statusColor="teal">Item 2</Chip>
      <Chip statusColor="pink">Item 3</Chip>
      <Chip statusColor="orange">Item 4</Chip>
    </div>
  );
}
