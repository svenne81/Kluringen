import { useEffect, useState } from "react";
import type { DebriefView } from "@/game/resolution";
import type { Locale } from "@/i18n";

async function firstExistingVideo(candidates: string[]): Promise<string | null> {
  for (const url of candidates) {
    try {
      const res = await fetch(url, { method: "HEAD" });
      const type = res.headers.get("content-type") ?? "";
      if (res.ok && type.startsWith("video/")) return url;
    } catch {
      // Prova nästa kandidat.
    }
  }
  return null;
}

export function useExistingVideo(candidates: string[] | undefined): string | null {
  return useExistingVideoState(candidates).src;
}

export function useExistingVideoState(candidates: string[] | undefined): { src: string | null; pending: boolean } {
  const key = (candidates ?? []).join("|");
  const [src, setSrc] = useState<string | null>(null);
  const [pending, setPending] = useState(Boolean(key));
  useEffect(() => {
    let alive = true;
    const list = key ? key.split("|") : [];
    if (list.length === 0) {
      setSrc(null);
      setPending(false);
      return;
    }
    setPending(true);
    void firstExistingVideo(list).then((found) => {
      if (!alive) return;
      setSrc(found);
      setPending(false);
    });
    return () => {
      alive = false;
    };
  }, [key]);
  return { src, pending };
}

const KIND_LABEL: Record<Locale, Record<string, string>> = {
  sv: { evidence: "Bevis", testimony: "Vittnesmål", hidden: "Dolt spår" },
  en: { evidence: "Evidence", testimony: "Testimony", hidden: "Hidden clue" },
};

export function DebriefPanel({
  debrief,
  locale,
  variant,
  muted,
}: {
  debrief: DebriefView;
  locale: Locale;
  variant: "phone" | "tv";
  muted: boolean;
}) {
  const en = locale === "en";
  const video = useExistingVideo(debrief.videoCandidates);
  const groups = (["evidence", "testimony", "hidden"] as const).map((kind) => ({
    kind,
    found: debrief.found.filter((c) => c.kind === kind),
    missed: debrief.missed.filter((c) => c.kind === kind),
  }));
  return (
    <div className={"debrief debrief-" + variant} data-testid="debrief-panel">
      {video ? (
        <div className="debrief-video" data-testid="resolution-video">
          <p className="kicker">{en ? "Resolution film" : "Upplösningens film"}</p>
          <video src={video} controls playsInline preload="metadata" muted={muted} />
          {muted ? <p className="fine">{en ? "Sound plays only on the TV." : "Ljudet spelas bara på TV:n."}</p> : null}
        </div>
      ) : null}

      <section className="debrief-timeline">
        <h3>{en ? "Timeline of what happened" : "Tidslinje över vad som hände"}</h3>
        <ol>
          {debrief.timeline.map((row, i) => (
            <li key={i}>
              {row.time ? <span className="debrief-time">{row.time}</span> : <span className="debrief-time debrief-time-none">{en ? "Before" : "Före"}</span>}
              <span>{row.time ? row.text.replace(/^\s*\d{1,2}[:.]\d{2}(?:\s*[–-]\s*\d{1,2}[:.]\d{2})?\s*[:–-]\s*/, "") : row.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="debrief-clues">
        <section data-testid="debrief-found">
          <h3>{en ? "Clues your team found" : "Ledtrådar laget hittade"} <small>{debrief.found.length}</small></h3>
          {groups.map((g) =>
            g.found.length ? (
              <div key={g.kind}>
                <p className="debrief-kind">{KIND_LABEL[locale][g.kind]} · {g.found.length}</p>
                <ul>{g.found.map((c) => <li key={c.kind + c.id}>{c.title}</li>)}</ul>
              </div>
            ) : null,
          )}
          {debrief.found.length === 0 ? <p className="fine">{en ? "None." : "Inga."}</p> : null}
        </section>
        <section data-testid="debrief-missed">
          <h3>{en ? "Clues your team missed" : "Ledtrådar laget missade"} <small>{debrief.missed.length}</small></h3>
          {groups.map((g) =>
            g.missed.length ? (
              <div key={g.kind}>
                <p className="debrief-kind">{KIND_LABEL[locale][g.kind]} · {g.missed.length}</p>
                <ul>{g.missed.map((c) => <li key={c.kind + c.id}>{c.title}</li>)}</ul>
              </div>
            ) : null,
          )}
          {debrief.missed.length === 0 ? <p className="fine">{en ? "None — you found everything." : "Inga — ni hittade allt."}</p> : null}
        </section>
      </div>
    </div>
  );
}
