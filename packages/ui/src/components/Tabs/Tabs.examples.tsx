import { Tabs } from "./Tabs.js";

export function Default() {
  return (
    <Tabs.Root defaultValue="overview">
      <Tabs.List>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="projects">Projects</Tabs.Tab>
        <Tabs.Tab value="account">Account</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">Workspace stats and activity.</Tabs.Panel>
      <Tabs.Panel value="projects">Milestones and deadlines.</Tabs.Panel>
      <Tabs.Panel value="account">Profile and preferences.</Tabs.Panel>
    </Tabs.Root>
  );
}

export function WithDisabledTab() {
  return (
    <Tabs.Root defaultValue="overview">
      <Tabs.List>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="projects" disabled>
          Projects
        </Tabs.Tab>
        <Tabs.Tab value="account">Account</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">Workspace stats and activity.</Tabs.Panel>
      <Tabs.Panel value="projects">Milestones and deadlines.</Tabs.Panel>
      <Tabs.Panel value="account">Profile and preferences.</Tabs.Panel>
    </Tabs.Root>
  );
}
