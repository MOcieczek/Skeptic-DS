import { Building } from "iconoir-react";
import { Thumbnail } from "./Thumbnail.js";
import type { ThumbnailColor } from "./Thumbnail.js";

// A tiny inline data URI so the image loads deterministically with no network
// access — a two-tone pattern (not a flat swatch) so a loaded photo reads as
// an actual picture rather than a blank color block.
const LOGO =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRkZDQzAwIi8+PGNpcmNsZSBjeD0iMjgiIGN5PSIxMiIgcj0iMTAiIGZpbGw9IiNGRjk5MDAiLz48L3N2Zz4=";

// Demonstrates the size scale against the fallback icon — no Image here, so
// the icon itself stays visible at every size rather than being hidden by a
// successfully-loaded photo (Base UI Avatar shows Image over Fallback once
// it loads, same as a real client with no logo yet would look).
export function Sizes() {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 16 }}>
      <Thumbnail.Root size="sm" aria-label="Skeptic">
        <Thumbnail.Fallback>
          <Building />
        </Thumbnail.Fallback>
      </Thumbnail.Root>
      <Thumbnail.Root size="md" aria-label="Skeptic">
        <Thumbnail.Fallback>
          <Building />
        </Thumbnail.Fallback>
      </Thumbnail.Root>
      <Thumbnail.Root size="lg" aria-label="Skeptic">
        <Thumbnail.Fallback>
          <Building />
        </Thumbnail.Fallback>
      </Thumbnail.Root>
      <Thumbnail.Root size="xl" aria-label="Skeptic">
        <Thumbnail.Fallback>
          <Building />
        </Thumbnail.Fallback>
      </Thumbnail.Root>
    </div>
  );
}

export function CircleShape() {
  return (
    <Thumbnail.Root shape="circle" aria-label="Priya Nakamura">
      <Thumbnail.Image src={LOGO} alt="Priya Nakamura" />
      <Thumbnail.Fallback>PN</Thumbnail.Fallback>
    </Thumbnail.Root>
  );
}

export function FallbackIcon() {
  return (
    <Thumbnail.Root aria-label="Skeptic">
      <Thumbnail.Fallback>
        <Building />
      </Thumbnail.Fallback>
    </Thumbnail.Root>
  );
}

export function FallbackInitials() {
  return (
    <Thumbnail.Root shape="circle" aria-label="Priya Nakamura">
      <Thumbnail.Fallback>PN</Thumbnail.Fallback>
    </Thumbnail.Root>
  );
}

export function Colors() {
  const people: Array<{ name: string; initials: string; color: ThumbnailColor }> = [
    { name: "Priya Nakamura", initials: "PN", color: "purple" },
    { name: "Aiko Devereux", initials: "AD", color: "teal" },
    { name: "Tomasz Keaton", initials: "TK", color: "orange" },
    { name: "Harbor & Finch", initials: "H", color: "pink" },
  ];
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 16 }}>
      {people.map(({ name, initials, color }) => (
        <Thumbnail.Root key={name} shape="circle" color={color} aria-label={name}>
          <Thumbnail.Fallback>{initials}</Thumbnail.Fallback>
        </Thumbnail.Root>
      ))}
    </div>
  );
}
