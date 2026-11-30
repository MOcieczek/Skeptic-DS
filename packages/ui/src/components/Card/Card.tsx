"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Card.module.css";

export type CardRadius = "xl" | "xxl";

export interface CardRootProps extends useRender.ComponentProps<"div"> {
  /**
   * `"xxl"` (default) for a card resting directly on the page canvas
   * (Dashboard's flat card grid, COMPOSITION.md §5); `"xl"` for a card
   * nested one level inside another surface (a floating Drawer's body,
   * §9) — one radius weight down, same recipe otherwise.
   * @default "xxl"
   */
  radius?: CardRadius;
}

export type CardMediaProps = useRender.ComponentProps<"div">;

const CardRoot = React.forwardRef<HTMLDivElement, CardRootProps>(function CardRoot(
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

/**
 * A full-bleed media slot for the first child of `Card.Root` — negative-
 * margins itself out to the card's own edges (undoing `Card.Root`'s padding)
 * and rounds only its top corners to match the card's `radius`. Put an
 * `ImagePlaceholder` (with a `src`) inside, sized through this slot (a fixed `height` via `style`),
 * same as `ImagePlaceholder` is sized anywhere else (COMPOSITION.md §10).
 */
const CardMedia = React.forwardRef<HTMLDivElement, CardMediaProps>(function CardMedia(
  { render, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLDivElement | null>(null);

  const defaultProps = {
    className: styles.Media,
    "data-slot": "card-media",
  };

  return useRender({
    defaultTagName: "div",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"div">(defaultProps, otherProps),
  });
});

export const Card = {
  Root: CardRoot,
  Media: CardMedia,
};
