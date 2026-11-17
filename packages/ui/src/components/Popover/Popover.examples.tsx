import { Button } from "../Button/Button.js";
import { Stack } from "../Stack/Stack.js";
import { Text } from "../Text/Text.js";
import { Popover } from "./Popover.js";

const people = [
  { name: "Eugene Olefir", email: "eugene@openpurpose.com" },
  { name: "Farzad Ban", email: "farzad@openpurpose.com" },
];

export function Standalone() {
  return (
    <Popover.Root defaultOpen>
      <Popover.Trigger render={<Button variant="outline">Assign</Button>} />
      <Popover.Portal>
        <Popover.Positioner sideOffset={4}>
          <Popover.Popup aria-label="Assign to">
            <Stack direction="column" gap="0">
              {people.map((person) => (
                <Stack
                  key={person.email}
                  direction="row"
                  gap="3"
                  align="center"
                  style={{ padding: "var(--sk-space-4) var(--sk-space-5)" }}
                >
                  <Text size="sm" weight="medium">
                    {person.name}
                  </Text>
                  <Text size="sm" variant="muted">
                    {person.email}
                  </Text>
                </Stack>
              ))}
            </Stack>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
