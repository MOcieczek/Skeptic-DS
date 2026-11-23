"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { InfoCircle, Xmark } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Button } from "../Button/Button.js";
import { Tooltip } from "../Tooltip.js";
import styles from "./TextField.module.css";

export interface TextFieldProps extends Omit<useRender.ComponentProps<"input">, "size"> {
  /** The visible label, shown above the field. */
  label?: React.ReactNode;
  /** Shows a trailing "Optional" marker in the label row. @default false */
  optional?: boolean;
  /** Tooltip content for the info icon next to the label. Omit to hide the icon. */
  infoText?: React.ReactNode;
  /** Shown below the field when `error` is false (or absent). */
  helperText?: React.ReactNode;
  /** @default false */
  error?: boolean;
  /** Shown below the field, in place of `helperText`, when `error` is true. */
  errorMessage?: React.ReactNode;
  /** A leading icon (e.g. a calendar glyph for a date field). */
  icon?: React.ReactNode;
  /** Called when the trailing clear button is activated. Omit to hide the button. */
  onClear?: () => void;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  {
    render,
    label,
    optional = false,
    infoText,
    helperText,
    error = false,
    errorMessage,
    icon,
    onClear,
    id,
    disabled,
    className,
    ...otherProps
  },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLInputElement | null>(null);
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  const defaultProps = {
    className: styles.Control,
    "data-slot": "text-field-input",
    id: inputId,
    disabled,
    "aria-invalid": error || undefined,
  };

  return (
    <div className={styles.Root} data-slot="text-field">
      {label ? (
        <div className={styles.LabelRow}>
          <label htmlFor={inputId} className={styles.LabelText}>
            {label}
            {infoText ? (
              <Tooltip.Root>
                <Tooltip.Trigger className={styles.InfoTrigger} type="button">
                  <Icon size="sm" label="More info">
                    <InfoCircle />
                  </Icon>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Positioner sideOffset={4}>
                    <Tooltip.Popup>{infoText}</Tooltip.Popup>
                  </Tooltip.Positioner>
                </Tooltip.Portal>
              </Tooltip.Root>
            ) : null}
          </label>
          {optional ? <span className={styles.Optional}>Optional</span> : null}
        </div>
      ) : null}
      <div
        className={[styles.Box, className].filter(Boolean).join(" ")}
        data-error={error ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
      >
        {icon ? (
          <Icon size="md" className={styles.LeadingIcon}>
            {icon}
          </Icon>
        ) : null}
        {useRender({
          defaultTagName: "input",
          render,
          ref: [forwardedRef, internalRef],
          props: mergeProps<"input">(defaultProps, otherProps),
        })}
        {onClear && !disabled ? (
          <Button
            icon
            label="Clear"
            variant="ghost"
            size="sm"
            className={styles.ClearButton}
            onClick={onClear}
          >
            <Xmark />
          </Button>
        ) : null}
      </div>
      {error && errorMessage ? (
        <p className={styles.ErrorMessage}>{errorMessage}</p>
      ) : helperText ? (
        <p className={styles.HelperText}>{helperText}</p>
      ) : null}
    </div>
  );
});
