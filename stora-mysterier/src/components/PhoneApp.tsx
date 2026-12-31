import { useEffect, useMemo, useRef, useState } from "react";
import { localizeRoomView } from "@/cases/localize";
import { BoardToolsPanel } from "@/components/BoardToolsPanel";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { CaseMapTimeline } from "@/components/CaseMapTimeline";
import { boardCards, boardFilterLabel, filterBoardCards } from "@/components/CorkBoard";
import { EvidenceDocument } from "@/components/EvidenceDocument";
import { DebriefPanel, useExistingVideoState } from "@/components/DebriefPanel";
import { CaseIntroVideoOverlay } from "@/components/CaseIntroVideoOverlay";
import { TvVideoRemote } from "@/components/TvVideo";
import { GameIntroModal } from "@/components/GameIntroModal";
import { PurchasePanel } from "@/components/PurchasePanel";
import { CaseMetricsInfo } from "@/components/CaseMetricsInfo";
import { DEMO_CASE_ID, getCaseMetrics } from "@/cases/registry";
import { formatPlayTime } from "@/cases/case-metrics";
import { SuspectDossier } from "@/components/SuspectDossier";
import { TimelineAdder } from "@/components/TimelineAdder";
import { TestimonyCardAudio } from "@/components/TestimonyCardAudio";
import { getTestimonyVoiceUrl } from "@/game/testimony-voice";
import { TvRemotePanel } from "@/components/TvRemotePanel";
import { parseStageIntroClipId, RESOLUTION_CLIP_ID, stageIntroClipId, testimonyClipId } from "@/game/audio";
import type { RoomAction } from "@/game/engine";
import type { RoomView } from "@/game/view";
import { t, useLocale } from "@/i18n";
import { evidenceKindLabel } from "@/lib/evidence-kind";
import { api, loadSession, saveSession, watchRoom, type Session } from "@/lib/client";
import {
  computePhotoClueStats,
  photoClueBadgeLabel,
  computeUnreadEvidence,
  hasSeenGameIntro,
  markCaseIntroVideoSeen,
  shouldAutoPlayCaseIntroVideo,
  loadSeenEvidenceIds,
  markGameIntroSeen,
  saveSeenEvidenceIds,
} from "@/lib/playtest-ux";
import { decideRestoredSessionPlacement, isFinishedCaseView } from "@/lib/session-resume";

type Tab = "bevis" | "forhor" | "tidslinje" | "etapp" | "ledtrad" | "tavla";

function getTabs(locale: "sv" | "en"): { id: Tab; label: string }[] {
  if (locale === "en") {
    return [
      { id: "bevis", label: "Dossier & Evidence" },
      { id: "forhor", label: "Suspects & Interviews" },
      { id: "tidslinje", label: "Timeline" },
      { id: "etapp", label: "Stages & Prosecution" },
      { id: "ledtrad", label: "Stuck? Get help" },
      { id: "tavla", label: "Board & Threads" },
    ];
  }
  return [
    { id: "bevis", label: "Aktmapp & Bevis" },
    { id: "forhor", label: "Misstänkta & Förhör" },
    { id: "tidslinje", label: "Tidslinje" },
    { id: "etapp", label: "Etapper & Lösning" },
    { id: "ledtrad", label: "Kört fast? Få hjälp" },
    { id: "tavla", label: "Tavla & trådar" },
  ];
}

function formatWindowPick(from: string, to: string): string {
  if (from && to) return from + "–" + to;
  return from || to;
}

const FETCH_ERROR = "Kunde inte hämta utredningen. Försök återansluta.";

function canSeek(media: HTMLMediaElement): boolean {
  return media.seekable.length > 0 && media.seekable.end(media.seekable.length - 1) > 0;
}

