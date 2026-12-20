import { ENABLE_PAID_RESET } from "../config/monetization";

/**
 * Hidden hook for a later paid reset. While ENABLE_PAID_RESET is false,
 * nothing purchasable or "coming soon" is shown to players.
 */
export function PaidResetOffer({ failed }: { failed: boolean }) {
  if (!failed) return null;
  return (
    <>
      <span hidden data-paid-reset={ENABLE_PAID_RESET ? "on" : "off"} data-testid="paid-reset-hook" />
      {ENABLE_PAID_RESET ? (
        <button type="button" className="ghost" data-testid="paid-reset">
          Återställ försöken
        </button>
      ) : null}
    </>
  );
}
