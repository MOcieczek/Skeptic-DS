import { Building } from "iconoir-react";
import { Thumbnail } from "./Thumbnail.js";

// A tiny inline data URI so the image loads deterministically with no network access.
const LOGO =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjRkZDQzAwIi8+PC9zdmc+";

export function Sizes() {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 16 }}>
      <Thumbnail.Root size="sm" aria-label="OpenPurpose">
        <Thumbnail.Image src={LOGO} alt="OpenPurpose" />
        <Thumbnail.Fallback>
          <Building />
        </Thumbnail.Fallback>
      </Thumbnail.Root>
      <Thumbnail.Root size="md" aria-label="OpenPurpose">
        <Thumbnail.Image src={LOGO} alt="OpenPurpose" />
        <Thumbnail.Fallback>
          <Building />
        </Thumbnail.Fallback>
      </Thumbnail.Root>
      <Thumbnail.Root size="lg" aria-label="OpenPurpose">
        <Thumbnail.Image src={LOGO} alt="OpenPurpose" />
        <Thumbnail.Fallback>
          <Building />
        </Thumbnail.Fallback>
      </Thumbnail.Root>
      <Thumbnail.Root size="xl" aria-label="OpenPurpose">
        <Thumbnail.Image src={LOGO} alt="OpenPurpose" />
        <Thumbnail.Fallback>
          <Building />
        </Thumbnail.Fallback>
      </Thumbnail.Root>
    </div>
  );
}

export function CircleShape() {
  return (
    <Thumbnail.Root shape="circle" aria-label="Jordan Lee">
      <Thumbnail.Image src={LOGO} alt="Jordan Lee" />
      <Thumbnail.Fallback>JL</Thumbnail.Fallback>
    </Thumbnail.Root>
  );
}

export function FallbackIcon() {
  return (
    <Thumbnail.Root aria-label="OpenPurpose">
      <Thumbnail.Fallback>
        <Building />
      </Thumbnail.Fallback>
    </Thumbnail.Root>
  );
}

export function FallbackInitials() {
  return (
    <Thumbnail.Root shape="circle" aria-label="Jordan Lee">
      <Thumbnail.Fallback>JL</Thumbnail.Fallback>
    </Thumbnail.Root>
  );
}
