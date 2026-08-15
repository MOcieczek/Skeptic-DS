import * as React from "react";

export interface NavItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  icon?: React.ReactNode;
  trailing?: React.ReactNode;
}

export const NavItem = React.forwardRef<HTMLButtonElement, NavItemProps>(
  ({ active = false, icon, trailing, children, ...props }, ref) => {
    return (
      <button ref={ref} data-slot="nav-item" data-active={active || undefined} {...props}>
        {icon && <span data-slot="nav-item-icon">{icon}</span>}
        <span data-slot="nav-item-label">{children}</span>
        {trailing !== undefined && <span data-slot="nav-item-trailing">{trailing}</span>}
      </button>
    );
  },
);

NavItem.displayName = "NavItem";
