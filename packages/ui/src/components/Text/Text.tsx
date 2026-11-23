"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Text.module.css";

export type TextVariant = "body" | "muted" | "subtle" | "danger";
export type TextSize = "xs" | "sm" | "md" | "lg" | "xl";
export type TextWeight = "normal" | "medium" | "semibold";

export interface TextProps extends useRender.ComponentProps<"span"> {
  variant?: TextVariant;
  size?: TextSize;
  weight?: TextWeight;
}

export const Text = React.forwardRef<HTMLElement, TextProps>(function Text(
  { render, variant = "body", size = "md", weight = "normal", ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);

  const defaultProps = {
    className: styles.Text,
    "data-slot": "text",
    "data-variant": variant,
    "data-size": size,
    "data-weight": weight,
  };

  return useRender({
    defaultTagName: "span",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"span">(defaultProps, otherProps),
  });
});
