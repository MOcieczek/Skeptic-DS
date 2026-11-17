import * as React from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Drawer.module.css";

export type DrawerRootProps = React.ComponentProps<typeof BaseDialog.Root>;
export type DrawerTriggerProps = React.ComponentProps<typeof BaseDialog.Trigger>;
export type DrawerPortalProps = React.ComponentProps<typeof BaseDialog.Portal>;
export type DrawerBackdropProps = React.ComponentProps<typeof BaseDialog.Backdrop>;
export type DrawerPopupProps = React.ComponentProps<typeof BaseDialog.Popup>;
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
  function DrawerPopup(otherProps, ref) {
    const defaultProps = { className: styles.Popup, "data-slot": "drawer-popup" };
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
 * Full-height panel that slides in from the right edge of the screen, for a
 * multi-section surface (tabs + stacked settings groups) that would crowd a
 * centered Modal. Built on Base UI's Dialog (not its Drawer primitive) since
 * this doesn't need swipe-to-dismiss — see Base UI's dialog.md: "A panel
 * that slides in from the edge of the screen and doesn't need gesture
 * support is a positioned Dialog." See COMPOSITION.md for the
 * header/tabs/sections layout Figma's Drawer organism uses inside the popup.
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
