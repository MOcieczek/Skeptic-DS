import * as React from "react";
import { Field as BaseField } from "@base-ui/react/field";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Field.module.css";

export type FieldRootProps = React.ComponentProps<typeof BaseField.Root>;
export type FieldLabelProps = React.ComponentProps<typeof BaseField.Label>;
export type FieldControlProps = React.ComponentProps<typeof BaseField.Control>;
export type FieldDescriptionProps = React.ComponentProps<typeof BaseField.Description>;
export type FieldErrorProps = React.ComponentProps<typeof BaseField.Error>;
export type FieldItemProps = React.ComponentProps<typeof BaseField.Item>;

const FieldRoot = React.forwardRef<React.ElementRef<typeof BaseField.Root>, FieldRootProps>(
  function FieldRoot(otherProps, ref) {
    const defaultProps = { className: styles.Field, "data-slot": "field" };
    return <BaseField.Root ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const FieldLabel = React.forwardRef<React.ElementRef<typeof BaseField.Label>, FieldLabelProps>(
  function FieldLabel(otherProps, ref) {
    const defaultProps = { className: styles.Label, "data-slot": "field-label" };
    return <BaseField.Label ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const FieldControl = React.forwardRef<
  React.ElementRef<typeof BaseField.Control>,
  FieldControlProps
>(function FieldControl(otherProps, ref) {
  const defaultProps = { className: styles.Input, "data-slot": "input" };
  return <BaseField.Control ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const FieldDescription = React.forwardRef<
  React.ElementRef<typeof BaseField.Description>,
  FieldDescriptionProps
>(function FieldDescription(otherProps, ref) {
  const defaultProps = { className: styles.Description, "data-slot": "field-description" };
  return <BaseField.Description ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const FieldError = React.forwardRef<React.ElementRef<typeof BaseField.Error>, FieldErrorProps>(
  function FieldError(otherProps, ref) {
    const defaultProps = { className: styles.Error, "data-slot": "field-error" };
    return <BaseField.Error ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const FieldItem = React.forwardRef<React.ElementRef<typeof BaseField.Item>, FieldItemProps>(
  function FieldItem(otherProps, ref) {
    const defaultProps = { className: styles.Item, "data-slot": "field-item" };
    return <BaseField.Item ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

export const Field = {
  Root: FieldRoot,
  Label: FieldLabel,
  Control: FieldControl,
  Description: FieldDescription,
  Error: FieldError,
  Item: FieldItem,
};
