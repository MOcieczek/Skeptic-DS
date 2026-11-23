"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Icon.module.css";

export type IconSize = "sm" | "md" | "lg";

export interface IconProps extends useRender.ComponentProps<"span"> {
  /** @default "md" */
  size?: IconSize;
  /** An accessible name. Omit for a purely decorative icon (the default). */
  label?: string;
}

export const Icon = React.forwardRef<HTMLElement, IconProps>(function Icon(
  { render, size = "md", label, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);

  const defaultProps = {
    className: styles.Icon,
    "data-slot": "icon",
    "data-size": size,
    ...(label
      ? { role: "img", "aria-label": label }
      : { "aria-hidden": true }),
  };

  return useRender({
    defaultTagName: "span",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"span">(defaultProps, otherProps),
  });
});
