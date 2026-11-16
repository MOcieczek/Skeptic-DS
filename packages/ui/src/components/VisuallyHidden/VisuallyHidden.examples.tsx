import { VisuallyHidden } from "./VisuallyHidden.js";

export function IconButtonLabel() {
  return (
    <button type="button">
      <span aria-hidden="true">×</span>
      <VisuallyHidden>Close</VisuallyHidden>
    </button>
  );
}
