# Changelog

All notable changes to this project are documented here. Format follows
[Conventional Commits](https://www.conventionalcommits.org/).

## [Unreleased]

### feat!: Phase 1 — monorepo restructure, token pipeline, light/dark

- Converted to a pnpm workspace: `packages/tokens` (`@skeptic-ds/tokens`),
  `packages/ui` (`@skeptic-ds/ui`), `apps/sandbox`.
- Tokens are now DTCG JSON (`packages/tokens/src/core`, `src/brand`,
  `semantic/`), built with Style Dictionary to CSS custom properties
  (`pnpm tokens:build` / `tokens:watch`) and a token manifest
  (`build/tokens.json`) with tier/type/alias/resolved-value/ownership per
  the `CONTRACT.md` draft.
- Added light/dark mode: `[data-theme="light"|"dark"]`, defaulting to
  `prefers-color-scheme`, with `color-scheme` set to match.
- Added a z-index scale, split motion into duration + easing tokens, added
  a reduced-motion rule, and named semantic typography styles
  (body/body-sm/label/heading-1..4/code).
- Removed `NavItem` from the system per the audit (product-specific, not
  Base UI-backed).
- Added `CONTRACT.md` (public API for Brand Canvas) and a fuller
  `CLAUDE.md` operating manual.
- Component CSS is still one interim file
  (`packages/ui/src/styles/components.css`) pending the Phase 2 split into
  per-component CSS Modules.

### chore!: rename scape-ds to Skeptic DS

- Package renamed `scape-ds` → `skeptic-ds`.
- Repo folder renamed to `skeptic-ds` (git remote left as-is; rename on GitHub separately if desired).
- CSS custom properties now carry the `--sk-` prefix (previously unprefixed, e.g. `--color-fg` → `--sk-color-fg`).
- Docs, config and lockfile updated to match. No component behavior, props, or visual output changed.
