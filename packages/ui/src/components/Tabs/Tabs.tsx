import * as React from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import styles from "./Tabs.module.css";

export type TabsRootProps = React.ComponentProps<typeof BaseTabs.Root>;
export type TabsListProps = React.ComponentProps<typeof BaseTabs.List>;
export type TabsTabProps = React.ComponentProps<typeof BaseTabs.Tab>;
export type TabsPanelProps = React.ComponentProps<typeof BaseTabs.Panel>;

function TabsRoot(props: TabsRootProps) {
  return <BaseTabs.Root data-slot="tabs" {...props} />;
}

const TabsList = React.forwardRef<React.ElementRef<typeof BaseTabs.List>, TabsListProps>(
  function TabsList({ className, ...otherProps }, ref) {
    return (
      <BaseTabs.List
        ref={ref}
        className={[styles.List, className].filter(Boolean).join(" ")}
        data-slot="tabs-list"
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
