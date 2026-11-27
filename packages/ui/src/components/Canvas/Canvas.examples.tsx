import type { ReactNode } from "react";
import { Canvas } from "./Canvas.js";
import { Heading } from "../Heading/Heading.js";
import { Text } from "../Text/Text.js";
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

export function Default() {
  return (
    <PageShell>
      <Canvas>
        <Heading level={2} size={3}>
          Recent plans
        </Heading>
        <Text variant="muted" size="sm">
          Your onboarding plans will appear here.
        </Text>
      </Canvas>
    </PageShell>
  );
}

export function AlignStart() {
  return (
    <PageShell>
      <Canvas align="start">
        <Heading level={2} size={3}>
          Recent plans
        </Heading>
        <Text variant="muted" size="sm">
          Left-aligned content column.
        </Text>
      </Canvas>
    </PageShell>
  );
}

/** attach="both" — flush top and bottom, no footer below; bottom corners go square. */
export function AttachBoth() {
  return (
    <PageShell>
      <Canvas attach="both">
        <Heading level={2} size={3}>
          Recent plans
        </Heading>
        <Text variant="muted" size="sm">
          Flush — and square — at the bottom too.
        </Text>
      </Canvas>
    </PageShell>
  );
}

/** attach="none" — inset on every edge, floating in the middle of the page. */
export function Floating() {
  return (
    <PageShell>
      <Canvas attach="none">
        <Heading level={2} size={3}>
          Recent plans
        </Heading>
        <Text variant="muted" size="sm">
          Inset on every edge, not docked to anything.
        </Text>
      </Canvas>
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
      <Canvas>
        <Heading level={2} size={3}>
          Recent plans
        </Heading>
        <Text variant="muted" size="sm">
          Your onboarding plans will appear here.
        </Text>
      </Canvas>
    </PageShell>
  );
}
