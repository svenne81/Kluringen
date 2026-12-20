import { useEffect } from "react";
import { ADSENSE, adsenseConfigured } from "../config/monetization";

export function AdSlot() {
  const live = adsenseConfigured();

  useEffect(() => {
    if (!live) return;
    const existing = document.querySelector(
      'script[data-veckansfall-adsense], script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]',
    );
    if (!existing) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(ADSENSE.clientId)}`;
      script.crossOrigin = "anonymous";
      script.dataset.veckansfallAdsense = "true";
      document.head.appendChild(script);
    }
    try {
      const ads = ((window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle ??= []);
      ads.push({});
    } catch {
      /* AdSense may be blocked; the reserved slot still holds the layout. */
    }
  }, [live]);

  if (live) {
    return (
      <aside className="ad-slot is-live" data-testid="ad-slot" aria-label="Annons">
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client={ADSENSE.clientId}
          data-ad-slot={ADSENSE.slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  return (
    <aside className="ad-slot" data-testid="ad-slot" aria-label="Redaktionell ruta">
      <p className="eyebrow">Från redaktionen</p>
      <p>En kluring om dagen räcker. Tre försök på vardagar, fem på helgen. Missade dagar går att ta igen.</p>
    </aside>
  );
}
