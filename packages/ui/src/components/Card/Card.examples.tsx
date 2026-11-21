import * as React from "react";
import { Archive } from "iconoir-react";
import { Card } from "./Card.js";
import { Stack } from "../Stack/Stack.js";
import { Icon } from "../Icon/Icon.js";
import { Heading } from "../Heading/Heading.js";
import { Text } from "../Text/Text.js";

export function Default() {
  return (
    <Card style={{ width: 280 }}>
      <Stack
        direction="row"
        align="center"
        justify="center"
        style={{
          width: 40,
          height: 40,
          borderRadius: "var(--sk-radius-full)",
          background: "var(--sk-color-accent)",
          flexShrink: 0,
        }}
      >
        <Icon size="lg">
          <Archive />
        </Icon>
      </Stack>
      <Stack gap="1">
        <Heading level={3} size={4}>
          Knowledge base
        </Heading>
        <Text variant="muted" size="sm">
          Guides and playbooks your team has written.
        </Text>
      </Stack>
    </Card>
  );
}

export function Radii() {
  return (
    <Stack direction="row" gap="6">
      <Card radius="xxl" style={{ width: 160 }}>
        <Text weight="medium">radius=&quot;xxl&quot;</Text>
        <Text variant="muted" size="sm">
          On the page canvas
        </Text>
      </Card>
      <Card radius="xl" style={{ width: 160 }}>
        <Text weight="medium">radius=&quot;xl&quot;</Text>
        <Text variant="muted" size="sm">
          Nested in a panel
        </Text>
      </Card>
    </Stack>
  );
}
