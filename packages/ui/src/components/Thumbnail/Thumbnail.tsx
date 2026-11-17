import * as React from "react";
import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Thumbnail.module.css";

export type ThumbnailSize = "sm" | "md" | "lg" | "xl";
export type ThumbnailShape = "square" | "circle";

export type ThumbnailRootProps = React.ComponentProps<typeof BaseAvatar.Root> & {
  /** @default "lg" */
  size?: ThumbnailSize;
  /** @default "square" */
  shape?: ThumbnailShape;
};
export type ThumbnailImageProps = React.ComponentProps<typeof BaseAvatar.Image>;
export type ThumbnailFallbackProps = React.ComponentProps<typeof BaseAvatar.Fallback>;

const ThumbnailRoot = React.forwardRef<React.ElementRef<typeof BaseAvatar.Root>, ThumbnailRootProps>(
  function ThumbnailRoot({ size = "lg", shape = "square", ...otherProps }, ref) {
    const defaultProps = {
      className: styles.Thumbnail,
      role: "img",
      "data-slot": "thumbnail",
      "data-size": size,
      "data-shape": shape,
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
