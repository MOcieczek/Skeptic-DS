import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Stack",
  description:
    "A flex layout primitive for spacing a row or column of children using Skeptic DS space tokens — never raw gap/margin values.",
  wraps: null,
  category: "layout",
  parts: ["Stack"],
  props: {
    direction: ["row", "column"],
    gap: ["0", "1", "2", "3", "4", "5", "6", "7", "8"],
    align: ["start", "center", "end", "stretch", "baseline"],
    justify: ["start", "center", "end", "between", "around", "evenly"],
    wrap: "boolean",
  },
  dataAttributes: ["data-slot=stack", "data-direction", "data-gap", "data-align", "data-justify", "data-wrap"],
  componentTokens: [],
  examplesFile: "Stack.examples.tsx",
  thumbnailExample: "Row",
  defaultSpec: { part: "Stack" },
  usage: {
    do: [
      "Use Stack instead of ad-hoc flex CSS for spacing rows/columns of components.",
      "Pass `wrap` on any row Stack (`direction=\"row\"`) whose children aren't a fixed, known-to-fit count — it defaults to `false` (no wrapping) and will overflow a narrow container otherwise. See RESPONSIVE.md.",
    ],
    dont: ["Don't pass a raw pixel gap via `style` — pick the closest space-scale step."],
  },
};
