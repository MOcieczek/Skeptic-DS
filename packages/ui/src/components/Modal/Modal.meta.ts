import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Modal",
  description:
    "Compound component wrapping Base UI's Dialog primitive — a centered dialog for a focused task (share, assign, confirm), dimmed by a backdrop. For a panel anchored to its trigger instead of centered, use Popover; for an edge-anchored sliding panel, use Drawer. See COMPOSITION.md for how to lay out the header/body/actions inside Modal.Popup.",
  wraps: "@base-ui/react/dialog",
  category: "overlay",
  parts: [
    "Modal.Root",
    "Modal.Trigger",
    "Modal.Portal",
    "Modal.Backdrop",
    "Modal.Popup",
    "Modal.Title",
    "Modal.Description",
    "Modal.Close",
  ],
  props: {},
  dataAttributes: [
    "data-slot=modal-trigger",
    "data-slot=modal-backdrop",
    "data-slot=modal-popup",
    "data-slot=modal-title",
    "data-slot=modal-description",
    "data-slot=modal-close",
    "data-starting-style",
    "data-ending-style",
  ],
  componentTokens: [
    "--sk-color-backdrop",
    "--sk-color-border-subtle",
    "--sk-radius-xxl",
    "--sk-shadow-level-3",
    "--sk-z-index-modal",
  ],
  examplesFile: "Modal.examples.tsx",
  thumbnailExample: "Standalone",
  defaultSpec: {
    part: "Modal.Root",
    children: [
      { part: "Modal.Trigger" },
      {
        part: "Modal.Portal",
        children: [
          { part: "Modal.Backdrop" },
          {
            part: "Modal.Popup",
            children: [{ part: "Modal.Title" }, { part: "Modal.Close" }],
          },
        ],
      },
    ],
  },
  usage: {
    do: [
      "Always render Modal.Backdrop before Modal.Popup inside Modal.Portal — both read `--sk-z-index-modal`, and DOM order keeps the popup on top.",
      "Wrap Modal.Close with `<Button icon label=\"Close\">` (header corner) or a labeled `<Button>` among footer actions — Modal.Close carries no default visual style, matching how little Figma's own Modal variants agree on where the close affordance sits.",
      "Keep Modal.Popup content to a single focused task; for a multi-tab settings surface use Drawer instead.",
      "Trust Modal.Popup's built-in viewport clamping (`width: min(calc(100vw - var(--sk-space-9)), 480px)`) — it already stays inside the viewport at any width, no product-level override needed (RESPONSIVE.md §1, Tier A).",
    ],
    dont: [
      "Don't use Modal for a panel anchored to a button or field — that's Popover.",
      "Don't nest a Modal inside a Popover's popup or vice versa; stick to one overlay type per interaction.",
    ],
  },
};
