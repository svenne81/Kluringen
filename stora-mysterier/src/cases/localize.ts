import { buildDebriefTimeline } from "../game/resolution";
import type { Locale } from "../i18n";
import { getCaseMap, type VisibleCaseMap } from "./maps";
import { caseToCatalogItem, getCase, listPublishedCatalog, requireCase, type CaseCatalogItem } from "./registry";
import { formatPlayTime } from "./case-metrics";
import type {
  CaseMapSpec,
  CaseStage,
  HintLevel,
  MysteryCase,
  ProsecutionKey,
  ResolutionStepMeta,
} from "./types";
import type { RoomView } from "../game/view";
import { getCaseProsecutionOptionsView } from "./prosecution-options";
import { getCardAudioUrl } from "../game/card-audio";
import type { InvestigatorRank, DebriefClue } from "../game/resolution";

export interface CaseTranslation {
  caseId: string;
  locale: "en";
  title: string;
  subtitle: string;
  location: string;
  duration: string;
  intro: string;
  victim: string;
  disclaimer: string;
  missFeedback: string;
  cooldownFeedback: string;
  catalog: {
    locationLabel: string;
    durationLabel: string;
    playersLabel: string;
    teaser: string;
    highlights: string[];
    badge?: string;
    giftPlaceholder?: string;
  };
  suspects: Record<
    string,
    {
      role: string;
      profile: string;
      claimedAlibi: string;
      claims: Record<string, string>;
      testimonyAudio: {
        durationHint: string;
        transcript: string;
        voiceDirection: string;
        englishAudioUrl?: string;
      };
    }
  >;
  evidence: Record<
    string,
    {
      title: string;
      summary: string;
      body: string;
      stamp?: string;
      source?: string;
      audioCaption?: string;
      transcript?: string;
      englishAudioUrl?: string;
      fragments?: Record<string, { label: string; body: string }>;
      smsThread?: { sender?: string; time?: string; text: string }[];
      table?: { headers: string[]; rows: string[][]; meta?: string[] };
      photo?: { alt: string; hiddenClues?: Record<string, string> };
      lab?: { pendingText: string };
    }
  >;
  testimonies: Record<string, { title: string; body: string }>;
  interrogations: Record<string, { success: string }>;
  timeline: Record<string, { title: string; detail: string }>;
  stages: Record<
    string,
    {
      title: string;
      prompt: string;
      placeholder?: string;
      answers?: string[];
      hints: string[];
      stageHints?: { text: string; focusLabel?: string }[];
      introAudioTranscript?: string;
      englishIntroAudioUrl?: string;
      success: string;
    }
  >;
  solution: {
    brokenAlibi: string;
    motive: string;
    decisive: string;
    summary: string;
    reveal: string[];
    motives: Record<string, string>;
    decisiveOptions: Record<string, string>;
    prosecution: {
      culprit: string[];
      motive: string[];
      weapon: string[];
      scene: string[];
      window: string[];
    };
    resolution?: {
      introText: string;
      culprit: ResolutionStepMeta;
      motive: ResolutionStepMeta;
      weapon: ResolutionStepMeta;
      scene: ResolutionStepMeta;
      window: ResolutionStepMeta;
      evidence: ResolutionStepMeta;
      epilogue: string;
      audioTranscript?: string;
      englishAudioUrl?: string;
    };
  };
  map?: {
    regionLabel: string;
    waterLabels?: string[];
    locations: Record<string, { label: string; sublabel?: string }>;
    routes: Record<string, { distanceLabel?: string; timeLabel: string }>;
  };
}

import { abiskoEn } from "./translations/abisko.en";
import { areEn } from "./translations/are.en";
import { grisslehamnEn } from "./translations/grisslehamn.en";
import { hogakustenEn } from "./translations/hogakusten.en";
import { kalmarEn } from "./translations/kalmar.en";
import { karlskronaEn } from "./translations/karlskrona.en";
import { marstrandEn } from "./translations/marstrand.en";
import { orebroEn } from "./translations/orebro.en";
import { sigtunaEn } from "./translations/sigtuna.en";
import { siljanEn } from "./translations/siljan.en";
import { vaxholmDemoEn } from "./translations/vaxholm-demo.en";
import { visbyEn } from "./translations/visby.en";
import { ystadEn } from "./translations/ystad.en";

