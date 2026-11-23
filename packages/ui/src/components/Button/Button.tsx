"use client";

import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Button.module.css";

export type ButtonVariant = "default" | "secondary" | "outline" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md" | "lg";

type ButtonCommonProps = Omit<React.ComponentProps<typeof BaseButton>, "render"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  render?: React.ComponentProps<typeof BaseButton>["render"];
};

export type ButtonProps =
  /** Icon-only button — `label` is required for an accessible name, since the icon alone conveys nothing to assistive tech. */
  | (ButtonCommonProps & { icon: true; label: string })
  | (ButtonCommonProps & { icon?: false });

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(props, ref) {
  const { icon = false, variant = icon ? "ghost" : "default", size = "md", ...otherProps } = props;
  const { label, ...rest } = otherProps as typeof otherProps & { label?: string };

  const defaultProps = {
    className: styles.Button,
    "data-slot": "button",
    "data-variant": variant,
    "data-size": size,
    ...(icon ? { "data-icon": "", "aria-label": label } : null),
  };

  return <BaseButton ref={ref} {...mergeProps(defaultProps, rest)} />;
});
