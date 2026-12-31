import {
  applyAction,
  assignToken,
  createLobbyRoom,
  joinRoom,
} from "../game/engine";
import { buildView } from "../game/view";
import { isCaseDemo, registerCase } from "./registry";
import type { CaseStage, MysteryCase } from "./types";

export interface ValidationIssue {
  level: "error" | "warning";
  code: string;
  message: string;
}

export interface CaseValidationResult {
  caseId: string;
  title: string;
  ok: boolean;
  errors: ValidationIssue[];
  warnings: ValidationIssue[];
  stats: {
    suspects: number;
    evidence: number;
    testimonies: number;
    interrogations: number;
    stages: number;
    hiddenClues: number;
    checkedAssets: number;
    playthroughSolved: boolean;
  };
}

export interface ValidateCaseOptions {
  /** Valfri kontroll av att statiska filer under public/ finns på disk (t.ex. "/portraits/x.jpg"). */
  fileExists?: (publicPath: string) => boolean;
  /** Kör automatisk genomspelning genom riktiga engine.ts (standard: true). */
  runPlaythrough?: boolean;
}

function checkUnique(
  ids: string[],
  label: string,
  errors: ValidationIssue[],
): Set<string> {
  const seen = new Set<string>();
  for (const id of ids) {
    if (!id || !id.trim()) {
      errors.push({ level: "error", code: "empty_id", message: `Tomt id i ${label}.` });
      continue;
    }
    if (seen.has(id)) {
      errors.push({
        level: "error",
        code: "duplicate_id",
        message: `Dubblett-id "${id}" i ${label}.`,
      });
    }
    seen.add(id);
  }
  return seen;
}

