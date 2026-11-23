"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Textarea.module.css";

export interface TextareaProps extends useRender.ComponentProps<"textarea"> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { render, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLTextAreaElement | null>(null);

  const defaultProps = {
    className: styles.Textarea,
    "data-slot": "textarea",
  };

  return useRender({
    defaultTagName: "textarea",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"textarea">(defaultProps, otherProps),
  });
});
