"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Toolbar.module.css";

export type ToolbarProps = useRender.ComponentProps<"div">;

/**
 * A floating pill of controls — icon-only `Button`s (and whatever else),
 * grouped with a vertical `Separator` between unrelated groups. Positioning
 * (fixed/absolute + inset, usually bottom-centered over a canvas) is the
 * consumer's job, same as `Panel`/`Card`.
 */
export const Toolbar = React.forwardRef<HTMLDivElement, ToolbarProps>(function Toolbar(
  { render, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLDivElement | null>(null);

  const defaultProps = {
    className: styles.Toolbar,
    "data-slot": "toolbar",
    role: "toolbar",
  };

  return useRender({
    defaultTagName: "div",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"div">(defaultProps, otherProps),
  });
});
