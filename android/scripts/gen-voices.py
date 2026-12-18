#!/usr/bin/env python3
"""Generate the Q-inspired hilarious voice clips with edge-tts.

Requires: python -m pip install edge-tts
Run from the repo root: python android/scripts/gen-voices.py

Default language is Cantonese (zh-HK neural voices). Mandarin clips are kept
as an alternative voice language. MP3s are pre-rendered so Android WebView and
the Q web build play them offline; only the generation step needs internet.

Layout:
  web/audio/voice/<char>_<group>_<i>.mp3             Cantonese (default)
  web/audio/voice/mandarin/<char>_<group>_<i>.mp3    Mandarin (alternative)
  web/src/voiceData.json                            { defaultLang, cantonese:{...}, mandarin:{...} }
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
VOICE_ROOT = ROOT / "web" / "audio" / "voice"
MANIFEST = ROOT / "web" / "src" / "voiceData.json"


def output_dir(lang: str) -> Path:
    return VOICE_ROOT if lang == "cantonese" else VOICE_ROOT / lang


def generate_one(lang: str, char: str, cfg: dict, group: str, index: int, text: str, force: bool = False):
    out_dir = output_dir(lang)
    out_dir.mkdir(parents=True, exist_ok=True)
    stem = f"{char}_{group}_{index}"
    out = out_dir / f"{stem}.mp3"
    if out.exists() and out.stat().st_size > 1500 and not force:
        return lang, stem, "cached"
    args = [
        sys.executable, "-m", "edge_tts",
        "--voice", cfg["voice"],
        "--rate", cfg.get("rate", "+0%"),
        "--pitch", cfg.get("pitch", "+0Hz"),
        "--text", text,
        "--write-media", str(out),
    ]
    last_err = ""
    for attempt in range(3):
        try:
            r = subprocess.run(args, capture_output=True, text=True, timeout=90)
            if r.returncode == 0 and out.exists() and out.stat().st_size > 1500:
                return lang, stem, "ok"
            last_err = (r.stderr or r.stdout or "")[-300:]
        except Exception as exc:  # noqa: BLE001
            last_err = str(exc)
        time.sleep(1.2 + attempt)
        out.unlink(missing_ok=True)
    raise RuntimeError(f"edge-tts failed for {lang}/{stem}: {last_err}")


def rel_file(lang: str, name: str) -> str:
    return f"audio/voice/{'' if lang == 'cantonese' else lang + '/'}{name}.mp3"


def main():
    force = "--force" in sys.argv
    only = None
    for arg in sys.argv[1:]:
        if arg.startswith("--lang="):
            only = arg.split("=", 1)[1]
    data = json.loads(SCRIPT.read_text(encoding="utf-8"))
    default_lang = data.get("defaultLang", "cantonese")
    jobs = []
    manifest = {"defaultLang": default_lang}
    for lang, lang_cfg in data["languages"].items():
        if lang != "cantonese":
            output_dir(lang).mkdir(parents=True, exist_ok=True)
        lang_manifest = {}
        for char, cfg in lang_cfg["characters"].items():
            groups = {}
            for group, lines in cfg["lines"].items():
                groups[group] = []
                for i, text in enumerate(lines):
                    if only is None or only == lang:
                        jobs.append((lang, char, cfg, group, i, text))
                    groups[group].append({"text": text, "file": rel_file(lang, f"{char}_{group}_{i}")})
            lang_manifest[char] = {"label": cfg["label"], "voice": cfg["voice"], "lines": groups}
        manifest[lang] = lang_manifest

    print(f"Generating {len(jobs)} voice clips (default={default_lang})...")
    failures = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        futures = {pool.submit(generate_one, *j, force=force): j for j in jobs}
        for fut in concurrent.futures.as_completed(futures):
            job = futures[fut]
            try:
                lang, stem, status = fut.result()
                print(f"  {status:6s} {lang}/{stem}")
            except Exception as exc:  # noqa: BLE001
                failures.append(str(exc))
                print("  FAIL  ", job[0], job[1], job[3], job[4], exc)
    if failures:
        print(f"\n{len(failures)} clips failed; rerun the script to retry only missing clips.")
        sys.exit(1)
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    total = sum(p.stat().st_size for p in VOICE_ROOT.rglob("*.mp3"))
    print(f"Done: {len(jobs)} clips generated/cached, {total / 1024:.0f} KB -> {MANIFEST.relative_to(ROOT.parent)}")


if __name__ == "__main__":
    main()
