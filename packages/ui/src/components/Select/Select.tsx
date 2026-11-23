"use client";

import * as React from "react";
import { Select as BaseSelect } from "@base-ui/react/select";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./Select.module.css";

export type SelectRootProps<
  Value = unknown,
  Multiple extends boolean | undefined = false,
> = React.ComponentProps<typeof BaseSelect.Root<Value, Multiple>>;
export type SelectTriggerProps = React.ComponentProps<typeof BaseSelect.Trigger>;
export type SelectValueProps = React.ComponentProps<typeof BaseSelect.Value>;
export type SelectIconProps = React.ComponentProps<typeof BaseSelect.Icon>;
export type SelectPortalProps = React.ComponentProps<typeof BaseSelect.Portal>;
export type SelectPositionerProps = React.ComponentProps<typeof BaseSelect.Positioner>;
export type SelectPopupProps = React.ComponentProps<typeof BaseSelect.Popup>;
export type SelectListProps = React.ComponentProps<typeof BaseSelect.List>;
export type SelectItemProps = React.ComponentProps<typeof BaseSelect.Item>;
export type SelectItemTextProps = React.ComponentProps<typeof BaseSelect.ItemText>;
export type SelectItemIndicatorProps = React.ComponentProps<typeof BaseSelect.ItemIndicator>;
export type SelectGroupProps = React.ComponentProps<typeof BaseSelect.Group>;
export type SelectGroupLabelProps = React.ComponentProps<typeof BaseSelect.GroupLabel>;

function SelectRoot<Value = unknown, Multiple extends boolean | undefined = false>(
  props: SelectRootProps<Value, Multiple>,
) {
  return <BaseSelect.Root data-slot="select" {...props} />;
}

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof BaseSelect.Trigger>,
  SelectTriggerProps
>(function SelectTrigger(otherProps, ref) {
  const defaultProps = { className: styles.Trigger, "data-slot": "select-trigger" };
  return <BaseSelect.Trigger ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const SelectValue = React.forwardRef<React.ElementRef<typeof BaseSelect.Value>, SelectValueProps>(
  function SelectValue(otherProps, ref) {
    const defaultProps = { className: styles.Value, "data-slot": "select-value" };
    return <BaseSelect.Value ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const SelectIcon = React.forwardRef<React.ElementRef<typeof BaseSelect.Icon>, SelectIconProps>(
  function SelectIcon(otherProps, ref) {
    const defaultProps = { className: styles.Icon, "data-slot": "select-icon" };
    return <BaseSelect.Icon ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

function SelectPortal(props: SelectPortalProps) {
  return <BaseSelect.Portal {...props} />;
}

const SelectPositioner = React.forwardRef<
  React.ElementRef<typeof BaseSelect.Positioner>,
  SelectPositionerProps
>(function SelectPositioner(otherProps, ref) {
  const defaultProps = { className: styles.Positioner, "data-slot": "select-positioner" };
  return <BaseSelect.Positioner ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const SelectPopup = React.forwardRef<React.ElementRef<typeof BaseSelect.Popup>, SelectPopupProps>(
  function SelectPopup(otherProps, ref) {
    const defaultProps = { className: styles.Popup, "data-slot": "select-popup" };
    return <BaseSelect.Popup ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const SelectList = React.forwardRef<React.ElementRef<typeof BaseSelect.List>, SelectListProps>(
  function SelectList(otherProps, ref) {
    const defaultProps = { className: styles.List, "data-slot": "select-list" };
    return <BaseSelect.List ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const SelectItem = React.forwardRef<React.ElementRef<typeof BaseSelect.Item>, SelectItemProps>(
  function SelectItem(otherProps, ref) {
    const defaultProps = { className: styles.Item, "data-slot": "select-item" };
    return <BaseSelect.Item ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const SelectItemText = React.forwardRef<
  React.ElementRef<typeof BaseSelect.ItemText>,
  SelectItemTextProps
>(function SelectItemText(otherProps, ref) {
  const defaultProps = { className: styles.ItemText, "data-slot": "select-item-text" };
  return <BaseSelect.ItemText ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const SelectItemIndicator = React.forwardRef<
  React.ElementRef<typeof BaseSelect.ItemIndicator>,
  SelectItemIndicatorProps
>(function SelectItemIndicator(otherProps, ref) {
  const defaultProps = { className: styles.ItemIndicator, "data-slot": "select-item-indicator" };
  return <BaseSelect.ItemIndicator ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

const SelectGroup = React.forwardRef<React.ElementRef<typeof BaseSelect.Group>, SelectGroupProps>(
  function SelectGroup(otherProps, ref) {
    const defaultProps = { className: styles.Group, "data-slot": "select-group" };
    return <BaseSelect.Group ref={ref} {...mergeProps(defaultProps, otherProps)} />;
  },
);

const SelectGroupLabel = React.forwardRef<
  React.ElementRef<typeof BaseSelect.GroupLabel>,
  SelectGroupLabelProps
>(function SelectGroupLabel(otherProps, ref) {
  const defaultProps = { className: styles.GroupLabel, "data-slot": "select-group-label" };
  return <BaseSelect.GroupLabel ref={ref} {...mergeProps(defaultProps, otherProps)} />;
});

export const Select = {
  Root: SelectRoot,
  Trigger: SelectTrigger,
  Value: SelectValue,
  Icon: SelectIcon,
  Portal: SelectPortal,
  Positioner: SelectPositioner,
  Popup: SelectPopup,
  List: SelectList,
  Item: SelectItem,
  ItemText: SelectItemText,
  ItemIndicator: SelectItemIndicator,
  Group: SelectGroup,
  GroupLabel: SelectGroupLabel,
};
