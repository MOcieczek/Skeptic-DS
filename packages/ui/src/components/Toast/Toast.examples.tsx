import * as React from "react";
import { Toast, useToastManager } from "./Toast.js";
import { Icon } from "../Icon/Icon.js";
import { Button } from "../Button/Button.js";

function InfoGlyph(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm.9 10.5h-1.8V7h1.8ZM8 5.75a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" />
    </svg>
  );
}

function CloseGlyph(props: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

function DefaultToastList() {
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

function DefaultTrigger() {
  const { add } = useToastManager();
  return (
    <Button onClick={() => add({ description: "Toast description", timeout: 0 })}>Show toast</Button>
  );
}

export function Default() {
  return (
    <Toast.Provider>
      <DefaultTrigger />
      <Toast.Portal>
        <Toast.Viewport>
          <DefaultToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

function ActionToastList() {
  const { toasts, close } = useToastManager();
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
          <Toast.Action onClick={() => close(toast.id)}>Got it</Toast.Action>
        </Toast.Root>
      ))}
    </>
  );
}

function ActionTrigger() {
  const { add } = useToastManager();
  return (
    <Button onClick={() => add({ description: "Toast description", timeout: 0 })}>
      Show toast with action
    </Button>
  );
}

export function WithAction() {
  return (
    <Toast.Provider>
      <ActionTrigger />
      <Toast.Portal>
        <Toast.Viewport>
          <ActionToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
