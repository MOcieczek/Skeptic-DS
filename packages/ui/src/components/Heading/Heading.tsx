import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Heading.module.css";

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = 1 | 2 | 3 | 4;

export interface HeadingProps extends useRender.ComponentProps<"h1"> {
  /** Semantic heading level — which tag renders (h1…h6). @default 2 */
  level?: HeadingLevel;
  /** Visual size — decoupled from `level` so hierarchy and type scale can differ. Defaults to `level` clamped to 4. */
  size?: HeadingSize;
}

const TAG_BY_LEVEL: Record<HeadingLevel, `h${HeadingLevel}`> = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6",
};

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(function Heading(
  { render, level = 2, size, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLHeadingElement | null>(null);
  const visualSize = size ?? (Math.min(level, 4) as HeadingSize);

  const defaultProps = {
    className: styles.Heading,
    "data-slot": "heading",
    "data-size": visualSize,
  };

  return useRender({
    defaultTagName: TAG_BY_LEVEL[level],
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"h1">(defaultProps, otherProps),
  });
});
