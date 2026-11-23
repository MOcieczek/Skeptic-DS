"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Page, PlusCircleSolid, Trash } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Button } from "../Button/Button.js";
import { Progress } from "../Progress/Progress.js";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden.js";
import styles from "./Dropzone.module.css";

export interface DropzoneProps extends Omit<useRender.ComponentProps<"div">, "onDrop" | "children"> {
  /** Caption shown above the drop target. */
  label?: React.ReactNode;
  /** Primary instruction inside the drop target. @default "Drag and drop or browse to choose a file" */
  hint?: React.ReactNode;
  /** Secondary instruction inside the drop target (e.g. a size limit). */
  description?: React.ReactNode;
  /** @default false */
  disabled?: boolean;
  /** Marks the drop target invalid; shows `errorMessage` in place of the hint/description. */
  error?: boolean;
  errorMessage?: React.ReactNode;
  /** Forwarded to the hidden file input. */
  accept?: string;
  /** @default true */
  multiple?: boolean;
  /** Called with the chosen files, from either a drop or the file picker. */
  onFilesSelected?: (files: FileList) => void;
}

const DropzoneRoot = React.forwardRef<HTMLDivElement, DropzoneProps>(function Dropzone(
  {
    render,
    label,
    hint = "Drag and drop or browse to choose a file",
    description,
    disabled = false,
    error = false,
    errorMessage,
    accept,
    multiple = true,
    onFilesSelected,
    ...otherProps
  },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLDivElement | null>(null);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const [active, setActive] = React.useState(false);

  function openPicker() {
    if (!disabled) inputRef.current?.click();
  }

  function handleFiles(files: FileList | null) {
    if (files && files.length > 0) onFilesSelected?.(files);
  }

  const content = error ? (
    <p className={styles.StatusText}>{errorMessage}</p>
  ) : active ? (
    <p className={styles.StatusText}>Drop files to upload</p>
  ) : (
    <>
      <Icon size="lg" className={styles.Icon}>
        <PlusCircleSolid />
      </Icon>
      <div className={styles.Copy}>
        <p className={styles.Hint}>{hint}</p>
        {description ? <p className={styles.Description}>{description}</p> : null}
      </div>
    </>
  );

  const defaultProps = {
    className: styles.Box,
    "data-slot": "dropzone",
    "data-active": active ? "" : undefined,
    "data-error": error ? "" : undefined,
    "data-disabled": disabled ? "" : undefined,
    role: "button",
    tabIndex: disabled ? -1 : 0,
    "aria-disabled": disabled || undefined,
    children: content,
    onClick: () => openPicker(),
    onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (disabled) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openPicker();
      }
    },
    onDragOver: (event: React.DragEvent<HTMLDivElement>) => {
      if (disabled) return;
      event.preventDefault();
      setActive(true);
    },
    onDragLeave: () => setActive(false),
    onDrop: (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setActive(false);
      if (disabled) return;
      handleFiles(event.dataTransfer.files);
    },
  };

  return (
    <div className={styles.Root} data-slot="dropzone-root">
      {label ? <p className={styles.Label}>{label}</p> : null}
      {useRender({
        defaultTagName: "div",
        render,
        ref: [forwardedRef, internalRef],
        props: mergeProps<"div">(defaultProps, otherProps),
      })}
      <VisuallyHidden
        render={
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            tabIndex={-1}
            aria-hidden="true"
            onChange={(event) => {
              handleFiles(event.target.files);
              event.target.value = "";
            }}
          />
        }
      />
    </div>
  );
});

export type DropzoneFileStatus = "uploading" | "uploaded" | "error";

export interface DropzoneFileItemProps extends useRender.ComponentProps<"div"> {
  /** The file name shown in the row. */
  name: string;
  /** @default "uploaded" */
  status?: DropzoneFileStatus;
  /** 0–100; shown while `status` is `"uploading"`. */
  progress?: number;
  errorMessage?: React.ReactNode;
  /** Called when the remove action is activated (hidden while uploading). */
  onRemove?: () => void;
}

const DropzoneFileItem = React.forwardRef<HTMLDivElement, DropzoneFileItemProps>(
  function DropzoneFileItem(
    { render, name, status = "uploaded", progress, errorMessage, onRemove, ...otherProps },
    forwardedRef,
  ) {
    const internalRef = React.useRef<HTMLDivElement | null>(null);

    const defaultProps = {
      className: styles.FileItem,
      "data-slot": "dropzone-file-item",
      "data-status": status,
      children: (
        <>
          <Icon size="lg" className={styles.Thumb}>
            <Page />
          </Icon>
          <p className={styles.Name}>{name}</p>
          {status === "uploading" ? (
            <Progress.Root
              variant="circular"
              size="sm"
              value={progress ?? 0}
              aria-label={`Uploading ${name}`}
              className={styles.Progress}
            />
          ) : status === "error" ? (
            <p className={styles.FileError}>{errorMessage ?? "Upload failed"}</p>
          ) : null}
          {status !== "uploading" ? (
            <Button icon label="Remove" variant="ghost" size="sm" onClick={onRemove}>
              <Icon size="sm">
                <Trash />
              </Icon>
            </Button>
          ) : null}
        </>
      ),
    };

    return useRender({
      defaultTagName: "div",
      render,
      ref: [forwardedRef, internalRef],
      props: mergeProps<"div">(defaultProps, otherProps),
    });
  },
);

/** The drop target itself; `Dropzone.FileItem` lists the files chosen through it. */
export const Dropzone = Object.assign(DropzoneRoot, { FileItem: DropzoneFileItem });
