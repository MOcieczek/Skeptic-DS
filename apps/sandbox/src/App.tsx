import { useEffect, useState } from "react";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Archive,
  Building,
  Calendar,
  Check,
  Folder,
  Heart,
  HomeSimple,
  InfoCircle,
  MoreVert,
  NavArrowDown,
  PlaySolid,
  Settings,
  ShareAndroid,
  User,
  Xmark,
} from "iconoir-react";
import {
  Avatar,
  Badge,
  Button,
  Canvas,
  Card,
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
  ImagePlaceholder,
  ListItem,
  Modal,
  Nav,
  Menu,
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
  TopBar,
  useToastManager,
} from "@skeptic-ds/ui";

function ToastDemoTrigger() {
  const { add } = useToastManager();
  return (
    <Button onClick={() => add({ description: "Toast description", timeout: 0 })}>Show toast</Button>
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

const options = [
  { label: "Option 1", value: "option-1" },
  { label: "Option 2", value: "option-2" },
  { label: "Option 3", value: "option-3" },
];

// A self-contained placeholder — no dependency on a /public asset.
const COVER_PHOTO =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='560' height='280'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='0'%3E%3Cstop offset='0' stop-color='%23f0a93f'/%3E%3Cstop offset='0.55' stop-color='%23f0a93f'/%3E%3Cstop offset='0.56' stop-color='%23b9dcef'/%3E%3Cstop offset='1' stop-color='%23b9dcef'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='560' height='280' fill='url(%23g)'/%3E%3Cpath d='M0 90 L260 280 L0 280 Z' fill='%23111'/%3E%3C/svg%3E";

export function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [activeNav, setActiveNav] = useState(0);
  const [menuChecks, setMenuChecks] = useState<string[]>(["option-1", "option-3"]);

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
          <Badge variant="secondary">Badge</Badge>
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
          <Badge variant="status" color="green">
            Status
          </Badge>
          <Badge variant="status" color="gray">
            Status
          </Badge>
          <Button icon label="Close" variant="outline">
            <Xmark />
          </Button>
        </Stack>

        <Separator orientation="horizontal" />

        <Stack direction="row" gap="6" align="center" wrap>
          <Thumbnail.Root size="xl" aria-label="Logo">
            <Thumbnail.Image src="/demo/skeptic-icon.png" alt="Logo" />
            <Thumbnail.Fallback style={{ background: "#FFCC00", color: "#3D2E00" }}>
              <Icon size="lg">
                <Building />
              </Icon>
            </Thumbnail.Fallback>
          </Thumbnail.Root>
          <Thumbnail.Root size="lg" aria-label="Logo">
            <Thumbnail.Image src="/demo/skeptic-icon.png" alt="Logo" />
            <Thumbnail.Fallback style={{ background: "#FFCC00", color: "#3D2E00" }}>
              <Icon>
                <Building />
              </Icon>
            </Thumbnail.Fallback>
          </Thumbnail.Root>
          <Avatar.Root size="lg" aria-label="User avatar">
            <Avatar.Image src="/demo/avatar.webp" alt="User avatar" />
            <Avatar.Fallback>
              <Icon>
                <User />
              </Icon>
            </Avatar.Fallback>
          </Avatar.Root>
        </Stack>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          List item
        </Heading>

        <Stack gap="0" style={{ maxWidth: 420 }}>
          <ListItem.Root>
            <Thumbnail.Root color="blue" aria-label="Thumbnail">
              <Thumbnail.Fallback>A</Thumbnail.Fallback>
            </Thumbnail.Root>
            <ListItem.Content>
              <ListItem.Title>List item title 1</ListItem.Title>
              <ListItem.Subtitle>
                <Icon size="sm" style={{ color: "var(--sk-color-fg)" }}>
                  <PlaySolid />
                </Icon>
                <Text size="md" variant="muted">
                  Status
                </Text>
              </ListItem.Subtitle>
            </ListItem.Content>
            <ListItem.Actions>
              <Button variant="ghost" size="sm">
                Open
              </Button>
              <Button icon label="More actions" variant="ghost" size="sm">
                <Icon size="sm">
                  <MoreVert />
                </Icon>
              </Button>
            </ListItem.Actions>
          </ListItem.Root>
          <ListItem.Root>
            <Thumbnail.Root color="teal" aria-label="Thumbnail">
              <Thumbnail.Fallback>B</Thumbnail.Fallback>
            </Thumbnail.Root>
            <ListItem.Content>
              <ListItem.Title>List item title 2</ListItem.Title>
              <ListItem.Subtitle>
                <Text size="md" variant="muted">
                  List item detail
                </Text>
              </ListItem.Subtitle>
            </ListItem.Content>
          </ListItem.Root>
          <ListItem.Root>
            <Thumbnail.Root color="purple" aria-label="Thumbnail">
              <Thumbnail.Fallback>A</Thumbnail.Fallback>
            </Thumbnail.Root>
            <ListItem.Content>
              <ListItem.Subtitle>
                <ListItem.Details>
                  <Text size="md" variant="muted">
                    List item detail 1
                  </Text>
                  <Text size="md" variant="muted">
                    List item detail 2
                  </Text>
                </ListItem.Details>
              </ListItem.Subtitle>
              <ListItem.Title>List item title</ListItem.Title>
            </ListItem.Content>
          </ListItem.Root>
          <ListItem.Root>
            <ListItem.Content>
              <ListItem.Title>List item title</ListItem.Title>
              <ListItem.Subtitle>
                <Text size="md" variant="muted">
                  Status
                </Text>
              </ListItem.Subtitle>
            </ListItem.Content>
            <ListItem.Trailing>
              <Thumbnail.Root color="teal" aria-label="Thumbnail A">
                <Thumbnail.Fallback>A</Thumbnail.Fallback>
              </Thumbnail.Root>
              <Thumbnail.Root color="blue" aria-label="Thumbnail B">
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
            <Field.Description>Field description</Field.Description>
          </Field.Root>

          <Field.Root name="message">
            <Field.Label>Label</Field.Label>
            <Field.Control render={<Textarea placeholder="Placeholder" />} />
          </Field.Root>

          <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <Checkbox name="terms" defaultChecked />
            <Text size="sm">Checkbox label</Text>
          </label>

          <Stack direction="column" gap="2">
            <Text size="sm" weight="medium">
              Group label
            </Text>
            <CheckboxGroup aria-label="Group label" defaultValue={["option-2"]}>
              {options.map(({ label, value }) => (
                <label key={value} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <Checkbox name="options" value={value} />
                  <Text size="sm">{label}</Text>
                </label>
              ))}
            </CheckboxGroup>
          </Stack>

          <Stack direction="column" gap="2">
            <Text size="sm" weight="medium">
              Group label
            </Text>
            <RadioGroup aria-label="Group label" defaultValue="option-2">
              {options.map(({ label, value }) => (
                <label key={value} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <Radio value={value} />
                  <Text size="sm">{label}</Text>
                </label>
              ))}
            </RadioGroup>
          </Stack>

          <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <Switch defaultChecked />
            <Text size="sm">Switch label</Text>
          </label>

          <Select.Root items={options}>
            <Select.Trigger aria-label="Label">
              <Select.Value placeholder="Select an option" />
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
                    {options.map(({ label, value }) => (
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
              <Tooltip.Popup>Tooltip</Tooltip.Popup>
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
          <Dropzone.FileItem name="File name.jpg" status="uploaded" onRemove={() => {}} />
          <Dropzone.FileItem name="File name.pdf" status="uploading" progress={48} />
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
            infoText="Info text"
            icon={<Calendar />}
            defaultValue="Text field value"
            helperText="Helper text"
            onClear={() => {}}
          />
          <TextField
            label="Label"
            icon={<Calendar />}
            defaultValue="Text field value"
            error
            errorMessage="Error message"
            onClear={() => {}}
          />
          <RichTextarea label="Label" optional placeholder="Placeholder" helperText="Helper text" />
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
          <Chip statusColor="green">Status</Chip>
          <Chip statusColor="gray">Status</Chip>
        </Stack>

        <Stack direction="row" gap="4" wrap align="center">
          <Chip statusColor="purple">Item 1</Chip>
          <Chip statusColor="teal">Item 2</Chip>
          <Chip statusColor="pink">Item 3</Chip>
          <Chip statusColor="orange">Item 4</Chip>
        </Stack>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Tabs
        </Heading>

        <Tabs.Root defaultValue="tab-1" style={{ maxWidth: 420 }}>
          <Tabs.List>
            <Tabs.Tab value="tab-1">Tab 1</Tabs.Tab>
            <Tabs.Tab value="tab-2">Tab 2</Tabs.Tab>
            <Tabs.Tab value="tab-3">Tab 3</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="tab-1">Tab panel content</Tabs.Panel>
          <Tabs.Panel value="tab-2">Tab panel content</Tabs.Panel>
          <Tabs.Panel value="tab-3">Tab panel content</Tabs.Panel>
        </Tabs.Root>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Nav
        </Heading>

        <Nav.Root aria-label="Main" style={{ width: 240 }}>
          {[
            { icon: <HomeSimple />, trailing: "12" },
            { icon: <Folder />, trailing: "Helper" },
            { icon: <User />, trailing: <Badge>Badge</Badge> },
            { icon: <Settings /> },
          ].map(({ icon, trailing }, index) => (
            <Nav.Item
              key={index}
              href="#"
              icon={icon}
              trailing={trailing}
              active={activeNav === index}
              onClick={(event) => {
                event.preventDefault();
                setActiveNav(index);
              }}
            >
              Nav item
            </Nav.Item>
          ))}
        </Nav.Root>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Toggle Group
        </Heading>

        <Stack direction="row" gap="6" align="center" wrap>
          <ToggleGroup
            aria-label="Options"
            defaultValue={["option-1"]}
            items={[
              { value: "option-1", label: "Option 1" },
              { value: "option-2", label: "Option 2" },
              { value: "option-3", label: "Option 3" },
              { value: "option-4", label: "Option 4" },
            ]}
          />

          <ToggleGroup
            aria-label="View"
            defaultValue={["list"]}
            items={[
              { value: "list", label: "List" },
              { value: "grid", label: "Grid" },
            ]}
          />

          <ToggleGroup aria-label="Text alignment" defaultValue={["center"]}>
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
          <Search label="Search" placeholder="Search" />
        </Stack>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Card
        </Heading>

        <Stack direction="row" gap="6" wrap align="start">
          <Card.Root style={{ width: 240 }}>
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
        </Stack>

        <Card.Root orientation="horizontal" radius="xl" style={{ width: "100%", maxWidth: 640 }}>
          <Card.Media style={{ width: 152 }}>
            <ImagePlaceholder src={COVER_PHOTO} alt="" radius="none" />
          </Card.Media>
          <Card.Content>
            <Card.Title>Card title</Card.Title>
            <Card.Description>Card description</Card.Description>
            <Card.Meta>Card meta</Card.Meta>
          </Card.Content>
        </Card.Root>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Top Bar
        </Heading>

        <Stack direction="column" gap="6">
          <Stack
            style={{ border: "1px solid var(--sk-color-border-subtle)", borderRadius: "var(--sk-radius-xl)" }}
          >
            <TopBar.Root>
              <TopBar.Leading>
                <Thumbnail.Root color="blue" aria-label="Logo">
                  <Thumbnail.Fallback>
                    <Icon size="md">
                      <Building />
                    </Icon>
                  </Thumbnail.Fallback>
                </Thumbnail.Root>
                <Stack gap="0">
                  <Text weight="medium">Title</Text>
                  <Text variant="muted" size="sm">
                    Subtitle
                  </Text>
                </Stack>
              </TopBar.Leading>
              <TopBar.Center>
                <Search
                  label="Search"
                  placeholder="Search"
                  style={{ width: 480, maxWidth: "100%" }}
                />
              </TopBar.Center>
              <TopBar.Trailing>
                <Avatar.Root size="md" aria-label="Person name">
                  <Avatar.Image src="/demo/avatar.webp" alt="Person name" />
                  <Avatar.Fallback>AB</Avatar.Fallback>
                </Avatar.Root>
              </TopBar.Trailing>
            </TopBar.Root>
          </Stack>

          <Stack
            style={{ border: "1px solid var(--sk-color-border-subtle)", borderRadius: "var(--sk-radius-xl)" }}
          >
            <TopBar.Root>
              <TopBar.Leading>
                <Thumbnail.Root color="blue" aria-label="Logo">
                  <Thumbnail.Fallback>
                    <Icon size="md">
                      <Building />
                    </Icon>
                  </Thumbnail.Fallback>
                </Thumbnail.Root>
                <Stack gap="0">
                  <Text weight="medium">Title</Text>
                  <Text variant="muted" size="sm">
                    Subtitle
                  </Text>
                </Stack>
              </TopBar.Leading>
              <TopBar.Center>
                <Tabs.Root defaultValue="tab-1">
                  <Tabs.List>
                    <Tabs.Tab value="tab-1">Tab 1</Tabs.Tab>
                    <Tabs.Tab value="tab-2">Tab 2</Tabs.Tab>
                    <Tabs.Tab value="tab-3">Tab 3</Tabs.Tab>
                  </Tabs.List>
                </Tabs.Root>
              </TopBar.Center>
              <TopBar.Trailing>
                <Button variant="outline">Import</Button>
                <Separator orientation="vertical" />
                <Button variant="default">Button</Button>
              </TopBar.Trailing>
            </TopBar.Root>
          </Stack>
        </Stack>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Image Placeholder
        </Heading>

        <Stack direction="row" gap="6" align="end" wrap>
          <Stack style={{ width: 96, height: 96 }}>
            <ImagePlaceholder />
          </Stack>
          <Stack style={{ width: 160, height: 160 }}>
            <ImagePlaceholder />
          </Stack>
          <Stack style={{ width: 280, height: 220 }}>
            <ImagePlaceholder />
          </Stack>
        </Stack>

        <Stack direction="row" gap="6" align="end" wrap>
          <Stack style={{ width: 96, height: 96 }}>
            <ImagePlaceholder src={COVER_PHOTO} alt="Image" />
          </Stack>
          <Stack style={{ width: 160, height: 160 }}>
            <ImagePlaceholder src={COVER_PHOTO} alt="Image" />
          </Stack>
          <Stack style={{ width: 280, height: 220 }}>
            <ImagePlaceholder src={COVER_PHOTO} alt="Image" />
          </Stack>
          <Stack style={{ width: 280, height: 220 }}>
            <ImagePlaceholder src={COVER_PHOTO} alt="Image" fit="contain" />
          </Stack>
        </Stack>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Canvas
        </Heading>

        <Stack
          gap="0"
          style={{
            width: 800,
            height: 420,
            background: "var(--sk-color-bg-subtle)",
            boxSizing: "border-box",
          }}
        >
          <TopBar.Root>
            <TopBar.Leading>
              <Thumbnail.Root color="blue" aria-label="Logo">
                <Thumbnail.Fallback>
                  <Icon size="md">
                    <Building />
                  </Icon>
                </Thumbnail.Fallback>
              </Thumbnail.Root>
            </TopBar.Leading>
            <TopBar.Center>
              <Search label="Search" placeholder="Search" style={{ width: "100%" }} />
            </TopBar.Center>
            <TopBar.Trailing>
              <Avatar.Root size="md" aria-label="Person name">
                <Avatar.Image src="/demo/avatar.webp" alt="Person name" />
                <Avatar.Fallback>AB</Avatar.Fallback>
              </Avatar.Root>
            </TopBar.Trailing>
          </TopBar.Root>
          <Canvas />
        </Stack>

        <Stack direction="row" gap="6" wrap>
          <Stack
            gap="0"
            style={{
              width: 380,
              height: 300,
              background: "var(--sk-color-bg-subtle)",
              boxSizing: "border-box",
            }}
          >
            <TopBar.Root>
              <TopBar.Leading>
                <Thumbnail.Root color="blue" aria-label="Logo" size="sm">
                  <Thumbnail.Fallback>
                    <Icon size="sm">
                      <Building />
                    </Icon>
                  </Thumbnail.Fallback>
                </Thumbnail.Root>
              </TopBar.Leading>
              <TopBar.Trailing>
                <Avatar.Root size="sm" aria-label="Person name">
                  <Avatar.Image src="/demo/avatar.webp" alt="Person name" />
                  <Avatar.Fallback>AB</Avatar.Fallback>
                </Avatar.Root>
              </TopBar.Trailing>
            </TopBar.Root>
            <Canvas attach="bottom" />
          </Stack>

          <Stack
            gap="0"
            style={{
              width: 380,
              height: 300,
              background: "var(--sk-color-bg-subtle)",
              boxSizing: "border-box",
            }}
          >
            <Canvas attach="none" />
          </Stack>
        </Stack>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Modal, Popover, Menu, Drawer
        </Heading>

        <Stack direction="row" gap="4" wrap align="center">
          <Modal.Root>
            <Modal.Trigger render={<Button>Share</Button>} />
            <Modal.Portal>
              <Modal.Backdrop />
              <Modal.Popup aria-labelledby="share-modal-title">
                <Stack direction="row" justify="between" align="center">
                  <Modal.Title id="share-modal-title">Modal title</Modal.Title>
                  <Modal.Close
                    render={
                      <Button icon label="Close" variant="ghost" size="sm">
                        <Xmark />
                      </Button>
                    }
                  />
                </Stack>
                <TextField label="Email" placeholder="Placeholder" />
                <Stack direction="row" justify="end" gap="3">
                  <Modal.Close render={<Button variant="secondary">Cancel</Button>} />
                  <Button>Button</Button>
                </Stack>
              </Modal.Popup>
            </Modal.Portal>
          </Modal.Root>

          <Popover.Root>
            <Popover.Trigger render={<Button variant="outline">Open popover</Button>} />
            <Popover.Portal>
              <Popover.Positioner sideOffset={4}>
                <Popover.Popup aria-label="Popover">
                  <Stack direction="column" gap="0">
                    {[
                      { name: "Person name", email: "person@example.com" },
                      { name: "Person name", email: "person@example.com" },
                    ].map((person, index) => (
                      <Stack
                        key={index}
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

          <Menu.Root>
            <Menu.Trigger
              render={
                <Button variant="outline">
                  Open checkbox menu
                  <Icon size="sm">
                    <NavArrowDown />
                  </Icon>
                </Button>
              }
            />
            <Menu.Portal>
              <Menu.Positioner sideOffset={4} align="start">
                <Menu.Popup style={{ minWidth: 220 }}>
                  {["option-1", "option-2", "option-3", "option-4"].map((value, index) => (
                    <Menu.CheckboxItem
                      key={value}
                      checked={menuChecks.includes(value)}
                      onCheckedChange={(checked) =>
                        setMenuChecks((current) =>
                          checked ? [...current, value] : current.filter((item) => item !== value),
                        )
                      }
                    >
                      <Menu.CheckboxItemIndicator />
                      Option {index + 1}
                    </Menu.CheckboxItem>
                  ))}
                  <Menu.Separator />
                  <Menu.Item onClick={() => setMenuChecks([])}>Clear</Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>

          <Drawer.Root>
            <Drawer.Trigger render={<Button variant="outline">Open drawer</Button>} />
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
                    Drawer title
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
                  defaultValue="tab-1"
                  style={{ padding: "var(--sk-space-6) var(--sk-space-8) 0" }}
                >
                  <Tabs.List>
                    <Tabs.Tab value="tab-1">Tab 1</Tabs.Tab>
                    <Tabs.Tab value="tab-2">Tab 2</Tabs.Tab>
                  </Tabs.List>
                  <Tabs.Panel value="tab-1">
                    <Stack direction="column" gap="6" style={{ paddingTop: "var(--sk-space-6)" }}>
                      <TextField label="Name" defaultValue="Text field value" />
                      <TextField label="Label" defaultValue="Text field value" />
                    </Stack>
                  </Tabs.Panel>
                  <Tabs.Panel value="tab-2">Tab panel content</Tabs.Panel>
                </Tabs.Root>
              </Drawer.Popup>
            </Drawer.Portal>
          </Drawer.Root>

          <Drawer.Root modal={false}>
            <Drawer.Trigger render={<Button variant="outline">Open drawer</Button>} />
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
                    Drawer title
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
                        Stat label
                      </Text>
                      <Text size="xl" weight="semibold">
                        Stat value
                      </Text>
                    </Stack>
                    <Stack direction="column" gap="2">
                      <Text variant="muted" size="sm">
                        Stat label
                      </Text>
                      <Text size="xl" weight="semibold">
                        Stat value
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
