"use client";

import * as React from "react";
import { Bold, Code, Italic, Link, List, NumberedListLeft, Quote, Strikethrough, Underline } from "iconoir-react";
import { Button } from "../Button/Button.js";
import styles from "./RichTextarea.module.css";

const TOOLBAR_ACTIONS = [
  { label: "Bold", Icon: Bold },
  { label: "Italic", Icon: Italic },
  { label: "Underline", Icon: Underline },
  { label: "Strikethrough", Icon: Strikethrough },
  { label: "Link", Icon: Link },
  { label: "Numbered list", Icon: NumberedListLeft },
  { label: "Bulleted list", Icon: List },
  { label: "Quote", Icon: Quote },
  { label: "Code", Icon: Code },
] as const;

export interface RichTextareaProps extends Omit<React.ComponentProps<"textarea">, "size"> {
  /** The visible label, shown above the field. */
  label?: React.ReactNode;
  /** Shows a trailing "Optional" marker in the label row. @default false */
  optional?: boolean;
  /** Shown below the field when `error` is false (or absent). */
  helperText?: React.ReactNode;
  /** @default false */
  error?: boolean;
  /** Shown below the field, in place of `helperText`, when `error` is true. */
  errorMessage?: React.ReactNode;
  /**
   * Called with the action's label (e.g. `"Bold"`) when a toolbar button is activated.
   * The toolbar is presentational only — wire this to your own rich-text/markdown
   * editing logic; RichTextarea does not format the text itself.
   */
  onToolbarAction?: (action: string) => void;
}

export const RichTextarea = React.forwardRef<HTMLTextAreaElement, RichTextareaProps>(
  function RichTextarea(
    {
      label,
      optional = false,
      helperText,
      error = false,
      errorMessage,
      onToolbarAction,
      id,
      disabled,
      className,
      ...otherProps
    },
    forwardedRef,
  ) {
    const generatedId = React.useId();
    const textareaId = id ?? generatedId;

    return (
      <div className={styles.Root} data-slot="rich-textarea">
        {label ? (
          <div className={styles.LabelRow}>
            <label htmlFor={textareaId} className={styles.LabelText}>
              {label}
            </label>
            {optional ? <span className={styles.Optional}>Optional</span> : null}
          </div>
        ) : null}
        <div
          className={[styles.Box, className].filter(Boolean).join(" ")}
          data-error={error ? "" : undefined}
          data-disabled={disabled ? "" : undefined}
        >
          <div className={styles.Toolbar} role="toolbar" aria-label="Formatting">
            {TOOLBAR_ACTIONS.map(({ label: actionLabel, Icon: ActionIcon }) => (
              <Button
                key={actionLabel}
                icon
                label={actionLabel}
                variant="ghost"
                size="sm"
                disabled={disabled}
                onClick={() => onToolbarAction?.(actionLabel)}
              >
                <ActionIcon />
              </Button>
            ))}
          </div>
          <textarea
            ref={forwardedRef}
            id={textareaId}
            className={styles.Control}
            disabled={disabled}
            aria-invalid={error || undefined}
            {...otherProps}
          />
        </div>
        {error && errorMessage ? (
          <p className={styles.ErrorMessage}>{errorMessage}</p>
        ) : helperText ? (
          <p className={styles.HelperText}>{helperText}</p>
        ) : null}
      </div>
    );
  },
);
