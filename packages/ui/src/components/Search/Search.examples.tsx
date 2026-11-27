import { Search } from "./Search.js";

export function Default() {
  return <Search label="Search" placeholder="Search" />;
}

export function WithValue() {
  return <Search label="Search" placeholder="Search" defaultValue="Search query" />;
}

export function Disabled() {
  return <Search label="Search" placeholder="Search" disabled />;
}
