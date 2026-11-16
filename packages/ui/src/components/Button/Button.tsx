import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Button.module.css";

export type ButtonVariant = "default" | "secondary" | "outline" | "ghost" | "destructive";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends Omit<React.ComponentProps<typeof BaseButton>, "render"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  render?: React.ComponentProps<typeof BaseButton>["render"];
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "default", size = "md", ...otherProps },
  ref,
) {
  const defaultProps = {
    className: styles.Button,
    "data-slot": "button",
    "data-variant": variant,
    "data-size": size,
  };

  return <BaseButton ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});
