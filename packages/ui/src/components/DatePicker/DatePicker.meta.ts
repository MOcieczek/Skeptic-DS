import type { ComponentMeta } from "../../meta-types.js";

export const meta: ComponentMeta = {
  name: "DatePicker",
  description:
    "A single-month calendar for choosing a date. Base UI has no date-picker primitive, so this follows the plain-element pattern with its own vanilla date math — no external date library. Supports controlled or uncontrolled `value`/`month`, and per-date disabling.",
  wraps: null,
  category: "input",
  parts: ["DatePicker"],
  props: {},
  dataAttributes: [
    "data-slot=date-picker",
    "data-slot=date-picker-nav",
    "data-slot=date-picker-weekdays",
    "data-slot=date-picker-grid",
    "data-slot=date-picker-day",
    "data-outside",
    "data-selected",
    "data-today",
    "data-disabled",
  ],
  componentTokens: ["--sk-typography-body-lg-medium"],
  examplesFile: "DatePicker.examples.tsx",
  thumbnailExample: "Uncontrolled",
  defaultSpec: { part: "DatePicker" },
  usage: {
    do: [
      "Use `isDateDisabled` to block unavailable dates (weekends, past dates, etc.) rather than hiding them.",
      "Control `value` (and `month`, if you need to drive navigation) when the selected date lives in form state.",
    ],
    dont: [
      "Don't use DatePicker for a date range — it's single-date selection only; a range picker is a candidate for a future, separate component.",
      "Don't expect the calendar grid to shrink on narrow viewports — its day cells are fixed-size touch targets by design. If it sits inside a narrow container (e.g. a Drawer on a small viewport), give that container `overflow-x: auto` rather than relying on DatePicker to compress (RESPONSIVE.md §1, known exception).",
    ],
  },
};
