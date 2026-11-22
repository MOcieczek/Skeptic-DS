import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Panel",
  description:
    "A floating surface that stays open for as long as its parent renders it — Drawer's floating variant's exact visual weight (radius-xl, shadow-level-2), with none of Dialog's machinery (no trigger, no open/close state, no portal, no dismissal). For persistent chrome over a canvas — an inspector, a layers list, a component picker.",
  wraps: null,
  category: "layout",
  parts: ["Panel"],
  props: {},
  dataAttributes: ["data-slot=panel"],
  componentTokens: [],
  examplesFile: "Panel.examples.tsx",
  thumbnailExample: "Default",
  defaultSpec: { part: "Panel" },
  usage: {
    do: [
      "Position Panel through a wrapping element the consumer controls (absolute/fixed + inset, matching Drawer's floating variant's 16px viewport inset, or relative to a canvas's own coordinate space) — Panel itself has no opinion on placement, same as Card.",
      "Compose a header/title, body padding, and a close affordance (if the product wants one) as children via Stack/Heading/Button, same composition-over-configuration approach as Card and Drawer's floating body.",
      "Reach for Panel over Drawer variant=\"floating\" when the surface should persist regardless of outside clicks or Escape — a tool palette, not a transient overlay.",
    ],
    dont: [
      "Don't reach for Panel for anything dismissible by outside click/Escape or that needs a trigger to open — that's Drawer variant=\"floating\" (Dialog-backed, with real open/close state).",
      "Don't add a backdrop behind Panel — it's non-blocking chrome meant to sit alongside interactive content, not above it.",
    ],
  },
};