function runEnginePlaythrough(mystery: MysteryCase, errors: ValidationIssue[]): boolean {
  const unregister = registerCase(mystery);
  try {
    let now = new Date("2026-12-24T12:00:00.000Z");
    const stepTime = (ms = 5000) => {
      now = new Date(now.getTime() + ms);
      return now;
    };

    let room = createLobbyRoom({
      id: `validate_${mystery.id}`,
      code: `VAL-${mystery.id.toUpperCase().slice(0, 8)}`,
      caseId: mystery.id,
      now,
    });

    const joined = joinRoom(room, { name: "Validerare", now: stepTime() });
    if ("error" in joined) {
      errors.push({
        level: "error",
        code: "playthrough_join",
        message: `Genomspelning: kunde inte ansluta spelare (${joined.error.message}).`,
      });
      return false;
    }
    const token = "val-token-1";
    room = assignToken(joined.room, joined.slot.slot, token);

    const started = applyAction(room, token, { type: "start" }, stepTime());
    if ("error" in started) {
      errors.push({
        level: "error",
        code: "playthrough_start",
        message: `Genomspelning: kunde inte starta spelet (${started.error.message}).`,
      });
      return false;
    }
    room = started.room;

    // Verifiera att buildView fungerar för spelare och TV
    buildView(room, { kind: "player", slot: joined.slot.slot, token }, now);
    buildView(room, { kind: "tv", token: "tv-val" }, now);

    const advanceInvestigation = () => {
      for (let round = 0; round < 12; round += 1) {
        let progressed = false;

        // 1. Hitta alla dolda ledtrådar på upplåsta foton
        for (const ev of mystery.evidence) {
          if (!room.unlockedEvidenceIds.includes(ev.id) || !ev.photo) continue;
          for (const clue of ev.photo.hiddenClues) {
            if (room.foundHiddenClueIds.includes(clue.id)) continue;
            const res = applyAction(
              room,
              token,
              { type: "markHiddenClue", evidenceId: ev.id, clueId: clue.id },
              stepTime(),
            );
            if (!("error" in res)) {
              room = res.room;
              progressed = true;
            }
          }
        }

        // 2. Skicka labbegäran för upplåsta bevis med requestableFindingId
        for (const ev of mystery.evidence) {
          const findingId = ev.lab?.requestableFindingId;
          if (!findingId || !room.unlockedEvidenceIds.includes(ev.id)) continue;
          if (room.labRequests.some((req) => req.findingId === findingId)) continue;
          const res = applyAction(
            room,
            token,
            { type: "requestLab", findingId },
            stepTime(),
          );
          if (!("error" in res)) {
            room = res.room;
            progressed = true;
          }
        }

        // 3. Håll alla förhör vars bevis är upplåsta och vars vittnesmål inte är upplåst än
        for (const rule of mystery.interrogations) {
          if (room.unlockedTestimonyIds.includes(rule.testimonyId)) continue;
          const hasAll = rule.evidenceIds.every((id) => room.unlockedEvidenceIds.includes(id));
          if (!hasAll) continue;
          const res = applyAction(
            room,
            token,
            {
              type: "confront",
              suspectId: rule.suspectId,
              claimId: rule.claimId,
              evidenceIds: rule.evidenceIds,
            },
            stepTime(),
          );
          if (!("error" in res) && room.unlockedTestimonyIds.length < res.room.unlockedTestimonyIds.length) {
            room = res.room;
            progressed = true;
          }
        }

        if (!progressed) break;
      }
    };

    const sortedStages = [...mystery.stages].sort((a, b) => a.number - b.number);
    let verifiedHintProgression = false;
    for (const stage of sortedStages) {
      advanceInvestigation();

      // Verifiera sekventiell 3-nivås ledtrådsupplåsning på första etappen med ledtrådar
      if (!verifiedHintProgression && (stage.stageHints?.length || stage.hints.length >= 3)) {
        const skipAttempt = applyAction(room, token, { type: "hint", stageId: stage.id, level: 3 }, stepTime());
        if (!("error" in skipAttempt)) {
          errors.push({
            level: "error",
            code: "playthrough_hint_order",
            message: `Genomspelning: det gick att hoppa direkt till ledtrådsnivå 3 i etapp "${stage.id}".`,
          });
          return false;
        }
        for (const lvl of [1, 2, 3] as const) {
          const hintRes = applyAction(room, token, { type: "hint", stageId: stage.id, level: lvl }, stepTime());
          if ("error" in hintRes) {
            errors.push({
              level: "error",
              code: "playthrough_hint_unlock",
              message: `Genomspelning: kunde inte låsa upp ledtrådsnivå ${lvl} i etapp "${stage.id}" (${hintRes.error.message}).`,
            });
            return false;
          }
          room = hintRes.room;
        }
        verifiedHintProgression = true;
      }

      if (stage.kind === "deduction") {
        const answer = stage.answers[0];
        if (!answer) {
          errors.push({
            level: "error",
            code: "playthrough_no_answer",
            message: `Genomspelning: etapp "${stage.id}" saknar giltigt svar.`,
          });
          return false;
        }
        // Spelaren måste granska etappens bevis innan svaret godtas.
        const reviewed = applyAction(room, token, { type: "markSeen", kind: "evidence", ids: [...room.unlockedEvidenceIds] }, stepTime());
        if (!("error" in reviewed)) room = reviewed.room;
        const res = applyAction(
          room,
          token,
          { type: "solveCheckpoint", stageId: stage.id, answer },
          stepTime(),
        );
        if ("error" in res) {
          errors.push({
            level: "error",
            code: "playthrough_checkpoint",
            message: `Genomspelning: etapp "${stage.id}" kunde inte lösas (${res.error.message}).`,
          });
          return false;
        }
        room = res.room;
      } else {
        const key = mystery.solution.prosecution;
        const unlockedKeyEvidence = key.evidenceIds.filter((id) =>
          room.unlockedEvidenceIds.includes(id),
        );
        const pickEvidence =
          unlockedKeyEvidence.length >= 2 ? unlockedKeyEvidence.slice(0, 2) : key.evidenceIds.slice(0, 2);

        const res = applyAction(
          room,
          token,
          {
            type: "prosecute",
            culprit: key.culprit[0] ?? "",
            motive: key.motive[0] ?? "",
            weapon: key.weapon[0] ?? "",
            scene: key.scene[0] ?? "",
            window: key.window[0] ?? "",
            evidenceIds: pickEvidence,
          },
          stepTime(),
        );
        if ("error" in res) {
          errors.push({
            level: "error",
            code: "playthrough_prosecute",
            message: `Genomspelning: åtalet i etapp "${stage.id}" kunde inte skickas in (${res.error.message}).`,
          });
          return false;
        }
        room = res.room;
      }
    }

    if (room.status !== "solved") {
      errors.push({
        level: "error",
        code: "playthrough_not_solved",
        message: `Genomspelning: fallet nådde inte status "solved" (slutstatus: "${room.status}").`,
      });
      return false;
    }

    // Verifiera steg-för-steg TV-upplösning (steg 0..7)
    for (let step = 1; step <= 7; step += 1) {
      const stepRes = applyAction(room, token, { type: "setResolutionStep", step }, stepTime());
      if ("error" in stepRes) {
        errors.push({
          level: "error",
          code: "playthrough_resolution_step",
          message: `Genomspelning: kunde inte stega upplösningen till steg ${step} (${stepRes.error.message}).`,
        });
        return false;
      }
      room = stepRes.room;
    }

    const playerView = buildView(room, { kind: "player", slot: joined.slot.slot, token }, now);
    const tvView = buildView(room, { kind: "tv", token: "tv-val" }, now);
    if (!playerView.resolution || !tvView.resolution || playerView.resolution.currentStep !== 7) {
      errors.push({
        level: "error",
        code: "playthrough_resolution_view",
        message: "Genomspelning: upplösningsvyn byggdes inte korrekt efter åtal.",
      });
      return false;
    }
    return true;
  } catch (err) {
    errors.push({
      level: "error",
      code: "playthrough_exception",
      message: `Genomspelning kastade fel: ${err instanceof Error ? err.message : String(err)}`,
    });
    return false;
  } finally {
    unregister();
  }
}

