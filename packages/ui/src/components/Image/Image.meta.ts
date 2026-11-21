import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Image",
  description:
    "A plain content image — a cover photo, hero image, or inline picture at its own real, often non-square dimensions. Distinct from Thumbnail, which is a fixed-size square/circle identity tile (COMPOSITION.md §10); supersedes the cover_image() Stack+background-image workaround in visual-references.",
  wraps: null,
  category: "display",
  parts: ["Image"],
  props: {
    src: "string (required)",
    alt: "string (required) — pass alt=\"\" explicitly for a genuinely decorative image",
    fit: ["cover", "contain"],
    radius: ["none", "md", "lg", "xl", "xxl", "full"],
  },
  dataAttributes: ["data-slot=image", "data-fit", "data-radius"],
  componentTokens: [],
  examplesFile: "Image.examples.tsx",
  thumbnailExample: "Default",
  defaultSpec: { part: "Image" },
  usage: {
    do: [
      "Size an Image through its parent — a wrapping Stack/div with a fixed height (a cover photo) or a stretched width (a hero banner); Image itself is always 100%×100% of that box, filled per `fit`.",
      "Always pass a real `alt` describing the image's content; pass `alt=\"\"` explicitly (not just omitting it) for a purely decorative image, so the choice reads as intentional.",
    ],
    dont: [
      "Don't reach for Image for a client/brand logo or person avatar slot — that's Thumbnail, a fixed-size square/circle identity tile with its own fallback behavior; Image has no fallback and no fixed size.",
      "Don't use Image for a Thumbnail-sized real image crop that needs a deliberate colour behind it (e.g. file/asset-type colour coding) — Image has no background-colour slot of its own; that's a separate, smaller gap (README's \"Next candidates\").",
    ],
  },
};
