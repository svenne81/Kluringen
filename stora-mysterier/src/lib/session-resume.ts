/**
 * Decides what happens when PhoneApp restores a saved localStorage session on page load.
 *
 * - Games still in progress (lobby/active) resume seamlessly.
 * - A finished case (solved / revealed, i.e. the resolution screen) must NOT trap the
 *   player on the resolution when they revisit the start page. Instead the home/catalog
 *   is shown with a dismissible "completed case" banner that can reopen the resolution.
 * - An explicit link with ?kod=/?code= for the saved code counts as intent to open that
 *   case, so it resumes (including its resolution).
 */

export interface RestorableRoomState {
  status?: string | null;
  consumed?: boolean | null;
}

export type RestoredSessionPlacement = "resume" | "home" | "home-completed-banner";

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
}): RestoredSessionPlacement {
  if (!input.restoredFromStorage) return "resume";
  if (!input.view) return "home"; // still loading — the home screen is shown meanwhile anyway
  if (input.explicitCodeLink) return "resume";
  if (isFinishedCaseView(input.view)) return "home-completed-banner";
  return "resume";
}
