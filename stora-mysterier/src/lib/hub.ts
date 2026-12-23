type Listener = (version: number) => void;

const cache = globalThis as unknown as { vfHub?: Map<string, Set<Listener>> };

function rooms(): Map<string, Set<Listener>> {
  cache.vfHub ??= new Map();
  return cache.vfHub;
}

export function subscribe(roomCode: string, listener: Listener): () => void {
  const set = rooms().get(roomCode) ?? new Set<Listener>();
  set.add(listener);
  rooms().set(roomCode, set);
  return () => {
    set.delete(listener);
    if (set.size === 0) rooms().delete(roomCode);
  };
}

export function publish(roomCode: string, version: number): void {
  const set = rooms().get(roomCode);
  if (!set) return;
  for (const listener of set) listener(version);
}
