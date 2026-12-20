export function HowItWorks() {
  return (
    <section className="how" aria-labelledby="how-title" data-testid="how-it-works">
      <h2 id="how-title">Så fungerar Veckans Fall</h2>
      <p>
        Varje vardag kommer <strong>dagens kluring</strong> — ett kort pussel i ord, logik, siffror eller chiffer.
        Du har <strong>tre försök</strong>. När svaret stämmer låses en ledtråd upp till{" "}
        <strong>veckans deckarmysterium</strong>. Missar du alla tre försöken låses dagens kluring, och den
        ledtråden uteblir.
      </p>
      <p>
        På lördag och söndag öppnas fallet. Du har <strong>fem försök</strong> att lämna gärningsperson och det
        alibi som spricker. Fem ledtrådar räcker för ett enda svar. Missade dagar går att ta igen gratis, men
        varje kluring har samma försöksgräns. Löser du måndag–fredag på rätt dag, på första försöket och utan
        hjälpledtråd får du dessutom veckans 6:e bonusledtråd. Att visa ledtråden tar bort den chansen, men
        dagens vanliga ledtråd går fortfarande att låsa upp.
      </p>
    </section>
  );
}
