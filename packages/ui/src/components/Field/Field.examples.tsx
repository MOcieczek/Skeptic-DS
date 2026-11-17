import { InfoCircle } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Field } from "./Field.js";

export function Basic() {
  return (
    <Field.Root name="email">
      <Field.Label>Email</Field.Label>
      <Field.Control type="email" placeholder="you@example.com" />
      <Field.Description>We'll never share your email.</Field.Description>
    </Field.Root>
  );
}

export function WithInfoAndOptional() {
  return (
    <Field.Root name="nickname">
      <Field.Label>
        <Field.LabelText>
          Nickname
          <Icon size="sm" label="What is this for?">
            <InfoCircle />
          </Icon>
        </Field.LabelText>
        <Field.Optional>Optional</Field.Optional>
      </Field.Label>
      <Field.Control placeholder="What should we call you?" />
    </Field.Root>
  );
}

export function WithError() {
  return (
    <Field.Root name="email" validationMode="onChange">
      <Field.Label>Email</Field.Label>
      <Field.Control type="email" required defaultValue="not-an-email" />
      <Field.Error match="typeMismatch">Enter a valid email address.</Field.Error>
    </Field.Root>
  );
}
