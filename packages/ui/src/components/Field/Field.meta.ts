import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Field",
  description:
    "Compound component wrapping Base UI's Field primitive: groups a control with its label, description, and validation error.",
  wraps: "@base-ui/react/field",
  parts: ["Field.Root", "Field.Label", "Field.Control", "Field.Description", "Field.Error", "Field.Item"],
  props: {},
  dataAttributes: [
    "data-slot=field",
    "data-slot=field-label",
    "data-slot=input",
    "data-slot=field-description",
    "data-slot=field-error",
    "data-slot=field-item",
    "data-disabled",
    "data-valid",
    "data-invalid",
    "data-dirty",
    "data-touched",
    "data-filled",
    "data-focused",
  ],
  componentTokens: [],
  examplesFile: "Field.examples.tsx",
  usage: {
    do: [
      "Use Field.Item to group a single checkbox/radio with its own label inside a CheckboxGroup/RadioGroup.",
      "Use Field.Control's render prop to swap in Input, Textarea, Checkbox, etc.",
    ],
    dont: ["Don't use Field.Root as a generic layout container — use Stack for that."],
  },
};
