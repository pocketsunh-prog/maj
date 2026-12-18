#!/usr/bin/env python3
"""Generate the Q雀版 hilarious voice clips with edge-tts.

Requires: python -m pip install edge-tts
Run from the repo root: python android/scripts/gen-voices.py
The script writes MP3s to android/web/audio/voice and a manifest to
android/web/src/voiceData.json.  The MP3s are pre-rendered so the Android
WebView plays them completely offline; only the generation step needs internet.
"""
from __future__ import annotations

import concurrent.futures
import json
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRIPT = ROOT / "voice" / "script.json"
OUT_DIR = ROOT / "web" / "audio" / "voice"
MANIFEST = ROOT / "web" / "src" / "voiceData.json"


def generate_one(char: str, cfg: dict, group: str, index: int, text: str, force: bool = False):
    stem = f"{char}_{group}_{index}"
    out = OUT_DIR / f"{stem}.mp3"
    if out.exists() and out.stat().st_size > 1500 and not force:
        return stem, "cached"
    args = [
        sys.executable, "-m", "edge_tts",
        "--voice", cfg["voice"],
        "--rate", cfg["rate"],
        "--pitch", cfg["pitch"],
        "--text", text,
        "--write-media", str(out),
    ]
    last_err = ""
    for attempt in range(3):
        try:
            r = subprocess.run(args, capture_output=True, text=True, timeout=90)
            if r.returncode == 0 and out.exists() and out.stat().st_size > 1500:
                return stem, "ok"
            last_err = (r.stderr or r.stdout or "")[-300:]
        except Exception as exc:  # noqa: BLE001
            last_err = str(exc)
        time.sleep(1.2 + attempt)
        out.unlink(missing_ok=True)
    raise RuntimeError(f"edge-tts failed for {stem}: {last_err}")


def main():
    force = "--force" in sys.argv
    data = json.loads(SCRIPT.read_text(encoding="utf-8"))
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    jobs = []
    manifest = {}
    for char, cfg in data["characters"].items():
        groups = {}
        for group, lines in cfg["lines"].items():
            groups[group] = []
            for i, text in enumerate(lines):
                jobs.append((char, cfg, group, i, text))
                groups[group].append({"text": text, "file": f"audio/voice/{char}_{group}_{i}.mp3"})
        manifest[char] = {"label": cfg["label"], "lines": groups}

    print(f"Generating {len(jobs)} voice clips…")
    failures = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        futures = {pool.submit(generate_one, *j, force=force): j for j in jobs}
        for fut in concurrent.futures.as_completed(futures):
            job = futures[fut]
            try:
                stem, status = fut.result()
                print(f"  {status:6s} {stem}")
            except Exception as exc:  # noqa: BLE001
                failures.append(str(exc))
                print("  FAIL  ", job[0], job[2], job[3], exc)
    if failures:
        print(f"\n{len(failures)} clips failed; rerun the script to retry only missing clips.")
        sys.exit(1)
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    total = sum(p.stat().st_size for p in OUT_DIR.glob("*.mp3"))
    print(f"Done: {len(jobs)} clips, {total / 1024:.0f} KB → {MANIFEST.relative_to(ROOT.parent)}")


if __name__ == "__main__":
    main()
