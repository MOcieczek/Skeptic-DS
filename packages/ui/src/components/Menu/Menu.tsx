"use client";

import * as React from "react";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { mergeProps } from "@base-ui/react/merge-props";
import { Check } from "iconoir-react";
import styles from "./Menu.module.css";

export type MenuRootProps = React.ComponentProps<typeof BaseMenu.Root>;
export type MenuTriggerProps = React.ComponentProps<typeof BaseMenu.Trigger>;
export type MenuPortalProps = React.ComponentProps<typeof BaseMenu.Portal>;
export type MenuPositionerProps = React.ComponentProps<typeof BaseMenu.Positioner>;
export type MenuPopupProps = React.ComponentProps<typeof BaseMenu.Popup>;
export type MenuItemProps = React.ComponentProps<typeof BaseMenu.Item>;
export type MenuSeparatorProps = React.ComponentProps<typeof BaseMenu.Separator>;
export type MenuRadioGroupProps = React.ComponentProps<typeof BaseMenu.RadioGroup>;
export type MenuRadioItemProps = React.ComponentProps<typeof BaseMenu.RadioItem>;
export type MenuRadioItemIndicatorProps = React.ComponentProps<typeof BaseMenu.RadioItemIndicator>;
export type MenuCheckboxItemProps = React.ComponentProps<typeof BaseMenu.CheckboxItem>;
export type MenuCheckboxItemIndicatorProps = React.ComponentProps<
  typeof BaseMenu.CheckboxItemIndicator
>;

function MenuRoot(props: MenuRootProps) {
  return <BaseMenu.Root {...props} />;
}
MenuRoot.displayName = "Menu.Root";

const MenuTrigger = React.forwardRef<HTMLButtonElement, MenuTriggerProps>(
  function MenuTrigger(props, ref) {
    return <BaseMenu.Trigger ref={ref} data-slot="menu-trigger" {...props} />;
  },
);

function MenuPortal(props: MenuPortalProps) {
  return <BaseMenu.Portal {...props} />;
}
MenuPortal.displayName = "Menu.Portal";

const MenuPositioner = React.forwardRef<
  React.ElementRef<typeof BaseMenu.Positioner>,
  MenuPositionerProps
>(function MenuPositioner(otherProps, ref) {
  const defaultProps = { className: styles.Positioner, "data-slot": "menu-positioner" };
  return <BaseMenu.Positioner ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const MenuPopup = React.forwardRef<React.ElementRef<typeof BaseMenu.Popup>, MenuPopupProps>(
  function MenuPopup(otherProps, ref) {
    const defaultProps = { className: styles.Popup, "data-slot": "menu-popup" };
    return <BaseMenu.Popup ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const MenuItem = React.forwardRef<React.ElementRef<typeof BaseMenu.Item>, MenuItemProps>(
  function MenuItem(otherProps, ref) {
    const defaultProps = { className: styles.Item, "data-slot": "menu-item" };
    return <BaseMenu.Item ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const MenuSeparator = React.forwardRef<
  React.ElementRef<typeof BaseMenu.Separator>,
  MenuSeparatorProps
>(function MenuSeparator(otherProps, ref) {
  const defaultProps = { className: styles.Separator, "data-slot": "menu-separator" };
  return <BaseMenu.Separator ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const MenuRadioGroup = React.forwardRef<
  React.ElementRef<typeof BaseMenu.RadioGroup>,
  MenuRadioGroupProps
>(function MenuRadioGroup(otherProps, ref) {
  const defaultProps = { className: styles.RadioGroup, "data-slot": "menu-radio-group" };
  return <BaseMenu.RadioGroup ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const MenuRadioItem = React.forwardRef<
  React.ElementRef<typeof BaseMenu.RadioItem>,
  MenuRadioItemProps
>(function MenuRadioItem({ className, ...otherProps }, ref) {
  return (
    <BaseMenu.RadioItem
      ref={ref}
      data-slot="menu-radio-item"
      className={className ? `${styles.Item} ${className}` : styles.Item}
      {...otherProps}
    />
  );
});

const MenuRadioItemIndicator = React.forwardRef<
  React.ElementRef<typeof BaseMenu.RadioItemIndicator>,
  MenuRadioItemIndicatorProps
>(function MenuRadioItemIndicator(otherProps, ref) {
  const defaultProps = { className: styles.RadioItemIndicator, "data-slot": "menu-radio-item-indicator" };
  return <BaseMenu.RadioItemIndicator ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

/**
 * One option in a multi-select menu — toggles on and off on its own, and
 * keeps the menu open by default so several can be ticked in a row. Put a
 * `Menu.CheckboxItemIndicator` first, before the label.
 */
const MenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof BaseMenu.CheckboxItem>,
  MenuCheckboxItemProps
>(function MenuCheckboxItem(otherProps, ref) {
  const defaultProps = { className: styles.Item, "data-slot": "menu-checkbox-item" };
  return <BaseMenu.CheckboxItem ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

/**
 * A small checkbox at the start of a `Menu.CheckboxItem`: an empty box when
 * unticked, filled with a check when ticked. Always rendered, so every
 * option's label lines up. Pass children to replace the default check glyph.
 */
const MenuCheckboxItemIndicator = React.forwardRef<
  React.ElementRef<typeof BaseMenu.CheckboxItemIndicator>,
  MenuCheckboxItemIndicatorProps
>(function MenuCheckboxItemIndicator({ children, ...otherProps }, ref) {
  const defaultProps = {
    className: styles.CheckboxItemIndicator,
    "data-slot": "menu-checkbox-item-indicator",
    keepMounted: true,
    "aria-hidden": true,
  };
  return (
    <BaseMenu.CheckboxItemIndicator ref={ref} {...mergeProps(defaultProps, otherProps)}>
      {children ?? <Check className={styles.CheckboxItemIcon} strokeWidth={2.5} />}
    </BaseMenu.CheckboxItemIndicator>
  );
});

/**
 * A small dropdown of actions, a single-select list (e.g. an account/
 * workspace switcher, `RadioGroup` + `RadioItem`) or a multi-select list
 * (`CheckboxItem`), anchored to its trigger — COMPOSITION.md §2. For a
 * standalone form control that picks one value from a list, use `Select`
 * instead; `Menu` is for a trigger-opened list of actions or a switcher.
 */
export const Menu = {
  Root: MenuRoot,
  Trigger: MenuTrigger,
  Portal: MenuPortal,
  Positioner: MenuPositioner,
  Popup: MenuPopup,
  Item: MenuItem,
  Separator: MenuSeparator,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  RadioItemIndicator: MenuRadioItemIndicator,
  CheckboxItem: MenuCheckboxItem,
  CheckboxItemIndicator: MenuCheckboxItemIndicator,
};
