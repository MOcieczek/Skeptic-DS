import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import * as examples from "./Toast.examples.js";

describe("Toast", () => {
  it("shows a toast when triggered and dismisses it via Close", async () => {
    const user = userEvent.setup();
    render(<examples.Default />);

    await user.click(screen.getByRole("button", { name: "Show toast" }));
    expect(await screen.findByText("Toast description")).toBeInTheDocument();

    // The close button is aria-hidden (and so nameless to assistive tech)
    // until the toast viewport is expanded by hover/focus — select it
    // directly to dismiss it, as a pointer click would. It renders in a
    // portal, so query from the document rather than the render container.
    const closeButton = document.querySelector<HTMLButtonElement>('[data-slot="toast-close"]');
    expect(closeButton).not.toBeNull();
    await user.click(closeButton!);
    await waitFor(() => {
      expect(screen.queryByText("Toast description")).not.toBeInTheDocument();
    });
  });

  it("shows a toast with a text action and dismisses it via the action", async () => {
    const user = userEvent.setup();
    render(<examples.WithAction />);

    await user.click(screen.getByRole("button", { name: "Show toast with action" }));
    expect(await screen.findByText("Toast description")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Got it" }));
    await waitFor(() => {
      expect(screen.queryByText("Toast description")).not.toBeInTheDocument();
    });
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
