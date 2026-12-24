import { useEffect, useState } from "react";

/** Format seconds as MM:SS for the live timer readout (e.g. "00:42"). */
export function formatDuration(seconds: number): string {
  const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/** Format seconds compactly for banners and result lines (e.g. "0:42" or "2:05"). */
export function formatShortDuration(seconds: number): string {
  const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

/**
 * Calm, optional 1-second puzzle timer. Runs only while `active` is true
 * and resets whenever `resetKey` (e.g. weekId + slot) changes.
 */
export function usePuzzleTimer(active: boolean, resetKey: string): {
  elapsed: number;
  reset: () => void;
} {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    setElapsed(0);
  }, [resetKey]);

  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [active, resetKey]);

  return {
    elapsed,
    reset: () => setElapsed(0),
  };
}
