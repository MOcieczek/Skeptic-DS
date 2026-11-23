"use client";

import * as React from "react";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";

export type ToggleGroupProps = React.ComponentProps<typeof BaseToggleGroup>;

export const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  (props, ref) => <BaseToggleGroup ref={ref} data-slot="toggle-group" {...props} />,
);

ToggleGroup.displayName = "ToggleGroup";
