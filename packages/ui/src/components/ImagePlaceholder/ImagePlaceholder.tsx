"use client";

import * as React from "react";
import { MediaImage } from "iconoir-react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./ImagePlaceholder.module.css";

export type ImageFit = "cover" | "contain";
export type ImageRadius = "none" | "md" | "lg" | "xl" | "xxl" | "full";

type ImageSource =
  | {
      /** The image to show. Omit it (or let it fail to load) for the empty state. */
      src: string;
      /**
       * Required whenever `src` is set — a content image's `alt` is never
       * optional. Pass `alt=""` explicitly for a genuinely decorative image.
       */
      alt: string;
    }
  | { src?: undefined; alt?: undefined };

export type ImagePlaceholderProps = useRender.ComponentProps<"div"> &
  ImageSource & {
    /** How the image fills the box when `src` is set. @default "cover" */
    fit?: ImageFit;
    /** @default "xl" */
    radius?: ImageRadius;
  };

/**
 * A content-image slot that fills its parent (no fixed size of its own).
 * With a `src` it shows that image, per `fit`; with no `src`, or once the
 * image fails to load, it shows the empty state — a muted icon centered on a
 * light grey box, sized in percent so it scales continuously with the box
 * rather than snapping between `Icon`'s fixed steps.
 */
export const ImagePlaceholder = React.forwardRef<HTMLDivElement, ImagePlaceholderProps>(
  function ImagePlaceholder(
    { render, src, alt, fit = "cover", radius = "xl", ...otherProps },
    forwardedRef,
  ) {
    const internalRef = React.useRef<HTMLDivElement | null>(null);
    // Remember which src failed, so a new src gets a fresh attempt.
    const [failedSrc, setFailedSrc] = React.useState<string | null>(null);
    const showImage = src !== undefined && src !== "" && failedSrc !== src;

    const defaultProps = showImage
      ? {
          className: styles.Root,
          "data-slot": "image-placeholder",
          "data-radius": radius,
          "data-fit": fit,
          children: (
            <img
              className={styles.Image}
              data-slot="image-placeholder-image"
              src={src}
              alt={alt}
              onError={() => setFailedSrc(src)}
            />
          ),
        }
      : {
          className: styles.Root,
          "data-slot": "image-placeholder",
          "data-radius": radius,
          "data-empty": "",
          role: "img",
          "aria-label": "No image",
          children: <MediaImage className={styles.Icon} width="40%" height="40%" />,
        };

    return useRender({
      defaultTagName: "div",
      render,
      ref: [forwardedRef, internalRef],
      props: mergeProps<"div">(defaultProps, otherProps),
    });
  },
);
