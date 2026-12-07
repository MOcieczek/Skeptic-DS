"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Card.module.css";

export type CardRadius = "xl" | "xxl";
export type CardOrientation = "vertical" | "horizontal";

export interface CardRootProps extends useRender.ComponentProps<"div"> {
  /**
   * `"xxl"` (default) for a card resting directly on the page canvas
   * (Dashboard's flat card grid, COMPOSITION.md §5); `"xl"` for a card
   * nested one level inside another surface (a floating Drawer's body,
   * §9) — one radius weight down, same recipe otherwise.
   * @default "xxl"
   */
  radius?: CardRadius;
  /**
   * `"vertical"` (default) stacks children top to bottom, with `Card.Media`
   * across the top. `"horizontal"` lays them out in a row, with
   * `Card.Media` down the card's left edge — size it with a fixed `width`.
   * @default "vertical"
   */
  orientation?: CardOrientation;
}

export type CardMediaProps = useRender.ComponentProps<"div">;
export type CardContentProps = useRender.ComponentProps<"div">;
export type CardTitleProps = useRender.ComponentProps<"h3">;
export type CardDescriptionProps = useRender.ComponentProps<"p">;
export type CardMetaProps = useRender.ComponentProps<"p">;

const CardRoot = React.forwardRef<HTMLDivElement, CardRootProps>(function CardRoot(
  { render, radius = "xxl", orientation = "vertical", ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLDivElement | null>(null);

  const defaultProps = {
    className: styles.Card,
    "data-slot": "card",
    "data-radius": radius,
    "data-orientation": orientation,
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
 * and rounds only the corners it touches: the top two in a vertical card,
 * the left two in a horizontal one. A faint tint over the image keeps a
 * light image's edge visible against the card. Put an `ImagePlaceholder`
 * (with a `src`) inside, sized through this slot — a fixed `height` in a
 * vertical card, a fixed `width` in a horizontal one (COMPOSITION.md §10).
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

function makeTextPart<T extends "div" | "h3" | "p">(
  displayName: string,
  tagName: T,
  className: string | undefined,
  slot: string,
) {
  const Part = React.forwardRef<HTMLElement, useRender.ComponentProps<T>>(function CardPart(
    { render, ...otherProps },
    forwardedRef,
  ) {
    const defaultProps = { className, "data-slot": slot };
    return useRender({
      defaultTagName: tagName,
      render,
      ref: forwardedRef,
      props: mergeProps<T>(defaultProps as never, otherProps as never),
    });
  });
  Part.displayName = displayName;
  return Part;
}

/** Groups a card's text — title, description, meta — with the tight gap
 * between them, as one child of `Card.Root`. */
const CardContent = makeTextPart("Card.Content", "div", styles.Content, "card-content");

/** The card's title — an `<h3>` by default (change the level through
 * `render`, e.g. `render={<h2 />}`), Body Large Medium (16/24). */
const CardTitle = makeTextPart("Card.Title", "h3", styles.Title, "card-title");

/** The card's main text — a `<p>`, Subhead (14/20), full-strength colour. */
const CardDescription = makeTextPart("Card.Description", "p", styles.Description, "card-description");

/** Secondary detail — a byline, a link, a date — a `<p>`, Subhead (14/20)
 * in the subtle grey. */
const CardMeta = makeTextPart("Card.Meta", "p", styles.Meta, "card-meta");

export const Card = {
  Root: CardRoot,
  Media: CardMedia,
  Content: CardContent,
  Title: CardTitle,
  Description: CardDescription,
  Meta: CardMeta,
};
