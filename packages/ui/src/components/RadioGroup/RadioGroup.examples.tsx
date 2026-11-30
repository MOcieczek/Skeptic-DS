import { Radio } from "../Radio/Radio.js";
import { RadioGroup } from "./RadioGroup.js";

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
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Radio value="option-3" />
        Option 3
      </label>
    </RadioGroup>
  );
}
