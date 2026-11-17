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
