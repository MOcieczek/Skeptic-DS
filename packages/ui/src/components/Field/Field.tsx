"use client";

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
export type FieldOptionalProps = React.ComponentProps<"span">;
export type FieldLabelTextProps = React.ComponentProps<"span">;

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

/** The trailing "Optional" marker in a `Field.Label` row — place it as the label's last child. */
const FieldOptional = React.forwardRef<HTMLSpanElement, FieldOptionalProps>(
  function FieldOptional(otherProps, ref) {
    const defaultProps = { className: styles.Optional, "data-slot": "field-optional" };
    return <span ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

/**
 * Groups the label text with an inline info icon so `Field.Optional` can sit on the
 * same row, space-between — wrap `Field.Label`'s text (+ optional icon) in this when
 * you also render `Field.Optional`; skip it for a plain text-only label.
 */
const FieldLabelText = React.forwardRef<HTMLSpanElement, FieldLabelTextProps>(
  function FieldLabelText(otherProps, ref) {
    const defaultProps = { className: styles.LabelText, "data-slot": "field-label-text" };
    return <span ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

export const Field = {
  Root: FieldRoot,
  Label: FieldLabel,
  LabelText: FieldLabelText,
  Control: FieldControl,
  Description: FieldDescription,
  Error: FieldError,
  Item: FieldItem,
  Optional: FieldOptional,
};
