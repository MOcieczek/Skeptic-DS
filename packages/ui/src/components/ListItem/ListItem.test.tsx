import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { ListItem } from "./ListItem.js";
import * as examples from "./ListItem.examples.js";

describe("ListItem", () => {
  it("renders each part with its data-slot", () => {
    render(
      <ListItem.Root data-testid="root">
        <ListItem.Content data-testid="content">
          <ListItem.Title data-testid="title">Onboarding plan for Passport Ltd</ListItem.Title>
          <ListItem.Subtitle data-testid="subtitle">Active</ListItem.Subtitle>
        </ListItem.Content>
        <ListItem.Actions data-testid="actions">Actions</ListItem.Actions>
      </ListItem.Root>,
    );
    expect(screen.getByTestId("root")).toHaveAttribute("data-slot", "list-item");
    expect(screen.getByTestId("content")).toHaveAttribute("data-slot", "list-item-content");
    expect(screen.getByTestId("title")).toHaveAttribute("data-slot", "list-item-title");
    expect(screen.getByTestId("subtitle")).toHaveAttribute("data-slot", "list-item-subtitle");
    expect(screen.getByTestId("actions")).toHaveAttribute("data-slot", "list-item-actions");
  });

  it("forwards a ref on Root", () => {
    let node: HTMLElement | null = null;
    render(
      <ListItem.Root
        ref={(el) => {
          node = el;
        }}
      >
        Content
      </ListItem.Root>,
    );
    expect(node).not.toBeNull();
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
