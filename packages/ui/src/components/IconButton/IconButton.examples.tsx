import { IconButton } from "./IconButton.js";

function CloseGlyph() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

export function Variants() {
  return (
    <>
      <IconButton label="Close" variant="default">
        <CloseGlyph />
      </IconButton>
      <IconButton label="Close" variant="secondary">
        <CloseGlyph />
      </IconButton>
      <IconButton label="Close" variant="outline">
        <CloseGlyph />
      </IconButton>
      <IconButton label="Close" variant="ghost">
        <CloseGlyph />
      </IconButton>
      <IconButton label="Close" variant="destructive">
        <CloseGlyph />
      </IconButton>
    </>
  );
}

export function Sizes() {
  return (
    <>
      <IconButton label="Close" size="sm">
        <CloseGlyph />
      </IconButton>
      <IconButton label="Close" size="md">
        <CloseGlyph />
      </IconButton>
      <IconButton label="Close" size="lg">
        <CloseGlyph />
      </IconButton>
    </>
  );
}

export function Disabled() {
  return (
    <IconButton label="Close" disabled>
      <CloseGlyph />
    </IconButton>
  );
}
