"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Image.module.css";

export type ImageFit = "cover" | "contain";
export type ImageRadius = "none" | "md" | "lg" | "xl" | "xxl" | "full";

export interface ImageProps extends Omit<useRender.ComponentProps<"img">, "alt"> {
  src: string;
  /**
   * Required — unlike `Thumbnail`, which is identity chrome an `aria-label`
   * can cover, an `Image` is content; a missing `alt` is always a real a11y
   * gap. Pass `alt=""` explicitly for a genuinely decorative image.
   */
  alt: string;
  /** @default "cover" */
  fit?: ImageFit;
  /** @default "xl" */
  radius?: ImageRadius;
}

export const Image = React.forwardRef<HTMLImageElement, ImageProps>(function Image(
  { render, fit = "cover", radius = "xl", ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLImageElement | null>(null);

  const defaultProps = {
    className: styles.Image,
    "data-slot": "image",
    "data-fit": fit,
    "data-radius": radius,
  };

  return useRender({
    defaultTagName: "img",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"img">(defaultProps, otherProps),
  });
});
