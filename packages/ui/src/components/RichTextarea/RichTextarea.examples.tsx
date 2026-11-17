import { RichTextarea } from "./RichTextarea.js";

export function Default() {
  return <RichTextarea label="Label" optional placeholder="Enter a description" />;
}

export function WithHelperText() {
  return (
    <RichTextarea
      label="Label"
      optional
      placeholder="Enter a description"
      helperText="Helper text"
    />
  );
}

export function Disabled() {
  return (
    <RichTextarea label="Label" placeholder="Enter a description" disabled />
  );
}

export function Error() {
  return (
    <RichTextarea
      label="Label"
      placeholder="Enter a description"
      error
      errorMessage="Error message"
    />
  );
}
