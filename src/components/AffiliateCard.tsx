import { AFFILIATE, affiliateLinks } from "../config/monetization";
import { trackEvent } from "../lib/analytics";

export function AffiliateCard() {
  const links = affiliateLinks();
  if (links.length === 0) return null;

  return (
    <section className="affiliate" data-testid="affiliate-card" aria-labelledby="affiliate-title">
      <p className="eyebrow">Deckartips</p>
      <h2 id="affiliate-title">{AFFILIATE.heading}</h2>
      <p>{AFFILIATE.blurb}</p>
      <ul className="affiliate-links">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              rel="sponsored noopener noreferrer"
              target="_blank"
              onClick={() => trackEvent("affiliate_clicked", { partner_name: link.label, placement: "weekend_result" })}
            >
              {link.label}
            </a>
            <span className="disclosure">{AFFILIATE.disclosure}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
