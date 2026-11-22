import { render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import { describe, expect, it } from "vitest";
import { Progress } from "./Progress.js";
import * as examples from "./Progress.examples.js";

describe("Progress", () => {
  it("renders a circular ring with data-slot/variant/size and the formatted percentage", () => {
    render(<Progress.Root variant="circular" size="lg" value={48} aria-label="Upload progress" />);
    const el = screen.getByRole("progressbar", { name: "Upload progress" });
    expect(el).toHaveAttribute("data-slot", "progress");
    expect(el).toHaveAttribute("data-variant", "circular");
    expect(el).toHaveAttribute("data-size", "lg");
    expect(el).toHaveAttribute("aria-valuenow", "48");
    expect(screen.getByText("48%")).toBeInTheDocument();
  });

  it("defaults to variant=linear, size=md", () => {
    render(
      <Progress.Root value={64} aria-label="Export progress">
        <Progress.Track>
          <Progress.Indicator />
        </Progress.Track>
      </Progress.Root>,
    );
    const el = screen.getByRole("progressbar", { name: "Export progress" });
    expect(el).toHaveAttribute("data-variant", "linear");
    expect(el).toHaveAttribute("data-size", "md");
  });

  it("omits the default percentage on the two smallest circular sizes (it doesn't fit)", () => {
    render(<Progress.Root variant="circular" size="sm" value={48} aria-label="sm" />);
    expect(screen.queryByText("48%")).not.toBeInTheDocument();
    render(<Progress.Root variant="circular" size="md" value={48} aria-label="md" />);
    expect(screen.queryByText("48%")).not.toBeInTheDocument();
  });

  it("still shows a custom center icon on the two smallest circular sizes", () => {
    render(
      <Progress.Root variant="circular" size="sm" value={100} aria-label="Done">
        <span data-testid="done-icon">✓</span>
      </Progress.Root>,
    );
    expect(screen.getByTestId("done-icon")).toBeInTheDocument();
  });

  it("renders custom center content for a circular ring instead of the default percentage", () => {
    render(
      <Progress.Root variant="circular" value={100} aria-label="Done">
        <span data-testid="done-icon">✓</span>
      </Progress.Root>,
    );
    expect(screen.getByTestId("done-icon")).toBeInTheDocument();
    expect(screen.queryByText("100%")).not.toBeInTheDocument();
  });

  it("marks an indeterminate progress (value=null) with data-indeterminate", () => {
    render(<Progress.Root variant="circular" value={null} aria-label="Loading" />);
    expect(screen.getByRole("progressbar", { name: "Loading" })).toHaveAttribute("data-indeterminate");
  });

  it("forwards a ref to the underlying root element", () => {
    let node: HTMLElement | null = null;
    render(
      <Progress.Root
        variant="circular"
        value={50}
        aria-label="Upload progress"
        ref={(el) => {
          node = el;
        }}
      />,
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
