import type { RoomView } from "@/game/view";

export interface Session {
  code: string;
  token: string;
  slot: number;
  name: string;
}

const SESSION_KEY = "vf-stora-session";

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

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: { "content-type": "application/json", ...(init?.headers ?? {}) },
  });
  const data = (await response.json().catch(() => ({}))) as T & { error?: string };
  if (!response.ok) throw new Error(data.error || "Något gick fel.");
  return data;
}

export function watchRoom(code: string, onVersion: () => void): () => void {
  let stopped = false;
  let source: EventSource | null = null;
  let poll: number | undefined;
  let socket: WebSocket | null = null;

  const refresh = () => {
    if (!stopped) onVersion();
  };

  try {
    const protocol = window.location.protocol === "https:" ? "wss" : "ws";
    socket = new WebSocket(`${protocol}://${window.location.host}/ws?code=${encodeURIComponent(code)}`);
    socket.addEventListener("message", refresh);
    socket.addEventListener("error", () => socket?.close());
  } catch {
    socket = null;
  }

  source = new EventSource(`/api/events?code=${encodeURIComponent(code)}`);
  source.onmessage = refresh;
  poll = window.setInterval(refresh, 1500);

  return () => {
    stopped = true;
    source?.close();
    socket?.close();
    if (poll) window.clearInterval(poll);
  };
}

export type { RoomView };
