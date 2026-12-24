import { createServer } from "node:http";
import { WebSocketServer } from "ws";
import { subscribe } from "../src/lib/hub";
import { normalizeCode } from "../src/game/engine";

export function startWsServer(port = 0) {
  const server = createServer();
  const wss = new WebSocketServer({ server, path: "/ws" });
  wss.on("connection", (socket, request) => {
    const url = new URL(request.url ?? "", "http://127.0.0.1");
    const code = normalizeCode(url.searchParams.get("code") ?? "");
    const stop = subscribe(code, (version) => {
      if (socket.readyState === socket.OPEN) socket.send(JSON.stringify({ version }));
    });
    socket.on("close", stop);
  });
  return new Promise<{ port: number; close: () => Promise<void> }>((resolve) => {
    server.listen(port, "127.0.0.1", () => {
      const address = server.address();
      const bound = typeof address === "object" && address ? address.port : port;
      resolve({
        port: bound,
        close: () =>
          new Promise((done, fail) => {
            wss.close();
            server.close((error) => (error ? fail(error) : done()));
          }),
      });
    });
  });
}
