import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Select",
  description:
    "Compound component wrapping Base UI's Select primitive for choosing one value from a list. v1 covers Root/Trigger/Value/Icon/Portal/Positioner/Popup/List/Item/ItemText/ItemIndicator/Group/GroupLabel; ScrollUpArrow/ScrollDownArrow/Backdrop/Arrow/Separator are deferred (no current product need).",
  wraps: "@base-ui/react/select",
  category: "input",
  parts: [
    "Select.Root",
    "Select.Trigger",
    "Select.Value",
    "Select.Icon",
    "Select.Portal",
    "Select.Positioner",
    "Select.Popup",
    "Select.List",
    "Select.Item",
    "Select.ItemText",
    "Select.ItemIndicator",
    "Select.Group",
    "Select.GroupLabel",
  ],
  props: {},
  dataAttributes: [
    "data-slot=select",
    "data-slot=select-trigger",
    "data-slot=select-value",
    "data-slot=select-icon",
    "data-slot=select-positioner",
    "data-slot=select-popup",
    "data-slot=select-list",
    "data-slot=select-item",
    "data-slot=select-item-text",
    "data-slot=select-item-indicator",
    "data-slot=select-group",
    "data-slot=select-group-label",
    "data-placeholder",
    "data-highlighted",
    "data-disabled",
    "data-invalid",
  ],
  componentTokens: ["--sk-shadow-level-3", "--sk-z-index-popover"],
  examplesFile: "Select.examples.tsx",
  thumbnailExample: "Standalone",
  defaultSpec: {
    part: "Select.Root",
    children: [
      {
        part: "Select.Trigger",
        children: [{ part: "Select.Value" }, { part: "Select.Icon" }],
      },
      {
        part: "Select.Portal",
        children: [
          {
            part: "Select.Positioner",
            children: [
              {
                part: "Select.Popup",
                children: [
                  {
                    part: "Select.List",
                    children: [
                      {
                        part: "Select.Item",
                        count: 2,
                        children: [{ part: "Select.ItemText" }, { part: "Select.ItemIndicator" }],
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  usage: {
    do: [
      "Provide a Select.Value placeholder and label the trigger via an aria-label or a visible label.",
      "Put Select.ItemText before Select.ItemIndicator — Figma's check mark is trailing, not leading.",
      "Trust Select.Positioner to auto-flip/shift and stay inside the viewport — don't hardcode a `side`/`align` that assumes there's always room on one side (RESPONSIVE.md §1, Tier A).",
    ],
    dont: ["Don't use Select for large filterable lists — prefer a Combobox once one exists in the system."],
  },
};