export function validateCase(
  mystery: MysteryCase,
  options: ValidateCaseOptions = {},
): CaseValidationResult {
  const errors: ValidationIssue[] = [];
  const warnings: ValidationIssue[] = [];
  let checkedAssets = 0;

  const checkAsset = (assetPath: string | undefined, context: string) => {
    if (!assetPath) return;
    if (!assetPath.startsWith("/")) {
      errors.push({
        level: "error",
        code: "asset_path",
        message: `Ogiltig filsökväg "${assetPath}" i ${context} (måste börja med "/").`,
      });
      return;
    }
    if (options.fileExists) {
      checkedAssets += 1;
      if (!options.fileExists(assetPath)) {
        errors.push({
          level: "error",
          code: "missing_asset",
          message: `Saknad statisk fil "${assetPath}" (refererad i ${context}).`,
        });
      }
    }
  };

  // 1. Grundfält & katalogmetadata
  if (!mystery.id?.trim()) errors.push({ level: "error", code: "missing_field", message: "Fallet saknar id." });
  if (!mystery.title?.trim()) errors.push({ level: "error", code: "missing_field", message: "Fallet saknar title." });
  if (!mystery.catalog) {
    errors.push({ level: "error", code: "missing_catalog", message: "Fallet saknar catalog-metadata." });
  } else {
    const demo = isCaseDemo(mystery);
    if (demo) {
      if (mystery.catalog.priceOre !== 0) {
        errors.push({ level: "error", code: "invalid_demo_price", message: "Demo-fall måste ha catalog.priceOre === 0." });
      }
    } else if (mystery.catalog.priceOre <= 0) {
      errors.push({ level: "error", code: "invalid_price", message: "catalog.priceOre måste vara > 0." });
    }
    if (!mystery.catalog.teaser?.trim()) {
      errors.push({ level: "error", code: "missing_teaser", message: "catalog.teaser saknas." });
    }
    if (!mystery.catalog.highlights?.length) {
      warnings.push({ level: "warning", code: "empty_highlights", message: "catalog.highlights är tom." });
    }
  }

  // 2. Unika id:n
  const suspectIds = checkUnique(mystery.suspects.map((s) => s.id), "suspects", errors);
  const evidenceIds = checkUnique(mystery.evidence.map((e) => e.id), "evidence", errors);
  const testimonyIds = checkUnique(mystery.testimonies.map((t) => t.id), "testimonies", errors);
  checkUnique(mystery.interrogations.map((i) => i.id), "interrogations", errors);
  const timelineIds = checkUnique(mystery.timeline.map((t) => t.id), "timeline", errors);
  const stageIds = checkUnique(mystery.stages.map((s) => s.id), "stages", errors);

  const suspectClaims = new Map<string, Set<string>>();
  for (const suspect of mystery.suspects) {
    const claimSet = checkUnique(
      suspect.claims.map((c) => c.id),
      `suspect "${suspect.id}".claims`,
      errors,
    );
    suspectClaims.set(suspect.id, claimSet);
    checkAsset(suspect.portrait, `suspect "${suspect.id}".portrait`);
    checkAsset(suspect.testimonyAudio?.url, `suspect "${suspect.id}".testimonyAudio.url`);
  }

  const allHiddenClueIds: string[] = [];
  const allLabFindingIds: string[] = [];

  // 3. Bevis, foton, koordinater, labb & filer
  for (const ev of mystery.evidence) {
    if (ev.fragments?.length) {
      checkUnique(ev.fragments.map((f) => f.id), `evidence "${ev.id}".fragments`, errors);
      for (const frag of ev.fragments) {
        checkAsset(frag.photo, `evidence "${ev.id}".fragment "${frag.id}".photo`);
      }
    }
    checkAsset(ev.audioSrc, `evidence "${ev.id}".audioSrc`);
    if (ev.photo) {
      checkAsset(ev.photo.src, `evidence "${ev.id}".photo.src`);
      for (const clue of ev.photo.hiddenClues) {
        allHiddenClueIds.push(clue.id);
        if (clue.x < 0 || clue.x > 100 || clue.y < 0 || clue.y > 100) {
          errors.push({
            level: "error",
            code: "invalid_clue_coords",
            message: `Dold ledtråd "${clue.id}" i bevis "${ev.id}" har koordinater utanför [0, 100] (x=${clue.x}, y=${clue.y}).`,
          });
        }
        if (clue.radius <= 0 || clue.radius > 100) {
          errors.push({
            level: "error",
            code: "invalid_clue_radius",
            message: `Dold ledtråd "${clue.id}" i bevis "${ev.id}" har ogiltig radie (${clue.radius}).`,
          });
        }
      }
    }
    if (ev.lab) {
      if (!evidenceIds.has(ev.lab.resultEvidenceId)) {
        errors.push({
          level: "error",
          code: "invalid_lab_ref",
          message: `Labbpost i bevis "${ev.id}" pekar på okänt resultEvidenceId "${ev.lab.resultEvidenceId}".`,
        });
      }
      if (ev.lab.requestableFindingId) {
        allLabFindingIds.push(ev.lab.requestableFindingId);
      }
    }
  }
  checkUnique(allHiddenClueIds, "hiddenClues", errors);
  checkUnique(allLabFindingIds, "lab.requestableFindingId", errors);

  // 4. Vittnesmål
  for (const t of mystery.testimonies) {
    if (!suspectIds.has(t.suspectId)) {
      errors.push({
        level: "error",
        code: "invalid_suspect_ref",
        message: `Vittnesmål "${t.id}" pekar på okänd suspectId "${t.suspectId}".`,
      });
    }
    if (t.timelineEventId && !timelineIds.has(t.timelineEventId)) {
      errors.push({
        level: "error",
        code: "invalid_timeline_ref",
        message: `Vittnesmål "${t.id}" pekar på okänd timelineEventId "${t.timelineEventId}".`,
      });
    }
  }

  // 5. Förhör
  for (const rule of mystery.interrogations) {
    if (!suspectIds.has(rule.suspectId)) {
      errors.push({
        level: "error",
        code: "invalid_suspect_ref",
        message: `Förhör "${rule.id}" pekar på okänd suspectId "${rule.suspectId}".`,
      });
    } else if (!suspectClaims.get(rule.suspectId)?.has(rule.claimId)) {
      errors.push({
        level: "error",
        code: "invalid_claim_ref",
        message: `Förhör "${rule.id}" pekar på okänt claimId "${rule.claimId}" för "${rule.suspectId}".`,
      });
    }
    if (!rule.evidenceIds.length) {
      errors.push({
        level: "error",
        code: "empty_interrogation_evidence",
        message: `Förhör "${rule.id}" saknar evidenceIds.`,
      });
    }
    for (const evId of rule.evidenceIds) {
      if (!evidenceIds.has(evId)) {
        errors.push({
          level: "error",
          code: "invalid_evidence_ref",
          message: `Förhör "${rule.id}" pekar på okänt evidenceId "${evId}".`,
        });
      }
    }
    if (!testimonyIds.has(rule.testimonyId)) {
      errors.push({
        level: "error",
        code: "invalid_testimony_ref",
        message: `Förhör "${rule.id}" pekar på okänt testimonyId "${rule.testimonyId}".`,
      });
    }
    for (const unlockId of rule.unlocksEvidenceIds ?? []) {
      if (!evidenceIds.has(unlockId)) {
        errors.push({
          level: "error",
          code: "invalid_evidence_ref",
          message: `Förhör "${rule.id}" låser upp okänt evidenceId "${unlockId}".`,
        });
      }
    }
  }

  // 6. Tidslinje
  for (const ev of mystery.timeline) {
    if (ev.unlockedBy.type === "evidence" && !evidenceIds.has(ev.unlockedBy.id)) {
      errors.push({
        level: "error",
        code: "invalid_timeline_unlock",
        message: `Tidslinjehändelse "${ev.id}" pekar på okänt bevis "${ev.unlockedBy.id}".`,
      });
    } else if (ev.unlockedBy.type === "testimony" && !testimonyIds.has(ev.unlockedBy.id)) {
      errors.push({
        level: "error",
        code: "invalid_timeline_unlock",
        message: `Tidslinjehändelse "${ev.id}" pekar på okänt vittnesmål "${ev.unlockedBy.id}".`,
      });
    } else if (ev.unlockedBy.type === "stage" && !stageIds.has(ev.unlockedBy.id)) {
      errors.push({
        level: "error",
        code: "invalid_timeline_unlock",
        message: `Tidslinjehändelse "${ev.id}" pekar på okänd etapp "${ev.unlockedBy.id}".`,
      });
    }
  }

  // 7. Etapper
  const checkStageRefs = (stage: CaseStage) => {
    for (const tId of stage.requiresTestimonyIds) {
      if (!testimonyIds.has(tId)) {
        errors.push({
          level: "error",
          code: "invalid_stage_ref",
          message: `Etapp "${stage.id}" kräver okänt testimonyId "${tId}".`,
        });
      }
    }
    for (const evId of stage.requiresEvidenceIds) {
      if (!evidenceIds.has(evId)) {
        errors.push({
          level: "error",
          code: "invalid_stage_ref",
          message: `Etapp "${stage.id}" kräver okänt evidenceId "${evId}".`,
        });
      }
    }
    for (const path of stage.paths ?? []) {
      for (const tId of path.testimonyIds ?? []) {
        if (!testimonyIds.has(tId)) {
          errors.push({
            level: "error",
            code: "invalid_stage_path_ref",
            message: `Etapp "${stage.id}" (path) kräver okänt testimonyId "${tId}".`,
          });
        }
      }
      for (const evId of [...(path.evidenceIds ?? []), ...(path.anyEvidenceIds ?? [])]) {
        if (!evidenceIds.has(evId)) {
          errors.push({
            level: "error",
            code: "invalid_stage_path_ref",
            message: `Etapp "${stage.id}" (path) kräver okänt evidenceId "${evId}".`,
          });
        }
      }
    }
    if (stage.kind === "deduction" && !stage.answers.some((a) => a.trim().length > 0)) {
      errors.push({
        level: "error",
        code: "empty_stage_answers",
        message: `Deduktionsetapp "${stage.id}" saknar giltiga svar i answers.`,
      });
    }
    if (!stage.hints.length) {
      warnings.push({
        level: "warning",
        code: "empty_stage_hints",
        message: `Etapp "${stage.id}" saknar ledtrådar (hints).`,
      });
    }
  };

  if (!mystery.stages.length) {
    errors.push({ level: "error", code: "no_stages", message: "Fallet har inga etapper." });
  } else {
    const accusationStages = mystery.stages.filter((s) => s.kind === "accusation");
    if (accusationStages.length !== 1) {
      errors.push({
        level: "error",
        code: "accusation_stage_count",
        message: `Fallet måste ha exakt en accusation-etapp (hittade ${accusationStages.length}).`,
      });
    }
    const sorted = [...mystery.stages].sort((a, b) => a.number - b.number);
    sorted.forEach((stage, index) => {
      if (stage.number !== index + 1) {
        errors.push({
          level: "error",
          code: "stage_numbering",
          message: `Etapp "${stage.id}" har nummer ${stage.number}, förväntade ${index + 1}.`,
        });
      }
      checkStageRefs(stage);
    });
    if (sorted[sorted.length - 1]?.kind !== "accusation") {
      errors.push({
        level: "error",
        code: "accusation_not_last",
        message: "Sista etappen måste ha kind: \"accusation\".",
      });
    }
  }

  // 8. Lösning & åtal
  const sol = mystery.solution;
  if (!suspectIds.has(sol.culpritId)) {
    errors.push({
      level: "error",
      code: "invalid_solution_culprit",
      message: `solution.culpritId "${sol.culpritId}" finns inte i suspects.`,
    });
  }
  if (!sol.motives.some((m) => m.id === sol.motiveId)) {
    errors.push({
      level: "error",
      code: "invalid_solution_motive",
      message: `solution.motiveId "${sol.motiveId}" finns inte i solution.motives.`,
    });
  }
  if (!sol.decisiveOptions.some((d) => d.id === sol.decisiveId)) {
    errors.push({
      level: "error",
      code: "invalid_solution_decisive",
      message: `solution.decisiveId "${sol.decisiveId}" finns inte i solution.decisiveOptions.`,
    });
  }
  const pros = sol.prosecution;
  if (!pros.culprit.length || !pros.motive.length || !pros.weapon.length || !pros.scene.length || !pros.window.length) {
    errors.push({
      level: "error",
      code: "incomplete_prosecution",
      message: "solution.prosecution måste ha minst ett accepterat svar för culprit, motive, weapon, scene och window.",
    });
  }
  const validProsEvidence = pros.evidenceIds.filter((id) => evidenceIds.has(id));
  for (const id of pros.evidenceIds) {
    if (!evidenceIds.has(id)) {
      errors.push({
        level: "error",
        code: "invalid_prosecution_evidence",
        message: `solution.prosecution.evidenceIds innehåller okänt bevis "${id}".`,
      });
    }
  }
  if (validProsEvidence.length < 2) {
    errors.push({
      level: "error",
      code: "insufficient_prosecution_evidence",
      message: "solution.prosecution.evidenceIds måste innehålla minst 2 giltiga bevis-id:n.",
    });
  }

  // 8a2. Validera ev. förgenererade kapitel-intron (stage.introAudioUrl)
  for (const stage of mystery.stages) {
    checkAsset(stage.introAudioUrl, `stage[${stage.id}].introAudioUrl`);
  }

  // 8b. Validera 3-nivås ledtrådar (stageHints)
  const hiddenClueIdSet = new Set(allHiddenClueIds);
  for (const stage of mystery.stages) {
    if (!stage.stageHints) continue;
    const seenLevels = new Set<number>();
    for (const h of stage.stageHints) {
      if (h.level !== 1 && h.level !== 2 && h.level !== 3) {
        errors.push({
          level: "error",
          code: "invalid_hint_level",
          message: `Etapp "${stage.id}" har ogiltig ledtrådsnivå ${String(h.level)} (tillåtna: 1, 2, 3).`,
        });
      } else {
        seenLevels.add(h.level);
      }
      if (!h.text?.trim()) {
        errors.push({
          level: "error",
          code: "empty_hint_text",
          message: `Etapp "${stage.id}" har en tom ledtråd på nivå ${h.level}.`,
        });
      }
      for (const id of h.whenMissingEvidenceIds ?? []) {
        if (!evidenceIds.has(id)) {
          errors.push({
            level: "error",
            code: "invalid_hint_evidence_ref",
            message: `Etapp "${stage.id}" stageHints refererar okänt bevis "${id}".`,
          });
        }
      }
      for (const id of h.whenMissingTestimonyIds ?? []) {
        if (!testimonyIds.has(id)) {
          errors.push({
            level: "error",
            code: "invalid_hint_testimony_ref",
            message: `Etapp "${stage.id}" stageHints refererar okänt vittnesmål "${id}".`,
          });
        }
      }
      for (const id of h.whenMissingHiddenClueIds ?? []) {
        if (!hiddenClueIdSet.has(id)) {
          errors.push({
            level: "error",
            code: "invalid_hint_clue_ref",
            message: `Etapp "${stage.id}" stageHints refererar okänd dold ledtråd "${id}".`,
          });
        }
      }
    }
    for (const reqLevel of [1, 2, 3] as const) {
      if (!seenLevels.has(reqLevel)) {
        errors.push({
          level: "error",
          code: "missing_hint_level",
          message: `Etapp "${stage.id}" stageHints saknar ledtråd på nivå ${reqLevel}.`,
        });
      }
    }
  }

  // 8c. Validera dramatisk upplösning (solution.resolution) & ev. ljudfil
  if (sol.resolution) {
    const res = sol.resolution;
    if (!res.introText?.trim() || !res.epilogue?.trim()) {
      errors.push({
        level: "error",
        code: "incomplete_resolution",
        message: "solution.resolution måste innehålla både introText och epilogue.",
      });
    }
    for (const field of ["culprit", "motive", "weapon", "scene", "window", "evidence"] as const) {
      const part = res[field];
      if (!part?.correctLabel?.trim() || !part?.explanation?.trim()) {
        errors.push({
          level: "error",
          code: "incomplete_resolution_part",
          message: `solution.resolution.${field} måste innehålla både correctLabel och explanation.`,
        });
      }
    }
    checkAsset(res.audioUrl, "solution.resolution.audioUrl");
  }

  // 9. Automatisk genomspelning (körs om strukturen är giltig nog att starta)
  let playthroughSolved = false;
  if (options.runPlaythrough !== false && errors.length === 0) {
    playthroughSolved = runEnginePlaythrough(mystery, errors);
  }

  return {
    caseId: mystery.id,
    title: mystery.title,
    ok: errors.length === 0,
    errors,
    warnings,
    stats: {
      suspects: mystery.suspects.length,
      evidence: mystery.evidence.length,
      testimonies: mystery.testimonies.length,
      interrogations: mystery.interrogations.length,
      stages: mystery.stages.length,
      hiddenClues: allHiddenClueIds.length,
      checkedAssets,
      playthroughSolved,
    },
  };
}
