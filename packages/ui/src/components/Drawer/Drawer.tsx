"use client";

import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Drawer.module.css";

export type DrawerRootProps = React.ComponentProps<typeof BaseDialog.Root>;
export type DrawerTriggerProps = React.ComponentProps<typeof BaseDialog.Trigger>;
export type DrawerPortalProps = React.ComponentProps<typeof BaseDialog.Portal>;
export type DrawerBackdropProps = React.ComponentProps<typeof BaseDialog.Backdrop>;
export type DrawerPopupProps = React.ComponentProps<typeof BaseDialog.Popup> & {
  /**
   * "edge" (default): full-height, flush with the right edge, backdrop
   * behind it — a page-blocking surface. Pair with the default `modal`
   * (Drawer.Root) and render Drawer.Backdrop.
   * "floating": inset from the viewport edges on all 4 sides, rounded on
   * all 4 corners, no backdrop — a non-blocking surface. Pair with
   * `<Drawer.Root modal={false}>` and don't render Drawer.Backdrop. See
   * COMPOSITION.md for when to reach for each.
   */
  variant?: "edge" | "floating";
};
export type DrawerTitleProps = React.ComponentProps<typeof BaseDialog.Title>;
export type DrawerDescriptionProps = React.ComponentProps<typeof BaseDialog.Description>;
export type DrawerCloseProps = React.ComponentProps<typeof BaseDialog.Close>;

function DrawerRoot(props: DrawerRootProps) {
  return <BaseDialog.Root {...props} />;
}
DrawerRoot.displayName = "Drawer.Root";

const DrawerTrigger = React.forwardRef<HTMLButtonElement, DrawerTriggerProps>(
  function DrawerTrigger(props, ref) {
    return <BaseDialog.Trigger ref={ref} data-slot="drawer-trigger" {...props} />;
  },
);

function DrawerPortal(props: DrawerPortalProps) {
  return <BaseDialog.Portal {...props} />;
}
DrawerPortal.displayName = "Drawer.Portal";

const DrawerBackdrop = React.forwardRef<
  React.ElementRef<typeof BaseDialog.Backdrop>,
  DrawerBackdropProps
>(function DrawerBackdrop(otherProps, ref) {
  const defaultProps = { className: styles.Backdrop, "data-slot": "drawer-backdrop" };
  return <BaseDialog.Backdrop ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const DrawerPopup = React.forwardRef<React.ElementRef<typeof BaseDialog.Popup>, DrawerPopupProps>(
  function DrawerPopup({ variant = "edge", ...otherProps }, ref) {
    const defaultProps = {
      className: styles.Popup,
      "data-slot": "drawer-popup",
      "data-variant": variant,
    };
    return <BaseDialog.Popup ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const DrawerTitle = React.forwardRef<React.ElementRef<typeof BaseDialog.Title>, DrawerTitleProps>(
  function DrawerTitle(otherProps, ref) {
    const defaultProps = { className: styles.Title, "data-slot": "drawer-title" };
    return <BaseDialog.Title ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const DrawerDescription = React.forwardRef<
  React.ElementRef<typeof BaseDialog.Description>,
  DrawerDescriptionProps
>(function DrawerDescription(otherProps, ref) {
  const defaultProps = { className: styles.Description, "data-slot": "drawer-description" };
  return <BaseDialog.Description ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const DrawerClose = React.forwardRef<React.ElementRef<typeof BaseDialog.Close>, DrawerCloseProps>(
  function DrawerClose(props, ref) {
    return <BaseDialog.Close ref={ref} data-slot="drawer-close" {...props} />;
  },
);

/**
 * A side panel built on Base UI's Dialog (not its Drawer primitive) since
 * neither variant below needs swipe-to-dismiss — see Base UI's dialog.md:
 * "A panel that slides in from the edge of the screen and doesn't need
 * gesture support is a positioned Dialog."
 *
 * Two variants, set via `Drawer.Popup`'s `variant` prop:
 * - `"edge"` (default) — full-height, flush with the right edge, backdrop
 *   behind it, page-blocking. For a multi-section surface (tabs + stacked
 *   settings groups) that would crowd a centered Modal.
 * - `"floating"` — inset from the viewport edges on all 4 sides, no
 *   backdrop, non-blocking (pair with `<Drawer.Root modal={false}>` and
 *   skip `Drawer.Backdrop`). For a supplementary panel — an insights/detail
 *   view — the user can leave open while still working the page behind it.
 *
 * See COMPOSITION.md for the internal layout each variant uses and for
 * choosing Drawer vs Modal vs Popover.
 */
export const Drawer = {
  Root: DrawerRoot,
  Trigger: DrawerTrigger,
  Portal: DrawerPortal,
  Backdrop: DrawerBackdrop,
  Popup: DrawerPopup,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Close: DrawerClose,
};
