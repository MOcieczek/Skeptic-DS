import { useEffect, useState } from "react";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Building,
  Calendar,
  Check,
  InfoCircle,
  MoreVert,
  NavArrowDown,
  PlaySolid,
  User,
  Xmark,
} from "iconoir-react";
import {
  Badge,
  Button,
  Checkbox,
  CheckboxGroup,
  Chip,
  DatePicker,
  Drawer,
  Dropzone,
  Field,
  Form,
  Heading,
  Icon,
  ListItem,
  Modal,
  Popover,
  Radio,
  RadioGroup,
  RichTextarea,
  Search,
  Select,
  Separator,
  Stack,
  Switch,
  Tabs,
  Text,
  TextField,
  Textarea,
  Thumbnail,
  Toast,
  Toggle,
  ToggleGroup,
  Tooltip,
  useToastManager,
} from "@skeptic-ds/ui";

function ToastDemoTrigger() {
  const { add } = useToastManager();
  return (
    <Button onClick={() => add({ description: "Changes saved", timeout: 0 })}>Show toast</Button>
  );
}

function ToastDemoList() {
  const { toasts } = useToastManager();
  return (
    <>
      {toasts.map((toast) => (
        <Toast.Root key={toast.id} toast={toast}>
          <Toast.Content>
            <Icon size="lg">
              <InfoCircle />
            </Icon>
            <Toast.Description />
          </Toast.Content>
          <Toast.Close>
            <Icon size="lg">
              <Xmark />
            </Icon>
          </Toast.Close>
        </Toast.Root>
      ))}
    </>
  );
}

const apples = [
  { label: "Gala", value: "gala" },
  { label: "Fuji", value: "fuji" },
  { label: "Granny Smith", value: "granny-smith" },
];

