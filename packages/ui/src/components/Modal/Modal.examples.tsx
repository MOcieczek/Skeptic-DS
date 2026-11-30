import { Xmark } from "iconoir-react";
import { Button } from "../Button/Button.js";
import { TextField } from "../TextField/TextField.js";
import { Stack } from "../Stack/Stack.js";
import { Modal } from "./Modal.js";

export function Standalone() {
  return (
    <Modal.Root defaultOpen>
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
  );
}
