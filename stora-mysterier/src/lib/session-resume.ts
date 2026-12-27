/**
 * Decides what happens when PhoneApp restores a saved localStorage session on page load.
 *
 * - Games still in progress (lobby/active) resume seamlessly.
 * - A finished case (solved / revealed, i.e. the resolution screen) must NOT trap the
 *   player on the resolution when they revisit the start page. Instead the home/catalog
 *   is shown with a dismissible "completed case" banner that can reopen the resolution.
 * - An explicit link with ?kod=/?code= for the saved code counts as intent to open that
 *   case, so it resumes (including its resolution).
 * - Arriving via the TV QR code (?tv=TV-XXXX) with a saved in-progress game must NOT silently
 *   drop the player into the old case: the phone asks whether to continue that case (and
 *   connect the TV) or start a new case / enter a new code (the TV code stays remembered).
 * - Arriving via the TV QR code with a saved finished case lands on home (with the
 *   completed-case banner) and the TV is never auto-paired to the finished case.
 */

export interface RestorableRoomState {
  status?: string | null;
  consumed?: boolean | null;
}

export type RestoredSessionPlacement = "resume" | "home" | "home-completed-banner" | "choose";

/** True when the room is finished and the phone would show the resolution screen. */
export function isFinishedCaseView(view: RestorableRoomState | null | undefined): boolean {
  if (!view) return false;
  if (view.consumed === true) return true;
  return view.status === "solved" || view.status === "revealed";
}

export function decideRestoredSessionPlacement(input: {
  restoredFromStorage: boolean;
  explicitCodeLink: boolean;
  view: RestorableRoomState | null | undefined;
  /** The phone was opened via the TV QR code (?tv=TV-XXXX). */
  tvPairingLink?: boolean;
}): RestoredSessionPlacement {
  if (input.tvPairingLink) {
    if (!input.restoredFromStorage) return "home";
    // Still loading the saved room: keep the home screen, never flash the old case.
    if (!input.view) return "home";
    if (isFinishedCaseView(input.view)) return "home";
    return "choose";
  }
  if (!input.restoredFromStorage) return "resume";
  if (!input.view) return "home"; // still loading — the home screen is shown meanwhile anyway
  if (input.explicitCodeLink) return "resume";
  if (isFinishedCaseView(input.view)) return "home-completed-banner";
  return "resume";
}

/**
 * TV side: a TV that reloads while its saved room is already finished (solved / revealed)
 * must not stay stuck on the old resolution with a stale pairing. It starts fresh with a
 * brand-new TV pairing code + QR code instead. While the case is being solved live (no
 * reload) the resolution keeps showing as before.
 */
export function shouldTvStartFreshOnLoad(saved: { view?: RestorableRoomState | null } | null | undefined): boolean {
  if (!saved) return false;
  return isFinishedCaseView(saved.view ?? null);
}
