import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/source-sans-3";
import "@fontsource/caveat/500.css";
import "@fontsource/caveat/700.css";
import "../app/globals.css";
import { AdminApp } from "../components/AdminApp";
import { GiftCardPage } from "../components/GiftCardPage";
import { HowItWorksPage } from "../components/HowItWorksPage";
import { PhoneApp } from "../components/PhoneApp";
import { ThankYouPage } from "../components/ThankYouPage";
import { resolveAppRoute } from "../lib/how-it-works";

function Root() {
  const route = resolveAppRoute(window.location.pathname);
  if (route === "admin") return <AdminApp />;
  if (route === "tack") return <ThankYouPage />;
  if (route === "presentkort") return <GiftCardPage />;
  if (route === "how-it-works") return <HowItWorksPage />;
  return <PhoneApp />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
