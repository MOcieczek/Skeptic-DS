"use client";

import * as React from "react";

export type BadgeVariant = "default" | "secondary" | "outline" | "destructive" | "tag";
export type BadgeColor = "gray" | "red" | "green" | "yellow" | "blue" | "purple" | "pink" | "teal" | "orange";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  color?: BadgeColor;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = "default", color = "gray", ...props }, ref) => {
    return (
      <span
        ref={ref}
        data-slot="badge"
        data-variant={variant}
        data-color={color}
        {...props}
      />
    );
  },
);

Badge.displayName = "Badge";
