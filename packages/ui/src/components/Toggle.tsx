"use client";

import * as React from "react";
import { Toggle as BaseToggle } from "@base-ui/react/toggle";

export type ToggleProps = React.ComponentProps<typeof BaseToggle>;

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (props, ref) => <BaseToggle ref={ref} data-slot="toggle" {...props} />,
);

Toggle.displayName = "Toggle";
