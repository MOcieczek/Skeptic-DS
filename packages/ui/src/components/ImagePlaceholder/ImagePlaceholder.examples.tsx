import { ImagePlaceholder } from "./ImagePlaceholder.js";
import { Stack } from "../Stack/Stack.js";

export function Default() {
  return (
    <Stack style={{ width: 280, height: 160 }}>
      <ImagePlaceholder />
    </Stack>
  );
}

/** The icon scales continuously with the box — no fixed steps. */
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
        <ImagePlaceholder radius="full" />
      </Stack>
    </Stack>
  );
}
