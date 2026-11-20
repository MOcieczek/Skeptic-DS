import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Popover",
  description:
    "Compound component wrapping Base UI's Popover primitive — a lightweight panel anchored to its trigger (assignee pickers, mention lists, color pickers, inline date pickers). v1 covers Root/Trigger/Portal/Positioner/Popup/Title/Description/Close; Arrow/Backdrop/Viewport are deferred (no current product need — Figma's popovers have no caret and aren't modal). See COMPOSITION.md for layering vs Modal/Drawer and for the list-item pattern used inside Popup.",
  wraps: "@base-ui/react/popover",
  category: "overlay",
  parts: [
    "Popover.Root",
    "Popover.Trigger",
    "Popover.Portal",
    "Popover.Positioner",
    "Popover.Popup",
    "Popover.Title",
    "Popover.Description",
    "Popover.Close",
  ],
  props: {},
  dataAttributes: [
    "data-slot=popover-trigger",
    "data-slot=popover-positioner",
    "data-slot=popover-popup",
    "data-slot=popover-title",
    "data-slot=popover-description",
    "data-slot=popover-close",
    "data-starting-style",
    "data-ending-style",
  ],
  componentTokens: [
    "--sk-color-border-subtle",
    "--sk-radius-xxl",
    "--sk-shadow-level-3",
    "--sk-z-index-popover",
  ],
  examplesFile: "Popover.examples.tsx",
  thumbnailExample: "Standalone",
  defaultSpec: {
    part: "Popover.Root",
    children: [
      { part: "Popover.Trigger" },
      {
        part: "Popover.Portal",
        children: [
          {
            part: "Popover.Positioner",
            children: [{ part: "Popover.Popup" }],
          },
        ],
      },
    ],
  },
  usage: {
    do: [
      "Use Popover for content tied to a trigger (a button, a field) that should close on outside click — assignee pickers, mention lists, inline pickers.",
      "Let Popup size to its content; don't force a fixed width across different popover contents.",
      "Trust Popover.Positioner to auto-flip/shift and stay inside the viewport — don't hardcode a `side`/`align` that assumes there's always room on one side (RESPONSIVE.md §1, Tier A).",
    ],
    dont: [
      "Don't use Popover for a page-blocking task — that needs Modal's backdrop.",
      "Don't reach for Popover for a single-line hint on hover — that's Tooltip.",
    ],
  },
};
