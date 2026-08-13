import * as React from "react";

export type BadgeVariant = "default" | "secondary" | "outline" | "destructive";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = "default", ...props }, ref) => {
    return (
      <span ref={ref} data-slot="badge" data-variant={variant} {...props} />
    );
  },
);

Badge.displayName = "Badge";
