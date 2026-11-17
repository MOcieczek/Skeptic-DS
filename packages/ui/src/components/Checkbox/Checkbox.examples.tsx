import { Checkbox } from "./Checkbox.js";

export function Standalone() {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <Checkbox defaultChecked />
      Accept terms and conditions
    </label>
  );
}

export function Indeterminate() {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <Checkbox indeterminate />
      Select all
    </label>
  );
}

export function Disabled() {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <Checkbox disabled />
      Disabled
    </label>
  );
}

export function CircleShape() {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <Checkbox shape="circle" defaultChecked />
      Rounded checkbox
    </label>
  );
}
