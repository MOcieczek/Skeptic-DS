import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Menu",
  description:
    "A small dropdown of actions, a single-select list (e.g. an account/workspace switcher) or a multi-select list of checkbox options, built on Base UI's Menu primitive — anchored to its trigger, dismisses on outside click/Escape. Closes the gap COMPOSITION.md §2 flagged: a small account-switcher dropdown measured from Figma but never built.",
  wraps: "@base-ui/react/menu",
  category: "overlay",
  parts: [
    "Menu.Root",
    "Menu.Trigger",
    "Menu.Portal",
    "Menu.Positioner",
    "Menu.Popup",
    "Menu.Item",
    "Menu.Separator",
    "Menu.RadioGroup",
    "Menu.RadioItem",
    "Menu.RadioItemIndicator",
    "Menu.CheckboxItem",
    "Menu.CheckboxItemIndicator",
  ],
  props: {},
  dataAttributes: [
    "data-slot=menu-trigger",
    "data-slot=menu-positioner",
    "data-slot=menu-popup",
    "data-slot=menu-item",
    "data-slot=menu-separator",
    "data-slot=menu-radio-group",
    "data-slot=menu-radio-item",
    "data-slot=menu-radio-item-indicator",
    "data-slot=menu-checkbox-item",
    "data-slot=menu-checkbox-item-indicator",
    "data-highlighted",
    "data-disabled",
    "data-checked",
    "data-unchecked",
  ],
  componentTokens: [],
  examplesFile: "Menu.examples.tsx",
  thumbnailExample: "ActionList",
  defaultSpec: {
    part: "Menu.Root",
    children: [
      { part: "Menu.Trigger" },
      {
        part: "Menu.Portal",
        children: [
          {
            part: "Menu.Positioner",
            children: [{ part: "Menu.Popup", children: [{ part: "Menu.Item", count: 3 }] }],
          },
        ],
      },
    ],
  },
  usage: {
    do: [
      "Compose `Menu.Trigger` with a real `Button` via `render` (e.g. `<Menu.Trigger render={<Button variant=\"ghost\">Workspace<Icon size=\"sm\"><NavArrowDown/></Icon></Button>} />`), same as `Popover.Trigger` — `Menu.Trigger` itself carries no visual styling.",
      "For a single-select list where one option is always the current choice (an account/workspace switcher, a sort order), use `Menu.RadioGroup` + `Menu.RadioItem` + `Menu.RadioItemIndicator` — the checked item gets a trailing check mark, matching the Figma account-switcher source (`1:4598`).",
      "For a multi-select list where any number of options can be on at once (filters, visible columns, toggles), use `Menu.CheckboxItem` with a `Menu.CheckboxItemIndicator` as its first child — a small checkbox leads the row, so it reads differently from a single-select radio list's trailing check. Checkbox items keep the menu open by default so several can be ticked in a row.",
      "For a plain list of actions (no current-selection concept), use `Menu.Item` directly, not `Menu.RadioItem`.",
      "Use `Menu.Separator` to divide a radio group of options from a trailing action row (e.g. \"Manage workspaces\"), matching the source frame's layout.",
    ],
    dont: [
      "Don't reach for Menu as a replacement for Select — Select is a standalone form control bound to a single value with its own trigger chrome (COMPOSITION.md); Menu is a trigger-opened list of actions or a switcher, not a form field.",
      "Don't use Menu.CheckboxItem for a single choice — if picking one option should untick the others, that's Menu.RadioGroup + Menu.RadioItem.",
      "Don't put Menu.CheckboxItemIndicator at the end of the row — trailing is the radio item's single-select check; the checkbox leads.",
      "Don't style Menu.Trigger directly — it's an unstyled passthrough to Base UI's Trigger; style the Button (or other element) passed through `render` instead.",
    ],
  },
};
