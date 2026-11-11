import * as React from "react";

export type TextVariant = "body" | "muted" | "subtle" | "danger";
export type TextSize = "xs" | "sm" | "md" | "lg" | "xl";
export type TextWeight = "normal" | "medium" | "semibold";

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  variant?: TextVariant;
  size?: TextSize;
  weight?: TextWeight;
}

export const Text = React.forwardRef<HTMLElement, TextProps>(
  (
    { as: Component = "span", variant = "body", size = "md", weight = "normal", ...props },
    ref,
  ) => {
    return (
      <Component
        ref={ref}
        data-slot="text"
        data-variant={variant}
        data-size={size}
        data-weight={weight}
        {...props}
      />
    );
  },
);

Text.displayName = "Text";
