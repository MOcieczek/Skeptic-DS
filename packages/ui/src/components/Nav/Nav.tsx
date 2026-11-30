"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import { Icon } from "../Icon/Icon.js";
import styles from "./Nav.module.css";

export type NavRootProps = useRender.ComponentProps<"nav">;

export interface NavItemProps extends useRender.ComponentProps<"a"> {
  /**
   * Marks this item as the current page — sets `aria-current="page"` and
   * `data-active`, and gives the item its selected fill.
   * @default false
   */
  active?: boolean;
  /** An optional leading icon (an iconoir glyph), rendered at `Icon`'s `md` size. */
  icon?: React.ReactNode;
  /**
   * Optional content at the item's right edge — a short helper text
   * (a count, a shortcut), rendered smaller and in a lighter grey, or a
   * `Badge`.
   */
  trailing?: React.ReactNode;
}

/**
 * The `<nav>` landmark around a vertical list of page links — a side
 * panel's navigation. Give it an `aria-label` (e.g. "Main") when the page
 * has more than one nav landmark.
 */
const NavRoot = React.forwardRef<HTMLElement, NavRootProps>(function NavRoot(
  { render, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);

  const defaultProps = {
    className: styles.Root,
    "data-slot": "nav",
  };

  return useRender({
    defaultTagName: "nav",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"nav">(defaultProps, otherProps),
  });
});

/**
 * One page link in `Nav.Root` — always full width and left aligned, with an
 * optional leading icon, a label that truncates rather than wraps, and
 * optional `trailing` content (helper text or a `Badge`) at the right edge.
 * Renders an `<a>`; pass your router's link through `render`
 * (e.g. `render={<Link to="/settings" />}`) to keep client-side routing.
 */
const NavItem = React.forwardRef<HTMLAnchorElement, NavItemProps>(function NavItem(
  { render, active = false, icon, trailing, children, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLAnchorElement | null>(null);

  const defaultProps = {
    className: styles.Item,
    "data-slot": "nav-item",
    ...(active ? { "data-active": "", "aria-current": "page" as const } : {}),
    children: (
      <>
        {icon ? (
          <Icon size="md" data-slot="nav-item-icon">
            {icon}
          </Icon>
        ) : null}
        <span className={styles.Label} data-slot="nav-item-label">
          {children}
        </span>
        {trailing != null && trailing !== false ? (
          <span className={styles.Trailing} data-slot="nav-item-trailing">
            {trailing}
          </span>
        ) : null}
      </>
    ),
  };

  return useRender({
    defaultTagName: "a",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"a">(defaultProps, otherProps),
  });
});

export const Nav = {
  Root: NavRoot,
  Item: NavItem,
};
