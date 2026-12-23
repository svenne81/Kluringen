import type { RoomView } from "@/game/view";

export interface Session {
  code: string;
  token: string;
  slot: number;
  name: string;
}

export interface TvBrowserSession {
  pairingCode: string;
  token: string;
  roomCode?: string | null;
  paired?: boolean;
  audioReady?: boolean;
  view?: RoomView | null;
}

const SESSION_KEY = "vf-stora-session";
const TV_KEY = "vf-stora-tv";

export function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

export function saveSession(session: Session | null) {
  if (!session) localStorage.removeItem(SESSION_KEY);
  else localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function loadTvSession(): TvBrowserSession | null {
  try {
    const raw = localStorage.getItem(TV_KEY);
    return raw ? (JSON.parse(raw) as TvBrowserSession) : null;
  } catch {
    return null;
  }
}

export function saveTvSession(session: TvBrowserSession | null) {
  if (!session) localStorage.removeItem(TV_KEY);
  else localStorage.setItem(TV_KEY, JSON.stringify(session));
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: { "content-type": "application/json", ...(init?.headers ?? {}) },
  });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) throw new Error(data.error || "Något gick fel.");
  return data;
}

export type WatchStatus = "ansluten" | "ateransluter";

export function watchRoom(
  code: string,
  onVersion: () => void,
  onStatus?: (status: WatchStatus) => void,
): () => void {
  let stopped = false;
  let source: EventSource | null = null;
  let poll: number | undefined;
  let socket: WebSocket | null = null;
  let retry: number | undefined;
  let attempt = 0;
  let sseRetry: number | undefined;

  const refresh = () => {
    if (!stopped) onVersion();
  };

  const setStatus = (status: WatchStatus) => {
    if (!stopped) onStatus?.(status);
  };

  const connectSocket = () => {
    if (stopped) return;
    try {
      const protocol = window.location.protocol === "https:" ? "wss" : "ws";
      socket = new WebSocket(`${protocol}://${window.location.host}/ws?code=${encodeURIComponent(code)}`);
      socket.addEventListener("open", () => {
        attempt = 0;
        setStatus("ansluten");
        refresh();
      });
      socket.addEventListener("message", refresh);
      socket.addEventListener("error", () => socket?.close());
      socket.addEventListener("close", () => {
        socket = null;
        if (stopped) return;
        setStatus("ateransluter");
        const delay = Math.min(10_000, 500 * 2 ** attempt);
        attempt += 1;
        retry = window.setTimeout(connectSocket, delay);
      });
    } catch {
      socket = null;
      if (stopped) return;
      setStatus("ateransluter");
      const delay = Math.min(10_000, 500 * 2 ** attempt);
      attempt += 1;
      retry = window.setTimeout(connectSocket, delay);
    }
  };

  const connectEvents = () => {
    if (stopped) return;
    source?.close();
    source = new EventSource(`/api/events?code=${encodeURIComponent(code)}`);
    source.onmessage = refresh;
    source.onerror = () => {
      source?.close();
      source = null;
      if (stopped) return;
      sseRetry = window.setTimeout(connectEvents, 1500);
    };
  };

  connectSocket();
  connectEvents();
  poll = window.setInterval(refresh, 1500);

  return () => {
    stopped = true;
    source?.close();
    socket?.close();
    if (poll) window.clearInterval(poll);
    if (retry) window.clearTimeout(retry);
    if (sseRetry) window.clearTimeout(sseRetry);
  };
}

export type { RoomView };
