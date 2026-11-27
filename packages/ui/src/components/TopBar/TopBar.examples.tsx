import { Building } from "iconoir-react";
import { TopBar } from "./TopBar.js";
import { Thumbnail } from "../Thumbnail/Thumbnail.js";
import { Avatar } from "../Avatar/Avatar.js";
import { Icon } from "../Icon/Icon.js";
import { Stack } from "../Stack/Stack.js";
import { Heading } from "../Heading/Heading.js";
import { Text } from "../Text/Text.js";
import { Button } from "../Button/Button.js";
import { Separator } from "../Separator.js";
import { Search } from "../Search/Search.js";
import { Tabs } from "../Tabs/Tabs.js";

/** The leading cluster shared by every example below — a brand Thumbnail
 * plus a name/subtitle column (COMPOSITION.md §4). */
function Leading() {
  return (
    <TopBar.Leading>
      <Thumbnail.Root color="blue" aria-label="Skeptic">
        <Thumbnail.Fallback>
          <Icon size="md">
            <Building />
          </Icon>
        </Thumbnail.Fallback>
      </Thumbnail.Root>
      <Stack gap="0">
        <Text weight="medium">Skeptic</Text>
        <Text variant="muted" size="sm">
          Onboarding
        </Text>
      </Stack>
    </TopBar.Leading>
  );
}

/** Dashboard/Settings variant — `Search` in the center, a single profile
 * `Avatar.Root` trailing. */
export function Default() {
  return (
    <TopBar.Root>
      <Leading />
      <TopBar.Center>
        <Search label="Search plans, customers, templates" placeholder="Search plans, customers, templates" style={{ width: 672, maxWidth: "100%" }} />
      </TopBar.Center>
      <TopBar.Trailing>
        <Avatar.Root size="md" aria-label="Tomasz Keaton">
          <Avatar.Fallback>TK</Avatar.Fallback>
        </Avatar.Root>
      </TopBar.Trailing>
    </TopBar.Root>
  );
}

/** The other trailing-cluster variant — secondary Buttons, a divider, then
 * a final primary Button. */
export function WithActionButtons() {
  return (
    <TopBar.Root>
      <Leading />
      <TopBar.Center>
        <Search label="Search plans, customers, templates" placeholder="Search plans, customers, templates" style={{ width: 672, maxWidth: "100%" }} />
      </TopBar.Center>
      <TopBar.Trailing>
        <Button variant="outline">Import</Button>
        <Button variant="outline">Export</Button>
        <Separator orientation="vertical" />
        <Button variant="default">New plan</Button>
      </TopBar.Trailing>
    </TopBar.Root>
  );
}

/** The Header-organism variant — a segmented Tabs-like control in the
 * center instead of Search. Skeptic DS doesn't yet have the dedicated
 * pill-track style COMPOSITION.md §4 calls for here (no token exists for
 * it), so this stands in with the existing underline `Tabs` to show the
 * slot accepts it too. */
export function WithTabsCenter() {
  return (
    <TopBar.Root>
      <Leading />
      <TopBar.Center>
        <Tabs.Root defaultValue="overview">
          <Tabs.List>
            <Tabs.Tab value="overview">Overview</Tabs.Tab>
            <Tabs.Tab value="projects">Projects</Tabs.Tab>
            <Tabs.Tab value="account">Account</Tabs.Tab>
          </Tabs.List>
        </Tabs.Root>
      </TopBar.Center>
      <TopBar.Trailing>
        <Avatar.Root size="md" aria-label="Tomasz Keaton">
          <Avatar.Fallback>TK</Avatar.Fallback>
        </Avatar.Root>
      </TopBar.Trailing>
    </TopBar.Root>
  );
}
