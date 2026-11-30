import { RichTextarea } from "./RichTextarea.js";

export function Default() {
  return <RichTextarea label="Label" optional placeholder="Placeholder" />;
}

export function WithHelperText() {
  return (
    <RichTextarea
      label="Label"
      optional
      placeholder="Placeholder"
      helperText="Helper text"
    />
  );
}

export function Disabled() {
  return (
    <RichTextarea label="Label" placeholder="Placeholder" disabled />
  );
}

export function Error() {
  return (
    <RichTextarea
      label="Label"
      placeholder="Placeholder"
      error
      errorMessage="Error message"
    />
  );
}
