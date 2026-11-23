"use client";

import * as React from "react";
import { Input as BaseInput } from "@base-ui/react/input";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Input.module.css";

export interface InputProps extends Omit<React.ComponentProps<typeof BaseInput>, "render"> {
  render?: React.ComponentProps<typeof BaseInput>["render"];
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  otherProps,
  ref,
) {
  const defaultProps = {
    className: styles.Input,
    "data-slot": "input",
  };

  return <BaseInput ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});
