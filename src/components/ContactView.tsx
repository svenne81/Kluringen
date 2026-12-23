import { CONTACT_EMAIL } from "../config/site";

export function ContactView({ onBack }: { onBack: () => void }) {
  return (
    <article className="puzzle privacy contact" data-testid="contact-view">
      <button type="button" className="back" onClick={onBack}>
        Till spelet
      </button>
      <p className="eyebrow">Hör av dig</p>
      <h2>Kontakta oss</h2>
      <p>
        Vi vill gärna höra från läsare och spelare. Skriv om du har tips, frågor, tankar om samarbete eller
        synpunkter på veckans fall — både ris och ros hjälper oss att göra Veckans Fall bättre.
      </p>
      <p>
        Mejla oss på{" "}
        <a className="contact-email" data-testid="contact-email" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
        .
      </p>
      <p>Vi läser det som kommer in och återkommer så snart vi kan.</p>
    </article>
  );
}