export function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Set on the document root (not just this subtree) so portaled content
  // (Select.Popup, Tooltip, future Dialog/Popover/Menu) — which Base UI
  // appends to document.body, outside this component's DOM tree — still
  // inherits the theme's CSS custom properties via :root.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--sk-color-bg)",
        padding: "var(--sk-space-8)",
      }}
    >
      <Stack direction="column" gap="6">
        <Stack direction="row" align="center" gap="5">
          <Heading level={1} size={1}>
            Skeptic DS Sandbox
          </Heading>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
          >
            Switch to {theme === "light" ? "dark" : "light"}
          </Button>
        </Stack>

        <Separator orientation="horizontal" />

        <Stack direction="row" gap="4" wrap>
          <Button variant="default">Save</Button>
          <Button variant="secondary">Cancel</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Delete</Button>
          <Badge variant="secondary">New</Badge>
          <Badge variant="tag" color="gray">
            Gray
          </Badge>
          <Badge variant="tag" color="red">
            Red
          </Badge>
          <Badge variant="tag" color="green">
            Green
          </Badge>
          <Badge variant="tag" color="yellow">
            Yellow
          </Badge>
          <Badge variant="tag" color="blue">
            Blue
          </Badge>
          <Badge variant="tag" color="purple">
            Purple
          </Badge>
          <Button icon label="Close" variant="outline">
            <Xmark />
          </Button>
        </Stack>

        <Separator orientation="horizontal" />

        <Stack direction="row" gap="6" align="center" wrap>
          <Thumbnail.Root size="xl" aria-label="Skeptic">
            <Thumbnail.Image src="/demo/skeptic-icon.png" alt="Skeptic" />
            <Thumbnail.Fallback style={{ background: "#FFCC00", color: "#3D2E00" }}>
              <Icon size="lg">
                <Building />
              </Icon>
            </Thumbnail.Fallback>
          </Thumbnail.Root>
          <Thumbnail.Root size="lg" aria-label="Skeptic">
            <Thumbnail.Image src="/demo/skeptic-icon.png" alt="Skeptic" />
            <Thumbnail.Fallback style={{ background: "#FFCC00", color: "#3D2E00" }}>
              <Icon>
                <Building />
              </Icon>
            </Thumbnail.Fallback>
          </Thumbnail.Root>
          <Thumbnail.Root shape="circle" size="lg" aria-label="Priya Nakamura">
            <Thumbnail.Image src="/demo/avatar.webp" alt="Priya Nakamura" />
            <Thumbnail.Fallback>
              <Icon>
                <User />
              </Icon>
            </Thumbnail.Fallback>
          </Thumbnail.Root>
        </Stack>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          List item
        </Heading>

        <Stack gap="0" style={{ maxWidth: 420 }}>
          <ListItem.Root>
            <Thumbnail.Root shape="square" color="blue" aria-label="Passport Ltd">
              <Thumbnail.Fallback>P</Thumbnail.Fallback>
            </Thumbnail.Root>
            <ListItem.Content>
              <ListItem.Title>Onboarding plan for Passport Ltd</ListItem.Title>
              <ListItem.Subtitle>
                <Icon size="sm" style={{ color: "var(--sk-color-fg)" }}>
                  <PlaySolid />
                </Icon>
                <Text size="md" variant="muted">
                  Active
                </Text>
              </ListItem.Subtitle>
            </ListItem.Content>
            <ListItem.Actions>
              <Button variant="ghost" size="sm">
                Open in Hubspot
              </Button>
              <Button icon label="More actions" variant="ghost" size="sm">
                <Icon size="sm">
                  <MoreVert />
                </Icon>
              </Button>
            </ListItem.Actions>
          </ListItem.Root>
          <ListItem.Root>
            <Thumbnail.Root shape="square" color="teal" aria-label="Harbor & Finch">
              <Thumbnail.Fallback>H</Thumbnail.Fallback>
            </Thumbnail.Root>
            <ListItem.Content>
              <ListItem.Title>Renewal plan for Harbor &amp; Finch</ListItem.Title>
              <ListItem.Subtitle>
                <Text size="md" variant="muted">
                  Last used: Yesterday
                </Text>
              </ListItem.Subtitle>
            </ListItem.Content>
          </ListItem.Root>
          <ListItem.Root>
            <Thumbnail.Root shape="square" color="purple" aria-label="Acme Corp">
              <Thumbnail.Fallback>A</Thumbnail.Fallback>
            </Thumbnail.Root>
            <ListItem.Content>
              <ListItem.Subtitle>
                <ListItem.Details>
                  <Text size="md" variant="muted">
                    Acme Corp
                  </Text>
                  <Text size="md" variant="muted">
                    2 hours ago
                  </Text>
                </ListItem.Details>
              </ListItem.Subtitle>
              <ListItem.Title>Brief title</ListItem.Title>
            </ListItem.Content>
          </ListItem.Root>
          <ListItem.Root>
            <ListItem.Content>
              <ListItem.Title>A hiring post</ListItem.Title>
              <ListItem.Subtitle>
                <Text size="md" variant="muted">
                  Approved
                </Text>
              </ListItem.Subtitle>
            </ListItem.Content>
            <ListItem.Trailing>
              <Thumbnail.Root shape="square" color="teal" aria-label="Brand A">
                <Thumbnail.Fallback>A</Thumbnail.Fallback>
              </Thumbnail.Root>
              <Thumbnail.Root shape="square" color="blue" aria-label="Brand B">
                <Thumbnail.Fallback>B</Thumbnail.Fallback>
              </Thumbnail.Root>
            </ListItem.Trailing>
          </ListItem.Root>
        </Stack>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Forms
        </Heading>

        <Form style={{ maxWidth: 320 }} onSubmit={(event) => event.preventDefault()}>
          <Field.Root name="email">
            <Field.Label>Email</Field.Label>
            <Field.Control type="email" placeholder="you@example.com" />
            <Field.Description>We'll never share your email.</Field.Description>
          </Field.Root>

          <Field.Root name="message">
            <Field.Label>Message</Field.Label>
            <Field.Control render={<Textarea placeholder="Write something…" />} />
          </Field.Root>

          <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <Checkbox name="terms" defaultChecked />
            <Text size="sm">Accept terms and conditions</Text>
          </label>

          <Stack direction="column" gap="2">
            <Text size="sm" weight="medium">
              Apples you like
            </Text>
            <CheckboxGroup aria-label="Apples you like" defaultValue={["fuji"]}>
              {apples.map(({ label, value }) => (
                <label key={value} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <Checkbox name="apple" value={value} />
                  <Text size="sm">{label}</Text>
                </label>
              ))}
            </CheckboxGroup>
          </Stack>

          <Stack direction="column" gap="2">
            <Text size="sm" weight="medium">
              Best apple
            </Text>
            <RadioGroup aria-label="Best apple" defaultValue="fuji">
              {apples.map(({ label, value }) => (
                <label key={value} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <Radio value={value} />
                  <Text size="sm">{label}</Text>
                </label>
              ))}
            </RadioGroup>
          </Stack>

          <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <Switch defaultChecked />
            <Text size="sm">Email notifications</Text>
          </label>

          <Select.Root items={apples}>
            <Select.Trigger aria-label="Favorite apple">
              <Select.Value placeholder="Select apple" />
              <Select.Icon>
                <Icon size="lg">
                  <NavArrowDown />
                </Icon>
              </Select.Icon>
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner sideOffset={4}>
                <Select.Popup>
                  <Select.List>
                    {apples.map(({ label, value }) => (
                      <Select.Item key={value} value={value}>
                        <Select.ItemText>{label}</Select.ItemText>
                        <Select.ItemIndicator>
                          <Icon size="sm">
                            <Check />
                          </Icon>
                        </Select.ItemIndicator>
                      </Select.Item>
                    ))}
                  </Select.List>
                </Select.Popup>
              </Select.Positioner>
            </Select.Portal>
          </Select.Root>

          <Button type="submit">Submit</Button>
        </Form>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Toast
        </Heading>

        <Toast.Provider>
          <ToastDemoTrigger />
          <Toast.Portal>
            <Toast.Viewport>
              <ToastDemoList />
            </Toast.Viewport>
          </Toast.Portal>
        </Toast.Provider>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Tooltip
        </Heading>

        <Tooltip.Root defaultOpen>
          <Tooltip.Trigger render={<Button variant="outline">Hover me</Button>} />
          <Tooltip.Portal>
            <Tooltip.Positioner sideOffset={8}>
              <Tooltip.Popup>One-line tooltip</Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Dropzone
        </Heading>

        <Stack direction="column" gap="4" style={{ maxWidth: 420 }}>
          <Dropzone
            label="Upload your files"
            description="Max. File Size: 25 MB"
            onFilesSelected={() => {}}
          />
          <Dropzone.FileItem name="photo_2022-04-20 19-30-49.jpg" status="uploaded" onRemove={() => {}} />
          <Dropzone.FileItem name="quarterly-report.pdf" status="uploading" progress={48} />
        </Stack>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Date Picker
        </Heading>

        <DatePicker defaultMonth={new Date(2022, 4, 1)} defaultValue={new Date(2022, 4, 7)} />

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Text Field
        </Heading>

        <Stack direction="column" gap="4" style={{ maxWidth: 320 }}>
          <TextField
            label="Label"
            optional
            infoText="Shown in your local timezone."
            icon={<Calendar />}
            defaultValue="Tue, May 16"
            helperText="Helper text"
            onClear={() => {}}
          />
          <TextField
            label="Label"
            icon={<Calendar />}
            defaultValue="Tue, May 16"
            error
            errorMessage="Error message"
            onClear={() => {}}
          />
          <RichTextarea label="Label" optional placeholder="Enter a description" helperText="Helper text" />
        </Stack>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Chips
        </Heading>

        <Stack direction="row" gap="4" wrap align="center">
          <Chip leadingIcon={<User />}>Item</Chip>
          <Chip leadingIcon={<User />} onRemove={() => {}}>
            Item
          </Chip>
          <Chip leadingIcon={<User />} selected onRemove={() => {}}>
            Item
          </Chip>
          <Chip leadingIcon={<User />} trailingIcon={<NavArrowDown />}>
            Item
          </Chip>
          <Chip statusColor="green">Active</Chip>
          <Chip statusColor="gray">Paused</Chip>
        </Stack>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Tabs
        </Heading>

        <Tabs.Root defaultValue="overview" style={{ maxWidth: 420 }}>
          <Tabs.List>
            <Tabs.Tab value="overview">Overview</Tabs.Tab>
            <Tabs.Tab value="projects">Projects</Tabs.Tab>
            <Tabs.Tab value="account">Account</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="overview">Workspace stats and activity.</Tabs.Panel>
          <Tabs.Panel value="projects">Milestones and deadlines.</Tabs.Panel>
          <Tabs.Panel value="account">Profile and preferences.</Tabs.Panel>
        </Tabs.Root>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Toggle Group
        </Heading>

        <Stack direction="row" gap="6" align="center" wrap>
          <ToggleGroup defaultValue={["general"]}>
            <Toggle value="general">General</Toggle>
            <Toggle value="attributes">Attributes</Toggle>
            <Toggle value="activity">Activity</Toggle>
            <Toggle value="other">Other</Toggle>
          </ToggleGroup>

          <ToggleGroup defaultValue={["center"]}>
            <Toggle value="left" aria-label="Align left">
              <Icon size="sm"><AlignLeft /></Icon>
            </Toggle>
            <Toggle value="center" aria-label="Align center">
              <Icon size="sm"><AlignCenter /></Icon>
            </Toggle>
            <Toggle value="right" aria-label="Align right">
              <Icon size="sm"><AlignRight /></Icon>
            </Toggle>
            <Toggle value="justify" aria-label="Justify">
              <Icon size="sm"><AlignJustify /></Icon>
            </Toggle>
          </ToggleGroup>
        </Stack>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Search
        </Heading>

        <Stack direction="column" gap="4" style={{ maxWidth: 420 }}>
          <Search label="Search" placeholder="Search plan, customers, templates" />
        </Stack>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Modal, Popover, Drawer
        </Heading>

        <Stack direction="row" gap="4" wrap align="center">
          <Modal.Root>
            <Modal.Trigger render={<Button>Share</Button>} />
            <Modal.Portal>
              <Modal.Backdrop />
              <Modal.Popup aria-labelledby="share-modal-title">
                <Stack direction="row" justify="between" align="center">
                  <Modal.Title id="share-modal-title">Share the plan</Modal.Title>
                  <Modal.Close
                    render={
                      <Button icon label="Close" variant="ghost" size="sm">
                        <Xmark />
                      </Button>
                    }
                  />
                </Stack>
                <TextField label="Email" placeholder="Add people by email" />
                <Stack direction="row" justify="end" gap="3">
                  <Modal.Close render={<Button variant="secondary">Cancel</Button>} />
                  <Button>Send invite</Button>
                </Stack>
              </Modal.Popup>
            </Modal.Portal>
          </Modal.Root>

          <Popover.Root>
            <Popover.Trigger render={<Button variant="outline">Assign</Button>} />
            <Popover.Portal>
              <Popover.Positioner sideOffset={4}>
                <Popover.Popup aria-label="Assign to">
                  <Stack direction="column" gap="0">
                    {[
                      { name: "Tomasz Keaton", email: "tomasz@skeptic.com" },
                      { name: "Aiko Devereux", email: "aiko@skeptic.com" },
                    ].map((person) => (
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

          <Drawer.Root>
            <Drawer.Trigger render={<Button variant="outline">Plan settings</Button>} />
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
                <Tabs.Root
                  defaultValue="general"
                  style={{ padding: "var(--sk-space-6) var(--sk-space-8) 0" }}
                >
                  <Tabs.List>
                    <Tabs.Tab value="general">General</Tabs.Tab>
                    <Tabs.Tab value="access">Access</Tabs.Tab>
                  </Tabs.List>
                  <Tabs.Panel value="general">
                    <Stack direction="column" gap="6" style={{ paddingTop: "var(--sk-space-6)" }}>
                      <TextField label="Plan name" defaultValue="Onboarding for Skeptic" />
                      <TextField label="Customer" defaultValue="Skeptic" />
                    </Stack>
                  </Tabs.Panel>
                  <Tabs.Panel value="access">Who can see and edit this plan.</Tabs.Panel>
                </Tabs.Root>
              </Drawer.Popup>
            </Drawer.Portal>
          </Drawer.Root>

          <Drawer.Root modal={false}>
            <Drawer.Trigger render={<Button variant="outline">Template insights</Button>} />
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
                </Stack>
              </Drawer.Popup>
            </Drawer.Portal>
          </Drawer.Root>
        </Stack>
      </Stack>
    </div>
  );
}
