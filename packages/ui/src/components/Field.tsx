import * as React from "react";
import { Field as BaseField } from "@base-ui/react/field";

export type FieldRootProps = React.ComponentProps<typeof BaseField.Root>;
export type FieldLabelProps = React.ComponentProps<typeof BaseField.Label>;
export type FieldControlProps = React.ComponentProps<typeof BaseField.Control>;
export type FieldDescriptionProps = React.ComponentProps<typeof BaseField.Description>;
export type FieldErrorProps = React.ComponentProps<typeof BaseField.Error>;

const FieldRoot = React.forwardRef<
  React.ElementRef<typeof BaseField.Root>,
  FieldRootProps
>((props, ref) => <BaseField.Root ref={ref} data-slot="field" {...props} />);
FieldRoot.displayName = "Field.Root";

const FieldLabel = React.forwardRef<
  React.ElementRef<typeof BaseField.Label>,
  FieldLabelProps
>((props, ref) => (
  <BaseField.Label ref={ref} data-slot="field-label" {...props} />
));
FieldLabel.displayName = "Field.Label";

const FieldControl = React.forwardRef<
  React.ElementRef<typeof BaseField.Control>,
  FieldControlProps
>((props, ref) => (
  <BaseField.Control ref={ref} data-slot="input" {...props} />
));
FieldControl.displayName = "Field.Control";

const FieldDescription = React.forwardRef<
  React.ElementRef<typeof BaseField.Description>,
  FieldDescriptionProps
>((props, ref) => (
  <BaseField.Description ref={ref} data-slot="field-description" {...props} />
));
FieldDescription.displayName = "Field.Description";

const FieldError = React.forwardRef<
  React.ElementRef<typeof BaseField.Error>,
  FieldErrorProps
>((props, ref) => (
  <BaseField.Error ref={ref} data-slot="field-error" {...props} />
));
FieldError.displayName = "Field.Error";

export const Field = {
  Root: FieldRoot,
  Label: FieldLabel,
  Control: FieldControl,
  Description: FieldDescription,
  Error: FieldError,
};
