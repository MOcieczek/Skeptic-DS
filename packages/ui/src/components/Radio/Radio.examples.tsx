import { RadioGroup } from "../RadioGroup/RadioGroup.js";
import { Radio } from "./Radio.js";

export function Standalone() {
  return (
    <RadioGroup aria-label="Best apple" defaultValue="fuji">
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Radio value="fuji" />
        Fuji
      </label>
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Radio value="gala" />
        Gala
      </label>
    </RadioGroup>
  );
}

export function Disabled() {
  return (
    <RadioGroup aria-label="Best apple">
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Radio value="fuji" disabled />
        Fuji
      </label>
    </RadioGroup>
  );
}
