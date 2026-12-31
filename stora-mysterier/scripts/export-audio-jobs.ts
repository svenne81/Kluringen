import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { listCases } from "../src/cases/registry";
import { getCaseTranslation } from "../src/cases/localize";
import {
  buildEvidenceSpeechText,
  buildSuspectDossierSpeechText,
  buildTestimonySpeechText,
  cardAudioKey,
  normalizeSpeechText,
  pickFreeVoice,
  type CardAudioKind,
} from "../src/game/card-audio";
import type { Locale } from "../src/i18n";

export interface AudioJob {
  key: string;
  locale: Locale;
  caseId: string;
  kind: CardAudioKind;
  id: string;
  url: string;
  outPath: string;
  voice: string;
  rate: string;
  text: string;
  hash: string;
  /** True för befintliga filer som ändrades i runda A och måste regenereras. */
  forceRegenerate?: boolean;
  /** True för befintliga förgenererade filer som redan finns på disk och ej behöver genereras om. */
  existingStatic?: boolean;
}

const ROUND_A_STALE_STAGES = new Set([
  "visby-ringmur:3",
  "marstrand-fastning:3",
  "karlskrona-orlogsstad:2",
  "karlskrona-orlogsstad:5",
  "sigtuna-malaren:2",
]);

function sha256Short(text: string): string {
  return crypto.createHash("sha256").update(text, "utf8").digest("hex").slice(0, 16);
}

function safeSlug(id: string): string {
  return id.replace(/[^a-zA-Z0-9_-]/g, "_");
}

