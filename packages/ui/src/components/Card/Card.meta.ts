import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Card",
  description:
    "A flat bordered container — border only, never a shadow. Formalizes the plain Stack + inline border/radius/padding recipe already used ad hoc in the Dashboard's flat card grid and the floating Drawer's metric/table cards (COMPOSITION.md §§5/9). An optional Card.Media slot bleeds a lead image to the card's own edges for an article/feed-style card.",
  wraps: null,
  category: "layout",
  parts: ["Card.Root", "Card.Media"],
  props: {
    radius: ["xl", "xxl"],
  },
  dataAttributes: ["data-slot=card", "data-slot=card-media", "data-radius"],
  componentTokens: [],
  examplesFile: "Card.examples.tsx",
  thumbnailExample: "Default",
  defaultSpec: { part: "Card.Root" },
  usage: {
    do: [
      "Default radius=\"xxl\" for a card resting directly on the page canvas (a Dashboard flat card grid). Use radius=\"xl\" for a card nested one level inside another surface (a floating Drawer's body) — one radius weight down, same recipe otherwise (COMPOSITION.md §3).",
      "Compose Card.Root's children with Stack/Text/Heading/Icon like any other container — Card only supplies the border/radius/padding/background, not an internal layout contract.",
      "For an article/feed-style card with a large lead image, make Card.Media the first child of Card.Root and put an ImagePlaceholder with a src (radius=\"none\") inside it, sized via a fixed height on Card.Media itself — Card.Media handles the edge-to-edge bleed and top-corner rounding so ImagePlaceholder doesn't have to.",
      "Put title/description/footer content (a Heading + Text, a row of ghost Buttons, a row of tag Badges) directly as further Card.Root children after Card.Media — same flat children recipe as the icon-tile card, no extra wrapper needed.",
    ],
    dont: [
      "Don't add a shadow or elevate a Card with inline styles — a flat card uses a border only, never a shadow; shadow is reserved for surfaces that float above the page's own stacking context (Modal/Popover/Drawer, COMPOSITION.md §3).",
      "Don't reach for Card for an overlay surface (Modal/Popover/Drawer) — those are page-blocking or anchored takeovers with their own components; Card is for content that rests on the page.",
      "Don't put an ImagePlaceholder inside Card.Root directly without Card.Media — it'll sit inset by the card's own padding instead of bleeding to the edges.",
    ],
  },
};
