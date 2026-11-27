import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Canvas",
  description:
    "The white surface a page's content sits on (COMPOSITION.md §1's shell): inset from the page's own --sk-color-bg-subtle background. Only a free corner (a visible gap before the real screen edge) is rounded; a corner flush against the real edge is square. attach: \"top\" (default — flush under a TopBar, which occupies the real top edge instead, so that corner stays rounded; inset/rounded at the bottom), \"both\" (also flush at the bottom — square, since nothing but the real screen edge is below it), or \"none\" (inset on every edge, a floating card with all four corners rounded). Scrolls its own content internally, holding it to the system's single 672px reading-column width regardless of how wide the canvas itself is. Promotes visual-references/scripts/helpers.py's canvas() into a real component.",
  wraps: null,
  category: "layout",
  parts: ["Canvas"],
  props: {
    align: ["start", "center"],
    attach: ["top", "both", "none"],
  },
  dataAttributes: [
    "data-slot=canvas",
    "data-slot=canvas-scroll",
    "data-slot=canvas-content",
    "data-align",
    "data-attach",
  ],
  componentTokens: [],
  examplesFile: "Canvas.examples.tsx",
  thumbnailExample: "Default",
  defaultSpec: { part: "Canvas" },
  usage: {
    do: [
      "Put Canvas directly under a TopBar as the only two children of the page shell (COMPOSITION.md §1) — TopBar fixed at 64px, Canvas filling the rest (flex: 1).",
      "Let Canvas handle its own content width — its children sit in a fixed 672px column automatically; don't also wrap them in your own 672px-wide Stack.",
      "Use align=\"start\" only when a screen's own content is genuinely left-aligned within the canvas (rare); the default \"center\" matches every reference screen.",
      "Use attach=\"both\" when the canvas is the last thing on the page (no footer) and should reach the viewport's bottom edge instead of leaving a gap — its bottom corners go square, since it's now flush against the real edge.",
      "Use attach=\"none\" for a canvas that isn't docked to a TopBar at all — a floating panel inset on every side.",
    ],
    dont: [
      "Don't put Canvas's content straight on the page background instead — COMPOSITION.md §1: content always needs a surface, even when the inset is small.",
      "Don't widen Canvas's content to fill a wide canvas — a page with more horizontal room should still use the 672px column; use the floating Drawer (§9) for content that genuinely needs the canvas's remaining width.",
      "Don't nest a second Canvas inside a Modal/Popover/Drawer — it's the page-level shell surface, not a generic padded-scroll-box; those overlays have their own content padding conventions.",
    ],
  },
};
