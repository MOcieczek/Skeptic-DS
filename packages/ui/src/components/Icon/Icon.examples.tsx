import { Icon } from "./Icon.js";

function CheckGlyph() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  );
}

export function Sizes() {
  return (
    <>
      <Icon size="sm">
        <CheckGlyph />
      </Icon>
      <Icon size="md">
        <CheckGlyph />
      </Icon>
      <Icon size="lg">
        <CheckGlyph />
      </Icon>
    </>
  );
}

export function Labeled() {
  return (
    <Icon label="Completed">
      <CheckGlyph />
    </Icon>
  );
}

export function Decorative() {
  return (
    <>
      <Icon>
        <CheckGlyph />
      </Icon>
      <span>Completed</span>
    </>
  );
}
