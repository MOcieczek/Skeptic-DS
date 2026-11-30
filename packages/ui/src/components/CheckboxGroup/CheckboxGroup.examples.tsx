import { Checkbox } from "../Checkbox/Checkbox.js";
import { CheckboxGroup } from "./CheckboxGroup.js";

export function Standalone() {
  return (
    <CheckboxGroup aria-label="Group label" defaultValue={["option-1"]}>
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Checkbox name="options" value="option-1" />
        Option 1
      </label>
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Checkbox name="options" value="option-2" />
        Option 2
      </label>
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Checkbox name="options" value="option-3" />
        Option 3
      </label>
    </CheckboxGroup>
  );
}
