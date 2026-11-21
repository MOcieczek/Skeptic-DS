import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Thumbnail",
  description:
    "A fixed-size image tile for a client/brand logo or person avatar, built on Base UI's Avatar primitive — shows Thumbnail.Image once it loads, falling back to Thumbnail.Fallback (an icon or initials) when there's no image or it fails to load.",
  wraps: "@base-ui/react/avatar",
  category: "display",
  parts: ["Thumbnail.Root", "Thumbnail.Image", "Thumbnail.Fallback"],
  props: {
    size: ["sm", "md", "lg", "xl"],
    shape: ["square", "circle"],
    color: ["gray", "red", "green", "yellow", "blue", "purple", "pink", "teal", "orange"],
  },
  dataAttributes: [
    "data-slot=thumbnail",
    "data-slot=thumbnail-image",
    "data-slot=thumbnail-fallback",
    "data-size",
    "data-shape",
    "data-color",
  ],
  componentTokens: [],
  examplesFile: "Thumbnail.examples.tsx",
  thumbnailExample: "Sizes",
  defaultSpec: {
    part: "Thumbnail.Root",
    children: [{ part: "Thumbnail.Image" }, { part: "Thumbnail.Fallback" }],
  },
  usage: {
    do: [
      "Use shape=\"square\" (default) for a client/brand logo tile — the rounded \"app icon\" look; shape=\"circle\" for a person avatar. Never mix the two for the same kind of entity (see COMPOSITION.md §6).",
      "Default size=\"lg\" (40px) matches the List row/Header/Dashboard convention already in use. Reach for size=\"xl\" (56px) for a more prominent, standalone logo — e.g. a settings or detail-view header.",
      "Always include Thumbnail.Fallback with an icon or initials — it only renders once the image fails to load or no src was given, so it's safe to include unconditionally.",
      "Thumbnail.Root carries role=\"img\" — pass it an aria-label (the client/person's name) so it has an accessible name whether the real image or the fallback is showing.",
      "For an entity with no inherent brand colour (a person, a customer with no logo yet), set color to one of the 8 tag colours (same palette as Badge's tag variant) instead of leaving every fallback tile the same neutral grey — pick pseudo-randomly per entity, kept stable (e.g. hashed from its name/id), not gray and not reassigned on every render. See COMPOSITION.md's colour rule.",
      "For a status tile (an item's state, not an entity's identity — e.g. a request's Sent/In progress/Completed), set color to a fixed, documented colour-per-state mapping (not pseudo-random) and always shape=\"square\" (never circle, reserved for a real person avatar), paired with a matching status icon — see COMPOSITION.md §13a for the convention and icon vocabulary, and visual-references/reference-status-list for a worked example.",
    ],
    dont: [
      "Don't use a raw Base UI Avatar.Root in product code — this already provides sizing, shape and token-based styling.",
      "Don't reach for Thumbnail for a decorative icon-only tile with no image concept (e.g. the Dashboard's circular icon cards, §5) — that's a plain Stack with a centered Icon.",
      "Don't set color on a Thumbnail that's actually showing an uploaded/real image — it's purely a fallback-tile fill.",
      "Don't let an entity-identity colour (pseudo-random per person/customer) double as a status signal, and don't make a status tile's colour pseudo-random — the two colour conventions (§13 identity vs §13a status) must stay visually and semantically distinct; never mix them on the same tile or in the same list.",
      "Don't reach for Thumbnail for a plain content image (a cover photo, hero image, inline picture) just because it has a real src — Thumbnail.Image is a fixed-size, fixed-shape (square/circle, sm/md/lg/xl) identity tile, not a generic image slot, and will force-crop anything with a different aspect ratio. There's no Image/Media component yet (see README's \"Next candidates\"); until one exists, compose a plain element with a CSS background-image or object-fit: cover at the size/radius the content actually needs, never Thumbnail.",
    ],
  },
};
