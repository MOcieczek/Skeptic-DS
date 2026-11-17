import { Xmark } from "iconoir-react";
import { IconButton } from "./IconButton.js";

export function Variants() {
  return (
    <>
      <IconButton label="Close" variant="default">
        <Xmark />
      </IconButton>
      <IconButton label="Close" variant="secondary">
        <Xmark />
      </IconButton>
      <IconButton label="Close" variant="outline">
        <Xmark />
      </IconButton>
      <IconButton label="Close" variant="ghost">
        <Xmark />
      </IconButton>
      <IconButton label="Close" variant="destructive">
        <Xmark />
      </IconButton>
    </>
  );
}

export function Sizes() {
  return (
    <>
      <IconButton label="Close" size="sm">
        <Xmark />
      </IconButton>
      <IconButton label="Close" size="md">
        <Xmark />
      </IconButton>
      <IconButton label="Close" size="lg">
        <Xmark />
      </IconButton>
    </>
  );
}

export function Disabled() {
  return (
    <IconButton label="Close" disabled>
      <Xmark />
    </IconButton>
  );
}
