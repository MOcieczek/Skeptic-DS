"use client";

import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { mergeProps } from "@base-ui/react/merge-props";
import type { BadgeColor } from "../Badge/Badge.js";
import styles from "./Avatar.module.css";

export type AvatarSize = "sm" | "md" | "lg" | "xl";
/** Same 8 colour names as `Badge`'s tag `color` and `Thumbnail`'s `color` —
 * one shared vocabulary for "colour for anything that isn't semantic"
 * (COMPOSITION.md §13) — but the same separate, more saturated token family
 * (`--sk-color-swatch-*`, not `--sk-color-label-*`) `Thumbnail` uses: a
 * person's avatar is an identity-carrying shape that should read as full
 * colour, where a `Badge` tag stays a soft, low-key typographic label. */
export type AvatarColor = BadgeColor;

export type AvatarRootProps = React.ComponentProps<typeof BaseAvatar.Root> & {
  /** @default "lg" */
  size?: AvatarSize;
  /**
   * Fill colour for a fallback (initials) tile — never for an avatar showing
   * a real photo (COMPOSITION.md §13). Pick one of the 8 tag colours (not
   * `gray`) pseudo-randomly per person — hashed from their name/id and kept
   * stable, rather than reassigned on every render. Omit for the neutral
   * default.
   */
  color?: AvatarColor;
};
export type AvatarImageProps = React.ComponentProps<typeof BaseAvatar.Image>;
export type AvatarFallbackProps = React.ComponentProps<typeof BaseAvatar.Fallback>;

const AvatarRoot = React.forwardRef<React.ElementRef<typeof BaseAvatar.Root>, AvatarRootProps>(
  function AvatarRoot({ size = "lg", color, ...otherProps }, ref) {
    const defaultProps = {
      className: styles.Avatar,
      role: "img",
      "data-slot": "avatar",
      "data-size": size,
      ...(color ? { "data-color": color } : {}),
    };
    return <BaseAvatar.Root ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const AvatarImage = React.forwardRef<React.ElementRef<typeof BaseAvatar.Image>, AvatarImageProps>(
  function AvatarImage(otherProps, ref) {
    const defaultProps = { className: styles.Image, "data-slot": "avatar-image" };
    return <BaseAvatar.Image ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const AvatarFallback = React.forwardRef<
  React.ElementRef<typeof BaseAvatar.Fallback>,
  AvatarFallbackProps
>(function AvatarFallback(otherProps, ref) {
  const defaultProps = { className: styles.Fallback, "data-slot": "avatar-fallback" };
  return <BaseAvatar.Fallback ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

export const Avatar = {
  Root: AvatarRoot,
  Image: AvatarImage,
  Fallback: AvatarFallback,
};
