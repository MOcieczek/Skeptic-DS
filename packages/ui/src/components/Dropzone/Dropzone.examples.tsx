import * as React from "react";
import { Dropzone, DropzoneFileItem } from "./Dropzone.js";

export function Default() {
  return (
    <Dropzone
      label="Upload your files"
      description="Max. File Size: 25 MB"
      onFilesSelected={() => {}}
    />
  );
}

export function ErrorState() {
  return (
    <Dropzone
      label="Upload your files"
      error
      errorMessage="File type is not valid"
      onFilesSelected={() => {}}
    />
  );
}

export function Disabled() {
  return (
    <Dropzone
      label="Upload your files"
      description="Max. File Size: 25 MB"
      disabled
      onFilesSelected={() => {}}
    />
  );
}

export function FileList() {
  return (
    <>
      <DropzoneFileItem name="photo_2022-04-20 19-30-49.jpg" status="uploaded" onRemove={() => {}} />
      <DropzoneFileItem name="quarterly-report.pdf" status="uploading" progress={48} />
      <DropzoneFileItem name="bad-file.exe" status="error" errorMessage="File type is not valid" />
    </>
  );
}
