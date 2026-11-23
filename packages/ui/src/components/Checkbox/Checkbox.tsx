"use client";

import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Checkbox.module.css";

export type CheckboxShape = "square" | "circle";

export type CheckboxProps = React.ComponentProps<typeof BaseCheckbox.Root> & {
  /** @default "square" */
  shape?: CheckboxShape;
};

function CheckIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6.5 10.27 9.19 13.5c0 0 2.15-4.85 4.31-7" />
    </svg>
  );
}

function DashIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 10h8" />
    </svg>
  );
}

export const Checkbox = React.forwardRef<React.ElementRef<typeof BaseCheckbox.Root>, CheckboxProps>(
  function Checkbox({ shape = "square", ...otherProps }, ref) {
    const defaultProps = { className: styles.Checkbox, "data-slot": "checkbox", "data-shape": shape };

    return (
      <BaseCheckbox.Root ref={ref} {...mergeProps(defaultProps, otherProps)}>
        <BaseCheckbox.Indicator className={styles.Indicator} data-slot="checkbox-indicator">
          {otherProps.indeterminate ? <DashIcon className={styles.Icon} /> : <CheckIcon className={styles.Icon} />}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
    );
  },
);
