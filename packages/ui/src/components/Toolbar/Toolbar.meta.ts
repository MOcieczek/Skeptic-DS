import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Toolbar",
  description:
    "A floating pill of controls — icon-only Buttons grouped by a vertical Separator between unrelated groups. Same floating-chrome weight as Panel (shadow-level-2), scaled to a pill (radius-full). No position of its own.",
  wraps: null,
  category: "layout",
  parts: ["Toolbar"],
  props: {},
  dataAttributes: ["data-slot=toolbar"],
  componentTokens: [],
  examplesFile: "Toolbar.examples.tsx",
  thumbnailExample: "Default",
  defaultSpec: { part: "Toolbar" },
  usage: {
    do: [
      "Compose icon-only Button instances as children, grouping related actions and separating unrelated groups with Separator orientation=\"vertical\" — the existing Separator already renders correctly as a toolbar divider (align-self: stretch fills the row).",
      "Position Toolbar through a wrapping element the consumer controls (commonly fixed/absolute, bottom-centered over a canvas) — Toolbar itself has no opinion on placement, same as Panel and Card.",
      "Reach for Toolbar for a compact, persistent cluster of actions floating over content — a canvas's tool palette, a selection's quick actions.",
    ],
    dont: [
      "Don't put text-heavy or full-width controls in a Toolbar — it's sized to its content and meant to stay compact; use a Panel or page chrome for anything larger.",
      "Don't use a plain line or a styled div for the divider between groups — reuse Separator orientation=\"vertical\" so the toolbar stays made of real components.",
    ],
  },
};
