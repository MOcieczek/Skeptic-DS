import * as React from "react";
import { Panel } from "./Panel.js";
import { Stack } from "../Stack/Stack.js";
import { Heading } from "../Heading/Heading.js";
import { Text } from "../Text/Text.js";

export function Default() {
  return (
    <Panel style={{ width: 240 }}>
      <Stack gap="4" style={{ padding: "var(--sk-space-6)" }}>
        <Heading level={3} size={4}>
          Layers
        </Heading>
        <Stack gap="2">
          <Text size="sm">Background</Text>
          <Text size="sm">Header</Text>
          <Text size="sm">Content</Text>
        </Stack>
      </Stack>
    </Panel>
  );
}

// A panel floating over a canvas, inset from its container's edges — the
// same placement a consuming tool is expected to supply (Panel itself has
// no position of its own).
export function OverCanvas() {
  return (
    <div
      style={{
        position: "relative",
        width: 480,
        height: 320,
        background: "var(--sk-color-bg-subtle)",
        borderRadius: "var(--sk-radius-xl)",
      }}
    >
      <Panel
        style={{
          position: "absolute",
          top: "var(--sk-space-6)",
          left: "var(--sk-space-6)",
          bottom: "var(--sk-space-6)",
          width: 200,
        }}
      >
        <Stack gap="4" style={{ padding: "var(--sk-space-6)" }}>
          <Heading level={3} size={4}>
            Components
          </Heading>
          <Text size="sm" variant="muted">
            Drag a component onto the canvas.
          </Text>
        </Stack>
      </Panel>
    </div>
  );
}
