import { MoreVert, PlaySolid } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { Icon } from "../Icon/Icon.js";
import { Text } from "../Text/Text.js";
import { Thumbnail } from "../Thumbnail/Thumbnail.js";
import { ListItem } from "./ListItem.js";

/** `forceHover` only exists for the `Hover` example below — ListItem has no
 * such prop; the real trigger is `:hover`/`:focus-within` on the row. */
function PlanRow({ forceHover }: { forceHover?: boolean }) {
  return (
    <ListItem.Root style={forceHover ? { backgroundColor: "var(--sk-color-bg-subtle)" } : undefined}>
      <Thumbnail.Root shape="square" color="blue" aria-label="Passport Ltd">
        <Thumbnail.Fallback>P</Thumbnail.Fallback>
      </Thumbnail.Root>
      <ListItem.Content>
        <ListItem.Title>Onboarding plan for Passport Ltd</ListItem.Title>
        <ListItem.Subtitle>
          <Icon size="sm" style={{ color: "var(--sk-color-fg)" }}>
            <PlaySolid />
          </Icon>
          <Text size="md" variant="muted">
            Active
          </Text>
        </ListItem.Subtitle>
      </ListItem.Content>
      <ListItem.Actions style={forceHover ? { opacity: 1, pointerEvents: "auto" } : undefined}>
        <Button variant="ghost" size="sm">
          Open in Hubspot
        </Button>
        <Button icon label="More actions" variant="ghost" size="sm">
          <Icon size="sm">
            <MoreVert />
          </Icon>
        </Button>
      </ListItem.Actions>
    </ListItem.Root>
  );
}

/** At rest the row is text-only — hover it (or tab to an action inside it)
 * to reveal "Open in Hubspot" and the overflow menu. */
export function Default() {
  return (
    <div style={{ width: 420 }}>
      <PlanRow />
    </div>
  );
}

/** The same row with its hover state forced on, for a docs screenshot that
 * can't itself hover the mouse. */
export function Hover() {
  return (
    <div style={{ width: 420 }}>
      <PlanRow forceHover />
    </div>
  );
}

/** More than one small grey fact on the same line — ListItem.Details joins
 * them with a muted middle dot automatically. */
export function MultipleDetails() {
  return (
    <div style={{ width: 420 }}>
      <ListItem.Root>
        <Thumbnail.Root shape="square" color="purple" aria-label="Acme Corp">
          <Thumbnail.Fallback>A</Thumbnail.Fallback>
        </Thumbnail.Root>
        <ListItem.Content>
          <ListItem.Title>Brief title</ListItem.Title>
          <ListItem.Subtitle>
            <ListItem.Details>
              <Text size="md" variant="muted">
                Acme Corp
              </Text>
              <Text size="md" variant="muted">
                2 hours ago
              </Text>
            </ListItem.Details>
          </ListItem.Subtitle>
        </ListItem.Content>
      </ListItem.Root>
    </div>
  );
}

/** The same multi-fact details line, rendered above the title instead of
 * below it — just ListItem.Subtitle before ListItem.Title inside
 * ListItem.Content, no other change. */
export function DetailsAboveTitle() {
  return (
    <div style={{ width: 420 }}>
      <ListItem.Root>
        <Thumbnail.Root shape="square" color="purple" aria-label="Acme Corp">
          <Thumbnail.Fallback>A</Thumbnail.Fallback>
        </Thumbnail.Root>
        <ListItem.Content>
          <ListItem.Subtitle>
            <ListItem.Details>
              <Text size="md" variant="muted">
                Acme Corp
              </Text>
              <Text size="md" variant="muted">
                2 hours ago
              </Text>
            </ListItem.Details>
          </ListItem.Subtitle>
          <ListItem.Title>Brief title</ListItem.Title>
        </ListItem.Content>
      </ListItem.Root>
    </div>
  );
}

/** Persistent trailing content — here, two reference thumbnails — that stays
 * visible at rest, unlike the hover-only ListItem.Actions. No leading
 * Thumbnail on this row; that part is always optional. */
export function TrailingContent() {
  return (
    <div style={{ width: 420 }}>
      <ListItem.Root>
        <ListItem.Content>
          <ListItem.Title>A hiring post</ListItem.Title>
          <ListItem.Subtitle>
            <Text size="md" variant="muted">
              Approved
            </Text>
          </ListItem.Subtitle>
        </ListItem.Content>
        <ListItem.Trailing>
          <Thumbnail.Root shape="square" color="teal" aria-label="Brand A">
            <Thumbnail.Fallback>A</Thumbnail.Fallback>
          </Thumbnail.Root>
          <Thumbnail.Root shape="square" color="blue" aria-label="Brand B">
            <Thumbnail.Fallback>B</Thumbnail.Fallback>
          </Thumbnail.Root>
        </ListItem.Trailing>
      </ListItem.Root>
    </div>
  );
}

/** Rows stack directly against each other with no gap — a row's own block
 * padding is the only vertical rhythm (COMPOSITION.md §6). */
export function StackedRows() {
  return (
    <div style={{ width: 420, display: "flex", flexDirection: "column" }}>
      <ListItem.Root>
        <Thumbnail.Root shape="square" color="blue" aria-label="Passport Ltd">
          <Thumbnail.Fallback>P</Thumbnail.Fallback>
        </Thumbnail.Root>
        <ListItem.Content>
          <ListItem.Title>Onboarding plan for Passport Ltd</ListItem.Title>
          <ListItem.Subtitle>
            <Icon size="sm" style={{ color: "var(--sk-color-fg)" }}>
              <PlaySolid />
            </Icon>
            <Text size="md" variant="muted">
              Active
            </Text>
          </ListItem.Subtitle>
        </ListItem.Content>
      </ListItem.Root>
      <ListItem.Root>
        <Thumbnail.Root shape="square" color="teal" aria-label="Harbor & Finch">
          <Thumbnail.Fallback>H</Thumbnail.Fallback>
        </Thumbnail.Root>
        <ListItem.Content>
          <ListItem.Title>Renewal plan for Harbor &amp; Finch</ListItem.Title>
          <ListItem.Subtitle>
            <Text size="md" variant="muted">
              Last used: Yesterday
            </Text>
          </ListItem.Subtitle>
        </ListItem.Content>
      </ListItem.Root>
    </div>
  );
}
