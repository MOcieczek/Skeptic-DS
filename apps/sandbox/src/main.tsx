import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@skeptic-ds/tokens/css";
import "@skeptic-ds/ui/fonts.css";
import "@skeptic-ds/ui/styles.css";

import { App } from "./App.js";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
