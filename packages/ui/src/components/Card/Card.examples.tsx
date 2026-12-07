import * as React from "react";
import { Archive, Heart, ShareAndroid } from "iconoir-react";
import { Card } from "./Card.js";
import { Stack } from "../Stack/Stack.js";
import { Icon } from "../Icon/Icon.js";
import { ImagePlaceholder } from "../ImagePlaceholder/ImagePlaceholder.js";
import { Thumbnail } from "../Thumbnail/Thumbnail.js";
import { Text } from "../Text/Text.js";
import { Button } from "../Button/Button.js";
import { Badge } from "../Badge/Badge.js";

// A self-contained placeholder — these examples must render standalone, with
// no dependency on an app's own /public assets (same recipe as ImagePlaceholder.s own
// examples).
const COVER_PHOTO =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='560' height='280'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='0'%3E%3Cstop offset='0' stop-color='%23f0a93f'/%3E%3Cstop offset='0.55' stop-color='%23f0a93f'/%3E%3Cstop offset='0.56' stop-color='%23b9dcef'/%3E%3Cstop offset='1' stop-color='%23b9dcef'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='560' height='280' fill='url(%23g)'/%3E%3Cpath d='M0 90 L260 280 L0 280 Z' fill='%23111'/%3E%3C/svg%3E";

export function Default() {
  return (
    <Card.Root style={{ width: 280 }}>
      {/* Thumbnail is always square — a real person's avatar uses Avatar
          instead (see Avatar.meta.ts). Coloured since it's a fallback tile,
          not a real image. */}
      <Thumbnail.Root color="blue" aria-label="Card icon">
        <Thumbnail.Fallback>
          <Icon size="md">
            <Archive />
          </Icon>
        </Thumbnail.Fallback>
      </Thumbnail.Root>
      <Card.Content>
        <Card.Title>Card title</Card.Title>
        <Card.Description>Card description</Card.Description>
      </Card.Content>
    </Card.Root>
  );
}

export function Radii() {
  return (
    <Stack direction="row" gap="6">
      <Card.Root radius="xxl" style={{ width: 160 }}>
        <Text weight="medium">radius=&quot;xxl&quot;</Text>
        <Text variant="muted" size="sm">
          On the page canvas
        </Text>
      </Card.Root>
      <Card.Root radius="xl" style={{ width: 160 }}>
        <Text weight="medium">radius=&quot;xl&quot;</Text>
        <Text variant="muted" size="sm">
          Nested in a panel
        </Text>
      </Card.Root>
    </Stack>
  );
}

/** A large lead image, title, description, meta, then a footer action row
 * — an article/feed card, distinct from the small-icon-tile `Default` card
 * above. `Card.Media` bleeds the image to the card's own edges and rounds
 * only its top corners; everything else is the same `Card.Root` children
 * recipe as `Default`. */
export function Media() {
  return (
    <Card.Root style={{ width: 280 }}>
      <Card.Media style={{ height: 160 }}>
        <ImagePlaceholder src={COVER_PHOTO} alt="" radius="none" />
      </Card.Media>
      <Card.Content>
        <Card.Title>Card title</Card.Title>
        <Card.Description>Card description</Card.Description>
        <Card.Meta>Card meta</Card.Meta>
      </Card.Content>
      <Stack direction="row" align="center" justify="between">
        <Stack direction="row" gap="1">
          <Button variant="ghost" size="sm">
            Button
          </Button>
          <Button variant="ghost" size="sm">
            Button
          </Button>
        </Stack>
        <Stack direction="row" gap="1">
          <Button icon label="Like" variant="ghost" size="sm">
            <Icon size="sm">
              <Heart />
            </Icon>
          </Button>
          <Button icon label="Share" variant="ghost" size="sm">
            <Icon size="sm">
              <ShareAndroid />
            </Icon>
          </Button>
        </Stack>
      </Stack>
    </Card.Root>
  );
}

/** The same media card with a row of tags under the description — the
 * "additional items" slot is just more `Card.Root` children, same as the
 * footer actions above. */
export function MediaWithTags() {
  return (
    <Card.Root style={{ width: 280 }}>
      <Card.Media style={{ height: 160 }}>
        <ImagePlaceholder src={COVER_PHOTO} alt="" radius="none" />
      </Card.Media>
      <Card.Content>
        <Card.Title>Card title</Card.Title>
        <Card.Description>Card description</Card.Description>
        <Card.Meta>Card meta</Card.Meta>
      </Card.Content>
      <Stack direction="row" gap="2" wrap>
        <Badge variant="tag" color="blue">
          Tag
        </Badge>
        <Badge variant="tag" color="green">
          Tag
        </Badge>
        <Badge variant="tag" color="gray">
          Tag
        </Badge>
      </Stack>
    </Card.Root>
  );
}

/** `orientation="horizontal"`: the image runs down the card's left edge
 * (a fixed `width` on `Card.Media`), with the text beside it — a link
 * preview or a compact list-style card. */
export function Horizontal() {
  return (
    <Card.Root orientation="horizontal" radius="xl" style={{ width: 560 }}>
      <Card.Media style={{ width: 152 }}>
        <ImagePlaceholder src={COVER_PHOTO} alt="" radius="none" />
      </Card.Media>
      <Card.Content>
        <Card.Title>Card title</Card.Title>
        <Card.Description>Card description</Card.Description>
        <Card.Meta>Card meta</Card.Meta>
      </Card.Content>
    </Card.Root>
  );
}
