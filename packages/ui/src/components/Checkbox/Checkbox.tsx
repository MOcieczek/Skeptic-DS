import * as React from "react";
import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Checkbox.module.css";

export type CheckboxProps = React.ComponentProps<typeof BaseCheckbox.Root>;

function CheckIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" {...props}>
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  );
}

function DashIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" {...props}>
      <path d="M3 8h10" />
    </svg>
  );
}

export const Checkbox = React.forwardRef<React.ElementRef<typeof BaseCheckbox.Root>, CheckboxProps>(
  function Checkbox(otherProps, ref) {
    const defaultProps = { className: styles.Checkbox, "data-slot": "checkbox" };

    return (
      <BaseCheckbox.Root ref={ref} {...mergeProps(defaultProps, otherProps)}>
        <BaseCheckbox.Indicator className={styles.Indicator} data-slot="checkbox-indicator">
          {otherProps.indeterminate ? <DashIcon className={styles.Icon} /> : <CheckIcon className={styles.Icon} />}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
    );
  },
);
