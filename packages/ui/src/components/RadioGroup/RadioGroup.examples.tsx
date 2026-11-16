import { Radio } from "../Radio/Radio.js";
import { RadioGroup } from "./RadioGroup.js";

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
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Radio value="granny-smith" />
        Granny Smith
      </label>
    </RadioGroup>
  );
}
