import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Card",
  description:
    "A flat bordered container — border only, never a shadow. Formalizes the plain Stack + inline border/radius/padding recipe already used ad hoc in the Dashboard's flat card grid and the floating Drawer's metric/table cards (COMPOSITION.md §§5/9).",
  wraps: null,
  category: "layout",
  parts: ["Card"],
  props: {
    radius: ["xl", "xxl"],
  },
  dataAttributes: ["data-slot=card", "data-radius"],
  componentTokens: [],
  examplesFile: "Card.examples.tsx",
  thumbnailExample: "Default",
  defaultSpec: { part: "Card" },
  usage: {
    do: [
      "Default radius=\"xxl\" for a card resting directly on the page canvas (a Dashboard flat card grid). Use radius=\"xl\" for a card nested one level inside another surface (a floating Drawer's body) — one radius weight down, same recipe otherwise (COMPOSITION.md §3).",
      "Compose Card's children with Stack/Text/Heading/Icon like any other container — Card only supplies the border/radius/padding/background, not an internal layout contract.",
    ],
    dont: [
      "Don't add a shadow or elevate a Card with inline styles — a flat card uses a border only, never a shadow; shadow is reserved for surfaces that float above the page's own stacking context (Modal/Popover/Drawer, COMPOSITION.md §3).",
      "Don't reach for Card for an overlay surface (Modal/Popover/Drawer) — those are page-blocking or anchored takeovers with their own components; Card is for content that rests on the page.",
    ],
  },
};
