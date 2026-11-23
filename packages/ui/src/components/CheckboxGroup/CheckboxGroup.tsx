"use client";

import * as React from "react";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./CheckboxGroup.module.css";

export type CheckboxGroupProps = React.ComponentProps<typeof BaseCheckboxGroup>;

export const CheckboxGroup = React.forwardRef<
  React.ElementRef<typeof BaseCheckboxGroup>,
  CheckboxGroupProps
>(function CheckboxGroup(otherProps, ref) {
  const defaultProps = { className: styles.CheckboxGroup, "data-slot": "checkbox-group" };
  return <BaseCheckboxGroup ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});
