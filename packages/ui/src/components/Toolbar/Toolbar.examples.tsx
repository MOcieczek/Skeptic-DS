import { CursorPointer, EditPencil, Square, Text as TextIcon, Xmark } from "iconoir-react";
import { Toolbar } from "./Toolbar.js";
import { Button } from "../Button/Button.js";
import { Separator } from "../Separator.js";

export function Default() {
  return (
    <Toolbar>
      <Button icon label="Select" variant="ghost" size="sm">
        <CursorPointer />
      </Button>
      <Button icon label="Draw" variant="ghost" size="sm">
        <EditPencil />
      </Button>
      <Button icon label="Shape" variant="ghost" size="sm">
        <Square />
      </Button>
      <Button icon label="Text" variant="ghost" size="sm">
        <TextIcon />
      </Button>
      <Separator orientation="vertical" />
      <Button icon label="Close" variant="ghost" size="sm">
        <Xmark />
      </Button>
    </Toolbar>
  );
}

// A toolbar floating over a canvas, positioned by the consumer — Toolbar
// itself has no position of its own, same as Panel.
export function OverCanvas() {
  return (
    <div
      style={{
        position: "relative",
        width: 480,
        height: 240,
        background: "var(--sk-color-bg-subtle)",
        borderRadius: "var(--sk-radius-xl)",
      }}
    >
      <Toolbar
        style={{
          position: "absolute",
          bottom: "var(--sk-space-4)",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      >
        <Button icon label="Select" variant="ghost" size="sm">
          <CursorPointer />
        </Button>
        <Button icon label="Draw" variant="ghost" size="sm">
          <EditPencil />
        </Button>
        <Separator orientation="vertical" />
        <Button icon label="Close" variant="ghost" size="sm">
          <Xmark />
        </Button>
      </Toolbar>
    </div>
  );
}
