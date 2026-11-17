import { Calendar } from "iconoir-react";
import { TextField } from "./TextField.js";

export function Default() {
  return <TextField label="Label" optional placeholder="Tue, May 16" />;
}

export function WithHelperText() {
  return (
    <TextField label="Label" optional placeholder="Tue, May 16" helperText="Helper text" />
  );
}

export function WithIconAndClear() {
  return (
    <TextField
      label="Label"
      optional
      infoText="Shown in your local timezone."
      icon={<Calendar />}
      defaultValue="Tue, May 16"
      helperText="Helper text"
      onClear={() => {}}
    />
  );
}

export function Disabled() {
  return <TextField label="Label" icon={<Calendar />} defaultValue="Tue, May 16" disabled />;
}

export function Error() {
  return (
    <TextField
      label="Label"
      icon={<Calendar />}
      defaultValue="Tue, May 16"
      error
      errorMessage="Error message"
      onClear={() => {}}
    />
  );
}
