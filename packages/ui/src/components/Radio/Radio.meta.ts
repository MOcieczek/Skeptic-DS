import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Radio",
  description: "A single radio button, built on Base UI's Radio primitive. Always used inside a RadioGroup.",
  wraps: "@base-ui/react/radio",
  category: "input",
  parts: ["Radio"],
  props: {},
  dataAttributes: [
    "data-slot=radio",
    "data-checked",
    "data-unchecked",
    "data-disabled",
    "data-readonly",
    "data-required",
    "data-valid",
    "data-invalid",
  ],
  componentTokens: [],
  examplesFile: "Radio.examples.tsx",
  thumbnailExample: "Standalone",
  defaultSpec: { part: "Radio" },
  usage: {
    do: ["Always place Radio inside a RadioGroup.", "Wrap it in a <label> or Field.Label for an accessible name."],
    dont: ["Don't use Radio standalone outside a RadioGroup."],
  },
};
