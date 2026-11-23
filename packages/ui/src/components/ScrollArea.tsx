"use client";

import * as React from "react";
import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";

export type ScrollAreaRootProps = React.ComponentProps<typeof BaseScrollArea.Root>;
export type ScrollAreaViewportProps = React.ComponentProps<typeof BaseScrollArea.Viewport>;
export type ScrollAreaScrollbarProps = React.ComponentProps<typeof BaseScrollArea.Scrollbar>;
export type ScrollAreaThumbProps = React.ComponentProps<typeof BaseScrollArea.Thumb>;

const ScrollAreaRoot = React.forwardRef<
  React.ElementRef<typeof BaseScrollArea.Root>,
  ScrollAreaRootProps
>((props, ref) => <BaseScrollArea.Root ref={ref} data-slot="scroll-area" {...props} />);
ScrollAreaRoot.displayName = "ScrollArea.Root";

const ScrollAreaViewport = React.forwardRef<
  React.ElementRef<typeof BaseScrollArea.Viewport>,
  ScrollAreaViewportProps
>((props, ref) => (
  <BaseScrollArea.Viewport ref={ref} data-slot="scroll-area-viewport" {...props} />
));
ScrollAreaViewport.displayName = "ScrollArea.Viewport";

const ScrollAreaScrollbar = React.forwardRef<
  React.ElementRef<typeof BaseScrollArea.Scrollbar>,
  ScrollAreaScrollbarProps
>((props, ref) => (
  <BaseScrollArea.Scrollbar ref={ref} data-slot="scroll-area-scrollbar" {...props} />
));
ScrollAreaScrollbar.displayName = "ScrollArea.Scrollbar";

const ScrollAreaThumb = React.forwardRef<
  React.ElementRef<typeof BaseScrollArea.Thumb>,
  ScrollAreaThumbProps
>((props, ref) => <BaseScrollArea.Thumb ref={ref} data-slot="scroll-area-thumb" {...props} />);
ScrollAreaThumb.displayName = "ScrollArea.Thumb";

export const ScrollArea = {
  Root: ScrollAreaRoot,
  Viewport: ScrollAreaViewport,
  Scrollbar: ScrollAreaScrollbar,
  Thumb: ScrollAreaThumb,
};
