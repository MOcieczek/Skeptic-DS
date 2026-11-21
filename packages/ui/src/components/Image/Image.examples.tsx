import * as React from "react";
import { Image } from "./Image.js";

// A self-contained placeholder — these examples must render standalone, with
// no dependency on an app's own /public assets.
const PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='400'%3E%3Crect width='640' height='400' fill='%23a1a1aa'/%3E%3Ccircle cx='320' cy='200' r='90' fill='%23e9e9ec'/%3E%3C/svg%3E";

export function Default() {
  return (
    <div style={{ width: 320, height: 200 }}>
      <Image src={PLACEHOLDER} alt="A placeholder cover photo" />
    </div>
  );
}

export function Fit() {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <div style={{ width: 160, height: 160, background: "var(--sk-color-accent)" }}>
        <Image src={PLACEHOLDER} alt="Cropped to fill, cover" fit="cover" />
      </div>
      <div style={{ width: 160, height: 160, background: "var(--sk-color-accent)" }}>
        <Image src={PLACEHOLDER} alt="Letterboxed, contain" fit="contain" />
      </div>
    </div>
  );
}

export function Radii() {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <div style={{ width: 96, height: 96 }}>
        <Image src={PLACEHOLDER} alt="radius none" radius="none" />
      </div>
      <div style={{ width: 96, height: 96 }}>
        <Image src={PLACEHOLDER} alt="radius xl" radius="xl" />
      </div>
      <div style={{ width: 96, height: 96 }}>
        <Image src={PLACEHOLDER} alt="radius full" radius="full" />
      </div>
    </div>
  );
}
