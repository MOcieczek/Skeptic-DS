import { Textarea } from "./Textarea.js";

export function Standalone() {
  return <Textarea placeholder="Write something…" aria-label="Message" />;
}

export function Disabled() {
  return <Textarea placeholder="Disabled" aria-label="Disabled textarea" disabled />;
}
