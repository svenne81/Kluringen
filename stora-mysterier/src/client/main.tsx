import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/source-sans-3";
import "@fontsource/caveat/500.css";
import "@fontsource/caveat/700.css";
import "../app/globals.css";
import { AdminApp } from "../components/AdminApp";
import { GiftCardPage } from "../components/GiftCardPage";
import { PhoneApp } from "../components/PhoneApp";
import { ThankYouPage } from "../components/ThankYouPage";

function Root() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === "/admin") return <AdminApp />;
  if (path === "/tack") return <ThankYouPage />;
  if (path === "/presentkort") return <GiftCardPage />;
  return <PhoneApp />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
