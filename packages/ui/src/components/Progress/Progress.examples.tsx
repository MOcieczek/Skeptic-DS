import * as React from "react";
import { Progress } from "./Progress.js";

export function Circular() {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Progress.Root variant="circular" value={48} aria-label="Upload progress" />
    </div>
  );
}

export function CircularSizes() {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Progress.Root variant="circular" size="sm" value={75} aria-label="Upload progress" />
      <Progress.Root variant="circular" size="md" value={75} aria-label="Upload progress" />
      <Progress.Root variant="circular" size="lg" value={75} aria-label="Upload progress" />
      <Progress.Root variant="circular" size="xl" value={75} aria-label="Upload progress" />
    </div>
  );
}

export function CircularIndeterminate() {
  return <Progress.Root variant="circular" value={null} aria-label="Loading" />;
}

export function Linear() {
  return (
    <Progress.Root value={64} aria-label="Export progress" style={{ width: 240 }}>
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}

export function LinearWithLabel() {
  return (
    <Progress.Root value={64} style={{ width: 240 }}>
      <Progress.Label>Export data</Progress.Label>
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}

export function LinearIndeterminate() {
  return (
    <Progress.Root value={null} aria-label="Loading" style={{ width: 240 }}>
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}
