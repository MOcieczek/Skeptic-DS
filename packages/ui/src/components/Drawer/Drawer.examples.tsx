import { Xmark } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { Stack } from "../Stack/Stack.js";
import { Tabs } from "../Tabs/Tabs.js";
import { Text } from "../Text/Text.js";
import { TextField } from "../TextField/TextField.js";
import { Drawer } from "./Drawer.js";

export function Standalone() {
  return (
    <Drawer.Root defaultOpen>
      <Drawer.Trigger render={<Button>Open plan settings</Button>} />
      <Drawer.Portal>
        <Drawer.Backdrop />
        <Drawer.Popup aria-labelledby="plan-settings-title">
          <Stack
            direction="row"
            justify="between"
            align="center"
            style={{
              position: "sticky",
              top: 0,
              zIndex: 1,
              padding: "var(--sk-space-6) var(--sk-space-8)",
              background: "var(--sk-color-surface)",
              borderBottom: "1px solid var(--sk-color-border-subtle)",
            }}
          >
            <Drawer.Title id="plan-settings-title" style={{ padding: 0 }}>
              Plan settings
            </Drawer.Title>
            <Drawer.Close
              render={
                <Button icon label="Close" variant="ghost" size="sm">
                  <Xmark />
                </Button>
              }
            />
          </Stack>

          <Tabs.Root defaultValue="general" style={{ padding: "var(--sk-space-6) var(--sk-space-8) 0" }}>
            <Tabs.List>
              <Tabs.Tab value="general">General</Tabs.Tab>
              <Tabs.Tab value="access">Access</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel value="general">
              <Stack direction="column" gap="6" style={{ paddingTop: "var(--sk-space-6)" }}>
                <TextField label="Plan name" defaultValue="Onboarding for OpenPurpose" />
                <TextField label="Customer" defaultValue="OpenPurpose" />
              </Stack>
            </Tabs.Panel>
            <Tabs.Panel value="access">Who can see and edit this plan.</Tabs.Panel>
          </Tabs.Root>
        </Drawer.Popup>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

export function Floating() {
  return (
    <Drawer.Root defaultOpen modal={false}>
      <Drawer.Trigger render={<Button>Open template insights</Button>} />
      <Drawer.Portal>
        {/* No Drawer.Backdrop — the floating variant is non-blocking. */}
        <Drawer.Popup variant="floating" aria-labelledby="insights-title">
          <Stack
            direction="row"
            justify="between"
            align="center"
            style={{
              position: "sticky",
              top: 0,
              zIndex: 1,
              padding: "var(--sk-space-8) var(--sk-space-8) var(--sk-space-6)",
              background: "var(--sk-color-surface)",
              borderBottom: "1px solid var(--sk-color-border-subtle)",
            }}
          >
            <Drawer.Title id="insights-title" style={{ padding: 0 }}>
              Template insights
            </Drawer.Title>
            <Drawer.Close
              render={
                <Button icon label="Close" variant="ghost" size="sm">
                  <Xmark />
                </Button>
              }
            />
          </Stack>

          <Stack direction="column" gap="6" style={{ padding: "var(--sk-space-6) var(--sk-space-8)" }}>
            <Stack
              direction="row"
              gap="8"
              style={{
                border: "1px solid var(--sk-color-border-subtle)",
                borderRadius: "var(--sk-radius-xl)",
                padding: "var(--sk-space-6)",
              }}
            >
              <Stack direction="column" gap="2">
                <Text variant="muted" size="sm">
                  Plans created
                </Text>
                <Text size="xl" weight="semibold">
                  21
                </Text>
              </Stack>
              <Stack direction="column" gap="2">
                <Text variant="muted" size="sm">
                  Avg. completion
                </Text>
                <Text size="xl" weight="semibold">
                  ~20 days
                </Text>
              </Stack>
            </Stack>

            <Stack
              direction="column"
              gap="4"
              style={{
                border: "1px solid var(--sk-color-border-subtle)",
                borderRadius: "var(--sk-radius-xl)",
                padding: "var(--sk-space-6)",
              }}
            >
              <Text size="md" weight="semibold">
                Phase duration
              </Text>
              <Text variant="muted" size="sm">
                These phases took outliers longer than average to complete.
              </Text>
            </Stack>
          </Stack>
        </Drawer.Popup>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
