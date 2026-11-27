import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "ToggleGroup",
  description:
    "A row of Toggle buttons sharing one pressed-value state, built on Base UI's ToggleGroup primitive. A toggle is never a single button — it's always a group of at least two mutually-relevant choices. The items prop takes a list of {value, label} entries and renders one Toggle per entry, so the number of buttons is just the length of that list; pass children directly instead to compose Toggle by hand (an icon-only item, or anything items can't express).",
  wraps: "@base-ui/react/toggle-group",
  category: "input",
  parts: ["ToggleGroup", "Toggle"],
  props: {
    items: "{ value: string; label: ReactNode; \"aria-label\"?: string; disabled?: boolean }[] — one Toggle per entry",
    multiple: "boolean (default false) — allow more than one item pressed at once",
    disabled: "boolean (default false) — disables every item",
    orientation: ["horizontal", "vertical"],
  },
  dataAttributes: [
    "data-slot=toggle-group",
    "data-orientation",
    "data-disabled",
    "data-multiple",
  ],
  componentTokens: [],
  examplesFile: "ToggleGroup.examples.tsx",
  thumbnailExample: "ThreeItems",
  defaultSpec: { part: "ToggleGroup", children: [{ part: "Toggle", count: 2 }] },
  usage: {
    do: [
      "Use `items` for the common case — its length is the number of buttons, so add or remove an entry for as many as the choice needs (2 at minimum).",
      "Pass `aria-label` on ToggleGroup itself (Base UI's own convention) describing the choice, e.g. \"Text alignment\".",
      "Use `multiple` only for independent on/off options (bold/italic/underline); leave it off for a single mutually-exclusive choice (day/week/month).",
    ],
    dont: [
      "Don't render ToggleGroup with a single item — a one-button \"group\" isn't a real choice; use Button or Switch instead.",
      "Don't use ToggleGroup for navigation between pages/routes — that's Tabs; ToggleGroup is for a filter or setting that doesn't navigate.",
    ],
  },
};
