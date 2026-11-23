"use client";

import * as React from "react";
import { Separator as BaseSeparator } from "@base-ui/react/separator";

export type SeparatorProps = React.ComponentProps<typeof BaseSeparator>;

export const Separator = React.forwardRef<
  React.ElementRef<typeof BaseSeparator>,
  SeparatorProps
>((props, ref) => <BaseSeparator ref={ref} data-slot="separator" {...props} />);

Separator.displayName = "Separator";
