import { Calendar } from "iconoir-react";
import { TextField } from "./TextField.js";

export function Default() {
  return <TextField label="Label" optional placeholder="Text field value" />;
}

export function WithHelperText() {
  return (
    <TextField label="Label" optional placeholder="Text field value" helperText="Helper text" />
  );
}

export function WithIconAndClear() {
  return (
    <TextField
      label="Label"
      optional
      infoText="Info text"
      icon={<Calendar />}
      defaultValue="Text field value"
      helperText="Helper text"
      onClear={() => {}}
    />
  );
}

export function Disabled() {
  return <TextField label="Label" icon={<Calendar />} defaultValue="Text field value" disabled />;
}

export function Error() {
  return (
    <TextField
      label="Label"
      icon={<Calendar />}
      defaultValue="Text field value"
      error
      errorMessage="Error message"
      onClear={() => {}}
    />
  );
}
