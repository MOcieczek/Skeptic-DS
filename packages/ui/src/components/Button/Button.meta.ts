import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "Button",
  description: "A clickable action trigger, built on Base UI's Button primitive.",
  wraps: "@base-ui/react/button",
  parts: ["Button"],
  props: {
    variant: ["default", "secondary", "outline", "ghost", "destructive"],
    size: ["sm", "md", "lg"],
  },
  dataAttributes: ["data-slot=button", "data-variant", "data-size", "data-disabled"],
  componentTokens: [],
  examplesFile: "Button.examples.tsx",
  usage: {
    do: [
      "Use `type=\"submit\"` explicitly inside a Form — Base UI's Button doesn't default to it.",
      "Pass `focusableWhenDisabled` + `aria-labelledby` for a button that enters a loading state, so focus doesn't jump away.",
      "For a leading icon or a trailing disclosure chevron, pass an `Icon` as a child alongside the text (see `WithIcon`/`WithDisclosure` examples) — there's no separate prop for either.",
      "For an icon-only button, use `IconButton` instead of an empty-text `Button` — it requires `label` for an accessible name.",
    ],
    dont: [
      "Don't render a link through Button's `render` prop — links have their own semantics; style an <a> directly instead.",
    ],
  },
};
