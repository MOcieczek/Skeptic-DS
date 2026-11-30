import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "ImagePlaceholder",
  description:
    "The content-image slot — a cover photo, hero image, or inline picture at its own real, often non-square dimensions, filling its parent. With a src it shows that image (per fit); with no src, or once the image fails to load, it shows the empty state: a muted icon centered on a light grey box (--sk-color-bg-subtle), sized in percent so it scales continuously with the box rather than snapping between Icon's fixed sm/md/lg/xl steps. Distinct from Thumbnail/Avatar, which are fixed-size square/circle identity tiles (COMPOSITION.md §10). Replaces the former Image component.",
  wraps: null,
  category: "display",
  parts: ["ImagePlaceholder"],
  props: {
    src: "string (optional) — omit for the empty state",
    alt: "string (required whenever src is set) — pass alt=\"\" explicitly for a genuinely decorative image",
    fit: ["cover", "contain"],
    radius: ["none", "md", "lg", "xl", "xxl", "full"],
  },
  dataAttributes: [
    "data-slot=image-placeholder",
    "data-radius",
    "data-fit (when showing an image)",
    "data-empty (when showing the empty state)",
    "data-slot=image-placeholder-image (the inner <img>)",
  ],
  componentTokens: [],
  examplesFile: "ImagePlaceholder.examples.tsx",
  thumbnailExample: "Default",
  defaultSpec: { part: "ImagePlaceholder" },
  usage: {
    do: [
      "Size it through its parent — a wrapping Stack/div with a fixed height (a cover photo) or a stretched width (a hero banner); it's always 100%×100% of that box, COMPOSITION.md §10.",
      "Pass a real `alt` describing the image's content whenever you pass `src`; pass `alt=\"\"` explicitly for a purely decorative image, so the choice reads as intentional.",
      "Use the same component whether or not the image exists yet — an upload row before a file is picked, a content image that's still missing or failed to load all fall back to the empty state on their own, with no corner or size shift.",
      "Use radius=\"none\" inside Card.Media — Card.Media handles the edge-to-edge bleed and top-corner rounding.",
    ],
    dont: [
      "Don't reach for ImagePlaceholder for a client/brand logo or person avatar slot — that's Thumbnail/Avatar, a fixed-size square/circle identity tile with its own fallback behavior.",
      "Don't reach for Icon/MediaImage directly to hand-roll the empty state — the fixed sm/md/lg/xl steps won't track an arbitrarily-sized box the way this component's percent-sized icon does.",
      "Don't use it as a generic grey box for non-image content — the empty state is specifically the image-missing state, with an icon and aria-label to match.",
    ],
  },
};
