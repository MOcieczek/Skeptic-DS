import { Text } from "./Text.js";

export function Variants() {
  return (
    <>
      <Text variant="body">Body text</Text>
      <Text variant="muted">Muted text</Text>
      <Text variant="subtle">Subtle text</Text>
      <Text variant="danger">Danger text</Text>
    </>
  );
}

export function Sizes() {
  return (
    <>
      <Text size="xs">Extra small</Text>
      <Text size="sm">Small</Text>
      <Text size="md">Medium (default)</Text>
      <Text size="lg">Large</Text>
      <Text size="xl">Extra large</Text>
    </>
  );
}

export function Weights() {
  return (
    <>
      <Text weight="normal">Normal weight</Text>
      <Text weight="medium">Medium weight</Text>
      <Text weight="semibold">Semibold weight</Text>
    </>
  );
}

export function AsParagraph() {
  return <Text render={<p />}>Rendered as a paragraph element.</Text>;
}
