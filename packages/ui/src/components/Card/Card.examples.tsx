import * as React from "react";
import { Archive } from "iconoir-react";
import { Card } from "./Card.js";
import { Stack } from "../Stack/Stack.js";
import { Icon } from "../Icon/Icon.js";
import { Thumbnail } from "../Thumbnail/Thumbnail.js";
import { Heading } from "../Heading/Heading.js";
import { Text } from "../Text/Text.js";

export function Default() {
  return (
    <Card style={{ width: 280 }}>
      {/* An icon tile is never `shape="circle"` — that's reserved for a real
          person avatar (see Thumbnail.meta.ts) — so this stays the default
          `square`, coloured since it's a fallback tile, not a real image. */}
      <Thumbnail.Root color="blue" aria-label="Knowledge base">
        <Thumbnail.Fallback>
          <Icon size="md">
            <Archive />
          </Icon>
        </Thumbnail.Fallback>
      </Thumbnail.Root>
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
