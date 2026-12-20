import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/fraunces/wght.css";
import "@fontsource-variable/source-sans-3/wght.css";
import { App } from "./App";
import { restoreCookieConsent } from "./lib/analytics";
import "./styles.css";

restoreCookieConsent();

const root = document.getElementById("root");
if (!root) throw new Error("Rotnoden saknas.");
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
