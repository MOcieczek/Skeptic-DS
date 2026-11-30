import { ImagePlaceholder } from "./ImagePlaceholder.js";
import { Stack } from "../Stack/Stack.js";

// A self-contained sample image — these examples must render standalone, with
// no dependency on an app's own /public assets.
const SAMPLE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='640' height='400'%3E%3Crect width='640' height='400' fill='%23a1a1aa'/%3E%3Ccircle cx='320' cy='200' r='90' fill='%23e9e9ec'/%3E%3C/svg%3E";

/** No src yet — the empty state. */
export function Default() {
  return (
    <Stack style={{ width: 280, height: 160 }}>
      <ImagePlaceholder />
    </Stack>
  );
}

/** With a src it shows the image, filling the same box. */
export function WithImage() {
  return (
    <Stack style={{ width: 280, height: 160 }}>
      <ImagePlaceholder src={SAMPLE} alt="A sample cover photo" />
    </Stack>
  );
}

/** A src that fails to load falls back to the empty state on its own. */
export function BrokenImage() {
  return (
    <Stack style={{ width: 280, height: 160 }}>
      <ImagePlaceholder src="/does-not-exist.png" alt="A missing cover photo" />
    </Stack>
  );
}

export function Fit() {
  return (
    <Stack direction="row" gap="6">
      <Stack style={{ width: 160, height: 160 }}>
        <ImagePlaceholder src={SAMPLE} alt="Cropped to fill, cover" fit="cover" />
      </Stack>
      <Stack style={{ width: 160, height: 160 }}>
        <ImagePlaceholder src={SAMPLE} alt="Letterboxed, contain" fit="contain" />
      </Stack>
    </Stack>
  );
}

/** The empty-state icon scales continuously with the box — no fixed steps. */
export function Sizes() {
  return (
    <Stack direction="row" gap="6" align="end">
      <Stack style={{ width: 96, height: 96 }}>
        <ImagePlaceholder />
      </Stack>
      <Stack style={{ width: 160, height: 160 }}>
        <ImagePlaceholder />
      </Stack>
      <Stack style={{ width: 280, height: 220 }}>
        <ImagePlaceholder />
      </Stack>
    </Stack>
  );
}

export function Radii() {
  return (
    <Stack direction="row" gap="6">
      <Stack style={{ width: 160, height: 120 }}>
        <ImagePlaceholder radius="none" />
      </Stack>
      <Stack style={{ width: 160, height: 120 }}>
        <ImagePlaceholder src={SAMPLE} alt="radius xl" radius="xl" />
      </Stack>
      <Stack style={{ width: 160, height: 120 }}>
        <ImagePlaceholder src={SAMPLE} alt="radius full" radius="full" />
      </Stack>
    </Stack>
  );
}
