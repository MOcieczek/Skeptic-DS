"use client";

import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import styles from "./Tabs.module.css";

export type TabsRootProps = React.ComponentProps<typeof BaseTabs.Root>;
export type TabsListProps = React.ComponentProps<typeof BaseTabs.List> & {
  /**
   * Stretches the tab strip — and each tab equally within it — to fill its
   * container's width, for a filter/segmented control that should span a
   * modal/drawer/page's full content width (COMPOSITION.md §14). Omit for
   * the default, which hugs its own tab labels (the right look for tabs
   * that sit inline with other content, e.g. a page/modal heading row).
   * @default false
   */
  fullWidth?: boolean;
};
export type TabsTabProps = React.ComponentProps<typeof BaseTabs.Tab>;
export type TabsPanelProps = React.ComponentProps<typeof BaseTabs.Panel>;

function TabsRoot(props: TabsRootProps) {
  return <BaseTabs.Root data-slot="tabs" {...props} />;
}

const TabsList = React.forwardRef<React.ElementRef<typeof BaseTabs.List>, TabsListProps>(
  function TabsList({ className, fullWidth, ...otherProps }, ref) {
    return (
      <BaseTabs.List
        ref={ref}
        className={[styles.List, className].filter(Boolean).join(" ")}
        data-slot="tabs-list"
        {...(fullWidth ? { "data-full-width": "" } : {})}
        {...otherProps}
      />
    );
  },
);

const TabsTab = React.forwardRef<React.ElementRef<typeof BaseTabs.Tab>, TabsTabProps>(
  function TabsTab({ className, ...otherProps }, ref) {
    return (
      <BaseTabs.Tab
        ref={ref}
        className={[styles.Tab, className].filter(Boolean).join(" ")}
        data-slot="tabs-tab"
        {...otherProps}
      />
    );
  },
);

const TabsPanel = React.forwardRef<React.ElementRef<typeof BaseTabs.Panel>, TabsPanelProps>(
  function TabsPanel({ className, ...otherProps }, ref) {
    return (
      <BaseTabs.Panel
        ref={ref}
        className={[styles.Panel, className].filter(Boolean).join(" ")}
        data-slot="tabs-panel"
        {...otherProps}
      />
    );
  },
);

export const Tabs = {
  Root: TabsRoot,
  List: TabsList,
  Tab: TabsTab,
  Panel: TabsPanel,
};
