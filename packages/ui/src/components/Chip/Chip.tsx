"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Xmark } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import styles from "./Chip.module.css";

export interface ChipProps extends useRender.ComponentProps<"span"> {
  /** A leading glyph, e.g. a person or file icon. */
  leadingIcon?: React.ReactNode;
  /** A trailing glyph (e.g. a chevron for a dropdown-opening chip). Ignored when `onRemove` is set. */
  trailingIcon?: React.ReactNode;
  /** Darker, filled appearance — e.g. once a filter chip is applied. @default false */
  selected?: boolean;
  /** Renders a trailing remove button and calls this when it's activated. */
  onRemove?: () => void;
  /** Accessible label for the remove button. @default "Remove" */
  removeLabel?: string;
}

export const Chip = React.forwardRef<HTMLElement, ChipProps>(function Chip(
  {
    render,
    leadingIcon,
    trailingIcon,
    selected = false,
    onRemove,
    removeLabel = "Remove",
    children,
    ...otherProps
  },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);

  const defaultProps = {
    className: styles.Chip,
    "data-slot": "chip",
    "data-selected": selected || undefined,
  };

  return useRender({
    defaultTagName: "span",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"span">(defaultProps, {
      ...otherProps,
      children: (
        <>
          {leadingIcon ? (
            <Icon size="sm" className={styles.Icon}>
              {leadingIcon}
            </Icon>
          ) : null}
          <span className={styles.Label}>{children}</span>
          {onRemove ? (
            <button
              type="button"
              className={styles.Remove}
              aria-label={removeLabel}
              onClick={(event) => {
                event.stopPropagation();
                onRemove();
              }}
            >
              <Icon size="sm">
                <Xmark />
              </Icon>
            </button>
          ) : trailingIcon ? (
            <Icon size="sm" className={styles.Icon}>
              {trailingIcon}
            </Icon>
          ) : null}
        </>
      ),
    }),
  });
});
