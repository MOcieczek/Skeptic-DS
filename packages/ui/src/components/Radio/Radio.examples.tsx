import { RadioGroup } from "../RadioGroup/RadioGroup.js";
import { Radio } from "./Radio.js";

export function Standalone() {
  return (
    <RadioGroup aria-label="Group label" defaultValue="option-1">
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Radio value="option-1" />
        Option 1
      </label>
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Radio value="option-2" />
        Option 2
      </label>
    </RadioGroup>
  );
}

export function Disabled() {
  return (
    <RadioGroup aria-label="Group label">
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Radio value="option-1" disabled />
        Option 1
      </label>
    </RadioGroup>
  );
}
