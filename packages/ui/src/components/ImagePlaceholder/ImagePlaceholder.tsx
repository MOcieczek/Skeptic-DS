"use client";

import * as React from "react";
import { MediaImage } from "iconoir-react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import type { ImageRadius } from "../Image/Image.js";
import styles from "./ImagePlaceholder.module.css";

export interface ImagePlaceholderProps extends useRender.ComponentProps<"div"> {
  /** Matches `Image`'s own `radius` union, so a consumer can swap between the
   * two in the same slot without a radius mismatch. @default "xl" */
  radius?: ImageRadius;
}

/**
 * An empty/missing-image state — a muted icon centered on a light grey box,
 * filling its parent exactly like `Image` does (no fixed size of its own).
 * The icon is sized in percent, so it scales continuously with the
 * component's own box rather than snapping between `Icon`'s fixed steps.
 */
export const ImagePlaceholder = React.forwardRef<HTMLDivElement, ImagePlaceholderProps>(
  function ImagePlaceholder({ render, radius = "xl", ...otherProps }, forwardedRef) {
    const internalRef = React.useRef<HTMLDivElement | null>(null);

    const defaultProps = {
      className: styles.Root,
      "data-slot": "image-placeholder",
      "data-radius": radius,
      role: "img",
      "aria-label": "No image",
    };

    return useRender({
      defaultTagName: "div",
      render,
      ref: [forwardedRef, internalRef],
      props: mergeProps<"div">(
        defaultProps,
        { children: <MediaImage className={styles.Icon} width="40%" height="40%" /> },
        otherProps,
      ),
    });
  },
);
