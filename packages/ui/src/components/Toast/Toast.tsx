"use client";

import * as React from "react";
import { Toast as BaseToast } from "@base-ui/react/toast";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Toast.module.css";

export type ToastProviderProps = React.ComponentProps<typeof BaseToast.Provider>;
export type ToastPortalProps = React.ComponentProps<typeof BaseToast.Portal>;
export type ToastViewportProps = React.ComponentProps<typeof BaseToast.Viewport>;
export type ToastRootProps = React.ComponentProps<typeof BaseToast.Root>;
export type ToastContentProps = React.ComponentProps<typeof BaseToast.Content>;
export type ToastTitleProps = React.ComponentProps<typeof BaseToast.Title>;
export type ToastDescriptionProps = React.ComponentProps<typeof BaseToast.Description>;
export type ToastActionProps = React.ComponentProps<typeof BaseToast.Action>;
export type ToastCloseProps = React.ComponentProps<typeof BaseToast.Close>;

function ToastProvider(props: ToastProviderProps) {
  return <BaseToast.Provider {...props} />;
}

function ToastPortal(props: ToastPortalProps) {
  return <BaseToast.Portal {...props} />;
}

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof BaseToast.Viewport>,
  ToastViewportProps
>(function ToastViewport(otherProps, ref) {
  const defaultProps = { className: styles.Viewport, "data-slot": "toast-viewport" };
  return <BaseToast.Viewport ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const ToastRoot = React.forwardRef<React.ElementRef<typeof BaseToast.Root>, ToastRootProps>(
  function ToastRoot({ toast, ...otherProps }, ref) {
    const defaultProps = { className: styles.Root, "data-slot": "toast" };
    return <BaseToast.Root ref={ref} toast={toast} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const ToastContent = React.forwardRef<
  React.ElementRef<typeof BaseToast.Content>,
  ToastContentProps
>(function ToastContent(otherProps, ref) {
  const defaultProps = { className: styles.Content, "data-slot": "toast-content" };
  return <BaseToast.Content ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const ToastTitle = React.forwardRef<React.ElementRef<typeof BaseToast.Title>, ToastTitleProps>(
  function ToastTitle(otherProps, ref) {
    const defaultProps = { className: styles.Title, "data-slot": "toast-title" };
    return <BaseToast.Title ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const ToastDescription = React.forwardRef<
  React.ElementRef<typeof BaseToast.Description>,
  ToastDescriptionProps
>(function ToastDescription(otherProps, ref) {
  const defaultProps = { className: styles.Description, "data-slot": "toast-description" };
  return <BaseToast.Description ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const ToastAction = React.forwardRef<React.ElementRef<typeof BaseToast.Action>, ToastActionProps>(
  function ToastAction(otherProps, ref) {
    const defaultProps = { className: styles.Action, "data-slot": "toast-action" };
    return <BaseToast.Action ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const ToastClose = React.forwardRef<React.ElementRef<typeof BaseToast.Close>, ToastCloseProps>(
  function ToastClose(otherProps, ref) {
    const defaultProps = {
      className: styles.Close,
      "data-slot": "toast-close",
      "aria-label": "Dismiss",
    };
    return <BaseToast.Close ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

export const Toast = {
  Provider: ToastProvider,
  Portal: ToastPortal,
  Viewport: ToastViewport,
  Root: ToastRoot,
  Content: ToastContent,
  Title: ToastTitle,
  Description: ToastDescription,
  Action: ToastAction,
  Close: ToastClose,
};

export const useToastManager = BaseToast.useToastManager;
export const createToastManager = BaseToast.createToastManager;
