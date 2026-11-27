"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Canvas.module.css";

export type CanvasAlign = "start" | "center";

/**
 * Which edges sit flush against the real screen edge (no gap, square
 * corner) vs. float free with a visible gap (rounded corner). The top is
 * never flush against the actual screen edge — a `TopBar` with no
 * background of its own always occupies that boundary instead — so the top
 * stays rounded in every state.
 * @default "bottom"
 */
export type CanvasAttach = "bottom" | "none";

export interface CanvasProps extends useRender.ComponentProps<"div"> {
  /** Horizontal alignment of the fixed-672px content column. @default "center" */
  align?: CanvasAlign;
  /** Which edges sit flush/square vs. inset/rounded. @default "bottom" */
  attach?: CanvasAttach;
}

/**
 * The white surface a page's content sits on (COMPOSITION.md §1) — inset
 * from the page's own `--sk-color-bg-subtle` background. Only a free corner
 * (a visible gap before the real edge) is rounded; a corner flush against
 * the real edge is square. Exactly two states: by default (`attach="bottom"`)
 * it sits flush under a `TopBar` at the top (rounded — the TopBar, not the
 * canvas, occupies the real top edge) and flush at the bottom too (square —
 * nothing below it but the real screen edge), so only the top corners are
 * ever rounded. `attach="none"` insets every edge instead for a floating
 * card in the middle of the page, all four corners rounded. Scrolls its own
 * content, which is held to the system's single `672px` reading-column
 * width regardless of how wide the canvas itself is.
 */
export const Canvas = React.forwardRef<HTMLElement, CanvasProps>(function Canvas(
  { render, align = "center", attach = "bottom", children, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);

  const defaultProps = {
    className: styles.Root,
    "data-slot": "canvas",
    "data-align": align,
    "data-attach": attach,
  };

  return useRender({
    defaultTagName: "div",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"div">(
      defaultProps,
      {
        children: (
          <div className={styles.Scroll} data-slot="canvas-scroll">
            <div className={styles.Content} data-slot="canvas-content">
              {children}
            </div>
          </div>
        ),
      },
      otherProps,
    ),
  });
});
