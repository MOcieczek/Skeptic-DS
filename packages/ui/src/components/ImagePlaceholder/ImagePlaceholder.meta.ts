import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "ImagePlaceholder",
  description:
    "An empty/missing-image state — a muted icon centered on a light grey box (--sk-color-bg-subtle), filling its parent exactly like Image does. The icon is sized in percent so it scales continuously with the component's own box, rather than snapping between Icon's fixed sm/md/lg/xl steps.",
  wraps: null,
  category: "display",
  parts: ["ImagePlaceholder"],
  props: {
    radius: ["none", "md", "lg", "xl", "xxl", "full"],
  },
  dataAttributes: ["data-slot=image-placeholder", "data-radius"],
  componentTokens: [],
  examplesFile: "ImagePlaceholder.examples.tsx",
  thumbnailExample: "Default",
  defaultSpec: { part: "ImagePlaceholder" },
  usage: {
    do: [
      "Size it through its parent (a wrapping Stack/div with a fixed height/width) — same rule as Image, COMPOSITION.md §10.",
      "Match its radius prop to whatever Image it stands in for (e.g. radius=\"none\" inside Card.Media), so swapping between the two doesn't shift the corner treatment.",
      "Use it wherever a real image hasn't loaded or hasn't been chosen yet — an upload row before a file is picked, a broken/missing content image.",
    ],
    dont: [
      "Don't reach for Icon/MediaImage directly to hand-roll this — the fixed sm/md/lg/xl steps won't track an arbitrarily-sized box the way this component's percent-sized icon does.",
      "Don't use it as a generic grey box for non-image content — it's specifically the image-missing state, with an icon and aria-label to match.",
    ],
  },
};