const EN_TRANSLATIONS: Record<string, CaseTranslation> = {
  [vaxholmDemoEn.caseId]: vaxholmDemoEn,
  [grisslehamnEn.caseId]: grisslehamnEn,
  [siljanEn.caseId]: siljanEn,
  [visbyEn.caseId]: visbyEn,
  [marstrandEn.caseId]: marstrandEn,
  [abiskoEn.caseId]: abiskoEn,
  [kalmarEn.caseId]: kalmarEn,
  [areEn.caseId]: areEn,
  [ystadEn.caseId]: ystadEn,
  [hogakustenEn.caseId]: hogakustenEn,
  [orebroEn.caseId]: orebroEn,
  [karlskronaEn.caseId]: karlskronaEn,
  [sigtunaEn.caseId]: sigtunaEn,
};

export function registerCaseTranslation(translation: CaseTranslation): void {
  EN_TRANSLATIONS[translation.caseId] = translation;
}

export function getCaseTranslation(caseId: string, locale: Locale): CaseTranslation | null {
  if (locale !== "en") return null;
  return EN_TRANSLATIONS[caseId] ?? null;
}

export function hasEnglishTranslation(caseId: string): boolean {
  return Boolean(EN_TRANSLATIONS[caseId]);
}

function mergeUniqueStrings(a: string[], b: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of [...a, ...b]) {
    const key = item.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

export function getCombinedStageAnswers(
  caseId: string,
  stageId: string,
  baseAnswers: string[],
): string[] {
  const tr = EN_TRANSLATIONS[caseId];
  const enAnswers = tr?.stages[stageId]?.answers;
  if (!enAnswers?.length) return baseAnswers;
  return mergeUniqueStrings(baseAnswers, enAnswers);
}

export function getCombinedProsecutionKey(
  caseId: string,
  baseKey: ProsecutionKey,
): ProsecutionKey {
  const tr = EN_TRANSLATIONS[caseId];
  const en = tr?.solution.prosecution;
  if (!en) return baseKey;
  return {
    culprit: mergeUniqueStrings(baseKey.culprit, en.culprit),
    motive: mergeUniqueStrings(baseKey.motive, en.motive),
    weapon: mergeUniqueStrings(baseKey.weapon, en.weapon),
    scene: mergeUniqueStrings(baseKey.scene, en.scene),
    window: mergeUniqueStrings(baseKey.window, en.window),
    evidenceIds: baseKey.evidenceIds,
  };
}

export function applyCaseTranslation(mystery: MysteryCase, tr: CaseTranslation): MysteryCase {
  return {
    ...mystery,
    title: tr.title,
    subtitle: tr.subtitle,
    location: tr.location,
    duration: tr.duration,
    intro: tr.intro,
    victim: tr.victim,
    disclaimer: tr.disclaimer,
    missFeedback: tr.missFeedback,
    cooldownFeedback: tr.cooldownFeedback,
    catalog: {
      ...mystery.catalog,
      locationLabel: tr.catalog.locationLabel,
      durationLabel: tr.catalog.durationLabel,
      playersLabel: tr.catalog.playersLabel,
      teaser: tr.catalog.teaser,
      highlights: [...tr.catalog.highlights],
      badge: tr.catalog.badge ?? mystery.catalog.badge,
      giftPlaceholder: tr.catalog.giftPlaceholder ?? mystery.catalog.giftPlaceholder,
    },
    suspects: mystery.suspects.map((s) => {
      const st = tr.suspects[s.id];
      if (!st) return s;
      return {
        ...s,
        role: st.role,
        profile: st.profile,
        claimedAlibi: st.claimedAlibi,
        claims: s.claims.map((c) => ({
          ...c,
          label: st.claims[c.id] ?? c.label,
        })),
        testimonyAudio: {
          ...s.testimonyAudio,
          durationHint: st.testimonyAudio.durationHint,
          transcript: st.testimonyAudio.transcript,
          voiceDirection: st.testimonyAudio.voiceDirection,
          url: st.testimonyAudio.englishAudioUrl ?? s.testimonyAudio.url,
        },
      };
    }),
    evidence: mystery.evidence.map((ev) => {
      const et = tr.evidence[ev.id];
      if (!et) return ev;
      return {
        ...ev,
        title: et.title,
        summary: et.summary,
        body: et.body,
        stamp: et.stamp ?? ev.stamp,
        source: et.source ?? ev.source,
        audioCaption: et.audioCaption ?? ev.audioCaption,
        transcript: et.transcript ?? ev.transcript,
        audioSrc: et.englishAudioUrl && ev.audioSrc ? et.englishAudioUrl : ev.audioSrc,
        fragments: ev.fragments?.map((frag) => {
          const ft = et.fragments?.[frag.id];
          return ft ? { ...frag, label: ft.label, body: ft.body } : frag;
        }),
        smsThread: ev.smsThread?.map((msg, idx) => {
          const mt = et.smsThread?.[idx];
          return mt
            ? {
                ...msg,
                sender: mt.sender ?? msg.sender,
                time: mt.time ?? msg.time,
                text: mt.text,
              }
            : msg;
        }),
        table: ev.table && et.table
          ? {
              headers: [...et.table.headers],
              rows: et.table.rows.map((r) => [...r]),
              meta: et.table.meta ? [...et.table.meta] : ev.table.meta,
            }
          : ev.table,
        photo: ev.photo && et.photo
          ? {
              ...ev.photo,
              alt: et.photo.alt,
              hiddenClues: ev.photo.hiddenClues.map((clue) => ({
                ...clue,
                label: et.photo?.hiddenClues?.[clue.id] ?? clue.label,
              })),
            }
          : ev.photo,
        lab: ev.lab && et.lab ? { ...ev.lab, pendingText: et.lab.pendingText } : ev.lab,
      };
    }),
    testimonies: mystery.testimonies.map((item) => {
      const tt = tr.testimonies[item.id];
      return tt ? { ...item, title: tt.title, body: tt.body } : item;
    }),
    interrogations: mystery.interrogations.map((item) => {
      const it = tr.interrogations[item.id];
      return it ? { ...item, success: it.success } : item;
    }),
    timeline: mystery.timeline.map((item) => {
      const tl = tr.timeline[item.id];
      return tl ? { ...item, title: tl.title, detail: tl.detail } : item;
    }),
    stages: mystery.stages.map((stage): CaseStage => {
      const st = tr.stages[stage.id];
      if (!st) return stage;
      const stageHints = stage.stageHints?.map((hint, idx) => {
        const ht = st.stageHints?.[idx];
        return ht
          ? {
              ...hint,
              text: ht.text,
              focusLabel: ht.focusLabel ?? hint.focusLabel,
            }
          : hint;
      });
      if (stage.kind === "deduction") {
        return {
          ...stage,
          title: st.title,
          prompt: st.prompt,
          placeholder: st.placeholder ?? stage.placeholder,
          answers: st.answers?.length ? [...st.answers] : stage.answers,
          hints: st.hints.length ? [...st.hints] : stage.hints,
          stageHints,
          introAudioTranscript: st.introAudioTranscript ?? stage.introAudioTranscript,
          introAudioUrl: st.englishIntroAudioUrl && stage.introAudioUrl ? st.englishIntroAudioUrl : stage.introAudioUrl,
          success: st.success,
        };
      }
      return {
        ...stage,
        title: st.title,
        prompt: st.prompt,
        hints: st.hints.length ? [...st.hints] : stage.hints,
        stageHints,
        introAudioTranscript: st.introAudioTranscript ?? stage.introAudioTranscript,
        introAudioUrl: st.englishIntroAudioUrl && stage.introAudioUrl ? st.englishIntroAudioUrl : stage.introAudioUrl,
        success: st.success,
      };
    }),
    solution: {
      ...mystery.solution,
      brokenAlibi: tr.solution.brokenAlibi,
      motive: tr.solution.motive,
      decisive: tr.solution.decisive,
      summary: tr.solution.summary,
      reveal: [...tr.solution.reveal],
      motives: mystery.solution.motives.map((m) => ({
        ...m,
        label: tr.solution.motives[m.id] ?? m.label,
      })),
      decisiveOptions: mystery.solution.decisiveOptions.map((d) => ({
        ...d,
        label: tr.solution.decisiveOptions[d.id] ?? d.label,
      })),
      prosecution: {
        ...mystery.solution.prosecution,
        culprit: [...tr.solution.prosecution.culprit],
        motive: [...tr.solution.prosecution.motive],
        weapon: [...tr.solution.prosecution.weapon],
        scene: [...tr.solution.prosecution.scene],
        window: [...tr.solution.prosecution.window],
      },
      resolution:
        mystery.solution.resolution && tr.solution.resolution
          ? {
              ...mystery.solution.resolution,
              introText: tr.solution.resolution.introText,
              culprit: tr.solution.resolution.culprit,
              motive: tr.solution.resolution.motive,
              weapon: tr.solution.resolution.weapon,
              scene: tr.solution.resolution.scene,
              window: tr.solution.resolution.window,
              evidence: tr.solution.resolution.evidence,
              epilogue: tr.solution.resolution.epilogue,
              audioTranscript:
                tr.solution.resolution.audioTranscript ?? mystery.solution.resolution.audioTranscript,
              audioUrl:
                tr.solution.resolution.englishAudioUrl && mystery.solution.resolution.audioUrl
                  ? tr.solution.resolution.englishAudioUrl
                  : mystery.solution.resolution.audioUrl,
            }
          : mystery.solution.resolution,
    },
  };
}

export function getLocalizedCaseFromMystery(mystery: MysteryCase, locale: Locale): MysteryCase {
  const tr = getCaseTranslation(mystery.id, locale);
  if (!tr) return mystery;
  return applyCaseTranslation(mystery, tr);
}

export function getLocalizedCase(caseId: string, locale: Locale): MysteryCase {
  const base = requireCase(caseId);
  return getLocalizedCaseFromMystery(base, locale);
}

export function getLocalizedCaseMap(caseId: string, locale: Locale): CaseMapSpec | null {
  const base = getCaseMap(caseId);
  if (!base) return null;
  const tr = getCaseTranslation(caseId, locale);
  if (!tr?.map) return base;
  const mapTr = tr.map;
  return {
    ...base,
    regionLabel: mapTr.regionLabel,
    waterLabels: base.waterLabels?.map((wl, i) => ({
      ...wl,
      text: mapTr.waterLabels?.[i] ?? wl.text,
    })),
    locations: base.locations.map((loc) => {
      const lt = mapTr.locations[loc.id];
      return lt
        ? { ...loc, label: lt.label, sublabel: lt.sublabel ?? loc.sublabel }
        : loc;
    }),
    routes: base.routes.map((route) => {
      const rt = mapTr.routes[route.id];
      return rt
        ? {
            ...route,
            distanceLabel: rt.distanceLabel ?? route.distanceLabel,
            timeLabel: rt.timeLabel,
          }
        : route;
    }),
  };
}

export function localizeVisibleCaseMap(
  caseId: string,
  map: VisibleCaseMap | null,
  locale: Locale,
): VisibleCaseMap | null {
  if (!map || locale !== "en") return map;
  const tr = getCaseTranslation(caseId, locale);
  if (!tr?.map) return map;
  const mapTr = tr.map;
  return {
    ...map,
    regionLabel: mapTr.regionLabel,
    waterLabels: map.waterLabels.map((wl, i) => ({
      ...wl,
      text: mapTr.waterLabels?.[i] ?? wl.text,
    })),
    locations: map.locations.map((loc) => {
      const lt = mapTr.locations[loc.id];
      return lt ? { ...loc, label: lt.label, sublabel: lt.sublabel ?? loc.sublabel } : loc;
    }),
    routes: map.routes.map((route) => {
      const rt = mapTr.routes[route.id];
      return rt
        ? {
            ...route,
            distanceLabel: rt.distanceLabel ?? route.distanceLabel,
            timeLabel: rt.timeLabel,
          }
        : route;
    }),
  };
}

export function getLocalizedCatalog(locale: Locale): CaseCatalogItem[] {
  const published = listPublishedCatalog();
  if (locale !== "en") return published;
  return published.map((item) => {
    const base = getCase(item.id);
    if (!base) return item;
    const localized = getLocalizedCaseFromMystery(base, locale);
    const catalogItem = caseToCatalogItem(localized);
    return catalogItem.metrics
      ? { ...catalogItem, durationLabel: formatPlayTime(catalogItem.metrics, locale) }
      : catalogItem;
  });
}

const EN_HINT_LEVEL_META: Record<HintLevel, { label: string; description: string }> = {
  1: {
    label: "Gentle nudge",
    description: "Points you in the right direction without giving away the answer.",
  },
  2: {
    label: "Clearer direction",
    description: "Highlights the right piece of evidence, witness, or connection.",
  },
  3: {
    label: "Concrete help",
    description: "Gives direct help so you can move forward without getting stuck.",
  },
};

const EN_RANK_LABELS: Record<InvestigatorRank, string> = {
  Kommissarie: "Chief Inspector",
  Kriminalinspektör: "Detective Inspector",
  Utredare: "Investigator",
  Aspirant: "Trainee",
};

const EN_STEP_KICKERS: Record<string, { kicker: string; title: string }> = {
  intro: { kicker: "Step 1 of 9 · Prosecution summary", title: "The prosecution is presented" },
  culprit: { kicker: "Step 2 of 9 · The culprit", title: "Who committed the crime?" },
  motive: { kicker: "Step 3 of 9 · The motive", title: "Why did it happen?" },
  weapon: { kicker: "Step 4 of 9 · Method & weapon", title: "How was it carried out?" },
  scene: { kicker: "Step 5 of 9 · The crime scene", title: "Where did it happen?" },
  window: { kicker: "Step 6 of 9 · Time window", title: "When did it happen?" },
  evidence: { kicker: "Step 7 of 9 · Key evidence", title: "What proved the case?" },
  debrief: { kicker: "Step 8 of 9 · Debrief", title: "What actually happened" },
  epilogue: { kicker: "Step 9 of 9 · Final grade & epilogue", title: "Case closed" },
};

function formatElapsedEnglish(minutes: number): string {
  const safe = Math.max(1, Math.round(minutes));
  if (safe < 60) return `${safe} min`;
  const hours = Math.floor(safe / 60);
  const rem = safe % 60;
  return rem === 0 ? `${hours} h` : `${hours} h ${rem} min`;
}

export function localizeRoomView(view: RoomView, locale: Locale): RoomView {
  if (locale !== "en") return view;
  const tr = getCaseTranslation(view.caseId, locale);
  const baseCase = getCase(view.caseId);
  const localizedCase = baseCase && tr ? applyCaseTranslation(baseCase, tr) : null;

  const evidenceMap = new Map(localizedCase?.evidence.map((e) => [e.id, e]) ?? []);
  const suspectMap = new Map(localizedCase?.suspects.map((s) => [s.id, s]) ?? []);
  const testimonyMap = new Map(localizedCase?.testimonies.map((t) => [t.id, t]) ?? []);
  const timelineMap = new Map(localizedCase?.timeline.map((t) => [t.id, t]) ?? []);
  const stageMap = new Map(localizedCase?.stages.map((s) => [s.id, s]) ?? []);
  const baseStageMap = new Map(baseCase?.stages.map((s) => [s.id, s]) ?? []);

  const clueLabelMap = new Map<string, string>();
  if (baseCase && localizedCase) {
    for (let i = 0; i < baseCase.evidence.length; i++) {
      const svClues = baseCase.evidence[i]?.photo?.hiddenClues ?? [];
      const enClues = localizedCase.evidence[i]?.photo?.hiddenClues ?? [];
      for (let j = 0; j < svClues.length; j++) {
        if (svClues[j] && enClues[j]) {
          clueLabelMap.set(svClues[j].label, enClues[j].label);
        }
      }
    }
  }

  return {
    ...view,
    caseTitle: tr?.title ?? view.caseTitle,
    caseSubtitle: tr?.subtitle ?? view.caseSubtitle,
    intro: tr?.intro ?? view.intro,
    introAudioUrl: getCardAudioUrl(locale, view.caseId, "intro", "briefing") ?? view.introAudioUrl,
    location: tr?.location ?? view.location,
    victim: tr?.victim ?? view.victim,
    disclaimer: tr?.disclaimer ?? view.disclaimer,
    duration: tr?.duration ?? view.duration,
    missFeedback: tr?.missFeedback ?? view.missFeedback,
    cooldownFeedback: tr?.cooldownFeedback ?? view.cooldownFeedback,
    map: localizeVisibleCaseMap(view.caseId, view.map, locale),
    evidence: view.evidence.map((ev) => {
      const loc = evidenceMap.get(ev.id);
      const fragmentBadge = ev.fragmentBadge
        ? ev.fragmentBadge
            .replace(/^Del (\d+) av (\d+)$/, "Part $1 of $2")
            .replace(/^Alla delar$/, "All parts")
        : null;
      if (!loc) return { ...ev, fragmentBadge };
      const fragMap = new Map((loc.fragments ?? []).map((f) => [f.id, f]));
      return {
        ...ev,
        title: loc.title,
        summary: loc.summary,
        body: ev.body !== null ? loc.body : null,
        fragmentBadge,
        fragments: ev.fragments.map((f) => {
          const fl = fragMap.get(f.id);
          return fl ? { ...f, label: fl.label, body: fl.body } : f;
        }),
        audioCaption: ev.audioCaption !== null ? (loc.audioCaption ?? ev.audioCaption) : null,
        audioSrc: getCardAudioUrl(locale, view.caseId, "evidence", ev.id, loc?.audioSrc && loc.audioSrc !== ev.audioSrc ? loc.audioSrc : undefined) ?? (ev.audioSrc !== null ? (loc?.audioSrc ?? ev.audioSrc) : null),
        smsThread: ev.smsThread !== null ? (loc.smsThread ?? ev.smsThread) : null,
        table: ev.table !== null ? (loc.table ?? ev.table) : null,
        stamp: ev.stamp !== null ? (loc.stamp ?? ev.stamp) : null,
        source: ev.source !== null ? (loc.source ?? ev.source) : null,
        photo: ev.photo !== null ? (loc.photo ?? ev.photo) : null,
        labPending: ev.labPending !== null ? (loc.lab?.pendingText ?? ev.labPending) : null,
      };
    }),
    suspects: view.suspects.map((s) => {
      const loc = suspectMap.get(s.id);
      if (!loc) return s;
      return {
        ...s,
        role: loc.role,
        profile: loc.profile,
        claimedAlibi: loc.claimedAlibi,
        claims: loc.claims,
        dossierAudioUrl: getCardAudioUrl(locale, view.caseId, "suspect", s.id) ?? s.dossierAudioUrl,
        testimonyAudio: loc.testimonyAudio,
      };
    }),
    testimonies: view.testimonies.map((item) => {
      const loc = testimonyMap.get(item.id);
      const audioSrc = getCardAudioUrl(locale, view.caseId, "testimony", item.id) ?? item.audioSrc;
      return loc ? { ...item, title: loc.title, body: loc.body, audioSrc } : { ...item, audioSrc };
    }),
    timeline: view.timeline.map((item) => {
      const loc = timelineMap.get(item.id);
      return loc ? { ...item, title: loc.title, detail: loc.detail } : item;
    }),
    stages: view.stages.map((st) => {
      const loc = stageMap.get(st.id);
      const base = baseStageMap.get(st.id);
      const mapHintText = (svText: string, level: HintLevel): { text: string; focusLabel?: string } => {
        if (!loc || !base) return { text: svText };
        const shIdx = (base.stageHints ?? []).findIndex((h) => h.text === svText);
        if (shIdx >= 0 && loc.stageHints?.[shIdx]) {
          return {
            text: loc.stageHints[shIdx].text,
            focusLabel: loc.stageHints[shIdx].focusLabel,
          };
        }
        const hIdx = base.hints.indexOf(svText);
        if (hIdx >= 0 && loc.hints[hIdx]) {
          return { text: loc.hints[hIdx] };
        }
        return { text: loc.hints[level - 1] ?? svText };
      };
      return {
        ...st,
        title: loc?.title ?? st.title,
        prompt: loc?.prompt ?? st.prompt,
        placeholder:
          loc && loc.kind === "deduction" ? loc.placeholder : st.placeholder,
        introAudioTranscript:
          st.introAudioTranscript !== null
            ? (loc?.introAudioTranscript ?? st.introAudioTranscript)
            : null,
        introAudioUrl:
          st.introAudioUrl !== null ? (loc?.introAudioUrl ?? st.introAudioUrl) : null,
        hints: st.hints.map((h, idx) => mapHintText(h, (Math.min(3, idx + 1) as HintLevel)).text),
        revealedHints: st.revealedHints.map((rh) => {
          const mapped = mapHintText(rh.text, rh.level);
          return {
            ...rh,
            text: mapped.text,
            focusLabel: mapped.focusLabel ?? rh.focusLabel,
          };
        }),
        hintLevels: st.hintLevels.map((hl) => {
          const mapped = hl.text ? mapHintText(hl.text, hl.level) : null;
          return {
            ...hl,
            label: EN_HINT_LEVEL_META[hl.level].label,
            description: EN_HINT_LEVEL_META[hl.level].description,
            text: mapped ? mapped.text : null,
            focusLabel: mapped?.focusLabel ?? hl.focusLabel,
          };
        }),
      };
    }),
    accusation: view.accusation && localizedCase
      ? {
          ...view.accusation,
          motives: localizedCase.solution.motives,
          decisiveOptions: localizedCase.solution.decisiveOptions,
        }
      : view.accusation,
    solution: view.solution && localizedCase ? localizedCase.solution : view.solution,
    prosecutionReport: view.prosecutionReport
      ? {
          ...view.prosecutionReport,
          lines: view.prosecutionReport.lines.map((line) =>
            line
              .replace(/^Gärningsperson:/, "Culprit:")
              .replace(/^Motiv:/, "Motive:")
              .replace(/^Vapen eller tillvägagångssätt:/, "Weapon or method:")
              .replace(/^Brottsplats:/, "Crime scene:")
              .replace(/^Tidsfönster:/, "Time window:")
              .replace(/^Bärande bevis:/, "Key evidence:")
              .replace(/: håller$/, ": holds up")
              .replace(/: brister$/, ": falls short")
              .replace(
                "Åtalet lades inte fram i sin helhet. Facit visar ändå vad som hade burit.",
                "The prosecution was not submitted in full. The answer key shows what would have held up in court.",
              ),
          ),
          foundClues: view.prosecutionReport.foundClues.map((c) => clueLabelMap.get(c) ?? c),
          missedClues: view.prosecutionReport.missedClues.map((c) => clueLabelMap.get(c) ?? c),
        }
      : null,
    resolution: view.resolution
      ? (() => {
          const resTr = tr?.solution.resolution;
          const grade = view.resolution.grade;
          const elapsedLabel = formatElapsedEnglish(grade.elapsedMinutes);
          const rankEn = EN_RANK_LABELS[grade.rank] ?? grade.rank;
          let subtitleEn = "The case was closed via the answer key — better luck in the next dossier.";
          if (grade.solvedByProsecution) {
            if (grade.rank === "Kommissarie") {
              subtitleEn = "Razor-sharp, methodical detective work from start to finish.";
            } else if (grade.rank === "Kriminalinspektör") {
              subtitleEn = "Strong, cohesive evidence that held up in court.";
            } else if (grade.rank === "Utredare") {
              subtitleEn = "Case solved and the prosecution carried all the way to conviction.";
            } else {
              subtitleEn = "You reached the finish line, though the prosecution had a few gaps.";
            }
          }
          const squares = grade.hits.map((h) => (h === true ? "🟩" : h === false ? "🟥" : "⬜")).join("");
          const shareText = [
            `Stora Mysterier – ${tr?.title ?? view.caseTitle}`,
            `Investigator rank: ${rankEn}`,
            grade.solvedByProsecution
              ? `Prosecution: ${grade.score}/${grade.maxScore} (${squares})`
              : `Completed via answer key (${squares})`,
            `Time: ${elapsedLabel} · Hints: ${grade.totalHintsUsed}`,
            "Play at spela.veckansfall.se",
          ].join("\n");

          const hiddenById = new Map<string, string>();
          for (const ev of localizedCase?.evidence ?? []) {
            for (const clue of ev.photo?.hiddenClues ?? []) hiddenById.set(clue.id, clue.label);
          }
          const translateClue = (clue: DebriefClue) => ({
            ...clue,
            title:
              clue.kind === "evidence"
                ? (evidenceMap.get(clue.id)?.title ?? clue.title)
                : clue.kind === "testimony"
                  ? (testimonyMap.get(clue.id)?.title ?? clue.title)
                  : (hiddenById.get(clue.id) ?? clue.title),
          });
          const enReveal = localizedCase?.solution.reveal;
          return {
            ...view.resolution,
            debrief: {
              ...view.resolution.debrief,
              timeline: enReveal ? buildDebriefTimeline(enReveal) : view.resolution.debrief.timeline,
              found: view.resolution.debrief.found.map(translateClue),
              missed: view.resolution.debrief.missed.map(translateClue),
            },
            audioTranscript: resTr?.audioTranscript ?? view.resolution.audioTranscript,
            audioUrl:
              view.resolution.audioUrl !== null
                ? (localizedCase?.solution.resolution?.audioUrl ?? view.resolution.audioUrl)
                : null,
            grade: {
              ...grade,
              subtitle: subtitleEn,
              elapsedLabel,
              shareText,
            },
            steps: view.resolution.steps.map((step) => {
              const meta = EN_STEP_KICKERS[step.id];
              const partTr =
                step.id === "culprit"
                  ? resTr?.culprit
                  : step.id === "motive"
                    ? resTr?.motive
                    : step.id === "weapon"
                      ? resTr?.weapon
                      : step.id === "scene"
                        ? resTr?.scene
                        : step.id === "window"
                          ? resTr?.window
                          : step.id === "evidence"
                            ? resTr?.evidence
                            : null;
              let explanation = step.explanation;
              if (step.id === "intro" && resTr?.introText) explanation = resTr.introText;
              else if (step.id === "epilogue" && resTr?.epilogue) explanation = resTr.epilogue;
              else if (partTr) explanation = partTr.explanation;

              let groupAnswer = step.groupAnswer;
              if (step.id === "intro" && groupAnswer) {
                groupAnswer = groupAnswer
                  .replace(/^(\d+) av (\d+) punkter höll i rätten$/, "$1 of $2 points held up in court")
                  .replace("Inget åtal inlämnat före facit", "No prosecution submitted before answer key");
              }

              return {
                ...step,
                kicker: meta?.kicker ?? step.kicker,
                title:
                  step.id === "intro" && !grade.solvedByProsecution
                    ? "Investigation summary"
                    : (meta?.title ?? step.title),
                groupAnswer,
                correctAnswer: partTr ? partTr.correctLabel : step.correctAnswer,
                explanation,
                highlights:
                  step.id === "epilogue" && tr?.solution.reveal
                    ? [...tr.solution.reveal]
                    : step.highlights,
              };
            }),
          };
        })()
      : null,
  };
}
