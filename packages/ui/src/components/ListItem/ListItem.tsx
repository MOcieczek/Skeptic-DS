"use client";

import * as React from "react";
import { useRender } from "@base-ui/react/use-render";
import { mergeProps } from "@base-ui/react/merge-props";
import styles from "./ListItem.module.css";

export type ListItemRootProps = useRender.ComponentProps<"div">;
export type ListItemContentProps = useRender.ComponentProps<"div">;
export type ListItemTitleProps = useRender.ComponentProps<"span">;
export type ListItemSubtitleProps = useRender.ComponentProps<"div">;
export type ListItemActionsProps = useRender.ComponentProps<"div">;

const ListItemRoot = React.forwardRef<HTMLElement, ListItemRootProps>(function ListItemRoot(
  { render, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);
  const defaultProps = { className: styles.Root, "data-slot": "list-item" };
  return useRender({
    defaultTagName: "div",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"div">(defaultProps, otherProps),
  });
});

const ListItemContent = React.forwardRef<HTMLElement, ListItemContentProps>(function ListItemContent(
  { render, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);
  const defaultProps = { className: styles.Content, "data-slot": "list-item-content" };
  return useRender({
    defaultTagName: "div",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"div">(defaultProps, otherProps),
  });
});

/** The row's name/title — always one line, truncated with an ellipsis rather
 * than wrapped (COMPOSITION.md §14: "A name/title in a list row must
 * truncate, never wrap"). */
const ListItemTitle = React.forwardRef<HTMLElement, ListItemTitleProps>(function ListItemTitle(
  { render, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);
  const defaultProps = { className: styles.Title, "data-slot": "list-item-title" };
  return useRender({
    defaultTagName: "span",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"span">(defaultProps, otherProps),
  });
});

/** A muted second line under the title — plain text, or an `Icon` + muted
 * `Text` pair for a status subtitle like "Active" (COMPOSITION.md §6: "color
 * lives on the icon, never the text"). */
const ListItemSubtitle = React.forwardRef<HTMLElement, ListItemSubtitleProps>(function ListItemSubtitle(
  { render, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);
  const defaultProps = { className: styles.Subtitle, "data-slot": "list-item-subtitle" };
  return useRender({
    defaultTagName: "div",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"div">(defaultProps, otherProps),
  });
});

/** Trailing actions (buttons, an overflow menu trigger) — flush together
 * with no gap (each ghost `Button` already has its own padding), hidden
 * until the row is hovered or an action inside it has focus. */
const ListItemActions = React.forwardRef<HTMLElement, ListItemActionsProps>(function ListItemActions(
  { render, ...otherProps },
  forwardedRef,
) {
  const internalRef = React.useRef<HTMLElement | null>(null);
  const defaultProps = { className: styles.Actions, "data-slot": "list-item-actions" };
  return useRender({
    defaultTagName: "div",
    render,
    ref: [forwardedRef, internalRef],
    props: mergeProps<"div">(defaultProps, otherProps),
  });
});

export const ListItem = {
  Root: ListItemRoot,
  Content: ListItemContent,
  Title: ListItemTitle,
  Subtitle: ListItemSubtitle,
  Actions: ListItemActions,
};
