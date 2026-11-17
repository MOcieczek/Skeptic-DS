import { Search } from "./Search.js";

export function Default() {
  return <Search label="Search" placeholder="Search plan, customers, templates" />;
}

export function WithValue() {
  return (
    <Search
      label="Search"
      placeholder="Search plan, customers, templates"
      defaultValue="Passport"
    />
  );
}

export function Disabled() {
  return <Search label="Search" placeholder="Search plan, customers, templates" disabled />;
}
