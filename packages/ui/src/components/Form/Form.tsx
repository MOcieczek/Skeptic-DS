"use client";

import * as React from "react";
import { Form as BaseForm } from "@base-ui/react/form";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Form.module.css";

export type FormProps = React.ComponentProps<typeof BaseForm>;

export const Form = React.forwardRef<React.ElementRef<typeof BaseForm>, FormProps>(
  function Form(otherProps, ref) {
    const defaultProps = { className: styles.Form, "data-slot": "form" };
    return <BaseForm ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);
