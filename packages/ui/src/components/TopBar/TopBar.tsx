"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./TopBar.module.css";

export type TopBarRootProps = useRender.ComponentProps<"header">;
export type TopBarLeadingProps = useRender.ComponentProps<"div">;
export type TopBarCenterProps = useRender.ComponentProps<"div">;
export type TopBarTrailingProps = useRender.ComponentProps<"div">;

/** The left cluster — sized to its own content, never stretched. Typically
 * a Thumbnail.Root (logo/brand mark) plus a name/subtitle column
 * (COMPOSITION.md §4). The name doesn't have to be static text: when a
 * product lets a user switch between e.g. clients or workspaces without
 * leaving the page, compose it as a Menu.Trigger'd Button instead (see
 * TopBar's own WithClientSwitcher example) — the subtitle below it stays
 * plain text either way. */
const TopBarLeading = React.forwardRef<HTMLElement, TopBarLeadingProps>(function TopBarLeading(
  { render, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);
  const defaultProps = { className: styles.Leading, "data-slot": "top-bar-leading" };
  return useRender({
    defaultTagName: "div",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"div">(defaultProps, otherProps),
  });
});

/** The flexible middle slot — centered on the bar's own full width (not the
 * space left between `.Leading`/`.Trailing`, which skews off-center when
 * those two differ in width) and capped to the same
 * `--sk-layout-content-max-width` `Canvas`'s content column uses, so
 * whatever sits here lines up with the page content below it. COMPOSITION.md
 * §4 documents a segmented Tabs-like control and the existing `Search`
 * component as valid occupants depending on the screen; this slot doesn't
 * lock to either, so any other content works too. */
const TopBarCenter = React.forwardRef<HTMLElement, TopBarCenterProps>(function TopBarCenter(
  { render, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);
  const defaultProps = { className: styles.Center, "data-slot": "top-bar-center" };
  return useRender({
    defaultTagName: "div",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"div">(defaultProps, otherProps),
  });
});

/** The right cluster — sized to its own content, never stretched. Either
 * secondary Buttons + a divider + a primary Button, or a single
 * Avatar.Root profile avatar (COMPOSITION.md §4). */
const TopBarTrailing = React.forwardRef<HTMLElement, TopBarTrailingProps>(function TopBarTrailing(
  { render, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);
  const defaultProps = { className: styles.Trailing, "data-slot": "top-bar-trailing" };
  return useRender({
    defaultTagName: "div",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"div">(defaultProps, otherProps),
  });
});

/**
 * The app's top bar (COMPOSITION.md §4's "Header" organism) — a fixed
 * 64px-tall row of three clusters: `TopBar.Leading`, the flexible
 * `TopBar.Center`, and `TopBar.Trailing`. Renders a `<header>` by default.
 */
const TopBarRoot = React.forwardRef<HTMLElement, TopBarRootProps>(function TopBarRoot(
  { render, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);
  const defaultProps = { className: styles.Root, "data-slot": "top-bar" };
  return useRender({
    defaultTagName: "header",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"header">(defaultProps, otherProps),
  });
});

export const TopBar = {
  Root: TopBarRoot,
  Leading: TopBarLeading,
  Center: TopBarCenter,
  Trailing: TopBarTrailing,
};
