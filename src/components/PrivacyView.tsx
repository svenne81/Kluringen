import { CONTACT_EMAIL } from "../config/site";

export function PrivacyView({ onBack }: { onBack: () => void }) {
  return (
    <article className="puzzle privacy" data-testid="privacy-view">
      <button type="button" className="back" onClick={onBack}>
        Till spelet
      </button>
      <p className="eyebrow">Juridik</p>
      <h2>Integritet &amp; cookies</h2>
      <p>
        Veckans Fall kan spelas utan konto. Spelet sparar dina framsteg och ditt cookieval i webbläsarens lokala
        lagring (<code>localStorage</code>). Du kan rensa uppgifterna genom att tömma webbplatsdata i webbläsaren.
      </p>
      <p>
        I spelet laddas Googles skript för Google Analytics 4, och sajten är förberedd för annonser från Google
        AdSense. Skripten kan laddas innan du har valt cookies, och då skickas tekniska uppgifter till Google.
        Lagring för analys och annonser är avstängd tills du godkänner.
      </p>
      <p>
        Du kan när som helst ändra ditt val via <strong>Cookieinställningar</strong> i sidfoten.
      </p>
      <p>
        <a className="inline-link" href="/integritetspolicy/">
          Läs hela integritetspolicyn
        </a>
        . Där står bland annat hur uppgifter hanteras för topplistan och Stora Mysterier och vilka rättigheter du
        har.
      </p>
      <p>
        Frågor om integritet kan ställas till{" "}
        <a className="contact-email" href={"mailto:" + CONTACT_EMAIL}>
          {CONTACT_EMAIL}
        </a>{" "}
        eller via{" "}
        <a className="inline-link" href="/kontakt/">
          Kontakt
        </a>
        .
      </p>
    </article>
  );
}