export function PhoneApp() {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [tvCode, setTvCode] = useState("");
  const [session, setSession] = useState<Session | null>(null);
  const [rawView, setView] = useState<RoomView | null>(null);
  const [preview, setPreview] = useState<{ players: { slot: number; name: string }[]; status: string } | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [tab, setTab] = useState<Tab>("bevis");
  const [suspectId, setSuspectId] = useState("");
  const [claimId, setClaimId] = useState("");
  const [evidenceA, setEvidenceA] = useState("");
  const [evidenceB, setEvidenceB] = useState("");
  const [checkpointAnswer, setCheckpointAnswer] = useState("");
  const checkpointStageRef = useRef<string | null>(null);
  const [atalFrom, setAtalFrom] = useState("");
  const [atalTo, setAtalTo] = useState("");
  const [atal, setAtal] = useState({
    culprit: "",
    motive: "",
    weapon: "",
    scene: "",
    window: "",
    evidenceIds: [] as string[],
  });
  const [confirmReveal, setConfirmReveal] = useState(false);
  const [confirmHintLevel, setConfirmHintLevel] = useState<number | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);
  const [locale] = useLocale();
  /** "Ljud bara på TV:n": mobilerna spelar inget eget ljud medan en TV är kopplad. */
  const phoneMutedRef = useRef(false);
  const view = useMemo(() => (rawView ? localizeRoomView(rawView, locale) : null), [rawView, locale]);
  const resolutionHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const prevStatusRef = useRef<string | null>(null);
  // Efter åtalet (eller facit) ska resultatsidan börja överst vid sammanfattningen,
  // inte behålla scrolläget från åtalssidan långt ner.
  useEffect(() => {
    const status = view?.status ?? null;
    const prev = prevStatusRef.current;
    prevStatusRef.current = status;
    if ((status === "solved" || status === "revealed") && prev !== status) {
      const toTop = () => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        resolutionHeadingRef.current?.focus({ preventScroll: true });
      };
      toTop();
      const t1 = window.setTimeout(toTop, 60);
      const t2 = window.setTimeout(toTop, 300);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
    return undefined;
  }, [view?.status]);
  /** "Ljud bara på TV:n": mobilerna spelar inget eget ljud medan en TV är kopplad. */
  const phoneMuted = Boolean(view?.tvOnlyAudio && view?.tv.paired);
  phoneMutedRef.current = phoneMuted;
  const tabs = useMemo(() => getTabs(locale), [locale]);
  const [demoStarting, setDemoStarting] = useState(false);
  const [hostMenu, setHostMenu] = useState(false);
  const [tvFormOpen, setTvFormOpen] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const briefingAudioRef = useRef<HTMLAudioElement | null>(null);
  const [briefingLocalPlaying, setBriefingLocalPlaying] = useState(false);
  const briefingAutoPlayedRoom = useRef<string | null>(null);
  const startedPlayback = useRef("");
  const testimonyRef = useRef<HTMLDivElement | null>(null);
  const attemptedTv = useRef("");
  const [introOpen, setIntroOpen] = useState(false);
  const introAutoChecked = useRef(false);
  const [introVideoOpen, setIntroVideoOpen] = useState(false);
  const probedIntroVideoState = useExistingVideoState(view?.introVideoCandidates ?? (view?.introVideoUrl ? [view.introVideoUrl] : []));
  const probedIntroVideo = probedIntroVideoState.src;
  const introVideoSrc = view?.introVideoUrl ?? probedIntroVideo;
  const introVideoCheckedRoom = useRef<string | null>(null);
  const introVideoWasAuto = useRef(false);
  const [localIntroFallback, setLocalIntroFallback] = useState(false);
  const [tvAutoGuide, setTvAutoGuide] = useState<"none" | "send" | "wait">("none");
  const tvAutoGuideSent = useRef(false);
  const tvGuideBlocked = useRef(false);
  const [seenEvidenceIds, setSeenEvidenceIds] = useState<string[]>([]);
  const [collapsedEvidence, setCollapsedEvidence] = useState<Record<string, boolean>>({});
  const [collapsedTestimonies, setCollapsedTestimonies] = useState<Record<string, boolean>>({});
  const [collapsedSuspects, setCollapsedSuspects] = useState<Record<string, boolean>>({});
  // Restored saved session: "pending" until the room state is known, then "parked" if the
  // case is already finished (home + banner instead of trapping the player on the resolution).
  const [restoredVisit, setRestoredVisit] = useState<"none" | "pending" | "parked">("none");
  const [completedBannerDismissed, setCompletedBannerDismissed] = useState(false);
  // Opened via the TV QR code (?tv=TV-XXXX) while a saved mobile session existed.
  const [tvQrRestore, setTvQrRestore] = useState(false);
  // "pending": saved room still loading · "choose": ask continue vs new case ·
  // "continued": player chose to continue the saved case · "new": player chose a new case ·
  // "finished": saved case already solved → home, TV is not paired to it.
  const [tvQrChoice, setTvQrChoice] = useState<"none" | "pending" | "choose" | "continued" | "new" | "finished">("none");
  const [newEvidenceToast, setNewEvidenceToast] = useState<{ count: number; stage: number | null } | null>(null);
  const prevRoomEvidenceRef = useRef<{ code: string; ids: string[] } | null>(null);

  // Atmospheric intro clip: auto-play once per room at Etapp 1, before the quick guide.
  useEffect(() => {
    if (!view?.code || view.status !== "active") return;
    if (introVideoCheckedRoom.current === view.code) return;
    if (!view.introVideoUrl && probedIntroVideoState.pending) return;
    introVideoCheckedRoom.current = view.code;
    if (shouldAutoPlayCaseIntroVideo(view ? { ...view, introVideoUrl: introVideoSrc } : view)) {
      markCaseIntroVideoSeen(view.code);
      if (view.tv.paired) {
        tvGuideBlocked.current = true;
        setTvAutoGuide("send");
      } else {
        introVideoWasAuto.current = true;
        setIntroVideoOpen(true);
      }
    }
  }, [view?.code, view?.status, view?.introVideoUrl, introVideoSrc, probedIntroVideoState.pending]);

  useEffect(() => {
    if (view?.status === "active" && !introAutoChecked.current) {
      // Wait until the intro clip decision is made, and while the clip is playing.
      if (tvGuideBlocked.current) return;
      if (introVideoSrc && introVideoCheckedRoom.current !== view.code) return;
      if (introVideoOpen || introVideoWasAuto.current || tvAutoGuide !== "none") return;
      introAutoChecked.current = true;
      if (!hasSeenGameIntro()) {
        setIntroOpen(true);
      }
    }
  }, [view?.status, view?.code, view?.introVideoUrl, introVideoOpen, tvAutoGuide]);

  useEffect(() => {
    if (!view?.code) return;
    setSeenEvidenceIds(loadSeenEvidenceIds(view.code));
  }, [view?.code]);

  useEffect(() => {
    if (!view?.code || view.status !== "active") return;
    const currentIds = view.evidence.map((e) => e.id);
    const prev = prevRoomEvidenceRef.current;
    if (prev && prev.code === view.code) {
      const prevSet = new Set(prev.ids);
      const newlyAdded = view.evidence.filter((e) => !prevSet.has(e.id));
      if (newlyAdded.length > 0) {
        const maxStage = newlyAdded.reduce<number | null>(
          (max, item) => (max === null || item.stage > max ? item.stage : max),
          null,
        );
        setNewEvidenceToast({ count: newlyAdded.length, stage: maxStage });
        // Ensure newly arrived evidence is expanded so players see it right away.
        setCollapsedEvidence((old) => {
          const next = { ...old };
          for (const item of newlyAdded) next[item.id] = false;
          return next;
        });
      }
    }
    prevRoomEvidenceRef.current = { code: view.code, ids: currentIds };
  }, [view?.code, view?.status, view?.evidence]);

  const effectiveSeenEvidenceIds = useMemo(() => {
    const roomSeen = view?.onboarding?.seenEvidenceIds ?? [];
    if (roomSeen.length === 0) return seenEvidenceIds;
    return Array.from(new Set([...seenEvidenceIds, ...roomSeen]));
  }, [seenEvidenceIds, view?.onboarding?.seenEvidenceIds]);

  function markEvidenceSeen(id: string) {
    if (!view?.code) return;
    setSeenEvidenceIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      saveSeenEvidenceIds(view.code, next);
      return next;
    });
    if (!view.onboarding?.seenEvidenceIds.includes(id)) {
      void act({ type: "markSeen", kind: "evidence", id });
    }
  }

  function markAllEvidenceSeen() {
    if (!view?.code) return;
    const allIds = view.evidence.map((e) => e.id);
    setSeenEvidenceIds(allIds);
    saveSeenEvidenceIds(view.code, allIds);
    void act({ type: "markSeen", kind: "evidence", ids: allIds });
  }

  function closeIntro() {
    markGameIntroSeen();
    setIntroOpen(false);
  }

  function closeIntroVideo() {
    setIntroVideoOpen(false);
    setLocalIntroFallback(false);
    if (introVideoWasAuto.current) {
      introVideoWasAuto.current = false;
      // Cinematic order: intro clip first, then the quick guide if it has not been seen yet.
      if (!introAutoChecked.current && !hasSeenGameIntro()) {
        introAutoChecked.current = true;
        setIntroOpen(true);
      }
    }
  }

  function replayIntroVideo() {
    if (view?.tv.paired) {
      void playTvIntro();
      return;
    }
    introVideoWasAuto.current = false;
    setLocalIntroFallback(false);
    setIntroVideoOpen(true);
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tv = (params.get("tv") ?? params.get("pair") ?? "").trim();
    if (tv) setTvCode(tv.toUpperCase());
    const kodParam = (params.get("kod") ?? params.get("code") ?? "").trim().toUpperCase();
    if (params.get("kop") === "avbrutet") {
      setNotice("Köp avbrutet — ingen debitering har skett. Du kan försöka igen när du vill.");
    }
    const saved = loadSession();
    if (kodParam) {
      setCode(kodParam);
      if (saved && saved.code === kodParam) {
        setSession(saved);
        setName(saved.name);
        setRestoredVisit("none");
      } else {
        setNotice((prev) => prev || `Spelkoden ${kodParam} är ifylld. Skriv ditt namn och gå med!`);
      }
      return;
    }
    if (saved) {
      setSession(saved);
      setCode(saved.code);
      setName(saved.name);
      setRestoredVisit("pending");
      if (tv) {
        setTvQrRestore(true);
        setTvQrChoice("pending");
      }
    }
  }, []);

  useEffect(() => {
    if (restoredVisit !== "pending" || !view) return;
    const placement = decideRestoredSessionPlacement({
      restoredFromStorage: true,
      explicitCodeLink: false,
      view,
    });
    setRestoredVisit(placement === "home-completed-banner" ? "parked" : "none");
  }, [restoredVisit, view]);

  useEffect(() => {
    if (!tvQrRestore || tvQrChoice !== "pending" || !view) return;
    const placement = decideRestoredSessionPlacement({
      restoredFromStorage: true,
      explicitCodeLink: false,
      tvPairingLink: true,
      view,
    });
    setTvQrChoice(placement === "choose" ? "choose" : "finished");
  }, [tvQrRestore, tvQrChoice, view]);

  // TV QR + saved in-progress case: hold the player on the choice card (also while the saved
  // room is still loading) instead of silently resuming the old case.
  const tvQrChoiceOpen =
    tvQrRestore &&
    (tvQrChoice === "choose" ||
      (tvQrChoice === "pending" &&
        (!view ||
          decideRestoredSessionPlacement({
            restoredFromStorage: true,
            explicitCodeLink: false,
            tvPairingLink: true,
            view,
          }) === "choose")));

  // While the TV QR choice is undecided, or the saved case is finished, never auto-pair the TV
  // to the old saved case.
  const tvQrBlocksAutoPair =
    tvQrRestore && (tvQrChoice === "pending" || tvQrChoice === "choose" || tvQrChoice === "finished" || tvQrChoice === "new");

  function continueSavedCaseWithTv() {
    setTvQrChoice("continued");
    setRestoredVisit("none");
    window.scrollTo({ top: 0 });
  }

  function startNewCaseWithTv() {
    saveSession(null);
    setSession(null);
    setView(null);
    setCode("");
    setName("");
    setPreview(null);
    setError("");
    setNotice("");
    setRestoredVisit("none");
    setCompletedBannerDismissed(true);
    setTvQrChoice("new");
    attemptedTv.current = "";
    // tvCode (TV-XXXX from the QR code) is kept, so joining a new code or starting the demo pairs the TV.
    window.setTimeout(() => {
      document.getElementById("tv-qr-join")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }

  const completedCaseParked =
    Boolean(session && view) &&
    (restoredVisit === "parked" ||
      (restoredVisit === "pending" &&
        decideRestoredSessionPlacement({ restoredFromStorage: true, explicitCodeLink: false, view }) ===
          "home-completed-banner"));

  function reopenCompletedResolution() {
    setRestoredVisit("none");
    setCompletedBannerDismissed(false);
    window.scrollTo({ top: 0 });
  }

  useEffect(() => {
    if (!session) return;
    let alive = true;
    let failures = 0;
    const pull = async () => {
      try {
        const data = await api<{ view: RoomView }>(
          `/api/state?code=${encodeURIComponent(session.code)}&token=${encodeURIComponent(session.token)}`,
        );
        if (!alive) return;
        failures = 0;
        setView(data.view);
        // Ett tidigare anslutningsfel försvinner så fort hämtningen lyckas igen.
        setError((prev) => (prev === FETCH_ERROR ? "" : prev));
      } catch {
        if (!alive) return;
        failures += 1;
        // Ett enstaka misslyckat anrop medan anslutningen finns kvar ska inte visa fel.
        // Visa felet först när flera hämtningar i rad misslyckats eller webbläsaren är offline.
        if (failures >= 3 || (typeof navigator !== "undefined" && navigator.onLine === false)) {
          setError(FETCH_ERROR);
        }
      }
    };
    void pull();
    const stop = watchRoom(session.code, () => {
      void pull();
    });
    const beat = window.setInterval(() => {
      void api("/api/action", {
        method: "POST",
        body: JSON.stringify({ code: session.code, token: session.token, action: { type: "heartbeat" } }),
      }).catch(() => undefined);
    }, 8000);
    return () => {
      alive = false;
      stop();
      window.clearInterval(beat);
    };
  }, [session]);

  useEffect(() => {
    const audio = audioRef.current;
    const clip = view?.tv.audio;
    if (!audio || !clip?.clipId) return;
    if (phoneMutedRef.current) {
      audio.pause();
      return;
    }
    const evidence = view?.evidence.find((item) => item.id === clip.clipId);
    if (!evidence?.audioSrc) return;
    if (audio.src !== new URL(evidence.audioSrc, window.location.origin).href) audio.src = evidence.audioSrc;
    if (clip.playing && clip.offsetMs === 0) {
      const playbackKey = `${clip.clipId}|${clip.updatedAt}`;
      if (startedPlayback.current !== playbackKey) {
        startedPlayback.current = playbackKey;
        if (canSeek(audio)) audio.currentTime = 0;
      } else if (audio.ended) {
        return;
      }
    } else {
      const target = clip.offsetMs / 1000 + (clip.playing ? (Date.now() - new Date(clip.updatedAt).getTime()) / 1000 : 0);
      if (canSeek(audio) && Math.abs(audio.currentTime - target) > 0.6) audio.currentTime = Math.max(0, target);
    }
    if (clip.playing) void audio.play().catch(() => undefined);
    else audio.pause();
  }, [view]);

  useEffect(() => {
    if (!phoneMuted) return;
    audioRef.current?.pause();
    document.querySelectorAll<HTMLMediaElement>(".phone audio, .phone video").forEach((el) => {
      if (!el.paused) el.pause();
    });
  }, [phoneMuted]);

  const selectedSuspect = view?.suspects.find((suspect) => suspect.id === suspectId) ?? view?.suspects[0];

  useEffect(() => {
    if (!selectedSuspect) return;
    if (!selectedSuspect.claims.some((claim) => claim.id === claimId)) {
      setClaimId(selectedSuspect.claims[0]?.id ?? "");
    }
  }, [selectedSuspect, claimId]);

  useEffect(() => {
    if (!view?.evidence.length) return;
    if (!view.evidence.some((item) => item.id === evidenceA)) setEvidenceA(view.evidence[0].id);
    if (evidenceB && !view.evidence.some((item) => item.id === evidenceB)) setEvidenceB("");
  }, [view, evidenceA, evidenceB]);

  async function lookup() {
    setError("");
    try {
      const data = await api<{ players: { slot: number; name: string }[]; status: string }>(
        `/api/preview?code=${encodeURIComponent(code)}`,
      );
      setPreview(data);
    } catch (err) {
      setPreview(null);
      setError(err instanceof Error ? err.message : "Okänd kod.");
    }
  }

  async function join(slot?: number, joinName?: string) {
    setError("");
    try {
      const data = await api<{ token: string; slot: number; view: RoomView }>("/api/join", {
        method: "POST",
        body: JSON.stringify({
          code,
          name: joinName ?? name,
          slot,
          token: session?.token,
          locale,
        }),
      });
      const next = { code: data.view.code, token: data.token, slot: data.slot, name: joinName ?? name };
      saveSession(next);
      setRestoredVisit("none");
      setTvQrChoice((prev) => (prev === "none" ? prev : "new"));
      setSession(next);
      setView(data.view);
      if (tvCode) await pair(data.view.code, data.token, tvCode);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kunde inte gå med.");
    }
  }

  async function startDemo() {
    if (demoStarting) return;
    setError("");
    setNotice("");
    setDemoStarting(true);
    try {
      const created = await api<{ roomCode: string; caseId: string; isDemo: boolean }>("/api/demo/start", {
        method: "POST",
        body: JSON.stringify({}),
      });
      const playerName = name.trim() || t("demo.defaultPlayerName", undefined, locale);
      const data = await api<{ token: string; slot: number; view: RoomView }>("/api/join", {
        method: "POST",
        body: JSON.stringify({ code: created.roomCode, name: playerName, locale }),
      });
      const next: Session = { code: data.view.code, token: data.token, slot: data.slot, name: playerName };
      saveSession(next);
      setRestoredVisit("none");
      setTvQrChoice((prev) => (prev === "none" ? prev : "new"));
      setSession(next);
      setCode(data.view.code);
      setName(playerName);
      setView(data.view);
      if (tvCode) await pair(data.view.code, data.token, tvCode);
    } catch (err) {
      setError(err instanceof Error ? err.message : t("demo.errorStart", undefined, locale));
    } finally {
      setDemoStarting(false);
    }
  }

  function leaveToCatalog() {
    setRestoredVisit("none");
    setCompletedBannerDismissed(false);
    saveSession(null);
    setSession(null);
    setView(null);
    setCode("");
    setPreview(null);
    setError("");
    setNotice("");
    window.setTimeout(() => {
      document.getElementById("katalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }

  async function pair(roomCode: string, token: string, pairingCode: string) {
    try {
      const data = await api<{ view: RoomView }>("/api/tv/pair", {
        method: "POST",
        body: JSON.stringify({ code: roomCode, token, pairingCode }),
      });
      setView(data.view);
      setNotice("TV:n är kopplad.");
      setTvCode("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kunde inte koppla TV:n.");
    }
  }

  async function unpair() {
    if (!session) return;
    setError("");
    try {
      const data = await api<{ view: RoomView; message?: string }>("/api/tv/unpair", {
        method: "POST",
        body: JSON.stringify({ code: session.code, token: session.token }),
      });
      setView(data.view);
      setNotice(data.message ?? "TV:n är frånkopplad.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kunde inte koppla från TV:n.");
    }
  }

  async function act(action: RoomAction): Promise<boolean> {
    if (!session) return false;
    setError("");
    try {
      const data = await api<{ view: RoomView; message?: string }>("/api/action", {
        method: "POST",
        body: JSON.stringify({ code: session.code, token: session.token, action }),
      });
      setView(data.view);
      if (data.message && action.type !== "heartbeat" && action.type !== "note") setNotice(data.message);
      if (action.type === "confront") {
        window.setTimeout(() => testimonyRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
      }
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Handlingen gick inte.");
      return false;
    }
  }

  const tvPaired = Boolean(view?.tv.paired);
  const tvConnected = Boolean(view?.tv.connected);
  /** "Ljud bara på TV:n": mobilerna spelar inget eget ljud medan en TV är kopplad. */
  const openStage = view?.stages.find((stage) => stage.open);
  const openStageId = openStage?.id ?? null;
  // När en ny etapp öppnas töms svarsfältet så att föregående etapps svar inte ligger kvar.
  useEffect(() => {
    if (checkpointStageRef.current !== null && checkpointStageRef.current !== openStageId) {
      setCheckpointAnswer("");
    }
    if (openStageId !== null) checkpointStageRef.current = openStageId;
  }, [openStageId]);

  const showBriefing = Boolean(
    view &&
      view.status === "active" &&
      !view.onboarding.briefingSeen &&
      !view.onboarding.legacyUnlocked &&
      !introVideoOpen &&
      !(view.tv.paired && view.tv.video?.playing && view.tv.video.kind === "intro"),
  );

  useEffect(() => {
    if (!view || view.status !== "active" || !view.onboarding.briefingSeen) return;
    if (!view.onboarding.unlockedTabs[tab]) {
      setTab(view.onboarding.unlockedTabs.forhor ? "forhor" : "bevis");
    }
  }, [view?.status, view?.onboarding.briefingSeen, view?.onboarding.allSuspectsSeen, view?.onboarding.allStage1EvidenceSeen, tab]);

  // Fallbeskrivningen får inte börja läsas upp medan introfilmen eller snabbguiden
  // fortfarande väntar eller visas. Annars startar uppläsningen bakom filmen och
  // avbryts när kortet tillfälligt döljs, medan knappen ändå visar "Pausa uppläsning".
  const introDecisionPending = Boolean(
    view?.code &&
      ((view.introVideoUrl && introVideoCheckedRoom.current !== view.code) ||
        (!view.introVideoUrl && probedIntroVideoState.pending) ||
        introVideoOpen ||
        introOpen),
  );

  useEffect(() => {
    if (!showBriefing || !view?.code || introDecisionPending) return;
    if (briefingAutoPlayedRoom.current === view.code) return;
    const stage1Audio = view.introAudioUrl ?? view.stages.find((s) => s.number === 1)?.introAudioUrl;
    if (!stage1Audio) return;
    if (view.tv.paired) {
      briefingAutoPlayedRoom.current = view.code;
      void act({ type: "playStageIntro", stageNumber: 1 });
      return;
    }
    const el = briefingAudioRef.current;
    if (!el) return;
    briefingAutoPlayedRoom.current = view.code;
    // Knappens läge styrs av ljudets egna play/pause-händelser, så det visar bara
    // "Pausa uppläsning" när ljudet faktiskt spelas.
    el.play().catch(() => {
      // Webbläsaren kan blockera autouppspelning; spelaren trycker på "Lyssna på fallbeskrivningen".
      setBriefingLocalPlaying(false);
    });
  }, [showBriefing, view?.code, view?.tv.paired, introDecisionPending]);

  // När fallbeskrivningskortet döljs (t.ex. av introfilmen) tas ljudet bort ur sidan och
  // tystnar utan pause-händelse. Återställ då läget så att knappen inte visar "Pausa".
  useEffect(() => {
    if (!showBriefing) setBriefingLocalPlaying(false);
  }, [showBriefing]);

  const hostCanManageTv = Boolean(view?.you?.actingHost || view?.you?.isHost);

  useEffect(() => {
    if (!session || !view || !tvCode || !hostCanManageTv) return;
    if (tvQrBlocksAutoPair) return;
    if (tvQrRestore && isFinishedCaseView(view)) return;
    if (view.tv.paired && view.tv.pairingCode === tvCode) return;
    if (attemptedTv.current === `${session.code}:${tvCode}`) return;
    attemptedTv.current = `${session.code}:${tvCode}`;
    void pair(session.code, session.token, tvCode);
  }, [session, view, tvCode, hostCanManageTv, tvQrBlocksAutoPair, tvQrRestore]);

  function tvStatusLabel() {
    if (tvConnected) return "TV ansluten";
    if (tvPaired) return "TV frånkopplad";
    return "Ingen TV kopplad";
  }

  function tvHostPanel(compact = false) {
    if (!hostCanManageTv || !session) return null;
    const showForm = !compact || !tvConnected || tvFormOpen;
    return (
      <section className={`card tv-host ${compact ? "compact" : ""}`} aria-labelledby="tv-host-title">
        <p className="kicker">Utredningstavla</p>
        <h2 id="tv-host-title">Anslut / återanslut TV</h2>
        <p className={`tv-status ${tvConnected ? "live" : tvPaired ? "dropped" : ""}`} role="status">
          {tvStatusLabel()}
          {view?.tv.pairingCode ? ` · ${view.tv.pairingCode}` : ""}
        </p>
        {compact ? null : (
          <p className="fine">Skanna QR-koden på TV:n eller skriv koden. Fungerar även mitt i utredningen.</p>
        )}
        {showForm ? (
          <>
            <label>
              TV-kod
              <input
                value={tvCode}
                onChange={(event) => setTvCode(event.target.value.toUpperCase())}
                placeholder="TV-4821"
                autoCapitalize="characters"
                inputMode="text"
              />
            </label>
            <div className="row">
              <button
                className="primary"
                onClick={() => session && tvCode && void pair(session.code, session.token, tvCode)}
              >
                Anslut / återanslut TV
              </button>
              {tvPaired ? <button onClick={() => void unpair()}>Koppla från TV</button> : null}
            </div>
          </>
        ) : (
          <div className="row">
            <button className="primary" onClick={() => setTvFormOpen(true)}>Anslut / återanslut TV</button>
            <button onClick={() => void unpair()}>Koppla från TV</button>
          </div>
        )}
      </section>
    );
  }

  function tvControls() {
    if (!tvPaired) return null;
    const current = view?.tv.view;
    const tvOnly = Boolean(view?.tvOnlyAudio);
    return (
      <div className="tvbar" role="group" aria-label={t("tv.controlsLabel", undefined, locale)}>
        <button
          type="button"
          className={"tv-only-audio-toggle" + (tvOnly ? " active" : "")}
          aria-pressed={tvOnly}
          title={t("audio.tvOnlyHint", undefined, locale)}
          onClick={() => void act({ type: "setTvOnlyAudio", enabled: !tvOnly })}
          data-testid="tv-only-audio-toggle"
        >
          📺 {t("audio.tvOnly", undefined, locale)}: {tvOnly ? t("common.on", undefined, locale) : t("common.off", undefined, locale)}
        </button>
        <span>{tvConnected ? t("tv.connected", undefined, locale) : t("tv.disconnected", undefined, locale)}</span>
        {(["tavla", "karta", "misstankta", "tidslinje"] as const).map((v) => {
          const unlocked = view ? view.onboarding.unlockedTvViews[v] : true;
          const glowing = Boolean(
            view &&
              unlocked &&
              !view.onboarding.legacyUnlocked &&
              !view.onboarding.clickedGlowIds.includes("tv:" + v),
          );
          return (
            <button
              key={v}
              type="button"
              disabled={!unlocked}
              title={!unlocked ? t("onboarding.lockedTabTitle", undefined, locale) : undefined}
              className={
                (current === v ? "active" : "") +
                (!unlocked ? " is-locked" : "") +
                (glowing ? " btn-unlock-glow" : "")
              }
              data-testid={"tv-view-btn-" + v}
              onClick={() => void act({ type: "setTvView", view: v })}
            >
              {!unlocked ? "🔒 " : ""}
              {t(("tv.view." + v) as "tv.view.tavla", undefined, locale)}
            </button>
          );
        })}
      </div>
    );
  }

  function boardPicker() {
    if (!tvPaired || !view || view.tv.view !== "tavla" || view.consumed) return null;
    const cards = filterBoardCards(view, boardCards(view));
    const focusId = view.tv.boardFocusId ?? null;
    const focused = cards.find((card) => card.id === focusId) ?? null;
    const activeFilter = view.boardFilter ?? { kind: "all" as const };
    return (
      <section className="board-picker" aria-label="Korten på TV-tavlan">
        <div className="board-picker-head">
          <h2>Tavlan på TV:n</h2>
          <div className="board-picker-actions">
            <button
              type="button"
              onClick={() => setTab("tavla")}
            >
              Trådar & filter
            </button>
            <button
              className={focused ? "primary" : ""}
              disabled={!focused}
              onClick={() => void act({ type: "focusBoardCard", cardId: null })}
            >
              Visa hela tavlan
            </button>
          </div>
        </div>
        <p className="board-picker-help">
          {focused
            ? "TV:n är inzoomad på ”" + focused.title + "”. Tryck på kortet igen eller på ”Visa hela tavlan” för att se hela tavlan."
            : activeFilter.kind !== "all"
              ? "TV-tavlan är filtrerad på ”" + boardFilterLabel(activeFilter) + "” (" + cards.length + " kort). Tryck på ett kort för att zooma in."
              : "TV:n visar hela tavlan. Tryck på ett kort för att zooma in på det på TV:n."}
        </p>
        <ul className="board-picker-list">
          {cards.map((card) => {
            const selected = card.id === focusId;
            return (
              <li key={card.id}>
                <button
                  className={"board-pick" + (selected ? " selected" : "")}
                  aria-pressed={selected}
                  onClick={() => void act({ type: "focusBoardCard", cardId: selected ? null : card.id })}
                >
                  <span className="board-pick-thumb" aria-hidden="true">
                    {card.photo ? <img src={card.photo} alt="" /> : card.id === "senaste-tidslinjen" ? "🕘" : card.id === "rod-trad" ? "📌" : "📄"}
                  </span>
                  <span className="board-pick-text">
                    <span className="board-pick-kind">{evidenceKindLabel(card.kind, locale)}</span>
                    <span className="board-pick-title">{card.title}</span>
                    {card.preview ? <span className="board-pick-preview">{card.preview}</span> : null}
                  </span>
                  <span className="board-pick-state">{selected ? "På TV:n" : "Zooma in"}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  const focusedAudio = useMemo(
    () => view?.evidence.find((item) => item.audioSrc) ?? null,
    [view],
  );

  useEffect(() => {
    if (tvAutoGuide === "send") {
      if (tvAutoGuideSent.current) return;
      tvAutoGuideSent.current = true;
      if (!view?.tv.paired || !introVideoSrc) {
        setTvAutoGuide("wait");
        return;
      }
      void act({ type: "tvVideo", kind: "intro", playing: true, src: introVideoSrc, auto: true }).then(() => {
        setTvAutoGuide("wait");
      });
      return;
    }
    if (tvAutoGuide === "wait" && view) {
      if (view.tv.paired && view.tv.video?.playing && view.tv.video.kind === "intro") return;
      tvGuideBlocked.current = false;
      setTvAutoGuide("none");
      if (!introAutoChecked.current && !hasSeenGameIntro()) {
        introAutoChecked.current = true;
        setIntroOpen(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tvAutoGuide, view]);

  // Kopplas TV:n in medan introt går i mobilen: ta bort mobilens video.
  useEffect(() => {
    if (view?.tv.paired && introVideoOpen && !localIntroFallback) closeIntroVideo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view?.tv.paired, introVideoOpen, localIntroFallback]);

  function playTvIntro(): Promise<boolean> {
    return act({ type: "tvVideo", kind: "intro", playing: true, ...(introVideoSrc ? { src: introVideoSrc } : {}) });
  }

  if (tvQrChoiceOpen) {
    const savedTitle = view?.caseTitle ?? "";
    return (
      <main className="phone">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <p className="kicker" style={{ margin: 0 }}>{t("common.brand", undefined, locale)}</p>
          <LocaleSwitcher compact />
        </div>
        <section className="card tv-qr-choice" data-testid="tv-qr-choice" aria-labelledby="tv-qr-choice-title">
          <p className="kicker">{t("tvQr.kicker", undefined, locale)}</p>
          <h1 id="tv-qr-choice-title">{t("tvQr.title", undefined, locale)}</h1>
          {tvCode ? (
            <p className="tv-qr-choice-code" data-testid="tv-qr-choice-code">
              {t("tvQr.codeLabel", undefined, locale)}: <strong>{tvCode}</strong>
            </p>
          ) : null}
          <p>{t("tvQr.body", { title: savedTitle }, locale)}</p>
          <div className="tv-qr-choice-actions">
            <button
              type="button"
              className="primary"
              data-testid="tv-qr-continue"
              disabled={!view}
              onClick={continueSavedCaseWithTv}
            >
              {t("tvQr.continue", { title: savedTitle }, locale)}
            </button>
            <button type="button" data-testid="tv-qr-new" onClick={startNewCaseWithTv}>
              {t("tvQr.newCase", undefined, locale)}
            </button>
          </div>
        </section>
        {error ? <p className="error">{error}</p> : null}
      </main>
    );
  }

  if (!session || !view || completedCaseParked) {
    return (
      <main className="phone">
        {completedCaseParked && view && !completedBannerDismissed ? (
          <div className="completed-case-banner" role="status" data-testid="completed-case-banner">
            <p className="completed-case-banner-text">
              {t("completed.banner", { title: view.caseTitle }, locale)}
            </p>
            <div className="completed-case-banner-actions">
              <button
                type="button"
                className="primary"
                data-testid="completed-case-show-again"
                onClick={reopenCompletedResolution}
              >
                {t("completed.showAgain", undefined, locale)}
              </button>
              <button
                type="button"
                className="ghost"
                data-testid="completed-case-dismiss"
                aria-label={t("completed.dismiss", undefined, locale)}
                onClick={() => setCompletedBannerDismissed(true)}
              >
                {t("completed.dismiss", undefined, locale)}
              </button>
            </div>
          </div>
        ) : null}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <p className="kicker" style={{ margin: 0 }}>{t("common.brand", undefined, locale)}</p>
          <LocaleSwitcher compact />
        </div>
        <h1>{t("common.appTitle", undefined, locale)}</h1>
        <p className="lede">{t("phone.heroSubtitle", undefined, locale)}</p>
        <a className="how-it-works-link" href="/sa-funkar-det" data-testid="how-it-works-link">
          <span>{t("how.landingLink", undefined, locale)}</span>
          <span aria-hidden="true">→</span>
        </a>
        <section className="card demo-card" data-testid="demo-card">
          <p className="kicker">{t("demo.kicker", undefined, locale)}</p>
          <h2>{t("demo.title", undefined, locale)}</h2>
          <p>{t("demo.subtitle", undefined, locale)}</p>
          <p className="demo-meta">{t("demo.meta", undefined, locale)}</p>
          <CaseMetricsInfo metrics={getCaseMetrics(DEMO_CASE_ID)} locale={locale} testId="demo-case-metrics" detailed />
          <div className="row">
            <button
              type="button"
              className="primary"
              data-testid="start-demo-btn"
              disabled={demoStarting}
              onClick={() => void startDemo()}
            >
              {demoStarting ? t("demo.starting", undefined, locale) : t("demo.cta", undefined, locale)}
            </button>
          </div>
        </section>
        {tvCode && tvQrChoice === "new" ? (
          <p className="note" data-testid="tv-qr-new-hint">{t("tvQr.newCaseHint", { code: tvCode }, locale)}</p>
        ) : null}
        <section className="card dossier" id="tv-qr-join">
          <p className="kicker">{t("phone.joinKicker", undefined, locale)}</p>
          <h2>{t("phone.joinTitle", undefined, locale)}</h2>
          <label>
            {t("phone.codeLabel", undefined, locale)}
            <input value={code} onChange={(event) => setCode(event.target.value.toUpperCase())} autoCapitalize="characters" placeholder={t("phone.codePlaceholder", undefined, locale)} />
          </label>
          <label>
            {t("phone.nameLabel", undefined, locale)}
            <input value={name} onChange={(event) => setName(event.target.value)} maxLength={24} placeholder="Anna" />
          </label>
          {tvCode ? <p className="note">TV-kod från skärmen: {tvCode}</p> : null}
          <div className="row">
            <button className="primary" onClick={() => void join()}>{t("phone.joinBtn", undefined, locale)}</button>
            <button onClick={() => void lookup()}>Visa platser</button>
          </div>
          <p className="fine">Ange spelkoden du fått via mejl eller presentkort för att öppna aktmappen.</p>
        </section>
        {preview ? (
          <section className="card">
            <h2>Platser i {code}</h2>
            {preview.players.length === 0 ? <p>Koden är oanvänd. Första mobilen blir utredningsledare.</p> : null}
            {preview.players.map((player) => (
              <button key={player.slot} className="slot" onClick={() => void join(player.slot, player.name)}>
                Återanslut som {player.name}
              </button>
            ))}
          </section>
        ) : null}
        {error ? <p className="error">{error}</p> : null}
        {notice ? <p className="note">{notice}</p> : null}
        <PurchasePanel />
        <p className="fine disclaimer">
          Alla personer, företag, fartyg och händelser i fallen är påhittade. Geografiska platser är verkliga.
        </p>
        <a className="tv-link" href="/tv">{t("phone.tvLink", undefined, locale)}</a>
        <footer style={{ marginTop: 12, fontSize: 13 }}>
          <a href="https://veckansfall.se/uppdateringar/">Uppdateringar</a>
        </footer>
      </main>
    );
  }

  if (view.status === "lobby") {
    return (
      <main className="phone">
        <header className="top">
          <div>
            <p className="kicker">{view.code}</p>
            <h1>{t("phone.lobbyKicker", undefined, locale)}</h1>
          </div>
          <div className="top-actions">
            <LocaleSwitcher compact />
            <button className="ghost" onClick={() => { saveSession(null); setSession(null); setView(null); }}>{t("common.leave", undefined, locale)}</button>
          </div>
        </header>
        {view.isDemo ? (
          <div className="demo-banner" data-testid="demo-banner">
            <span className="demo-banner-badge">{t("demo.bannerBadge", undefined, locale)}</span>
            <p>{t("demo.bannerText", { code: view.code }, locale)}</p>
          </div>
        ) : null}
        <p>{view.you?.isHost ? "Du är utredningsledare." : "Vänta tills utredningsledaren startar."}</p>
        <ul className="players">
          {view.players.map((player) => (
            <li key={player.slot}>
              <strong>Spelare {player.slot}</strong> {player.name}
              {player.isHost ? " · Utredningsledare" : ""}
              {player.connected ? "" : " · frånkopplad"}
            </li>
          ))}
        </ul>
        {tvHostPanel()}
        {tvControls()}
      {boardPicker()}
      {view ? <TvRemotePanel view={view} locale={locale} act={act} /> : null}
        {view.you?.actingHost ? (
          <button className="primary" onClick={() => void act({ type: "start" })}>{t("phone.lobbyStart", undefined, locale)}</button>
        ) : null}
        {error ? <p className="error">{error}</p> : null}
        {notice ? <p className="note">{notice}</p> : null}
        <p className="fine disclaimer">{view.disclaimer}</p>
      </main>
    );
  }

  if (view.consumed && view.solution) {
    const res = view.resolution;
    const activeStep = res ? res.steps[res.currentStep] ?? res.steps[0] : null;
    const epiloguePlaying =
      view.tv.audio.playing && view.tv.audio.clipId === RESOLUTION_CLIP_ID;

    async function copyShareText(text: string) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
        } else {
          const area = document.createElement("textarea");
          area.value = text;
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          document.body.removeChild(area);
        }
        setCopiedShare(true);
        window.setTimeout(() => setCopiedShare(false), 3000);
      } catch {
        setError("Kunde inte kopiera automatiskt — markera texten nedan i stället.");
      }
    }

    async function nativeShare(text: string) {
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        try {
          await navigator.share({ title: `Stora Mysterier – ${view!.caseTitle}`, text });
          return;
        } catch {
          // Avbrutet eller ej stött — faller tillbaka på kopiera
        }
      }
      await copyShareText(text);
    }

    return (
      <main className="phone resolution-phone">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <p className="kicker" style={{ margin: 0 }}>
            {view.status === "solved"
              ? (locale === "en" ? "Case solved" : "Fallet löst")
              : (locale === "en" ? "Answer key opened" : "Facit öppnat")} · {view.code}
          </p>
          <div className="top-actions">
            <LocaleSwitcher compact />
            <button
              type="button"
              className="ghost"
              data-testid="resolution-header-home"
              onClick={leaveToCatalog}
            >
              {t("common.backToCatalog", undefined, locale)}
            </button>
          </div>
        </div>
        <h1 ref={resolutionHeadingRef} tabIndex={-1} data-testid="resolution-heading" className="resolution-heading">{view.caseTitle}</h1>

        {res && activeStep ? (
          <>
            <section className="card resolution-remote" data-testid="resolution-remote">
              <div className="res-remote-head">
                <p className="kicker">TV-upplösning · Steg {res.currentStep + 1} av {res.totalSteps}</p>
                <div className="res-dots" aria-label="Steg i upplösningen">
                  {res.steps.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`res-dot${s.index === res.currentStep ? " active" : ""}${s.hit === true ? " hit" : s.hit === false ? " miss" : ""}`}
                      aria-label={`Gå till steg ${s.index + 1}: ${s.title}`}
                      onClick={() => void act({ type: "setResolutionStep", step: s.index })}
                    >
                      {s.index + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="resolution-step-card">
                <p className="kicker">{activeStep.kicker}</p>
                <h2>{activeStep.title}</h2>

                {activeStep.hit !== null ? (
                  <span className={activeStep.hit ? "verdict-pill hit" : "verdict-pill miss"}>
                    {activeStep.hit ? (locale === "en" ? "✓ Hit" : "✓ Träff") : (locale === "en" ? "✕ Miss" : "✕ Miss")}
                  </span>
                ) : null}

                {activeStep.groupAnswer !== null && activeStep.correctAnswer !== null ? (
                  <div className="res-compare-phone">
                    <div className="res-box">
                      <span className="res-box-label">{locale === "en" ? "Your answer" : "Ert svar"}</span>
                      <p>{activeStep.groupAnswer || "Inget svar inlämnat"}</p>
                    </div>
                    <div className="res-box correct">
                      <span className="res-box-label">{locale === "en" ? "Correct answer" : "Rätt svar"}</span>
                      <p>{activeStep.correctAnswer}</p>
                    </div>
                  </div>
                ) : activeStep.groupAnswer !== null ? (
                  <p className="res-summary-pill">{activeStep.groupAnswer}</p>
                ) : null}

                {activeStep.id === "debrief" && res.debrief ? (
                  <DebriefPanel
                    debrief={res.debrief}
                    locale={locale}
                    variant="phone"
                    muted={phoneMuted}
                    tv={view.tv.paired ? {
                      video: view.tv.video ?? null,
                      audioUnlocked: view.tv.audioUnlocked,
                      connected: view.tv.connected,
                      onPlay: (src) => act({ type: "tvVideo", kind: "resolution", playing: true, src }),
                      onStop: (id) => act({ type: "tvVideo", kind: "resolution", playing: false, id }),
                    } : undefined}
                  />
                ) : null}

                <p className="res-explanation">{activeStep.explanation}</p>

                {activeStep.highlights.length > 0 ? (
                  <ul className="res-highlights">
                    {activeStep.highlights.map((line) => <li key={line}>{line}</li>)}
                  </ul>
                ) : null}
              </div>

              <div className="res-controls">
                <button
                  type="button"
                  disabled={res.currentStep <= 0}
                  onClick={() => void act({ type: "setResolutionStep", step: res.currentStep - 1 })}
                >
                  ← Föregående
                </button>
                <button
                  type="button"
                  className="primary"
                  disabled={res.currentStep >= res.totalSteps - 1}
                  onClick={() => void act({ type: "setResolutionStep", step: res.currentStep + 1 })}
                >
                  Nästa steg →
                </button>
              </div>
              {res.currentStep < res.totalSteps - 1 ? (
                <button
                  type="button"
                  className="ghost full-width"
                  onClick={() => void act({ type: "setResolutionStep", step: res.totalSteps - 1 })}
                >
                  Hoppa till sammanfattning &amp; slutbetyg
                </button>
              ) : null}

              {res.audioUrl ? (
                <div className="res-audio-box">
                  <p className="kicker">Uppläst epilog</p>
                  {view.tv.paired ? (
                    <button
                      type="button"
                      className={epiloguePlaying ? "ghost full-width" : "primary full-width"}
                      onClick={() =>
                        void act({
                          type: "audio",
                          clipId: RESOLUTION_CLIP_ID,
                          playing: !epiloguePlaying,
                          offsetMs: 0,
                        })
                      }
                    >
                      {epiloguePlaying ? "⏸ Pausa uppläst epilog på TV" : "▶ Spela uppläst epilog på TV"}
                    </button>
                  ) : null}
                  {phoneMuted ? (
                    <p className="fine tv-only-audio-note" data-testid="tv-only-audio-note">🔇 {t("audio.tvOnlyPhoneNote", undefined, locale)}</p>
                  ) : (
                    <audio controls preload="none" src={res.audioUrl} className="res-audio-player" />
                  )}
                  {res.audioTranscript ? (
                    <details className="res-transcript">
                      <summary>Visa uppläsningstext</summary>
                      <p>{res.audioTranscript}</p>
                    </details>
                  ) : null}
                </div>
              ) : null}
            </section>

            {view.isDemo ? (
              <section className="card demo-cta-card" data-testid="demo-conversion-cta">
                <p className="kicker">{t("demo.ctaKicker", undefined, locale)}</p>
                <h2>{t("demo.ctaTitle", undefined, locale)}</h2>
                <p>{t("demo.ctaBody", { duration: formatPlayTime(getCaseMetrics("grisslehamn-pilot")!, locale) }, locale)}</p>
                <div className="row">
                  <button type="button" className="primary" onClick={leaveToCatalog}>
                    {t("demo.ctaButton", undefined, locale)}
                  </button>
                  <button type="button" onClick={leaveToCatalog}>
                    {t("demo.ctaSecondary", undefined, locale)}
                  </button>
                </div>
              </section>
            ) : null}

            <section className="card diploma-card" data-testid="investigator-diploma">
              <p className="kicker">Delbart utredarbetyg</p>
              <div className="diploma-rank-row">
                <div>
                  <h2 className="diploma-rank">{res.grade.rank}</h2>
                  <p className="diploma-subtitle">{res.grade.subtitle}</p>
                </div>
                <div className="diploma-score">
                  <strong>{res.grade.score}/{res.grade.maxScore}</strong>
                  <span>rätt i åtalet</span>
                </div>
              </div>

              <div className="hit-strip" aria-label="Träffar i åtalet">
                {res.grade.hits.map((h, i) => (
                  <span key={i} className={`hit-square ${h === true ? "hit" : h === false ? "miss" : "none"}`}>
                    {h === true ? "✓" : h === false ? "✕" : "·"}
                  </span>
                ))}
              </div>

              <div className="diploma-stats">
                <div><span>Tid</span><strong>{res.grade.elapsedLabel}</strong></div>
                <div><span>Ledtrådar</span><strong>{res.grade.totalHintsUsed}</strong></div>
                <div><span>Dolda spår</span><strong>{res.grade.foundHiddenClues}/{res.grade.totalHiddenClues}</strong></div>
              </div>

              <pre className="share-preview" data-testid="share-preview">{res.grade.shareText}</pre>

              <div className="res-controls">
                <button
                  type="button"
                  className="primary"
                  data-testid="copy-result-btn"
                  onClick={() => void copyShareText(res.grade.shareText)}
                >
                  {copiedShare ? "Kopierat!" : "Kopiera resultat"}
                </button>
                {typeof navigator !== "undefined" && typeof navigator.share === "function" ? (
                  <button
                    type="button"
                    className="ghost"
                    onClick={() => void nativeShare(res.grade.shareText)}
                  >
                    Dela resultat
                  </button>
                ) : null}
              </div>
              <p className="fine">Texten är helt spoilerfri och avslöjar varken gärningsperson eller nyckelbevis.</p>
            </section>
          </>
        ) : null}

        <details className="card dossier full-facit">
          <summary>Visa fullständigt facit i klartext</summary>
          <h2>{view.solution.culpritName}</h2>
          <p>{view.solution.summary}</p>
          <p><strong>Alibi som sprack:</strong> {view.solution.brokenAlibi}</p>
          <p><strong>Motiv:</strong> {view.solution.motive}</p>
          <p><strong>Avgörande:</strong> {view.solution.decisive}</p>
          <ul>
            {view.solution.reveal.map((line) => <li key={line}>{line}</li>)}
          </ul>
          {view.prosecutionReport ? (
            <>
              <h3>Åtalet höll {view.prosecutionReport.score} av {view.prosecutionReport.max}</h3>
              <ul>{view.prosecutionReport.lines.map((line) => <li key={line}>{line}</li>)}</ul>
              <p><strong>Funna dolda ledtrådar:</strong> {view.prosecutionReport.foundClues.join(", ") || "inga"}</p>
              <p><strong>Missade dolda ledtrådar:</strong> {view.prosecutionReport.missedClues.join(", ") || "inga"}</p>
            </>
          ) : null}
        </details>

        <div className="resolution-home-cta">
          <button
            type="button"
            className="primary full-width"
            data-testid="resolution-back-home"
            onClick={leaveToCatalog}
          >
            {t("common.backToCatalog", undefined, locale)}
          </button>
        </div>

        {error ? <p className="error">{error}</p> : null}
        <p className="fine">Koden kan inte startas om som ett nytt fall.</p>
        <p className="fine disclaimer">{view.disclaimer}</p>
      </main>
    );
  }

  const confrontEvidence = [evidenceA, evidenceB].filter(Boolean);

  return (
    <main className="phone game">
      <header className="top">
        <div>
          <p className="kicker">
            {view.code} · {locale === "en" ? "Player" : "Spelare"} {view.you?.slot} · {locale === "en" ? "Credibility" : "Tillförlitlighet"} {view.credibility}
          </p>
          <h1>{view.caseTitle}</h1>
        </div>
        <div className="top-actions">
          {introVideoSrc ? (
            <button
              type="button"
              className="ghost case-intro-replay-btn"
              onClick={replayIntroVideo}
              title={t("introVideo.replayTitle", undefined, locale)}
              aria-label={t("introVideo.replayTitle", undefined, locale)}
              data-testid="replay-intro-video-btn"
            >
              {t("introVideo.replay", undefined, locale)}
            </button>
          ) : null}
          <button
            type="button"
            className="ghost intro-guide-btn"
            onClick={() => setIntroOpen(true)}
            title={t("intro.guideBtnTitle", undefined, locale)}
            aria-label={t("intro.guideBtnTitle", undefined, locale)}
            data-testid="open-intro-btn"
          >
            ? {t("intro.guideBtn", undefined, locale)}
          </button>
          <LocaleSwitcher compact />
          {view.you?.actingHost ? <button className="ghost" onClick={() => setHostMenu((open) => !open)}>{locale === "en" ? "Menu" : "Meny"}</button> : null}
        </div>
      </header>
      <CaseIntroVideoOverlay
        open={introVideoOpen && (!view.tv.paired || localIntroFallback)}
        src={introVideoSrc}
        caseTitle={view.caseTitle}
        onClose={closeIntroVideo}
        forceMuted={phoneMuted && !localIntroFallback}
      />
      {view.tv.paired && view.tv.video?.playing && view.tv.video.kind === "intro" ? (
        <TvVideoRemote
          kind="intro"
          playing
          floating
          locale={locale}
          audioUnlocked={view.tv.audioUnlocked}
          connected={view.tv.connected}
          onPlay={playTvIntro}
          onStop={() => act({ type: "tvVideo", kind: "intro", playing: false, id: view.tv.video!.id })}
          onPlayLocally={() => {
            const id = view.tv.video!.id;
            void act({ type: "tvVideo", kind: "intro", playing: false, id }).then((ok) => {
              if (!ok) return;
              setLocalIntroFallback(true);
              setIntroVideoOpen(true);
            });
          }}
        />
      ) : null}
      <GameIntroModal open={introOpen && !introVideoOpen} onClose={closeIntro} />
      {newEvidenceToast ? (
        <div className="new-evidence-toast" role="status" aria-live="polite" data-testid="new-evidence-toast">
          <span className="new-evidence-toast-msg">
            🆕{" "}
            {newEvidenceToast.count === 1
              ? t(
                  "evidence.newToastSingle",
                  { stage: (newEvidenceToast.stage ?? 1) >= 9 ? t("evidence.labBadge", undefined, locale) : t("evidence.stageBadge", { stage: newEvidenceToast.stage ?? 1 }, locale) },
                  locale,
                )
              : t(
                  "evidence.newToastPlural",
                  {
                    count: newEvidenceToast.count,
                    stage: (newEvidenceToast.stage ?? 1) >= 9 ? t("evidence.labBadge", undefined, locale) : t("evidence.stageBadge", { stage: newEvidenceToast.stage ?? 1 }, locale),
                  },
                  locale,
                )}
          </span>
          <div className="new-evidence-toast-actions">
            <button
              type="button"
              className="primary"
              onClick={() => {
                setTab("bevis");
                setNewEvidenceToast(null);
              }}
            >
              {t("evidence.newToastAction", undefined, locale)}
            </button>
            <button
              type="button"
              className="ghost"
              aria-label={t("evidence.newToastDismiss", undefined, locale)}
              onClick={() => setNewEvidenceToast(null)}
            >
              ×
            </button>
          </div>
        </div>
      ) : null}
      {hostMenu ? (
        <div className="card">
          <button onClick={() => void act({ type: "releaseFragments" })}>Släpp loss spelares ledtrådar — visa alla delar för gruppen</button>
        </div>
      ) : null}
      {tvHostPanel(true)}
      {tvControls()}
      {boardPicker()}
      {view ? <TvRemotePanel view={view} locale={locale} act={act} /> : null}
      {showBriefing ? (() => {
        const stage1 = view.stages.find((s) => s.number === 1);
        const stage1Audio = view.introAudioUrl ?? stage1?.introAudioUrl ?? null;
        const tvPlayingBriefing = Boolean(
          view.tv.paired &&
            view.tv.audio.playing &&
            view.tv.audio.clipId &&
            parseStageIntroClipId(view.tv.audio.clipId) === 1,
        );
        return (
          <section className="card case-briefing-card" data-testid="case-briefing-card">
            <p className="kicker">{t("onboarding.briefingKicker", undefined, locale)}</p>
            <h2>{view.caseTitle}</h2>
            <p className="fine">{view.location} · {locale === "en" ? "Victim:" : "Offer:"} {view.victim}</p>
            <p className="case-briefing-text">{view.intro}</p>
            {stage1Audio ? (
              <div className="case-briefing-audio">
                {!view.tv.paired ? (
                  <audio
                    ref={briefingAudioRef}
                    src={stage1Audio}
                    onPlay={() => setBriefingLocalPlaying(true)}
                    onPause={() => setBriefingLocalPlaying(false)}
                    onEnded={() => setBriefingLocalPlaying(false)}
                  />
                ) : null}
                <button
                  type="button"
                  className="ghost"
                  data-testid="briefing-audio-btn"
                  onClick={() => {
                    if (view.tv.paired) {
                      if (tvPlayingBriefing) {
                        void act({ type: "audio", clipId: stageIntroClipId(1), playing: false, offsetMs: 0 });
                      } else {
                        void act({ type: "playStageIntro", stageNumber: 1 });
                      }
                    } else {
                      const el = briefingAudioRef.current;
                      if (!el) return;
                      if (briefingLocalPlaying) {
                        el.pause();
                      } else {
                        void el.play().catch(() => {});
                      }
                    }
                  }}
                >
                  {(view.tv.paired ? tvPlayingBriefing : briefingLocalPlaying)
                    ? t("onboarding.briefingPauseAudio", undefined, locale)
                    : t("onboarding.briefingPlayAudio", undefined, locale)}
                </button>
                {tvPlayingBriefing ? <p className="fine">{t("onboarding.briefingPlayingTv", undefined, locale)}</p> : null}
              </div>
            ) : null}
            <button
              type="button"
              className="primary full-width btn-unlock-glow"
              data-testid="briefing-continue-btn"
              onClick={() => {
                briefingAudioRef.current?.pause();
                setBriefingLocalPlaying(false);
                void act({ type: "ackBriefing" });
                setTab("forhor");
              }}
            >
              {t("onboarding.briefingContinue", undefined, locale)}
            </button>
          </section>
        );
      })() : null}

      <nav className="tabs">
        {tabs.map((item) => {
          const unreadCount = item.id === "bevis" ? computeUnreadEvidence(view.evidence, effectiveSeenEvidenceIds).unreadCount : 0;
          const isStages = item.id === "etapp";
          const isUnlocked = view.onboarding.unlockedTabs[item.id];
          const isGlowing = Boolean(
            isUnlocked &&
              !view.onboarding.legacyUnlocked &&
              item.id !== "ledtrad" &&
              !view.onboarding.clickedGlowIds.includes("tab:" + item.id),
          );
          const openStageIndex = view.stages.findIndex((stage) => !stage.completed);
          const stageNumber = openStageIndex === -1 ? view.stages.length : openStageIndex + 1;
          return (
            <button
              key={item.id}
              type="button"
              disabled={!isUnlocked}
              title={!isUnlocked ? t("onboarding.lockedTabTitle", undefined, locale) : undefined}
              className={
                (tab === item.id ? "active" : "") +
                (isStages ? " tab-stages" : "") +
                (!isUnlocked ? " is-locked" : "") +
                (isGlowing ? " btn-unlock-glow" : "")
              }
              onClick={() => {
                if (!isUnlocked) return;
                setTab(item.id);
                if (isGlowing) void act({ type: "ackGlow", key: "tab:" + item.id });
              }}
              data-testid={isStages ? "tab-stages" : "tab-" + item.id}
            >
              {!isUnlocked ? "🔒 " : ""}
              {isStages ? <span className="tab-stages-label">⚖ {item.label}</span> : item.label}
              {isStages && view.stages.length > 0 ? (
                <span className="tab-stage-progress" data-testid="tab-stage-progress">
                  {t("tabs.stageProgress", { stage: stageNumber, total: view.stages.length }, locale)}
                </span>
              ) : null}
              {unreadCount > 0 ? (
                <span className="tab-new-pill" data-testid="tab-new-pill">
                  {t("evidence.tabNewCount", { count: unreadCount }, locale)}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>

      {!showBriefing && view.onboarding.briefingSeen && !view.onboarding.allStage1EvidenceSeen && !view.onboarding.legacyUnlocked ? (
        <div className="onboarding-hint-bar" data-testid="onboarding-hint" role="status">
          {!view.onboarding.allSuspectsSeen
            ? t("onboarding.hintSuspects", { seen: view.onboarding.suspectsSeen, total: view.onboarding.suspectsTotal }, locale)
            : t("onboarding.hintEvidence", { seen: view.onboarding.stage1EvidenceSeen, total: view.onboarding.stage1EvidenceTotal }, locale)}
        </div>
      ) : null}

      {!showBriefing && tab === "bevis" ? (() => {
        const unreadInfo = computeUnreadEvidence(view.evidence, effectiveSeenEvidenceIds);
        const seenSet = new Set(effectiveSeenEvidenceIds);
        const isEvidenceCollapsed = (id: string) =>
          collapsedEvidence[id] ?? !seenSet.has(id);
        const allCollapsed =
          view.evidence.length > 0 && view.evidence.every((item) => isEvidenceCollapsed(item.id));
        return (
          <section className="stack">
            <p>{view.intro}</p>
            <p className="fine">{locale === "en" ? "Victim:" : "Offer:"} {view.victim}</p>
            {view.evidence.length > 0 ? (
              <div className="evidence-toolbar" data-testid="evidence-toolbar">
                <span className="fine">
                  {unreadInfo.unreadCount > 0
                    ? t("evidence.countSummaryUnread", { total: view.evidence.length, unread: unreadInfo.unreadCount }, locale)
                    : t("evidence.countSummary", { total: view.evidence.length }, locale)}
                </span>
                <div className="evidence-toolbar-actions">
                  {unreadInfo.unreadCount > 0 ? (
                    <button type="button" className="ghost" onClick={markAllEvidenceSeen}>
                      {t("evidence.markAllRead", undefined, locale)}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="ghost"
                    data-testid="toggle-all-evidence-btn"
                    onClick={() => {
                      const nextState: Record<string, boolean> = {};
                      for (const item of view.evidence) nextState[item.id] = !allCollapsed;
                      setCollapsedEvidence(nextState);
                      if (allCollapsed) markAllEvidenceSeen();
                    }}
                  >
                    {allCollapsed
                      ? t("evidence.expandAll", undefined, locale)
                      : t("evidence.collapseAll", undefined, locale)}
                  </button>
                </div>
              </div>
            ) : null}
            {view.evidence.map((item) => {
              const isCollapsed = isEvidenceCollapsed(item.id);
              const isUnread = !seenSet.has(item.id);
              const photoStats = computePhotoClueStats(item);
              return (
                <article
                  className={`card dossier kind-${item.kind}${isCollapsed ? " is-collapsed" : ""}${isUnread ? " is-unread" : ""}`}
                  key={item.id}
                >
                  <button
                    type="button"
                    className="collapsible-header-btn"
                    aria-expanded={!isCollapsed}
                    onClick={() => {
                      setCollapsedEvidence((prev) => ({ ...prev, [item.id]: !isCollapsed }));
                      if (isUnread) markEvidenceSeen(item.id);
                    }}
                  >
                    <span className="collapsible-header-main">
                      <span className="evidence-badge-row">
                        <span className="kicker">{evidenceKindLabel(item.kind, locale)}</span>
                        <span className={"stage-badge" + (item.labResult ? " lab-badge" : "")} data-testid="evidence-stage-badge">
                          {item.labResult ? t("evidence.labBadge", undefined, locale) : t("evidence.stageBadge", { stage: item.stage }, locale)}
                        </span>
                        {isUnread ? (
                          <span className="new-badge" data-testid="evidence-new-badge">
                            {t("evidence.newBadge", undefined, locale)}
                          </span>
                        ) : null}
                        {photoStats ? (
                          <span
                            className="photo-clue-badge pending"
                            data-testid="photo-clue-badge"
                          >
                            {photoClueBadgeLabel(photoStats.found, locale)}
                          </span>
                        ) : null}
                      </span>
                      <span className="collapsible-title">{item.title}</span>
                    </span>
                    <span className="collapsible-chevron" aria-hidden="true">
                      {isCollapsed ? "▸" : "▾"}
                    </span>
                  </button>
                  {!isCollapsed ? (
                    <div
                      className="collapsible-body"
                      onClick={() => {
                        if (isUnread) markEvidenceSeen(item.id);
                      }}
                    >
                      {tvPaired && !(item.photo && item.exhibit !== "receipt") ? (
                        <div className="card-tv-toolbar" data-testid="card-tv-toolbar">
                          <button type="button" onClick={() => void act({ type: "focusEvidence", evidenceId: item.id })}>
                            {t("evidence.showOnTv", undefined, locale)}
                          </button>
                        </div>
                      ) : null}
                      <p>{item.summary}</p>
                      <EvidenceDocument
                        item={item}
                        toolbarExtra={
                          tvPaired && item.photo && item.exhibit !== "receipt" ? (
                            <button type="button" onClick={() => void act({ type: "focusEvidence", evidenceId: item.id })}>
                              {t("evidence.showOnTv", undefined, locale)}
                            </button>
                          ) : null
                        }
                        hideAudio
                        onFindClue={(clueId) => {
                          markEvidenceSeen(item.id);
                          void act({ type: "markHiddenClue", evidenceId: item.id, clueId });
                        }}
                        onRequestLab={(findingId) => void act({ type: "requestLab", findingId })}
                        photoShared={view.tv.photoViews?.[item.id] ?? null}
                        onPhotoView={
                          tvPaired
                            ? (photoView) =>
                                void act({
                                  type: "photoView",
                                  evidenceId: photoView.evidenceId,
                                  scale: photoView.scale,
                                  x: photoView.x,
                                  y: photoView.y,
                                })
                            : undefined
                        }
                      />
                      {item.audioSrc ? (
                        <div className="audio" data-testid="evidence-audio-block">
                          {phoneMuted ? (
                            <p className="fine tv-only-audio-note" data-testid="tv-only-audio-note">🔇 {t("audio.tvOnlyPhoneNote", undefined, locale)}</p>
                          ) : (
                          <audio
                            ref={view.tv.audio.clipId === item.id ? audioRef : undefined}
                            controls
                            preload="none"
                            src={item.audioSrc}
                            onPlay={() => markEvidenceSeen(item.id)}
                          />
                          )}
                          {item.audioCaption ? <p className="fine">{item.audioCaption}</p> : null}
                          <div className="row">
                            <button
                              type="button"
                              onClick={() => void act({ type: "audio", clipId: item.id, playing: true, offsetMs: 0 })}
                            >
                              {t("evidence.playAudio", undefined, locale)}
                            </button>
                            <button
                              type="button"
                              onClick={() => void act({ type: "audio", clipId: item.id, playing: false, offsetMs: 0 })}
                            >
                              {t("evidence.pauseAudio", undefined, locale)}
                            </button>
                          </div>
                        </div>
                      ) : null}
                      {tvPaired && ((view.tv.view === "bevis" && view.tv.focusEvidenceId === item.id) || (view.tv.view === "tavla" && view.tv.boardFocusId === item.id)) ? (() => {
                        const pos = view.tv.cardScroll?.[item.id] ?? 0;
                        const onTv = (view.tv.view === "bevis" && view.tv.focusEvidenceId === item.id) || (view.tv.view === "tavla" && view.tv.boardFocusId === item.id);
                        const scrollTo = (next: number) => void act({ type: "scrollTvCard", cardId: item.id, position: Math.max(0, Math.min(1, Math.round(next * 100) / 100)) });
                        return (
                          <div className={"tv-scroll-controls" + (onTv ? " on-tv" : "")} data-testid="tv-scroll-controls" role="group" aria-label={t("tvScroll.label", undefined, locale)}>
                            <span className="tv-scroll-label">{t("tvScroll.label", undefined, locale)}</span>
                            <button type="button" onClick={() => scrollTo(0)} disabled={pos <= 0}>{t("tvScroll.top", undefined, locale)}</button>
                            <button type="button" onClick={() => scrollTo(pos - 0.25)} disabled={pos <= 0}>{t("tvScroll.up", undefined, locale)}</button>
                            <button type="button" onClick={() => scrollTo(pos + 0.25)} disabled={pos >= 1}>{t("tvScroll.down", undefined, locale)}</button>
                            <input
                              type="range"
                              min={0}
                              max={100}
                              step={5}
                              value={Math.round(pos * 100)}
                              aria-label={t("tvScroll.label", undefined, locale)}
                              onChange={(event) => scrollTo(Number(event.target.value) / 100)}
                            />
                          </div>
                        );
                      })() : null}
                      <TimelineAdder sourceKind="evidence" sourceId={item.id} sourceTitle={item.title} act={act} />
                    </div>
                  ) : null}
                </article>
              );
            })}
          </section>
        );
      })() : null}

      {!showBriefing && tab === "forhor" ? (
        <section className="stack">
          <div ref={testimonyRef} className="stack">
            {view.testimonies.length > 1 ? (() => {
              const allTestimoniesCollapsed = view.testimonies.every((item) => Boolean(collapsedTestimonies[item.id]));
              return (
                <div className="evidence-toolbar">
                  <span className="fine">
                    {t("evidence.testimoniesHeading", { count: view.testimonies.length }, locale)}
                  </span>
                  <button
                    type="button"
                    className="ghost"
                    onClick={() => {
                      const nextState: Record<string, boolean> = {};
                      for (const item of view.testimonies) nextState[item.id] = !allTestimoniesCollapsed;
                      setCollapsedTestimonies(nextState);
                    }}
                  >
                    {allTestimoniesCollapsed
                      ? t("evidence.expandAll", undefined, locale)
                      : t("evidence.collapseAll", undefined, locale)}
                  </button>
                </div>
              );
            })() : null}
            {view.testimonies.map((item) => {
              const isCollapsed = Boolean(collapsedTestimonies[item.id]);
              return (
                <article className={`card${isCollapsed ? " is-collapsed" : ""}`} key={item.id}>
                  <button
                    type="button"
                    className="collapsible-header-btn"
                    aria-expanded={!isCollapsed}
                    onClick={() => setCollapsedTestimonies((prev) => ({ ...prev, [item.id]: !isCollapsed }))}
                  >
                    <span className="collapsible-header-main">
                      <span className="collapsible-title">{item.title}</span>
                    </span>
                    <span className="collapsible-chevron" aria-hidden="true">
                      {isCollapsed ? "▸" : "▾"}
                    </span>
                  </button>
                  {!isCollapsed ? (
                    <div className="collapsible-body">
                      <p>{item.body}</p>
                      <TestimonyCardAudio
                        narrationSrc={item.audioSrc}
                        voiceSrc={getTestimonyVoiceUrl(locale, view.caseId, item.id)}
                        locale={locale}
                      />
                      <TimelineAdder sourceKind="testimony" sourceId={item.id} sourceTitle={item.title} act={act} />
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
          {view.suspects.map((suspect) => {
            const suspectSeen = view.onboarding.seenSuspectIds.includes(suspect.id);
            const suspectCollapsed = collapsedSuspects[suspect.id] ?? (!view.onboarding.legacyUnlocked && !suspectSeen);
            return (
              <SuspectDossier
                key={suspect.id}
                suspect={suspect}
                editable
                collapsible
                reviewed={suspectSeen}
                collapsed={suspectCollapsed}
                onToggleCollapse={() => {
                  const nextCollapsed = !suspectCollapsed;
                  setCollapsedSuspects((prev) => ({ ...prev, [suspect.id]: nextCollapsed }));
                  if (!nextCollapsed && !suspectSeen) {
                    void act({ type: "markSeen", kind: "suspect", id: suspect.id });
                  }
                }}
                tvPaired={(tvPaired && tvConnected) || phoneMuted}
                remotePlaying={view.tv.audio.playing && view.tv.audio.clipId === testimonyClipId(suspect.id)}
                onPlayTv={() => void act({ type: "audio", clipId: testimonyClipId(suspect.id), playing: true, offsetMs: 0 })}
                onPauseTv={() => void act({ type: "audio", clipId: testimonyClipId(suspect.id), playing: false, offsetMs: 0 })}
                onPlayLocal={() => {
                  if (!suspectSeen) void act({ type: "markSeen", kind: "suspect", id: suspect.id });
                }}
                onSave={(text) => void act({ type: "note", suspectId: suspect.id, text })}
              />
            );
          })}
          {(view.onboarding.allSuspectsSeen || view.onboarding.legacyUnlocked) ? <div className="card" data-testid="confront-card">
            <h2>{locale === "en" ? "Confrontation" : "Konfrontation"}</h2>
            <p className="fine">{t("confront.intro", undefined, locale)}</p>
            <label>
              {t("confront.suspectLabel", undefined, locale)}
              <select data-testid="confront-suspect" value={selectedSuspect?.id ?? ""} onChange={(event) => setSuspectId(event.target.value)}>
                {view.suspects.map((suspect) => <option key={suspect.id} value={suspect.id}>{suspect.name}</option>)}
              </select>
            </label>
            {(selectedSuspect?.claims ?? []).length > 0 ? (
              <div className="confront-claims-ref">
                <span className="fine">{t("confront.claimsRef", undefined, locale)}</span>
                <ul>
                  {(selectedSuspect?.claims ?? []).map((claim) => (
                    <li key={claim.id}>{claim.label}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            <label>
              {t("confront.pickLabel", undefined, locale)}
              <select data-testid="confront-evidence" value={evidenceA} onChange={(event) => setEvidenceA(event.target.value)}>
                <optgroup label={t("confront.evidenceGroup", undefined, locale)}>
                  {view.evidence.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
                </optgroup>
                {view.testimonies.length > 0 ? (
                  <optgroup label={t("confront.testimonyGroup", undefined, locale)}>
                    {view.testimonies.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
                  </optgroup>
                ) : null}
              </select>
            </label>
            <button
              type="button"
              className="primary"
              data-testid="confront-submit"
              disabled={!selectedSuspect || !evidenceA}
              onClick={() =>
                selectedSuspect &&
                evidenceA &&
                void act({ type: "confront", suspectId: selectedSuspect.id, evidenceIds: [evidenceA] })
              }
            >
              {t("confront.submit", undefined, locale)}
            </button>
            {view.lastInterrogation ? (
              <p className={view.lastInterrogation.ok ? "note" : "error"} data-testid="confront-result">
                {view.lastInterrogation.message}
              </p>
            ) : null}
          </div> : null}

        </section>
      ) : null}

      {!showBriefing && tab === "tidslinje" ? (
        <section className="stack">
          <h2 className="timeline-heading">{t("timeline.heading", undefined, locale)}</h2>
          {view.map ? (
            <div className="mobile-map-expanded" data-testid="mobile-map-expanded">
              <CaseMapTimeline view={view} mode="compact" />
            </div>
          ) : null}
          <h3 className="timeline-subheading">{t("timeline.eventsHeading", undefined, locale)}</h3>
          {view.timeline.some((event) => event.unverified) ? (
            <p className="fine">Streckade poster är overifierade: klockslag som ni själva skrivit ner från utsagor och bevis.</p>
          ) : null}
          <ol className="timeline">
            {view.timeline.map((event) => (
              <li key={event.id} className={event.unverified ? "unverified" : undefined}>
                <strong>{event.time}</strong>{" "}
                {event.unverified ? <em className="unverified-stamp">Overifierad</em> : null}
                <span>{event.title}</span>
                {event.unverified ? (
                  <p className="tl-source">
                    Från: {event.sourceLabel}
                    {event.addedBy ? ` · antecknat av ${event.addedBy}` : ""}
                  </p>
                ) : (
                  <p>{event.detail}</p>
                )}
                {event.unverified ? (
                  <button type="button" className="tl-remove" onClick={() => void act({ type: "removeTimelineEntry", entryId: event.id })}>
                    Ta bort
                  </button>
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {!showBriefing && tab === "etapp" ? (
        <section className="stack">
          {view.stages.map((stage) => (
            <article className="card" key={stage.id}>
              <h2>{stage.title}</h2>
              <p>{stage.prompt}</p>
              {stage.introAudioUrl && (stage.open || stage.completed || stage.number === 1) ? (
                <div className="stage-intro-inline">
                  <button
                    type="button"
                    className="ghost-btn"
                    onClick={() => {
                      const isPlaying =
                        view.tv.audio.playing &&
                        view.tv.audio.clipId &&
                        parseStageIntroClipId(view.tv.audio.clipId) === stage.number;
                      if (isPlaying) {
                        void act({ type: "audio", clipId: stageIntroClipId(stage.number), playing: false, offsetMs: 0 });
                      } else {
                        void act({ type: "playStageIntro", stageNumber: stage.number });
                      }
                    }}
                  >
                    {view.tv.audio.playing &&
                    view.tv.audio.clipId &&
                    parseStageIntroClipId(view.tv.audio.clipId) === stage.number
                      ? "⏸ Pausa kapitel-intro på TV"
                      : "🔊 Spela etapp-intro på TV"}
                  </button>
                </div>
              ) : null}
              {stage.completed ? <p className="note">Löst.</p> : null}
              {stage.open && stage.kind === "deduction" ? (
                stage.evidenceReady ? (
                  <>
                    <label>
                      Ert svar
                      <input
                        data-testid="checkpoint-answer"
                        value={checkpointAnswer}
                        onChange={(event) => setCheckpointAnswer(event.target.value)}
                        placeholder={stage.placeholder ?? ""}
                      />
                    </label>
                    <button
                      className="primary"
                      onClick={() => void act({ type: "solveCheckpoint", stageId: stage.id, answer: checkpointAnswer })}
                    >
                      Lämna in
                    </button>
                    {view.lastCheckpoint && !view.lastCheckpoint.ok && view.lastCheckpoint.stageId === stage.id ? (
                      <p className="error checkpoint-feedback" role="alert" data-testid="checkpoint-feedback">
                        {t("stage.wrongAnswer", undefined, locale)}
                      </p>
                    ) : null}
                  </>
                ) : (
                  <div className="stage-evidence-gate" data-testid="stage-evidence-gate">
                    <p>{t("stage.reviewAllPrompt", undefined, locale)}</p>
                    <p className="fine" data-testid="stage-evidence-progress">
                      {t("stage.reviewProgress", { seen: stage.evidenceSeen, total: stage.evidenceTotal }, locale)}
                    </p>
                  </div>
                )
              ) : null}
              {stage.open && stage.kind === "accusation" ? (() => {
                const opts = view.prosecutionOptions;
                const motiveList = opts && atal.culprit ? (opts.motivesBySuspect[atal.culprit] ?? []) : [];
                return (
                <>
                  <div className="atal-rules-banner" data-testid="atal-rules" role="note">
                    {t("atal.rulesBanner", undefined, locale)}
                  </div>
                  <label>
                    <span>
                      {t("atal.culprit", undefined, locale)}{" "}
                      <span className="mandatory-badge">{t("atal.mandatory", undefined, locale)}</span>
                    </span>
                    <select
                      data-testid="atal-culprit"
                      value={atal.culprit}
                      onChange={(event) => setAtal({ ...atal, culprit: event.target.value, motive: "" })}
                    >
                      <option value="">{t("atal.chooseSuspect", undefined, locale)}</option>
                      {view.suspects.map((sp) => (
                        <option key={sp.id} value={sp.id}>{sp.name}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {t("atal.motive", undefined, locale)}
                    {opts ? (
                      <select
                        data-testid="atal-motive"
                        value={atal.motive}
                        disabled={!atal.culprit}
                        onChange={(event) => setAtal({ ...atal, motive: event.target.value })}
                      >
                        <option value="">
                          {atal.culprit
                            ? t("atal.chooseMotive", undefined, locale)
                            : t("atal.pickSuspectFirst", undefined, locale)}
                        </option>
                        {motiveList.map((m) => (
                          <option key={m.id} value={m.id}>{m.label}</option>
                        ))}
                      </select>
                    ) : (
                      <input value={atal.motive} onChange={(event) => setAtal({ ...atal, motive: event.target.value })} />
                    )}
                  </label>
                  <label>
                    <span>
                      {t("atal.weapon", undefined, locale)}{" "}
                      <span className="mandatory-badge">{t("atal.mandatory", undefined, locale)}</span>
                    </span>
                    {opts?.weapons.length ? (
                      <select
                        data-testid="atal-weapon"
                        value={atal.weapon}
                        onChange={(event) => setAtal({ ...atal, weapon: event.target.value })}
                      >
                        <option value="">{t("atal.chooseWeapon", undefined, locale)}</option>
                        {opts.weapons.map((w) => (
                          <option key={w.id} value={w.id}>{w.label}</option>
                        ))}
                      </select>
                    ) : (
                      <input value={atal.weapon} onChange={(event) => setAtal({ ...atal, weapon: event.target.value })} />
                    )}
                  </label>
                  <label>
                    <span>
                      {t("atal.scene", undefined, locale)}{" "}
                      <span className="mandatory-badge">{t("atal.mandatory", undefined, locale)}</span>
                    </span>
                    {opts?.scenes.length ? (
                      <select
                        data-testid="atal-scene"
                        value={atal.scene}
                        onChange={(event) => setAtal({ ...atal, scene: event.target.value })}
                      >
                        <option value="">{t("atal.chooseScene", undefined, locale)}</option>
                        {opts.scenes.map((sc) => (
                          <option key={sc.id} value={sc.id}>{sc.label}</option>
                        ))}
                      </select>
                    ) : (
                      <input value={atal.scene} onChange={(event) => setAtal({ ...atal, scene: event.target.value })} />
                    )}
                  </label>
                  <div className="atal-window-group">
                    <span className="atal-window-label">{t("atal.window", undefined, locale)}</span>
                    <div className="atal-time-pickers" data-testid="atal-time-pickers">
                      <label>
                        {t("atal.windowFrom", undefined, locale)}
                        <input
                          type="time"
                          data-testid="atal-from"
                          value={atalFrom}
                          onChange={(event) => {
                            setAtalFrom(event.target.value);
                            setAtal({ ...atal, window: formatWindowPick(event.target.value, atalTo) });
                          }}
                        />
                      </label>
                      <label>
                        {t("atal.windowTo", undefined, locale)}
                        <input
                          type="time"
                          data-testid="atal-to"
                          value={atalTo}
                          onChange={(event) => {
                            setAtalTo(event.target.value);
                            setAtal({ ...atal, window: formatWindowPick(atalFrom, event.target.value) });
                          }}
                        />
                      </label>
                    </div>
                    <label className="fine">
                      {t("atal.windowManual", undefined, locale)}
                      <input
                        value={atal.window}
                        onChange={(event) => setAtal({ ...atal, window: event.target.value })}
                        placeholder="21:00–21:30"
                        data-testid="atal-window"
                      />
                    </label>
                  </div>
                  <p className="fine">{t("atal.evidenceHint", undefined, locale)}</p>
                  {view.evidence.map((item) => (
                    <label key={item.id} className="check">
                      <input
                        type="checkbox"
                        checked={atal.evidenceIds.includes(item.id)}
                        onChange={(event) =>
                          setAtal({
                            ...atal,
                            evidenceIds: event.target.checked
                              ? [...atal.evidenceIds, item.id]
                              : atal.evidenceIds.filter((id) => id !== item.id),
                          })
                        }
                      />
                      {item.title}
                    </label>
                  ))}
                  <button type="button" className="primary" data-testid="atal-submit" onClick={() => void act({ type: "prosecute", ...atal })}>
                    {t("atal.submit", undefined, locale)}
                  </button>
                </>
                );
              })() : null}
              {!stage.open && !stage.completed ? <p className="fine">Låst tills föregående etapp är löst.</p> : null}
            </article>
          ))}
          <button className="danger" onClick={() => setConfirmReveal(true)}>Visa facit (förbrukar koden)</button>
        </section>
      ) : null}

      {!showBriefing && tab === "tavla" ? (
        <BoardToolsPanel view={view} act={act} />
      ) : null}

      {tab === "ledtrad" && openStage ? (
        <section className="card hint-panel" data-testid="hint-panel">
          <div className="hint-panel-head">
            <div>
              <p className="kicker">{locale === "en" ? "Stuck? Get help · 3 levels" : "Kört fast? Få hjälp · 3 nivåer"}</p>
              <h2>{openStage.title}</h2>
            </div>
            <span className="hint-counter" data-testid="room-hints-count">
              Använda i rummet: {view.totalHintsUsed}
            </span>
          </div>
          <p className="fine">
            Lås upp en nivå i taget. Alla mobiler i rummet ser samma ledtrådar, och antalet använda ledtrådar räknas i slutbetyget.
          </p>

          <div className="hint-levels">
            {openStage.hintLevels.map((lvl) => {
              const isNext = openStage.nextHintLevel === lvl.level;
              const needsConfirm = lvl.level >= 2;
              const isConfirming = confirmHintLevel === lvl.level;
              return (
                <article
                  key={lvl.level}
                  className={`hint-level-card${lvl.unlocked ? " unlocked" : isNext ? " next" : " locked"}`}
                  data-testid={`hint-level-${lvl.level}`}
                >
                  <div className="hint-level-head">
                    <span className="hint-badge">Nivå {lvl.level} · {lvl.label}</span>
                    {lvl.focusLabel ? <span className="hint-focus-pill">{lvl.focusLabel}</span> : null}
                  </div>
                  {lvl.unlocked && lvl.text ? (
                    <p className="hint-text">{lvl.text}</p>
                  ) : isNext ? (
                    <div className="hint-unlock-area">
                      <p className="fine">{lvl.description}</p>
                      {isConfirming ? (
                        <div className="hint-confirm">
                          <p className="fine"><strong>Låsa upp nivå {lvl.level} ({lvl.label})?</strong> Det syns för hela gruppen.</p>
                          <div className="res-controls">
                            <button
                              type="button"
                              className="primary"
                              data-testid={`confirm-hint-${lvl.level}`}
                              onClick={() => {
                                setConfirmHintLevel(null);
                                void act({ type: "hint", stageId: openStage.id, level: lvl.level });
                              }}
                            >
                              Ja, visa nivå {lvl.level}
                            </button>
                            <button type="button" className="ghost" onClick={() => setConfirmHintLevel(null)}>
                              Avbryt
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className={lvl.level === 1 ? "primary" : ""}
                          data-testid={`unlock-hint-${lvl.level}`}
                          onClick={() => {
                            if (needsConfirm) {
                              setConfirmHintLevel(lvl.level);
                            } else {
                              void act({ type: "hint", stageId: openStage.id, level: lvl.level });
                            }
                          }}
                        >
                          Lås upp nivå {lvl.level} · {lvl.label}
                        </button>
                      )}
                    </div>
                  ) : (
                    <p className="fine hint-locked-note">
                      Låst — öppna nivå {lvl.level - 1} först.
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      {confirmReveal ? (
        <div className="modal" role="dialog" aria-modal="true">
          <div className="card">
            <h2>{locale === "en" ? "Reveal answer key?" : "Visa facit?"}</h2>
            <p>Koden förbrukas och kan inte startas om som ett nytt fall. Sammanfattningen går fortfarande att läsa.</p>
            <button className="danger" onClick={() => { setConfirmReveal(false); void act({ type: "reveal" }); }}>Ja, visa facit</button>
            <button onClick={() => setConfirmReveal(false)}>Avbryt</button>
          </div>
        </div>
      ) : null}

      {focusedAudio ? <span className="sr-only">Ljudklipp tillgängligt</span> : null}
      {error ? <p className="error">{error}</p> : null}
      {notice ? <p className="note">{notice}</p> : null}
      <p className="fine disclaimer">{view.disclaimer}</p>
    </main>
  );
}
