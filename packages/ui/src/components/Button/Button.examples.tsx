import * as React from "react";
import { Check, NavArrowDown } from "iconoir-react";
import { Icon } from "../Icon/Icon.js";
import { Button } from "./Button.js";

export function WithIcon() {
  return (
    <Button>
      <Icon size="sm">
        <Check />
      </Icon>
      Button
    </Button>
  );
}

export function WithDisclosure() {
  return (
    <Button>
      Button
      <Icon size="sm">
        <NavArrowDown />
      </Icon>
    </Button>
  );
}

export function Variants() {
  return (
    <>
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </>
  );
}

export function Sizes() {
  return (
    <>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </>
  );
}

export function Disabled() {
  return <Button disabled>Disabled</Button>;
}

export function Loading() {
  const [loading, setLoading] = React.useState(false);
  const labelId = React.useId();

  return (
    <Button
      disabled={loading}
      focusableWhenDisabled
      aria-labelledby={labelId}
      onClick={() => {
        setLoading(true);
        setTimeout(() => setLoading(false), 1000);
      }}
    >
      <span id={labelId}>{loading ? "Submitting" : "Submit"}</span>
    </Button>
  );
}
