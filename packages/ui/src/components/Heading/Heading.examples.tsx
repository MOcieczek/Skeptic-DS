import { Heading } from "./Heading.js";

export function Levels() {
  return (
    <>
      <Heading level={1}>Heading level 1</Heading>
      <Heading level={2}>Heading level 2</Heading>
      <Heading level={3}>Heading level 3</Heading>
      <Heading level={4}>Heading level 4</Heading>
      <Heading level={5}>Heading level 5</Heading>
      <Heading level={6}>Heading level 6</Heading>
    </>
  );
}

export function DecoupledSize() {
  return (
    <Heading level={3} size={1}>
      h3 in the document outline, sized like a level-1 heading
    </Heading>
  );
}
