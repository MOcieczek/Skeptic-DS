import { Badge } from "./Badge.js";

export function Default() {
  return <Badge>Badge</Badge>;
}

export function Secondary() {
  return <Badge variant="secondary">Secondary</Badge>;
}

export function Outline() {
  return <Badge variant="outline">Outline</Badge>;
}

export function Destructive() {
  return <Badge variant="destructive">Destructive</Badge>;
}

/** The pale --sk-color-label-* tag tint, for a scannable category/filter label. */
export function Tag() {
  return (
    <div style={{ display: "flex", gap: "var(--sk-space-4)" }}>
      <Badge variant="tag" color="blue">
        Design
      </Badge>
      <Badge variant="tag" color="green">
        Shipped
      </Badge>
      <Badge variant="tag" color="gray">
        Archived
      </Badge>
    </div>
  );
}

/** A status dot — the same saturated --sk-color-swatch-* fill as Chip's
 * statusColor, for a fixed state rather than a category label. */
export function Status() {
  return (
    <div style={{ display: "flex", gap: "var(--sk-space-4)" }}>
      <Badge variant="status" color="green">
        Active
      </Badge>
      <Badge variant="status" color="gray">
        Paused
      </Badge>
    </div>
  );
}
