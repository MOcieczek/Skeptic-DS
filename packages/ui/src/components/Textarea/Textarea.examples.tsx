import { Textarea } from "./Textarea.js";

export function Standalone() {
  return <Textarea placeholder="Placeholder" aria-label="Label" />;
}

export function Disabled() {
  return <Textarea placeholder="Disabled" aria-label="Disabled textarea" disabled />;
}
