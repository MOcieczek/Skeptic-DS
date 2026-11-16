import { Checkbox } from "../Checkbox/Checkbox.js";
import { CheckboxGroup } from "./CheckboxGroup.js";

export function Standalone() {
  return (
    <CheckboxGroup aria-label="Apples" defaultValue={["fuji"]}>
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Checkbox name="apple" value="fuji" />
        Fuji
      </label>
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Checkbox name="apple" value="gala" />
        Gala
      </label>
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <Checkbox name="apple" value="granny-smith" />
        Granny Smith
      </label>
    </CheckboxGroup>
  );
}
