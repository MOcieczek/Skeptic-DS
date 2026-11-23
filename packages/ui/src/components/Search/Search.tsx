"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Search as SearchIcon } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import styles from "./Search.module.css";

export interface SearchProps extends Omit<useRender.ComponentProps<"input">, "size" | "type"> {
  /** Accessible name for the input — not shown visually. */
  label: string;
}

export const Search = React.forwardRef<HTMLInputElement, SearchProps>(function Search(
  { render, label, disabled, className, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLInputElement | null>(null);

  const defaultProps = {
    className: styles.Control,
    "data-slot": "search-input",
    type: "search" as const,
    "aria-label": label,
    disabled,
  };

  return (
    <div
      className={[styles.Box, className].filter(Boolean).join(" ")}
      data-slot="search"
      data-disabled={disabled ? "" : undefined}
    >
      <Icon size="lg" className={styles.Icon}>
        <SearchIcon />
      </Icon>
      {useRender({
        defaultTagName: "input",
        render,
        ref: [forwardedRef, internalRef],
        props: mergeProps<"input">(defaultProps, otherProps),
      })}
    </div>
  );
});
