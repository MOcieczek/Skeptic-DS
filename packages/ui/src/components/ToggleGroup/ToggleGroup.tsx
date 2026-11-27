"use client";

import * as React from "react";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { mergeProps } from "@base-ui/react/merge-props";
import { Toggle } from "../Toggle/Toggle.js";
import styles from "./ToggleGroup.module.css";

export interface ToggleGroupItem {
  /** The value Base UI reports for this item in the group's pressed-value array. */
  value: string;
  /** Visible content — text, or an `Icon` for an icon-only item. */
  label: React.ReactNode;
  /** Required when `label` isn't itself readable text (e.g. an icon-only item). */
  "aria-label"?: string;
  disabled?: boolean;
}

type ToggleGroupBaseProps = Omit<React.ComponentProps<typeof BaseToggleGroup>, "children">;

export interface ToggleGroupProps extends ToggleGroupBaseProps {
  /**
   * The buttons to render, in order — add or remove entries for as many as
   * the choice needs. A toggle is always a group of at least 2 buttons;
   * there's no such thing as a single-button toggle.
   */
  items?: ToggleGroupItem[];
  /** Compose `Toggle` items by hand instead of `items`, for a child `items` can't express. */
  children?: React.ReactNode;
}

/**
 * A row of mutually-relevant `Toggle` buttons sharing one pressed-value
 * state (COMPOSITION.md) — never a single button. Pass `items` for the
 * common case (its length is the number of buttons); pass `children`
 * directly to compose `Toggle`s by hand instead.
 */
export const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(function ToggleGroup(
  { items, children, ...otherProps },
  ref,
) {
  const count = items ? items.length : React.Children.count(children);
  if (count < 2) {
    console.warn(
      `ToggleGroup: rendered with ${count} button(s) — a toggle is always a group of at least 2; a single button isn't a real choice.`,
    );
  }

  const defaultProps = {
    className: styles.Root,
    "data-slot": "toggle-group",
  };

  return (
    <BaseToggleGroup ref={ref} {...mergeProps(defaultProps, otherProps)}>
      {items
        ? items.map(({ value, label, disabled, ...itemProps }) => (
            <Toggle key={value} value={value} disabled={disabled} {...itemProps}>
              {label}
            </Toggle>
          ))
        : children}
    </BaseToggleGroup>
  );
});
