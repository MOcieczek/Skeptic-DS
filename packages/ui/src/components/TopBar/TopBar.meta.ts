import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "TopBar",
  description:
    "The app's top bar — promotes COMPOSITION.md §4's 'Header' organism (previously a hand-composed Stack-based layout rule, no dedicated component) into a real component. A fixed 64px-tall row of three clusters: TopBar.Leading and TopBar.Trailing size to their own content, TopBar.Center is a flexible middle slot that centers whatever it's given — a segmented Tabs-like control, the existing Search component, or any other content. TopBar.Center is centered on the bar's own full width (not the space left between Leading/Trailing) and capped to the same --sk-layout-content-max-width Canvas's content column uses, so it lines up with the page content below it regardless of Leading/Trailing's own widths.",
  wraps: null,
  category: "layout",
  parts: ["TopBar.Root", "TopBar.Leading", "TopBar.Center", "TopBar.Trailing"],
  props: {},
  dataAttributes: [
    "data-slot=top-bar",
    "data-slot=top-bar-leading",
    "data-slot=top-bar-center",
    "data-slot=top-bar-trailing",
  ],
  componentTokens: [],
  examplesFile: "TopBar.examples.tsx",
  thumbnailExample: "Default",
  defaultSpec: {
    part: "TopBar.Root",
    children: [{ part: "TopBar.Leading" }, { part: "TopBar.Center" }, { part: "TopBar.Trailing" }],
  },
  usage: {
    do: [
      "Put a Thumbnail.Root (brand mark) plus a name/subtitle Stack inside TopBar.Leading, before TopBar.Center — same flat children recipe as everywhere else in this system; TopBar.Leading only supplies the gap and keeps the cluster from stretching.",
      "When the product needs the name itself to switch between e.g. clients or workspaces without navigating away, replace the plain name Text with a Menu.Trigger'd ghost Button (name + a trailing chevron) opening a Menu.RadioGroup of the available options — see the WithClientSwitcher example. Keep the subtitle below it as plain text either way.",
      "Put either Search or a Tabs-like control inside TopBar.Center — both are valid center-slot occupants depending on the screen, and TopBar.Center doesn't lock to either, so any other content works too. Give the child style={{ width: \"100%\" }} to fill the slot's full, page-aligned width (COMPOSITION.md §4); a narrower child just centers within it instead.",
      "Put either a single Avatar.Root profile avatar, or secondary outline Buttons + a vertical Separator + one primary Button, inside TopBar.Trailing — the two trailing patterns COMPOSITION.md §4 documents (Dashboard/Settings vs. the generic Header organism).",
      "Render TopBar.Root as-is (a <header> landmark) on every page — it's identical across screens per COMPOSITION.md §4, so don't parametrize its width or padding per page.",
    ],
    dont: [
      "Don't give TopBar.Root its own background color or shadow — it sits directly on the page's own background (--sk-color-bg-subtle), with no surface of its own.",
      "Don't put more than one block of content directly in TopBar.Center expecting them to lay out side by side — it's a single centered slot, not a row; wrap multiple children in a Stack first if a screen genuinely needs that.",
      "Don't reach for TopBar for anything other than the one page-level top bar — it's not a generic three-column layout primitive; use Stack directly for that.",
    ],
  },
};
