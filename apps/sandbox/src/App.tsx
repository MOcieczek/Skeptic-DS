import { useState } from "react";
import { Badge, Button, Field, Separator, Text } from "@skeptic-ds/ui";

export function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  return (
    <div
      data-theme={theme}
      style={{
        minHeight: "100vh",
        background: "var(--sk-color-bg)",
        padding: "var(--sk-space-8)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--sk-space-6)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "var(--sk-space-5)" }}>
        <Text as="h1" size="xl" weight="semibold">
          Skeptic DS Sandbox
        </Text>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
        >
          Switch to {theme === "light" ? "dark" : "light"}
        </Button>
      </div>

      <Separator orientation="horizontal" />

      <div style={{ display: "flex", gap: "var(--sk-space-4)" }}>
        <Button variant="default">Save</Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Delete</Button>
        <Badge variant="secondary">New</Badge>
        <Badge variant="tag" data-color="blue">
          Tag
        </Badge>
      </div>

      <Field.Root name="email" style={{ maxWidth: 320 }}>
        <Field.Label>Email</Field.Label>
        <Field.Control type="email" placeholder="you@example.com" />
        <Field.Description>We'll never share your email.</Field.Description>
      </Field.Root>
    </div>
  );
}
