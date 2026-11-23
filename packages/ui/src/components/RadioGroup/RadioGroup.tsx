"use client";

import * as React from "react";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./RadioGroup.module.css";

export type RadioGroupProps = React.ComponentProps<typeof BaseRadioGroup>;

export const RadioGroup = React.forwardRef<
  React.ElementRef<typeof BaseRadioGroup>,
  RadioGroupProps
>(function RadioGroup(otherProps, ref) {
  const defaultProps = { className: styles.RadioGroup, "data-slot": "radio-group" };
  return <BaseRadioGroup ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});
