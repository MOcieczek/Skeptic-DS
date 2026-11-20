import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Checkbox",
  description: "A single checkbox, built on Base UI's Checkbox primitive, with a built-in check/dash indicator.",
  wraps: "@base-ui/react/checkbox",
  category: "input",
  parts: ["Checkbox"],
  props: {
    shape: ["square", "circle"],
  },
  dataAttributes: [
    "data-slot=checkbox",
    "data-shape",
    "data-checked",
    "data-unchecked",
    "data-indeterminate",
    "data-disabled",
    "data-readonly",
    "data-required",
    "data-valid",
    "data-invalid",
  ],
  componentTokens: [],
  examplesFile: "Checkbox.examples.tsx",
  thumbnailExample: "Standalone",
  defaultSpec: { part: "Checkbox" },
  usage: {
    do: [
      "Wrap it in a <label> or Field.Label for an accessible name.",
      "Use shape=\"circle\" for Figma's \"Rounded Checkbox\" — e.g. a selectable item/task row.",
    ],
    dont: ["Don't use a raw Base UI Checkbox.Root in product code — this already provides the indicator."],
  },
};
