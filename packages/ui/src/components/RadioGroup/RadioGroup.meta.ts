import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "RadioGroup",
  description: "Shares value state across a series of Radio components, built on Base UI's RadioGroup.",
  wraps: "@base-ui/react/radio-group",
  category: "input",
  parts: ["RadioGroup"],
  props: {},
  dataAttributes: ["data-slot=radio-group", "data-disabled"],
  componentTokens: [],
  examplesFile: "RadioGroup.examples.tsx",
  thumbnailExample: "Standalone",
  defaultSpec: { part: "RadioGroup", children: [{ part: "Radio", count: 3 }] },
  usage: {
    do: ["Label the group with aria-labelledby and pair each Radio with a <label> or Field.Item."],
    dont: ["Don't render a Radio outside of a RadioGroup."],
  },
};
