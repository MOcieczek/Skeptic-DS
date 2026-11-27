"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Badge.module.css";

export type BadgeVariant = "default" | "secondary" | "outline" | "destructive" | "tag" | "status";
export type BadgeColor = "gray" | "red" | "green" | "yellow" | "blue" | "purple" | "pink" | "teal" | "orange";

export interface BadgeProps extends useRender.ComponentProps<"span"> {
  variant?: BadgeVariant;
  /** Pale tag tint for `variant="tag"`, or the saturated status-dot colour for `variant="status"`. @default "gray" */
  color?: BadgeColor;
}

export const Badge = React.forwardRef<HTMLElement, BadgeProps>(function Badge(
  { render, variant = "default", color = "gray", children, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);

  const defaultProps = {
    className: styles.Badge,
    "data-slot": "badge",
    "data-variant": variant,
    "data-color": color,
  };

  return useRender({
    defaultTagName: "span",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"span">(defaultProps, {
      ...otherProps,
      children: (
        <>
          {variant === "status" ? (
            <span className={styles.Status} data-slot="badge-status" data-color={color} />
          ) : null}
          <span className={styles.Label}>{children}</span>
        </>
      ),
    }),
  });
});
