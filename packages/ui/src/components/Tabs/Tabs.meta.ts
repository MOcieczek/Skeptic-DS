import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Tabs",
  description:
    "A segmented, pill-shaped tab control — matches Figma's \"Fitted tabs\" atom. Built on Base UI's Tabs primitive. The active tab gets its own white, shadowed pill rather than an underline indicator, so `Tabs.Indicator` isn't used.",
  wraps: "@base-ui/react/tabs",
  category: "navigation",
  parts: ["Tabs.Root", "Tabs.List", "Tabs.Tab", "Tabs.Panel"],
  props: {
    "Tabs.List": ["fullWidth"],
  },
  dataAttributes: [
    "data-slot=tabs",
    "data-slot=tabs-list",
    "data-slot=tabs-tab",
    "data-slot=tabs-panel",
    "data-active (Tab)",
    "data-disabled (Tab)",
    "data-full-width (List, when fullWidth is set)",
  ],
  componentTokens: [],
  examplesFile: "Tabs.examples.tsx",
  thumbnailExample: "Default",
  defaultSpec: {
    part: "Tabs.Root",
    children: [
      { part: "Tabs.List", children: [{ part: "Tabs.Tab", count: 3 }] },
      { part: "Tabs.Panel", count: 3 },
    ],
  },
  usage: {
    do: [
      "Give every `Tabs.Tab` a unique `value` and a matching `Tabs.Panel` with the same `value`.",
      "Use `defaultValue`/`value` on `Tabs.Root` to set or control which tab is active.",
      "Pass `fullWidth` on `Tabs.List` when the tabs act as a filter/segmented control that should span its container's full width (a Drawer/Modal/Popover body, a page's content column) — see COMPOSITION.md §14.",
    ],
    dont: [
      "Don't add `Tabs.Indicator` — the active tab's own background already shows selection.",
      "Don't rely on Tabs.List's horizontal-scroll overflow fallback (RESPONSIVE.md §1, Tier C) as the primary UX for a crowded tab strip — keep tab count/labels short enough that it's rarely needed.",
    ],
  },
};
