import { useEffect, useState } from "react";
import {
  Badge,
  Button,
  Checkbox,
  CheckboxGroup,
  DatePicker,
  Dropzone,
  DropzoneFileItem,
  Field,
  Form,
  Heading,
  IconButton,
  Icon,
  Radio,
  RadioGroup,
  Select,
  Separator,
  Stack,
  Switch,
  Text,
  Textarea,
  Toast,
  useToastManager,
} from "@skeptic-ds/ui";

function CloseGlyph() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

function CaretUpDownIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M11 10H5l3 3.5zm0-4H5l3-3.5z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path d="m2.5 8.5 4 4 7-9" />
    </svg>
  );
}

function InfoGlyph() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm.9 10.5h-1.8V7h1.8ZM8 5.75a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" />
    </svg>
  );
}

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
              <InfoGlyph />
            </Icon>
            <Toast.Description />
          </Toast.Content>
          <Toast.Close>
            <Icon size="lg">
              <CloseGlyph />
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
          <Badge variant="tag" data-color="blue">
            Tag
          </Badge>
          <IconButton label="Close" variant="outline">
            <CloseGlyph />
          </IconButton>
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
                <CaretUpDownIcon />
              </Select.Icon>
            </Select.Trigger>
            <Select.Portal>
              <Select.Positioner sideOffset={4}>
                <Select.Popup>
                  <Select.List>
                    {apples.map(({ label, value }) => (
                      <Select.Item key={value} value={value}>
                        <Select.ItemIndicator>
                          <CheckIcon />
                        </Select.ItemIndicator>
                        <Select.ItemText>{label}</Select.ItemText>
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
          Dropzone
        </Heading>

        <Stack direction="column" gap="4" style={{ maxWidth: 420 }}>
          <Dropzone
            label="Upload your files"
            description="Max. File Size: 25 MB"
            onFilesSelected={() => {}}
          />
          <DropzoneFileItem name="photo_2022-04-20 19-30-49.jpg" status="uploaded" onRemove={() => {}} />
          <DropzoneFileItem name="quarterly-report.pdf" status="uploading" progress={48} />
        </Stack>

        <Separator orientation="horizontal" />

        <Heading level={2} size={3}>
          Date Picker
        </Heading>

        <DatePicker defaultMonth={new Date(2022, 4, 1)} defaultValue={new Date(2022, 4, 7)} />
      </Stack>
    </div>
  );
}
