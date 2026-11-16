/** Pulls jest-dom's matcher typings (toHaveAttribute, etc.) into vitest's Assertion interface. */
import "@testing-library/jest-dom/vitest";

/** jest-axe only ships Jest matcher typings — add toHaveNoViolations to vitest's Assertion too. */
declare module "vitest" {
  interface Assertion<T = unknown> {
    toHaveNoViolations(): T;
  }
}
