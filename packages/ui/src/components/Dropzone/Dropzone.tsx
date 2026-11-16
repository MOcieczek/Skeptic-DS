import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Icon } from "../Icon/Icon.js";
import { IconButton } from "../IconButton/IconButton.js";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden.js";
import styles from "./Dropzone.module.css";

function AddGlyph(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="12" fill="currentColor" />
      <path d="M12 7v10M7 12h10" stroke="white" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}

function FileGlyph(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.3} aria-hidden="true" {...props}>
      <path d="M4 1.5h5.5L12 4v10a.5.5 0 0 1-.5.5h-7a.5.5 0 0 1-.5-.5v-12A.5.5 0 0 1 4 1.5Z" />
      <path d="M9.5 1.5V4H12" />
    </svg>
  );
}

function TrashGlyph(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" aria-hidden="true" {...props}>
      <path d="M3 4h10M6.5 4V2.5h3V4M4.5 4l.5 9.5a1 1 0 0 0 1 .95h4a1 1 0 0 0 1-.95L11.5 4" />
    </svg>
  );
}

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

export const Dropzone = React.forwardRef<HTMLDivElement, DropzoneProps>(function Dropzone(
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
        <AddGlyph />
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

export const DropzoneFileItem = React.forwardRef<HTMLDivElement, DropzoneFileItemProps>(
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
            <FileGlyph />
          </Icon>
          <p className={styles.Name}>{name}</p>
          {status === "uploading" ? (
            <p className={styles.Progress}>{progress ?? 0}%</p>
          ) : status === "error" ? (
            <p className={styles.FileError}>{errorMessage ?? "Upload failed"}</p>
          ) : null}
          {status !== "uploading" ? (
            <IconButton label="Remove" variant="ghost" size="sm" onClick={onRemove}>
              <Icon size="sm">
                <TrashGlyph />
              </Icon>
            </IconButton>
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
