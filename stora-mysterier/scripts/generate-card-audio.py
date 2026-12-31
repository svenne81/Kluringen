#!/usr/bin/env python3
"""
Generate & normalize (-16 LUFS, 24 kHz mono 48 kbps MP3) read-aloud audio for all
Stora Mysterier text cards using ONLY the free Edge TTS neural voices:
  sv-SE-SofieNeural, sv-SE-MattiasNeural, en-US-JennyNeural, en-US-GuyNeural

Uses ThreadPoolExecutor + edge-tts CLI subprocess with hard per-clip timeout so a
stalled WebSocket can never hang the pipeline. Updates src/cases/card-audio-manifest.json
with content hashes so stale audio is detected automatically.
"""

import concurrent.futures
import json
import os
import subprocess
import sys
import tempfile
import threading
import time
from pathlib import Path

ALLOWED_VOICES = {
    "sv-SE-SofieNeural",
    "sv-SE-MattiasNeural",
    "en-US-JennyNeural",
    "en-US-GuyNeural",
}

ROOT = Path(__file__).resolve().parents[1]
MANIFEST_PATH = ROOT / "src" / "cases" / "card-audio-manifest.json"
JOBS_PATH = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/tmp/stora-audio-jobs.json")
EDGE_TTS_BIN = "/tmp/tts-venv/bin/edge-tts" if Path("/tmp/tts-venv/bin/edge-tts").exists() else "edge-tts"
CONCURRENCY = int(os.environ.get("AUDIO_CONCURRENCY", "8"))


def normalize_mp3(raw_path: Path, out_path: Path) -> bool:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    tmp_out = out_path.with_suffix(".tmp.mp3")
    cmd = [
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", str(raw_path),
        "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
        "-ar", "24000", "-ac", "1", "-b:a", "48k",
        str(tmp_out),
    ]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
    if r.returncode != 0 or not tmp_out.exists() or tmp_out.stat().st_size < 1000:
        if tmp_out.exists():
            tmp_out.unlink()
        return False
    tmp_out.replace(out_path)
    return True


def save_manifest(manifest: dict[str, dict]) -> None:
    tmp = MANIFEST_PATH.with_suffix(".tmp.json")
    tmp.write_text(
        json.dumps(dict(sorted(manifest.items())), indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    tmp.replace(MANIFEST_PATH)


def synth_one(job: dict) -> tuple[str, dict | None]:
    key = job["key"]
    out_path = Path(job["outPath"])
    voice = job["voice"]
    if voice not in ALLOWED_VOICES:
        raise ValueError(f"Disallowed voice {voice} for {key}")

    for attempt in range(1, 6):
        with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as tf:
            raw_path = Path(tf.name)
        try:
            cmd = [
                EDGE_TTS_BIN,
                "--voice", voice,
                f"--rate={job.get('rate', '-3%')}",
                "--text", job["text"],
                "--write-media", str(raw_path),
            ]
            r = subprocess.run(cmd, capture_output=True, text=True, timeout=45)
            if r.returncode == 0 and raw_path.exists() and raw_path.stat().st_size > 500:
                if normalize_mp3(raw_path, out_path):
                    return key, {"url": job["url"], "hash": job["hash"], "voice": voice}
        except Exception as exc:
            if attempt == 5:
                print(f"[FAIL] {key}: {exc}", file=sys.stderr, flush=True)
        finally:
            if raw_path.exists():
                raw_path.unlink()
        time.sleep(min(6.0, 1.2 * attempt))

    return key, None


def main() -> None:
    jobs = json.loads(JOBS_PATH.read_text(encoding="utf-8"))
    manifest: dict[str, dict] = {}
    if MANIFEST_PATH.exists():
        try:
            manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        except Exception:
            manifest = {}

    todo = []
    skipped = 0
    for job in jobs:
        key = job["key"]
        out_path = Path(job["outPath"])
        prev = manifest.get(key)
        file_ok = out_path.exists() and out_path.stat().st_size > 1000

        if job.get("forceRegenerate") and (not prev or prev.get("hash") != job["hash"] or not file_ok):
            todo.append(job)
            continue

        if job.get("existingStatic") and file_ok:
            manifest[key] = {"url": job["url"], "hash": job["hash"], "voice": job["voice"]}
            skipped += 1
            continue

        if file_ok and prev and prev.get("hash") == job["hash"] and prev.get("url") == job["url"]:
            skipped += 1
            continue

        todo.append(job)

    save_manifest(manifest)
    print(f"Audio pipeline: {len(jobs)} total, {skipped} up-to-date, {len(todo)} to generate (threads={CONCURRENCY})", flush=True)

    lock = threading.Lock()
    done = 0
    failed = []
    t0 = time.time()

    with concurrent.futures.ThreadPoolExecutor(max_workers=CONCURRENCY) as pool:
        futures = [pool.submit(synth_one, j) for j in todo]
        for fut in concurrent.futures.as_completed(futures):
            key, entry = fut.result()
            with lock:
                if entry is not None:
                    manifest[key] = entry
                else:
                    failed.append(key)
                done += 1
                if done % 25 == 0 or done == len(todo):
                    save_manifest(manifest)
                    elapsed = time.time() - t0
                    rate = done / max(0.1, elapsed)
                    eta = (len(todo) - done) / max(0.01, rate)
                    print(f"[{done}/{len(todo)}] {rate:.2f}/s · ETA {eta:.0f}s · failed={len(failed)}", flush=True)

    save_manifest(manifest)
    elapsed = time.time() - t0
    print(f"Done in {elapsed:.1f}s: generated={done - len(failed)}, skipped={skipped}, failed={len(failed)}", flush=True)
    if failed:
        print("Failed keys:", failed[:20], file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
