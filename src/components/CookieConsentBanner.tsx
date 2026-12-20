export function CookieConsentBanner({
  onAccept,
  onNecessary,
  onPrivacy,
}: {
  onAccept: () => void;
  onNecessary: () => void;
  onPrivacy: () => void;
}) {
  return (
    <aside
      className="cookie-banner"
      data-testid="cookie-banner"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-copy"
    >
      <div className="cookie-banner-inner">
        <p className="eyebrow" id="cookie-banner-title">
          Cookies
        </p>
        <p id="cookie-banner-copy">
          Vi använder cookies för att mäta statistik och (framöver) visa annonser som håller Veckans Fall gratis.
          Dina spelresultat sparas alltid lokalt i din webbläsare.{" "}
          <button type="button" className="cookie-privacy-link" data-testid="cookie-privacy-link" onClick={onPrivacy}>
            Integritetspolicy
          </button>
        </p>
        <div className="cookie-banner-actions">
          <button type="button" className="primary" data-testid="cookie-accept" onClick={onAccept}>
            Godkänn
          </button>
          <button type="button" className="ghost" data-testid="cookie-necessary" onClick={onNecessary}>
            Endast nödvändiga
          </button>
        </div>
      </div>
    </aside>
  );
}
