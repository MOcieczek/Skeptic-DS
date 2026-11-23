"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./VisuallyHidden.module.css";

export interface VisuallyHiddenProps extends useRender.ComponentProps<"span"> {}

export const VisuallyHidden = React.forwardRef<HTMLElement, VisuallyHiddenProps>(
  function VisuallyHidden({ render, ...otherProps }, forwardedRef) {
    const internalRef = React.useRef<HTMLElement | null>(null);

    const defaultProps = {
      className: styles.VisuallyHidden,
      "data-slot": "visually-hidden",
    };

    return useRender({
      defaultTagName: "span",
      render,
      ref: [forwardedRef, internalRef],
      props: mergeProps<"span">(defaultProps, otherProps),
    });
  },
);
