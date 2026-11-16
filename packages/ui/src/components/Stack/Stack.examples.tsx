import { Stack } from "./Stack.js";

function Box({ label }: { label: string }) {
  return <div style={{ padding: 8, border: "1px solid currentColor" }}>{label}</div>;
}

export function Column() {
  return (
    <Stack direction="column" gap="4">
      <Box label="One" />
      <Box label="Two" />
      <Box label="Three" />
    </Stack>
  );
}

export function Row() {
  return (
    <Stack direction="row" gap="2" align="center">
      <Box label="One" />
      <Box label="Two" />
      <Box label="Three" />
    </Stack>
  );
}

export function JustifiedAndWrapped() {
  return (
    <Stack direction="row" gap="4" justify="between" wrap>
      <Box label="One" />
      <Box label="Two" />
      <Box label="Three" />
    </Stack>
  );
}
