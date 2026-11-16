import * as React from "react";
import { Button } from "../Button/Button.js";
import { Field } from "../Field/Field.js";
import { Form } from "./Form.js";

export function Standalone() {
  return (
    <Form
      style={{ maxWidth: 320 }}
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <Field.Root name="email">
        <Field.Label>Email</Field.Label>
        <Field.Control type="email" required placeholder="you@example.com" />
        <Field.Error match="valueMissing">Email is required.</Field.Error>
      </Field.Root>
      <Button type="submit">Submit</Button>
    </Form>
  );
}

export function WithServerErrors() {
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  return (
    <Form
      style={{ maxWidth: 320 }}
      errors={errors}
      onSubmit={(event) => {
        event.preventDefault();
        setErrors({ email: "This email is already taken." });
      }}
    >
      <Field.Root name="email">
        <Field.Label>Email</Field.Label>
        <Field.Control type="email" required defaultValue="taken@example.com" />
        <Field.Error />
      </Field.Root>
      <Button type="submit">Submit</Button>
    </Form>
  );
}
