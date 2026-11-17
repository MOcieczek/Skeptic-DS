import { Xmark } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { Stack } from "../Stack/Stack.js";
import { Tabs } from "../Tabs/Tabs.js";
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
            style={{ padding: "var(--sk-space-6) var(--sk-space-8) 0" }}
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
