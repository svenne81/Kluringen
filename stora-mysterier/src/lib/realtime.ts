import { subscribe } from "./hub";
import { roomVersion } from "./store";

export function sseStream(roomCode: string, signal: AbortSignal): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  let closed = false;
  let lastVersion = -1;
  let unsubscribe = () => {};
  let timer: ReturnType<typeof setInterval> | undefined;

  return new ReadableStream({
    start(controller) {
      const send = (payload: unknown) => {
        if (closed) return;
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
      };
      const tick = async () => {
        const version = await roomVersion(roomCode);
        if (version == null || version === lastVersion) return;
        lastVersion = version;
        send({ version });
      };
      unsubscribe = subscribe(roomCode, () => {
        void tick();
      });
      void tick();
      timer = setInterval(() => {
        void tick();
      }, 1000);
      const stop = () => {
        if (closed) return;
        closed = true;
        unsubscribe();
        if (timer) clearInterval(timer);
        try {
          controller.close();
        } catch {
          // The client already went away.
        }
      };
      signal.addEventListener("abort", stop);
      setTimeout(stop, 25_000);
    },
    cancel() {
      closed = true;
      unsubscribe();
      if (timer) clearInterval(timer);
    },
  });
}
