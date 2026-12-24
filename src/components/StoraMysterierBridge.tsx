const SPELA_URL = "https://spela.veckansfall.se/";
const GIFT_URL = "https://spela.veckansfall.se/#kop";

export function StoraMysterierBridge() {
  return (
    <section className="sm-bridge" aria-labelledby="sm-bridge-title" data-testid="sm-bridge">
      <p className="eyebrow sm-bridge-kicker">Nytt från redaktionen · Kvällsspel</p>
      <h2 id="sm-bridge-title">Stora Mysterier</h2>
      <p className="sm-bridge-lead">
        Lös ett helt brottsfall tillsammans i vardagsrummet. Var och en följer utredningen i sin egen mobil
        (1–4 mobiler), och vill ni ha den stora bilden kopplar ni in en TV som korktavla med bevis, foton och
        röda trådar.
      </p>
      <p className="sm-bridge-case">
        Första fallet: <em>Mysteriet vid Grisslehamns färjeläge</em> – ungefär 90–150 minuters utredning bland
        bryggor, båthus och tysta vittnen i Roslagen.
      </p>
      <ul className="sm-bridge-facts" aria-label="Snabbfakta">
        <li>1–4 mobiler + valfri TV</li>
        <li>Engångsköp 129 kr</li>
        <li>Inget abonnemang</li>
        <li>Finns som presentkort</li>
      </ul>
      <div className="sm-bridge-actions">
        <a className="primary sm-bridge-primary" data-testid="sm-bridge-explore" href={SPELA_URL}>
          Utforska Stora Mysterier <span aria-hidden="true">→</span>
        </a>
        <a className="ghost sm-bridge-gift" data-testid="sm-bridge-gift" href={GIFT_URL}>
          Ge bort som present
        </a>
      </div>
    </section>
  );
}
