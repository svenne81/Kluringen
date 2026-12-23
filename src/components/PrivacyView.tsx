import type { MouseEvent } from "react";
import { CONTACT_EMAIL, CONTACT_PATH } from "../config/site";
import { hrefForPath } from "../lib/routes";

export function PrivacyView({ onBack, onContact }: { onBack: () => void; onContact: () => void }) {
  function openContact(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onContact();
  }

  return (
    <article className="puzzle privacy" data-testid="privacy-view">
      <button type="button" className="back" onClick={onBack}>
        Till spelet
      </button>
      <p className="eyebrow">Juridik</p>
      <h2>Integritetspolicy & cookies</h2>
      <p>
        Veckans Fall på veckansfall.se kräver inget konto. Vi samlar inte in namn, e-post eller andra
        personuppgifter för att du ska kunna spela.
      </p>
      <h3>Det som sparas i webbläsaren</h3>
      <p>
        Framsteg, försök, låsta pussel, ledtrådar, svit, vald vecka och om introduktionen är stängd sparas i{" "}
        <code>localStorage</code> på din enhet. Uppgifterna skickas inte till oss. Du kan rensa dem genom att
        tömma webbplatsdata i webbläsaren.
      </p>
      <h3>Cookies, statistik och annonser</h3>
      <p>
        Spelet sätter inga egna spårningscookies. Nödvändig lagring i webbläsaren används för spelresultat och för
        att komma ihåg ditt cookieval. Icke-nödvändiga cookies används först om du godkänner dem.
      </p>
      <p>
        Google Analytics 4 används för anonym besöks- och spelstatistik, till exempel att en kluring löstes eller att
        ett resultat delades. Google Consent Mode v2 håller analys- och annonslagring avstängd tills du väljer.
      </p>
      <p>
        Google AdSense kan använda cookies eller liknande teknik för att visa och mäta annonser, enligt Googles egen
        policy. Annonser visas när en annonsenhet är inkopplad; tills dess syns en redaktionell ruta.
      </p>
      <p>
        Du kan när som helst godkänna eller neka icke-nödvändiga cookies via <strong>Cookieinställningar</strong> i
        sidfoten.
      </p>
      <h3>Affiliate-länkar</h3>
      <p>
        På helgens resultatsida kan det finnas länkar märkta <strong>Annonslänk</strong> till exempelvis Storytel,
        Nextory eller Live it. Om du klickar lämnar du Veckans Fall. De tjänsterna har egna integritetsvillkor.
      </p>
      <h3>Kontakt</h3>
      <p>
        Frågor om integritet kan ställas till{" "}
        <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>{" "}
        eller via{" "}
        <a className="inline-link" href={hrefForPath(CONTACT_PATH)} onClick={openContact}>
          Kontakta oss
        </a>
        .
      </p>
    </article>
  );
}
