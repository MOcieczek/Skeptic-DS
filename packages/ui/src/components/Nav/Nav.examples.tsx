import { Folder, HomeSimple, Settings, User } from "iconoir-react";
import { Nav } from "./Nav.js";

/** Text-only items, the first one selected. */
export function Default() {
  return (
    <Nav.Root aria-label="Main" style={{ width: 240 }}>
      <Nav.Item href="#" active>
        Nav item
      </Nav.Item>
      <Nav.Item href="#">Nav item</Nav.Item>
      <Nav.Item href="#">Nav item</Nav.Item>
    </Nav.Root>
  );
}

/** Each item with a leading icon. */
export function WithIcons() {
  return (
    <Nav.Root aria-label="Main" style={{ width: 240 }}>
      <Nav.Item href="#" icon={<HomeSimple />} active>
        Nav item
      </Nav.Item>
      <Nav.Item href="#" icon={<Folder />}>
        Nav item
      </Nav.Item>
      <Nav.Item href="#" icon={<User />}>
        Nav item
      </Nav.Item>
      <Nav.Item href="#" icon={<Settings />}>
        Nav item
      </Nav.Item>
    </Nav.Root>
  );
}

/** A label longer than the panel truncates instead of wrapping. */
export function LongLabel() {
  return (
    <Nav.Root aria-label="Main" style={{ width: 160 }}>
      <Nav.Item href="#" icon={<Folder />} active>
        Nav item with a much longer label
      </Nav.Item>
      <Nav.Item href="#" icon={<Folder />}>
        Nav item
      </Nav.Item>
    </Nav.Root>
  );
}
