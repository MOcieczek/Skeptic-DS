# Visual references

**Check here before composing any new screen or pattern.** These are real,
verified examples — a closer, more reliable starting point than deriving a
composition from `COMPOSITION.md`'s prose alone, even when a section there
already describes what you need in words. Browse the list below for the
organism you're building (or something close to it); if one exists, start
from its spec/script instead of writing the composition from scratch. Only
fall back to `COMPOSITION.md`'s prose rules when nothing here covers the
pattern.

Nine screens built from real, live `@skeptic-ds/ui` components — the successor
to this repo's old `visual-references/` folder of screenshots (removed; see
`COMPOSITION.md`'s Sources note). Where that folder showed another product's
UI as a layout reference, this one shows *this system's own components*,
assembled per `COMPOSITION.md`'s rules, as worked examples for any session
building a product on this DS.

Content is invented throughout: business **Skeptic**; people **Tomasz
Keaton, Aiko Devereux, Priya Nakamura**; customers **Brightwell Ltd, Harbor &
Finch, Lumen Works**. Every person/customer `Thumbnail` and plain category
`Badge` tag uses a deterministic, pseudo-random colour (COMPOSITION.md §13);
every fixed-width container (Modal/Drawer/Popover popups, the page header)
follows the fit-and-truncate rules in COMPOSITION.md §14. The one exception:
"yourself" (Tomasz Keaton, the signed-in owner) and "your own company"
(Skeptic) use the DS's real demo images via `Thumbnail.Image`, not a colour
fallback — see "Viewing them" for what a canvas needs to serve them.

## What's here

- `specs/*.json` — one file per screen, in the [Design Canvas](../../design-canvas)
  spec format (`docs/authoring-specs.md` in that repo). Each is a plain
  description of a component tree (which component, what props, what text) —
  not a screenshot, not product code. Covers:
  - `reference-dashboard` — the app shell + Header, a flat card grid, two Lists (§4–6)
  - `reference-modal` — a Share Modal (§7)
  - `reference-popover` — a tabs + nested file-list Popover (§8)
  - `reference-drawer-edge` — the Settings panel, `Drawer variant="edge"` (§9/§11), rebuilt
    against Figma node `166:46735` (Members tab: invite-by-email, a team list, and a
    radio/checkbox access-control section)
  - `reference-drawer-floating` — the "Template insights" panel, `Drawer variant="floating"`
    (§9), rebuilt against Figma node `103:64248`: KPI cards, an explicit "no chart component
    yet" placeholder, a plan-breakdown table with Tabs-as-filter and a status `Icon` per row,
    an `Export` button, a phase-duration table, two "Early momentum" stat cards using Badge
    tag-color pills, and a "Speeding up phases" comparison table with Badge change-pills
  - `reference-settings` — a dedicated Settings page shell, two-column nav + content (§11)
  - `reference-content` — a task-detail content page: metadata row, a `cover_image()`
    content-image block, upload grid, video block, footer nav (§10)
  - `reference-modal-checklist` — a fuller plan-overview Modal with a two-level,
    phase/task checklist and a left-aligned action toolbar (§7)
  - `reference-status-list` — a minimal status-coded list (`helpers.status_tile()`),
    demonstrating the fixed colour-per-state convention (§13a) side by side with
    `reference-dashboard`'s pseudo-random entity-identity colour (§13) — check this
    before inventing a status-colored `Thumbnail` tile from §13a's prose alone
- `scripts/` — the Python generators that built them (`helpers.py`'s builders, plus
  `reference-screens.py`, `reference-screens-2.py`, and `reference-screens-3.py`, which
  rebuilds the edge Drawer and floating Drawer against the real Figma frames above, and
  the standalone `reference-status-list.py`).
  Regenerate or extend from these rather than hand-editing the JSON.

## Viewing them

These render in the Design Canvas app (`/Users/monika/design-canvas`), reading
this DS checkout live. Point a canvas at this folder's specs:

```bash
CANVAS_SPECS=/Users/monika/skeptic-ds/visual-references/specs PORT=5174 npm run dev --prefix /Users/monika/design-canvas
```

or use the `design-canvas-skeptic-ds` entry in `~/.claude/launch.json`, then open
`/canvas`. (The canvas's own working copy of these specs — used while iterating —
lives at `~/canvas-screens/skeptic-ds/`; this folder is the committed, permanent copy.)

Two specs reference real demo images — `apps/sandbox/public/demo/skeptic-icon.png`
(the Skeptic logo) and `apps/sandbox/public/demo/avatar.webp` (Tomasz Keaton's
photo), via `/demo/skeptic-icon.png` and `/demo/avatar.webp` paths (see
`SKEPTIC_LOGO`/`TOMASZ_AVATAR` in `scripts/helpers.py`). A Vite dev server only
serves its own `public/` folder, so a canvas instance needs its own copy of
these two files at `<canvas repo>/public/demo/` — copy them from this repo's
`apps/sandbox/public/demo/` (the canonical source) the first time you point a
canvas at these specs, otherwise the images 404 and the colour fallback shows
instead.

## Regenerating

```bash
cd /Users/monika/skeptic-ds/visual-references
python3 scripts/reference-screens.py      # Dashboard, Modal (Share), Popover
python3 scripts/reference-screens-2.py    # Settings, Content, Modal (checklist) — first pass
python3 scripts/reference-screens-3.py    # Drawer edge/floating — rebuilt against Figma, overwrites script 2's versions
python3 scripts/reference-status-list.py  # Status list
```

All write via `helpers.write_spec`, which needs `CANVAS_SPECS` set to
this folder's `specs/` directory:

```bash
CANVAS_SPECS=/Users/monika/skeptic-ds/visual-references/specs python3 scripts/reference-screens.py
CANVAS_SPECS=/Users/monika/skeptic-ds/visual-references/specs python3 scripts/reference-screens-2.py
CANVAS_SPECS=/Users/monika/skeptic-ds/visual-references/specs python3 scripts/reference-screens-3.py
CANVAS_SPECS=/Users/monika/skeptic-ds/visual-references/specs python3 scripts/reference-status-list.py
```
