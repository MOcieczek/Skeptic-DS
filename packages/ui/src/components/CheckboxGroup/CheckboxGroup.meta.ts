import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "CheckboxGroup",
  description: "Shares value state across a series of Checkbox components, built on Base UI's CheckboxGroup.",
  wraps: "@base-ui/react/checkbox-group",
  category: "input",
  parts: ["CheckboxGroup"],
  props: {},
  dataAttributes: ["data-slot=checkbox-group", "data-disabled"],
  componentTokens: [],
  examplesFile: "CheckboxGroup.examples.tsx",
  thumbnailExample: "Standalone",
  defaultSpec: { part: "CheckboxGroup", children: [{ part: "Checkbox", count: 3 }] },
  usage: {
    do: ["Pair each Checkbox with a <label> or Field.Item inside the group for an accessible name."],
    dont: ["Don't manage checked state per-checkbox when they belong to the same logical group — use value/onValueChange here instead."],
  },
};
