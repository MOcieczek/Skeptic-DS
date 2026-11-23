"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Stack.module.css";

export type StackDirection = "row" | "column";
export type StackGap = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8";
export type StackAlign = "start" | "center" | "end" | "stretch" | "baseline";
export type StackJustify = "start" | "center" | "end" | "between" | "around" | "evenly";

export interface StackProps extends useRender.ComponentProps<"div"> {
  direction?: StackDirection;
  /** Gap between children, as a Skeptic DS space-scale step (0–8). @default "4" */
  gap?: StackGap;
  align?: StackAlign;
  justify?: StackJustify;
  wrap?: boolean;
}

export const Stack = React.forwardRef<HTMLDivElement, StackProps>(function Stack(
  { render, direction = "column", gap = "4", align, justify, wrap = false, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLDivElement | null>(null);

  const defaultProps = {
    className: styles.Stack,
    "data-slot": "stack",
    "data-direction": direction,
    "data-gap": gap,
    "data-align": align,
    "data-justify": justify,
    "data-wrap": wrap ? "" : undefined,
  };

  return useRender({
    defaultTagName: "div",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"div">(defaultProps, otherProps),
  });
});
