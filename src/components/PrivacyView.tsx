export function PrivacyView({ onBack }: { onBack: () => void }) {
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
        nollställa veckan i sidfoten eller tömma webbplatsdata i webbläsaren.
      </p>
      <h3>Cookies och annonser</h3>
      <p>
        Spelet sätter inga egna spårningscookies. Om Google AdSense senare kopplas in kan Google använda cookies
        eller liknande teknik för att visa och mäta annonser, enligt Googles egen policy. Tills dess visas bara en
        redaktionell ruta utan annonsnätverk.
      </p>
      <h3>Affiliate-länkar</h3>
      <p>
        På helgens resultatsida kan det finnas länkar märkta <strong>Annonslänk</strong> till exempelvis Storytel,
        Nextory eller Live it. Om du klickar lämnar du Veckans Fall. De tjänsterna har egna integritetsvillkor.
      </p>
      <h3>Kontakt</h3>
      <p>Frågor om integritet kan ställas via den kontaktväg som anges på veckansfall.se.</p>
    </article>
  );
}
