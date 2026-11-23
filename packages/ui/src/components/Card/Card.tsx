"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Card.module.css";

export type CardRadius = "xl" | "xxl";

export interface CardProps extends useRender.ComponentProps<"div"> {
  /**
   * `"xxl"` (default) for a card resting directly on the page canvas
   * (Dashboard's flat card grid, COMPOSITION.md §5); `"xl"` for a card
   * nested one level inside another surface (a floating Drawer's body,
   * §9) — one radius weight down, same recipe otherwise.
   * @default "xxl"
   */
  radius?: CardRadius;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(function Card(
  { render, radius = "xxl", ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLDivElement | null>(null);

  const defaultProps = {
    className: styles.Card,
    "data-slot": "card",
    "data-radius": radius,
  };

  return useRender({
    defaultTagName: "div",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"div">(defaultProps, otherProps),
  });
});
