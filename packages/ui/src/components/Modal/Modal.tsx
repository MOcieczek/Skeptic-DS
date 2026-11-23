"use client";

import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Modal.module.css";

export type ModalRootProps = React.ComponentProps<typeof BaseDialog.Root>;
export type ModalTriggerProps = React.ComponentProps<typeof BaseDialog.Trigger>;
export type ModalPortalProps = React.ComponentProps<typeof BaseDialog.Portal>;
export type ModalBackdropProps = React.ComponentProps<typeof BaseDialog.Backdrop>;
export type ModalPopupProps = React.ComponentProps<typeof BaseDialog.Popup>;
export type ModalTitleProps = React.ComponentProps<typeof BaseDialog.Title>;
export type ModalDescriptionProps = React.ComponentProps<typeof BaseDialog.Description>;
export type ModalCloseProps = React.ComponentProps<typeof BaseDialog.Close>;

function ModalRoot(props: ModalRootProps) {
  return <BaseDialog.Root {...props} />;
}
ModalRoot.displayName = "Modal.Root";

const ModalTrigger = React.forwardRef<HTMLButtonElement, ModalTriggerProps>(function ModalTrigger(
  props,
  ref,
) {
  return <BaseDialog.Trigger ref={ref} data-slot="modal-trigger" {...props} />;
});

function ModalPortal(props: ModalPortalProps) {
  return <BaseDialog.Portal {...props} />;
}
ModalPortal.displayName = "Modal.Portal";

const ModalBackdrop = React.forwardRef<
  React.ElementRef<typeof BaseDialog.Backdrop>,
  ModalBackdropProps
>(function ModalBackdrop(otherProps, ref) {
  const defaultProps = { className: styles.Backdrop, "data-slot": "modal-backdrop" };
  return <BaseDialog.Backdrop ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const ModalPopup = React.forwardRef<React.ElementRef<typeof BaseDialog.Popup>, ModalPopupProps>(
  function ModalPopup(otherProps, ref) {
    const defaultProps = { className: styles.Popup, "data-slot": "modal-popup" };
    return <BaseDialog.Popup ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const ModalTitle = React.forwardRef<React.ElementRef<typeof BaseDialog.Title>, ModalTitleProps>(
  function ModalTitle(otherProps, ref) {
    const defaultProps = { className: styles.Title, "data-slot": "modal-title" };
    return <BaseDialog.Title ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const ModalDescription = React.forwardRef<
  React.ElementRef<typeof BaseDialog.Description>,
  ModalDescriptionProps
>(function ModalDescription(otherProps, ref) {
  const defaultProps = { className: styles.Description, "data-slot": "modal-description" };
  return <BaseDialog.Description ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const ModalClose = React.forwardRef<React.ElementRef<typeof BaseDialog.Close>, ModalCloseProps>(
  function ModalClose(props, ref) {
    return <BaseDialog.Close ref={ref} data-slot="modal-close" {...props} />;
  },
);

/**
 * Centered dialog for a focused task (share, assign, confirm). Always render
 * `Modal.Backdrop` before `Modal.Popup` inside `Modal.Portal` — the backdrop
 * dims the page and the popup sits above it in the same stacking context.
 * For a panel anchored to a trigger, use `Popover`; for an edge-anchored
 * sliding panel, use `Drawer`.
 */
export const Modal = {
  Root: ModalRoot,
  Trigger: ModalTrigger,
  Portal: ModalPortal,
  Backdrop: ModalBackdrop,
  Popup: ModalPopup,
  Title: ModalTitle,
  Description: ModalDescription,
  Close: ModalClose,
};
