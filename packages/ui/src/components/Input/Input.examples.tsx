import { Input } from "./Input.js";

export function Standalone() {
  return <Input placeholder="Search…" aria-label="Search" />;
}

export function Disabled() {
  return <Input placeholder="Disabled" aria-label="Disabled input" disabled />;
}
