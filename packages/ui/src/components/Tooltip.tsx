"use client";

import * as React from "react";
import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";

export type TooltipRootProps = React.ComponentProps<typeof BaseTooltip.Root>;
export type TooltipTriggerProps = React.ComponentProps<typeof BaseTooltip.Trigger>;
export type TooltipPortalProps = React.ComponentProps<typeof BaseTooltip.Portal>;
export type TooltipPositionerProps = React.ComponentProps<typeof BaseTooltip.Positioner>;
export type TooltipPopupProps = React.ComponentProps<typeof BaseTooltip.Popup>;

const TooltipRoot = (props: TooltipRootProps) => <BaseTooltip.Root {...props} />;
TooltipRoot.displayName = "Tooltip.Root";

const TooltipTrigger = React.forwardRef<HTMLButtonElement, TooltipTriggerProps>(
  (props, ref) => <BaseTooltip.Trigger ref={ref} data-slot="tooltip-trigger" {...props} />,
);
TooltipTrigger.displayName = "Tooltip.Trigger";

const TooltipPortal = React.forwardRef<
  React.ElementRef<typeof BaseTooltip.Portal>,
  TooltipPortalProps
>((props, ref) => <BaseTooltip.Portal ref={ref} {...props} />);
TooltipPortal.displayName = "Tooltip.Portal";

const TooltipPositioner = React.forwardRef<
  React.ElementRef<typeof BaseTooltip.Positioner>,
  TooltipPositionerProps
>((props, ref) => (
  <BaseTooltip.Positioner ref={ref} data-slot="tooltip-positioner" {...props} />
));
TooltipPositioner.displayName = "Tooltip.Positioner";

const TooltipPopup = React.forwardRef<
  React.ElementRef<typeof BaseTooltip.Popup>,
  TooltipPopupProps
>((props, ref) => <BaseTooltip.Popup ref={ref} data-slot="tooltip-popup" {...props} />);
TooltipPopup.displayName = "Tooltip.Popup";

export const Tooltip = {
  Root: TooltipRoot,
  Trigger: TooltipTrigger,
  Portal: TooltipPortal,
  Positioner: TooltipPositioner,
  Popup: TooltipPopup,
};
