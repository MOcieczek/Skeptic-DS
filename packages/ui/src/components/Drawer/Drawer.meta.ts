import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Drawer",
  description:
    "Compound component wrapping Base UI's Dialog primitive (not Base UI's own Drawer primitive, which adds swipe-gesture support this desktop panel doesn't need) — a full-height panel sliding in from the right edge for a multi-section surface like plan/template settings. Matches Figma's `Organisms / Drawer`: a Header row, a Tabs strip, then stacked labelled sections. See COMPOSITION.md for that layout and for choosing Drawer vs Modal vs Popover.",
  wraps: "@base-ui/react/dialog",
  parts: [
    "Drawer.Root",
    "Drawer.Trigger",
    "Drawer.Portal",
    "Drawer.Backdrop",
    "Drawer.Popup",
    "Drawer.Title",
    "Drawer.Description",
    "Drawer.Close",
  ],
  props: {},
  dataAttributes: [
    "data-slot=drawer-trigger",
    "data-slot=drawer-backdrop",
    "data-slot=drawer-popup",
    "data-slot=drawer-title",
    "data-slot=drawer-description",
    "data-slot=drawer-close",
    "data-starting-style",
    "data-ending-style",
  ],
  componentTokens: [
    "--sk-color-backdrop",
    "--sk-color-border-subtle",
    "--sk-radius-xxl",
    "--sk-shadow-level-3",
    "--sk-z-index-modal",
  ],
  examplesFile: "Drawer.examples.tsx",
  usage: {
    do: [
      "Reach for Drawer when content needs tabs or more than one labelled section — that's what distinguishes it from Modal in Figma's own usage.",
      "Follow COMPOSITION.md's Header → Tabs → stacked sections layout inside Drawer.Popup; each section gets its own label row + divider, matching Figma's Drawer organism.",
    ],
    dont: [
      "Don't reach for Base UI's own Drawer primitive here — it adds swipe-to-dismiss and snap points this desktop side panel doesn't use; this wraps Dialog instead.",
      "Don't use Drawer for a single short task — that's Modal.",
    ],
  },
};
