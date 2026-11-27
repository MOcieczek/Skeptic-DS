import { Toggle } from "./Toggle.js";
import { ToggleGroup } from "../ToggleGroup/ToggleGroup.js";

/** Toggle is always used inside a ToggleGroup — never alone. */
export function Default() {
  return (
    <ToggleGroup aria-label="Example" defaultValue={["left"]}>
      <Toggle value="left">Left</Toggle>
      <Toggle value="right">Right</Toggle>
    </ToggleGroup>
  );
}

export function Disabled() {
  return (
    <ToggleGroup aria-label="Example" defaultValue={["left"]}>
      <Toggle value="left">Left</Toggle>
      <Toggle value="right" disabled>
        Right
      </Toggle>
    </ToggleGroup>
  );
}
