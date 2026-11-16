import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import { Button, type ButtonProps, type ButtonSize } from "../Button/Button.js";
import styles from "./IconButton.module.css";

export type IconButtonVariant = "default" | "secondary" | "outline" | "ghost" | "destructive";

export interface IconButtonProps extends Omit<ButtonProps, "variant"> {
  variant?: IconButtonVariant;
  size?: ButtonSize;
  /** Accessible name — required, since an icon alone conveys nothing to assistive tech. */
  label: string;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton({ variant = "ghost", size = "md", label, ...otherProps }, ref) {
    const defaultProps = {
      className: styles.IconButton,
      "data-slot": "icon-button",
      "aria-label": label,
    };

    return (
      <Button ref={ref} variant={variant} size={size} {...mergeProps(defaultProps, otherProps)} />
    );
  },
);
