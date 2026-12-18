import { copyText } from "../game/share";

export function ShareCard({
  text,
  onToast,
}: {
  text: string;
  onToast: (message: string) => void;
}) {
  async function onCopy() {
    const ok = await copyText(text);
    onToast(ok ? "Resultatet är kopierat" : "Kunde inte kopiera. Markera texten här under.");
  }

  return (
    <section className="share" aria-label="Dela resultat">
      <h2>Dela resultat</h2>
      <pre data-testid="share-text">{text}</pre>
      <button type="button" className="primary" data-testid="copy-result" onClick={onCopy}>
        Kopiera resultat
      </button>
    </section>
  );
}
