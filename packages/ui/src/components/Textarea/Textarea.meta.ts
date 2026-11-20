import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Textarea",
  description: "A multi-line text input. No matching Base UI primitive exists; built directly on useRender.",
  wraps: null,
  category: "input",
  parts: ["Textarea"],
  props: {},
  dataAttributes: ["data-slot=textarea", "data-disabled", "data-invalid"],
  componentTokens: [],
  examplesFile: "Textarea.examples.tsx",
  thumbnailExample: "Standalone",
  defaultSpec: { part: "Textarea" },
  usage: {
    do: ["Wrap it in Field when it needs a label, description, or validation error."],
    dont: ["Don't use a raw <textarea> in product code."],
  },
};
