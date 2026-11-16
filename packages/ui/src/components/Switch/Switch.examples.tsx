import { Switch } from "./Switch.js";

export function Standalone() {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <Switch defaultChecked />
      Notifications
    </label>
  );
}

export function Disabled() {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <Switch disabled />
      Disabled
    </label>
  );
}
