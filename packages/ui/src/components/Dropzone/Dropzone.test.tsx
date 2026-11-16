import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { describe, expect, it, vi } from "vitest";
import { Dropzone } from "./Dropzone.js";
import * as examples from "./Dropzone.examples.js";

function makeFile(name: string) {
  return new File(["content"], name, { type: "text/plain" });
}

describe("Dropzone", () => {
  it("renders the label, hint and description", () => {
    render(<Dropzone label="Upload your files" description="Max. File Size: 25 MB" />);
    expect(screen.getByText("Upload your files")).toBeInTheDocument();
    expect(screen.getByText("Drag and drop or browse to choose a file")).toBeInTheDocument();
    expect(screen.getByText("Max. File Size: 25 MB")).toBeInTheDocument();
  });

  it("opens the file picker when clicked", async () => {
    const user = userEvent.setup();
    const clickSpy = vi.spyOn(HTMLInputElement.prototype, "click");
    render(<Dropzone label="Upload your files" />);

    await user.click(screen.getByRole("button"));
    expect(clickSpy).toHaveBeenCalled();
    clickSpy.mockRestore();
  });

  it("shows the active message while dragging over, and calls onFilesSelected on drop", () => {
    const onFilesSelected = vi.fn();
    render(<Dropzone label="Upload your files" onFilesSelected={onFilesSelected} />);
    const box = screen.getByRole("button");

    fireEvent.dragOver(box);
    expect(screen.getByText("Drop files to upload")).toBeInTheDocument();

    const file = makeFile("report.pdf");
    fireEvent.drop(box, { dataTransfer: { files: [file] } });
    expect(onFilesSelected).toHaveBeenCalledTimes(1);
    expect(onFilesSelected.mock.calls[0][0][0]).toBe(file);
  });

  it("does not open the picker or accept drops when disabled", async () => {
    const user = userEvent.setup();
    const onFilesSelected = vi.fn();
    const clickSpy = vi.spyOn(HTMLInputElement.prototype, "click");
    render(<Dropzone label="Upload your files" disabled onFilesSelected={onFilesSelected} />);
    const box = screen.getByRole("button");

    await user.click(box);
    expect(clickSpy).not.toHaveBeenCalled();

    fireEvent.drop(box, { dataTransfer: { files: [makeFile("report.pdf")] } });
    expect(onFilesSelected).not.toHaveBeenCalled();
    clickSpy.mockRestore();
  });

  it("shows the error message instead of the hint when `error` is set", () => {
    render(<Dropzone label="Upload your files" error errorMessage="File type is not valid" />);
    expect(screen.getByText("File type is not valid")).toBeInTheDocument();
    expect(
      screen.queryByText("Drag and drop or browse to choose a file"),
    ).not.toBeInTheDocument();
  });

  for (const [name, Example] of Object.entries(examples)) {
    it(`example "${name}" has no axe violations`, async () => {
      const { container } = render(<Example />);
      expect(await axe(container)).toHaveNoViolations();
    });
  }
});
