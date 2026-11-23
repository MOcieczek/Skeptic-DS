"use client";

import * as React from "react";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Popover.module.css";

export type PopoverRootProps = React.ComponentProps<typeof BasePopover.Root>;
export type PopoverTriggerProps = React.ComponentProps<typeof BasePopover.Trigger>;
export type PopoverPortalProps = React.ComponentProps<typeof BasePopover.Portal>;
export type PopoverPositionerProps = React.ComponentProps<typeof BasePopover.Positioner>;
export type PopoverPopupProps = React.ComponentProps<typeof BasePopover.Popup>;
export type PopoverTitleProps = React.ComponentProps<typeof BasePopover.Title>;
export type PopoverDescriptionProps = React.ComponentProps<typeof BasePopover.Description>;
export type PopoverCloseProps = React.ComponentProps<typeof BasePopover.Close>;

function PopoverRoot(props: PopoverRootProps) {
  return <BasePopover.Root {...props} />;
}
PopoverRoot.displayName = "Popover.Root";

const PopoverTrigger = React.forwardRef<HTMLButtonElement, PopoverTriggerProps>(
  function PopoverTrigger(props, ref) {
    return <BasePopover.Trigger ref={ref} data-slot="popover-trigger" {...props} />;
  },
);

function PopoverPortal(props: PopoverPortalProps) {
  return <BasePopover.Portal {...props} />;
}
PopoverPortal.displayName = "Popover.Portal";

const PopoverPositioner = React.forwardRef<
  React.ElementRef<typeof BasePopover.Positioner>,
  PopoverPositionerProps
>(function PopoverPositioner(otherProps, ref) {
  const defaultProps = { className: styles.Positioner, "data-slot": "popover-positioner" };
  return <BasePopover.Positioner ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const PopoverPopup = React.forwardRef<
  React.ElementRef<typeof BasePopover.Popup>,
  PopoverPopupProps
>(function PopoverPopup(otherProps, ref) {
  const defaultProps = { className: styles.Popup, "data-slot": "popover-popup" };
  return <BasePopover.Popup ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const PopoverTitle = React.forwardRef<
  React.ElementRef<typeof BasePopover.Title>,
  PopoverTitleProps
>(function PopoverTitle(otherProps, ref) {
  const defaultProps = { className: styles.Title, "data-slot": "popover-title" };
  return <BasePopover.Title ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const PopoverDescription = React.forwardRef<
  React.ElementRef<typeof BasePopover.Description>,
  PopoverDescriptionProps
>(function PopoverDescription(otherProps, ref) {
  const defaultProps = { className: styles.Description, "data-slot": "popover-description" };
  return <BasePopover.Description ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const PopoverClose = React.forwardRef<
  React.ElementRef<typeof BasePopover.Close>,
  PopoverCloseProps
>(function PopoverClose(props, ref) {
  return <BasePopover.Close ref={ref} data-slot="popover-close" {...props} />;
});

/**
 * Lightweight panel anchored to its trigger — pickers, mention/assignee
 * lists, color pickers. No backdrop: it dismisses on outside click/Escape
 * like a menu. For a surface that should block the page, use `Modal`.
 */
export const Popover = {
  Root: PopoverRoot,
  Trigger: PopoverTrigger,
  Portal: PopoverPortal,
  Positioner: PopoverPositioner,
  Popup: PopoverPopup,
  Title: PopoverTitle,
  Description: PopoverDescription,
  Close: PopoverClose,
};
