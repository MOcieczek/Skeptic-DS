import type * as React from "react";
import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Nav } from "./Nav.js";
import * as examples from "./Nav.examples.js";

describe("Nav", () => {
  it("renders a nav landmark of links with data-slots", () => {
    render(
      <Nav.Root aria-label="Main">
        <Nav.Item href="/a">A</Nav.Item>
        <Nav.Item href="/b">B</Nav.Item>
      </Nav.Root>,
    );
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(nav).toHaveAttribute("data-slot", "nav");
    const link = screen.getByRole("link", { name: "A" });
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("href", "/a");
    expect(link).toHaveAttribute("data-slot", "nav-item");
  });

  it("marks only the active item as the current page", () => {
    render(
      <Nav.Root aria-label="Main">
        <Nav.Item href="/a" active>
          A
        </Nav.Item>
        <Nav.Item href="/b">B</Nav.Item>
      </Nav.Root>,
    );
    const a = screen.getByRole("link", { name: "A" });
    const b = screen.getByRole("link", { name: "B" });
    expect(a).toHaveAttribute("aria-current", "page");
    expect(a).toHaveAttribute("data-active");
    expect(b).not.toHaveAttribute("aria-current");
    expect(b).not.toHaveAttribute("data-active");
  });

  it("renders a leading icon only when one is passed", () => {
    const { container } = render(
      <Nav.Root aria-label="Main">
        <Nav.Item href="/a" icon={<svg />}>
          A
        </Nav.Item>
        <Nav.Item href="/b">B</Nav.Item>
      </Nav.Root>,
    );
    expect(container.querySelectorAll('[data-slot="nav-item-icon"]')).toHaveLength(1);
  });

  it("renders trailing content after the label only when passed", () => {
    const { container } = render(
      <Nav.Root aria-label="Main">
        <Nav.Item href="/a" trailing="12">
          A
        </Nav.Item>
        <Nav.Item href="/b">B</Nav.Item>
      </Nav.Root>,
    );
    const trailing = container.querySelectorAll('[data-slot="nav-item-trailing"]');
    expect(trailing).toHaveLength(1);
    expect(trailing[0]).toHaveTextContent("12");
    expect(trailing[0]?.previousElementSibling).toHaveAttribute("data-slot", "nav-item-label");
  });

  it("renders through a custom element via render, keeping its props", () => {
    function RouterLink(props: React.ComponentProps<"a"> & { to: string }) {
      const { to, ...rest } = props;
      return <a href={to} data-router="" {...rest} />;
    }
    render(
      <Nav.Root aria-label="Main">
        <Nav.Item render={<RouterLink to="/settings" />} active>
          Settings
        </Nav.Item>
      </Nav.Root>,
    );
    const link = screen.getByRole("link", { name: "Settings" });
    expect(link).toHaveAttribute("href", "/settings");
    expect(link).toHaveAttribute("data-router");
    expect(link).toHaveAttribute("aria-current", "page");
  });

  it("forwards refs to the nav and anchor elements", () => {
    let navNode: HTMLElement | null = null;
    let itemNode: HTMLAnchorElement | null = null;
    render(
      <Nav.Root
        aria-label="Main"
        ref={(el) => {
          navNode = el;
        }}
      >
        <Nav.Item
          href="/a"
          ref={(el) => {
            itemNode = el;
          }}
        >
          A
        </Nav.Item>
      </Nav.Root>,
    );
    expect(navNode).toBeInstanceOf(HTMLElement);
    expect(itemNode).toBeInstanceOf(HTMLAnchorElement);
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
