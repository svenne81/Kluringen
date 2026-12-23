import { DurableObject } from "cloudflare:workers";
import {
  applyAction,
  assignToken,
  createLobbyRoom,
  joinRoom,
  markTvAudio,
  markTvSeen,
  normalizeName,
  refreshStatus,
  type RoomAction,
} from "../game/engine";
import type { RoomState } from "../game/types";
import { buildView } from "../game/view";
import { newId, newToken } from "../lib/ids";
import type { Env } from "./env";

interface JoinBody {
  code: string;
  caseId: string;
  name: string;
  slot?: number;
  token?: string;
  now: string;
}

export class CaseRoom extends DurableObject<Env> {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    if (request.headers.get("Upgrade") === "websocket") {
      const pair = new WebSocketPair();
      this.ctx.acceptWebSocket(pair[1]);
      return new Response(null, { status: 101, webSocket: pair[0] });
    }

    const now = new Date(url.searchParams.get("now") ?? Date.now());
    if (url.pathname === "/join" && request.method === "POST") {
      return Response.json(await this.join((await request.json()) as JoinBody));
    }
    if (url.pathname === "/act" && request.method === "POST") {
      const body = (await request.json()) as { token: string; action: RoomAction; now: string };
      return Response.json(await this.act(body.token, body.action, new Date(body.now)));
    }
    if (url.pathname === "/player" && request.method === "GET") {
      const token = url.searchParams.get("token") ?? "";
      const view = await this.playerView(token, now);
      if (!view) return Response.json({ error: "Sessionen saknas." }, { status: 404 });
      return Response.json({ view });
    }
    if (url.pathname === "/preview" && request.method === "GET") {
      return Response.json(await this.preview(now));
    }
    if (url.pathname === "/tv" && request.method === "GET") {
      const pairingCode = url.searchParams.get("pairingCode") ?? "";
      const token = url.searchParams.get("token") ?? "";
      return Response.json(await this.tvView(pairingCode, token, now));
    }
    if (url.pathname === "/tv-audio" && request.method === "POST") {
      return Response.json(await this.unlockAudio(now));
    }
    if (url.pathname === "/version" && request.method === "GET") {
      const room = await this.load(now);
      return Response.json({ version: room?.version ?? null, status: room?.status ?? null });
    }
    if (url.pathname === "/room" && request.method === "GET") {
      return Response.json({ room: await this.load(now) });
    }
    return Response.json({ error: "Okänd rumsbegäran." }, { status: 404 });
  }

  async webSocketMessage(): Promise<void> {
    // Clients only listen for version broadcasts.
  }

  async webSocketClose(ws: WebSocket): Promise<void> {
    ws.close();
  }

  private async load(now: Date): Promise<RoomState | null> {
    const stored = await this.ctx.storage.get<RoomState>("room");
    if (!stored) return null;
    const room = refreshStatus(
      { ...stored, tv: { ...stored.tv, lastSeenAt: stored.tv.lastSeenAt ?? null } },
      now,
    );
    if (room.status !== stored.status) await this.save(room, false);
    return room;
  }

  private async save(room: RoomState, announce = true): Promise<void> {
    await this.ctx.storage.put("room", room);
    if (announce) this.broadcast(room.version);
  }

  private broadcast(version: number): void {
    const payload = JSON.stringify({ version });
    for (const socket of this.ctx.getWebSockets()) {
      try {
        socket.send(payload);
      } catch {
        // The client already went away.
      }
    }
  }

  private async join(body: JoinBody) {
    const now = new Date(body.now);
    let room = await this.load(now);
    if (!room) {
      room = createLobbyRoom({ id: newId("rum"), code: body.code, caseId: body.caseId, now });
    }
    const joined = joinRoom(room, {
      name: normalizeName(body.name),
      slot: body.slot,
      token: body.token,
      now,
    });
    if ("error" in joined) return { error: joined.error.message, code: joined.error.code };
    let next = joined.room;
    let token = joined.slot.token;
    if (!token) {
      token = newToken();
      next = assignToken(next, joined.slot.slot, token);
    }
    await this.save(next);
    return {
      token,
      slot: joined.slot.slot,
      view: buildView(next, { kind: "player", slot: joined.slot.slot, token }, now),
      room: next,
    };
  }

  private async act(token: string, action: RoomAction, now: Date) {
    const room = await this.load(now);
    if (!room) return { error: "Rummet saknas." };
    const result = applyAction(room, token, action, now);
    if ("error" in result) return { error: result.error.message };
    await this.save(result.room);
    const player = result.room.slots.find((slot) => slot.token === token);
    return {
      view: buildView(
        result.room,
        player ? { kind: "player", slot: player.slot, token } : { kind: "public" },
        now,
      ),
      message: result.message,
      room: result.room,
    };
  }

  private async playerView(token: string, now: Date) {
    const room = await this.load(now);
    if (!room) return null;
    const player = room.slots.find((slot) => slot.token === token);
    if (!player) return null;
    return buildView(room, { kind: "player", slot: player.slot, token }, now);
  }

  private async preview(now: Date) {
    const room = await this.load(now);
    if (!room) return { error: "Rummet saknas." };
    return {
      code: room.code,
      status: room.status,
      players: room.slots.map((slot) => ({ slot: slot.slot, name: slot.name, isHost: slot.isHost })),
      consumed: room.status === "solved" || room.status === "revealed",
      room,
    };
  }

  private async tvView(pairingCode: string, token: string, now: Date) {
    const room = await this.load(now);
    if (!room || !room.tv.paired || room.tv.pairingCode !== pairingCode) {
      return { paired: false as const, view: null, room };
    }
    const seen = markTvSeen(room, now);
    await this.save(seen, false);
    return {
      paired: true as const,
      view: buildView(seen, { kind: "tv", token }, now),
      room: seen,
    };
  }

  private async unlockAudio(now: Date) {
    const room = await this.load(now);
    if (room) await this.save(markTvAudio(room, true));
    return { ok: true };
  }
}
