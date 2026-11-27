import type { ReactNode } from "react";
import { Canvas } from "./Canvas.js";
import { Stack } from "../Stack/Stack.js";
import { TopBar } from "../TopBar/TopBar.js";
import { Thumbnail } from "../Thumbnail/Thumbnail.js";
import { Avatar } from "../Avatar/Avatar.js";
import { Search } from "../Search/Search.js";

/** A fixed-height page-shell wrapper (its own bg-subtle background) so the
 * canvas's inset/rounding reads against something — not part of Canvas
 * itself, same as every other example's standalone sizing wrapper. */
function PageShell({ children }: { children: ReactNode }) {
  return (
    <Stack
      gap="0"
      style={{ width: 800, height: 420, background: "var(--sk-color-bg-subtle)", boxSizing: "border-box" }}
    >
      {children}
    </Stack>
  );
}

/** attach="bottom" (the default) — flush top and bottom; only the top
 * corners are rounded. */
export function Default() {
  return (
    <PageShell>
      <Canvas />
    </PageShell>
  );
}

export function AlignStart() {
  return (
    <PageShell>
      <Canvas align="start" />
    </PageShell>
  );
}

/** attach="none" — inset on every edge, floating in the middle of the page,
 * all four corners rounded. */
export function Floating() {
  return (
    <PageShell>
      <Canvas attach="none" />
    </PageShell>
  );
}

/** The full page shell — TopBar above, Canvas below — matching
 * COMPOSITION.md §1's "fixed header + content canvas filling the rest". */
export function WithTopBar() {
  return (
    <PageShell>
      <TopBar.Root>
        <TopBar.Leading>
          <Thumbnail.Root color="blue" aria-label="Skeptic">
            <Thumbnail.Fallback>Sk</Thumbnail.Fallback>
          </Thumbnail.Root>
        </TopBar.Leading>
        <TopBar.Center>
          <Search label="Search" placeholder="Search" style={{ width: 200 }} />
        </TopBar.Center>
        <TopBar.Trailing>
          <Avatar.Root size="md" aria-label="Tomasz Keaton">
            <Avatar.Fallback>TK</Avatar.Fallback>
          </Avatar.Root>
        </TopBar.Trailing>
      </TopBar.Root>
      <Canvas />
    </PageShell>
  );
}
