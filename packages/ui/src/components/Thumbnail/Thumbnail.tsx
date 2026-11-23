"use client";

import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { mergeProps } from "@base-ui/react/merge-props";
import type { BadgeColor } from "../Badge.js";
import styles from "./Thumbnail.module.css";

export type ThumbnailSize = "sm" | "md" | "lg" | "xl";
export type ThumbnailShape = "square" | "circle";
/** Same 8 colour names as `Badge`'s tag `color` — one shared vocabulary for
 * "colour for anything that isn't semantic" (COMPOSITION.md §13) — but a
 * separate, more saturated token family (`--sk-color-swatch-*`, not
 * `--sk-color-label-*`): an avatar/logo tile is a bigger, identity-carrying
 * shape that should read as full colour, where a `Badge` tag stays a soft,
 * low-key typographic label. */
export type ThumbnailColor = BadgeColor;

export type ThumbnailRootProps = React.ComponentProps<typeof BaseAvatar.Root> & {
  /** @default "lg" */
  size?: ThumbnailSize;
  /** @default "square" */
  shape?: ThumbnailShape;
  /**
   * Fill colour for a fallback (initials/icon) tile — never for a thumbnail
   * showing a real image (COMPOSITION.md §13). Two distinct, legitimate uses,
   * never mixed on the same tile:
   * (1) Entity identity — a person/company/other entity with no inherent
   *     brand colour of its own: pick one of the 8 tag colours (not `gray`)
   *     pseudo-randomly per entity, kept stable (e.g. hashed from its
   *     name/id) rather than reassigned on every render. Never implies
   *     status here.
   * (2) A status tile — a deliberate, fixed colour-to-state mapping (e.g.
   *     gray=Sent, yellow=In progress, green=Completed) paired with a
   *     matching icon, `shape="square"` only (never `circle`, reserved for
   *     a real person avatar) — see COMPOSITION.md §13a for the convention
   *     and icon vocabulary.
   * Omit `color` for the neutral default.
   */
  color?: ThumbnailColor;
};
export type ThumbnailImageProps = React.ComponentProps<typeof BaseAvatar.Image>;
export type ThumbnailFallbackProps = React.ComponentProps<typeof BaseAvatar.Fallback>;

const ThumbnailRoot = React.forwardRef<React.ElementRef<typeof BaseAvatar.Root>, ThumbnailRootProps>(
  function ThumbnailRoot({ size = "lg", shape = "square", color, ...otherProps }, ref) {
    const defaultProps = {
      className: styles.Thumbnail,
      role: "img",
      "data-slot": "thumbnail",
      "data-size": size,
      "data-shape": shape,
      ...(color ? { "data-color": color } : {}),
    };
    return <BaseAvatar.Root ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const ThumbnailImage = React.forwardRef<React.ElementRef<typeof BaseAvatar.Image>, ThumbnailImageProps>(
  function ThumbnailImage(otherProps, ref) {
    const defaultProps = { className: styles.Image, "data-slot": "thumbnail-image" };
    return <BaseAvatar.Image ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const ThumbnailFallback = React.forwardRef<
  React.ElementRef<typeof BaseAvatar.Fallback>,
  ThumbnailFallbackProps
>(function ThumbnailFallback(otherProps, ref) {
  const defaultProps = { className: styles.Fallback, "data-slot": "thumbnail-fallback" };
  return <BaseAvatar.Fallback ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

export const Thumbnail = {
  Root: ThumbnailRoot,
  Image: ThumbnailImage,
  Fallback: ThumbnailFallback,
};
