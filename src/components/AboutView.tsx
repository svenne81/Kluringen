import type { MouseEvent } from "react";
import { CONTACT_PATH } from "../config/site";
import { hrefForPath } from "../lib/routes";

export function AboutView({
  onBack,
  onContact,
}: {
  onBack: () => void;
  onContact: () => void;
}) {
  function openContact(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onContact();
  }

  return (
    <article className="puzzle privacy about" data-testid="about-view">
      <button type="button" className="back" onClick={onBack}>
        Till spelet
      </button>
      <p className="eyebrow">Om Veckans Fall</p>
      <h2>Om oss</h2>
      <p>
        Veckans Fall är ett svenskt, oberoende projekt för alla som gillar deckare, gåtor och pussel. Här
        publicerar vi nya kluriga deckargåtor och mysterier varje vecka — helt gratis att spela i webbläsaren.
      </p>
      <h3>Vad sajten är</h3>
      <p>
        Måndag till fredag kommer <strong>dagens kluring</strong>: ett kort pussel i ord, logik, siffror eller
        chiffer. Varje löst vardag låser upp en ledtråd. På lördag och söndag öppnas{" "}
        <strong>veckans deckarmysterium</strong>, där ledtrådarna hjälper dig att se vem som gjorde det och vilket
        alibi som spricker.
      </p>
      <p>
        Tidigare fall ligger kvar i arkivet, så du kan ta igen en missad vecka när det passar. Inget konto behövs.
        Framsteg sparas i webbläsaren på din egen enhet.
      </p>
      <h3>Så fungerar veckans fall</h3>
      <p>
        Varje vardag har tre försök. Helgmysteriet har fem. Missade dagar går att ta igen gratis, men
        försöksgränsen är densamma. Löser du måndag–fredag på rätt dag, på första försöket och utan hjälpledtråd
        får du dessutom veckans extra bonusledtråd.
      </p>
      <h3>Vilka som gör det</h3>
      <p>
        Veckans Fall görs som ett litet, oberoende svenskt projekt. Vi skriver fallen för kafferasten,
        helgfrukosten och stunden när man vill tänka lite extra. Har du tips, frågor eller synpunkter är du
        välkommen att höra av dig via{" "}
        <a className="inline-link" data-testid="about-contact-link" href={hrefForPath(CONTACT_PATH)} onClick={openContact}>
          Kontakta oss
        </a>
        .
      </p>
    </article>
  );
}