export function buildAllAudioJobs(publicDir: string): AudioJob[] {
  const jobs: AudioJob[] = [];
  const locales: Locale[] = ["sv", "en"];

  for (const locale of locales) {
    const urlPrefix = locale === "en" ? "/audio/en/cards" : "/audio/cards";

    for (const mystery of listCases()) {
      const tr = locale === "en" ? getCaseTranslation(mystery.id, "en") : null;

      // 1. Case description (intro)
      const introText = normalizeSpeechText(tr?.intro ?? mystery.intro);
      const introUrl = `${urlPrefix}/${mystery.id}/intro.mp3`;
      jobs.push({
        key: cardAudioKey(locale, mystery.id, "intro", "briefing"),
        locale,
        caseId: mystery.id,
        kind: "intro",
        id: "briefing",
        url: introUrl,
        outPath: path.join(publicDir, introUrl.replace(/^\//, "")),
        voice: pickFreeVoice(locale, "intro"),
        rate: "-3%",
        text: introText,
        hash: sha256Short(introText),
      });

      // 2. Stage intros (already have introAudioUrl; regenerate the 5 stale ones from Round A)
      for (const stage of mystery.stages) {
        const stTr = tr?.stages?.[stage.id];
        const stageUrl =
          locale === "en" && stTr?.englishIntroAudioUrl
            ? stTr.englishIntroAudioUrl
            : stage.introAudioUrl ?? `${urlPrefix}/${mystery.id}/stage-${stage.number}.mp3`;
        const stageText = normalizeSpeechText(
          (locale === "en" ? stTr?.introAudioTranscript ?? stTr?.summary : stage.introAudioTranscript ?? stage.summary) ??
            stage.title,
        );
        const isStaleFromRoundA = ROUND_A_STALE_STAGES.has(`${mystery.id}:${stage.number}`);
        jobs.push({
          key: cardAudioKey(locale, mystery.id, "stage", String(stage.number)),
          locale,
          caseId: mystery.id,
          kind: "stage",
          id: String(stage.number),
          url: stageUrl,
          outPath: path.join(publicDir, stageUrl.replace(/^\//, "")),
          voice: pickFreeVoice(locale, "stage"),
          rate: "-4%",
          text: stageText,
          hash: sha256Short(stageText),
          forceRegenerate: isStaleFromRoundA,
          existingStatic: !isStaleFromRoundA && Boolean(stage.introAudioUrl),
        });
      }

      // 3. Suspect folders (dossier text; spoken testimonyAudio already exists)
      for (const suspect of mystery.suspects) {
        const spTr = tr?.suspects?.[suspect.id];
        const spText = buildSuspectDossierSpeechText(locale, {
          name: suspect.name,
          age: suspect.age,
          role: spTr?.role ?? suspect.role,
          profile: spTr?.profile ?? suspect.profile,
          claimedAlibi: spTr?.claimedAlibi ?? suspect.claimedAlibi,
        });
        const spUrl = `${urlPrefix}/${mystery.id}/suspect-${safeSlug(suspect.id)}.mp3`;
        jobs.push({
          key: cardAudioKey(locale, mystery.id, "suspect", suspect.id),
          locale,
          caseId: mystery.id,
          kind: "suspect",
          id: suspect.id,
          url: spUrl,
          outPath: path.join(publicDir, spUrl.replace(/^\//, "")),
          voice: pickFreeVoice(locale, "suspect", { speakerName: suspect.name }),
          rate: "-3%",
          text: spText,
          hash: sha256Short(spText),
        });
      }

      // 4. Evidence cards (including reports, logs, lab orders & answers, letters, SMS, etc.)
      for (const ev of mystery.evidence) {
        const evTr = tr?.evidence?.[ev.id];
        const title = evTr?.title ?? ev.title;
        const summary = evTr?.summary ?? ev.summary;
        const body = evTr?.body ?? ev.body;
        const evText = buildEvidenceSpeechText(title, summary, body);

        if (ev.audioSrc) {
          // Special synthesized WAV or existing pre-generated report/forensic MP3
          const existingUrl =
            locale === "en" && evTr?.englishAudioUrl ? evTr.englishAudioUrl : ev.audioSrc;
          jobs.push({
            key: cardAudioKey(locale, mystery.id, "evidence", ev.id),
            locale,
            caseId: mystery.id,
            kind: "evidence",
            id: ev.id,
            url: existingUrl,
            outPath: path.join(publicDir, existingUrl.replace(/^\//, "")),
            voice: pickFreeVoice(locale, "evidence", { evidenceKind: ev.kind }),
            rate: "-3%",
            text: evText,
            hash: sha256Short(evText),
            existingStatic: true,
          });
          continue;
        }

        const evUrl = `${urlPrefix}/${mystery.id}/ev-${safeSlug(ev.id)}.mp3`;
        jobs.push({
          key: cardAudioKey(locale, mystery.id, "evidence", ev.id),
          locale,
          caseId: mystery.id,
          kind: "evidence",
          id: ev.id,
          url: evUrl,
          outPath: path.join(publicDir, evUrl.replace(/^\//, "")),
          voice: pickFreeVoice(locale, "evidence", { evidenceKind: ev.kind }),
          rate: "-3%",
          text: evText,
          hash: sha256Short(evText),
        });
      }

      // 5. Unlocked testimonies (vittnesmål / konfrontationssvar)
      for (const test of mystery.testimonies) {
        const teTr = tr?.testimonies?.[test.id];
        const sp = mystery.suspects.find((s) => s.id === test.suspectId);
        const testText = buildTestimonySpeechText(teTr?.title ?? test.title, teTr?.body ?? test.body);
        const testUrl = `${urlPrefix}/${mystery.id}/testimony-${safeSlug(test.id)}.mp3`;
        jobs.push({
          key: cardAudioKey(locale, mystery.id, "testimony", test.id),
          locale,
          caseId: mystery.id,
          kind: "testimony",
          id: test.id,
          url: testUrl,
          outPath: path.join(publicDir, testUrl.replace(/^\//, "")),
          voice: pickFreeVoice(locale, "testimony", { speakerName: sp?.name }),
          rate: "-3%",
          text: testText,
          hash: sha256Short(testText),
        });
      }
    }
  }

  return jobs;
}

if (process.argv[1]?.endsWith("export-audio-jobs.ts")) {
  const publicDir = path.resolve(process.cwd(), "public");
  const jobs = buildAllAudioJobs(publicDir);
  const outFile = process.argv[2] ?? "/tmp/stora-audio-jobs.json";
  fs.writeFileSync(outFile, JSON.stringify(jobs, null, 2), "utf8");
  const toGen = jobs.filter((j) => j.forceRegenerate || !j.existingStatic || !fs.existsSync(j.outPath));
  const existing = jobs.length - toGen.length;
  console.log(`Exported ${jobs.length} total audio entries (${toGen.length} to generate/regenerate, ${existing} existing static) -> ${outFile}`);
}
