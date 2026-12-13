#!/usr/bin/env python3
"""
Synthesize per-chapter ElevenLabs MP3s for Fred's interactive nebius.nixfred.com tour.
Usage:
    python3 scripts/synth-tour.py            # synth all chapters
    python3 scripts/synth-tour.py --only 3   # re-synth only chapter 3 after tweaking chapters.json
"""
import argparse
import json
import os
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHAPTERS_FILE = ROOT / "site" / "tour" / "chapters.json"
AUDIO_DIR = ROOT / "site" / "audio"


def load_elevenlabs_key():
    for env_name in ("ELEVENLABS_API_KEY", "ELEVEN_API_KEY"):
        if os.environ.get(env_name):
            return os.environ[env_name]
    for p in ("/run/agent-secrets/shared.env", "/run/agent-secrets/files/env"):
        if os.path.exists(p):
            with open(p) as f:
                for line in f:
                    m = re.match(r'^(?:export\s+)?(ELEVENLABS_API_KEY|ELEVEN_API_KEY)=["\']?([^"\'\n]+)["\']?', line.strip())
                    if m and m.group(2):
                        return m.group(2)
    raise RuntimeError("ELEVENLABS_API_KEY not found in env or /run/agent-secrets/")


def apply_pronunciation(text):
    # Pronunciation-only phonetic overrides for ElevenLabs (keeps visible captions clean!)
    # Note: Nebius ("Nebb-ee-us") is locked and confirmed correct by Fred.
    repls = [
        (r"\bNebius\b", "Nebb-ee-us"),
        (r"\bH200\b", "H-two hundred"),
        (r"\bSXM\b", "S-X-M"),
        (r"\bHGX\b", "H-G-X"),
        (r"\bWebGL\b", "Web G-L"),
        (r"\bOpenTofu\b", "Open Tofu"),
        (r"\bFinOps\b", "Fin-Ops"),
        (r"\bCUDA\b", "Koo-dah"),
        (r"\bUbuntu\b", "Oo-boon-too"),
        (r"\bGrafana\b", "Grah-fah-nah"),
        (r"\bMinisforum\b", "Minis-forum"),
        (r"\bInfiniBand\b", "In-fin-ih-band"),
        (r"\bQuantum-2\b", "Quantum two"),
        (r"\bPricingPolicy\b", "Pricing Policy"),
        (r"\bOS-to-Koo-dah\b", "O-S to Koo-dah"),
        (r"\bOS-to-CUDA\b", "O-S to Koo-dah"),
        (r"\bVPC\b", "V-P-C"),
        (r"\bS3\b", "S-three"),
        (r"\bTTL\b", "T-T-L"),
        (r"\bCLI\b", "C-L-I"),
        (r"\bF3\b", "F-three"),
        (r"\bF4\b", "F-four"),
        (r"\bDLP\b", "D-L-P"),
        (r"\b3-Tier\b", "three-tier"),
        (r"\b128-gigabyte\b", "one hundred twenty-eight gigabyte"),
        (r"\b42 CFR Part 2\b", "forty-two C-F-R Part Two"),
        (r"\bnineteen-x\b", "nineteen X"),
        (r"\bDay-2\b", "Day Two"),
        (r"\b3D\b", "three-D"),
        (r"\bQwen\b", "Kwen"),
        (r"\bMK8s\b", "Managed Kubernetes"),
        (r"\bvLLM\b", "vee-L-L-M"),
        (r"\bHBM3e\b", "H-B-M three E"),
        (r"\bAWQ\b", "A-W-Q"),
        (r"\bInfisical\b", "In-fiz-ih-kul"),
        (r"\bePHI\b", "E-P-H-I"),
        (r"\bCFR\b", "C-F-R"),
        (r"\bEHR\b", "E-H-R"),
        (r"\bBAA\b", "B-A-A"),
        (r"\bMRN\b", "M-R-N"),
        (r"\bPoC\b", "proof-of-concept"),
        (r"\bcuQuantum\b", "koo-Quantum"),
        (r"\bCUDA-Q\b", "Koo-dah Q"),
        (r"\bLoRA\b", "Law-rah"),
        (r"\bFSI\b", "F-S-I"),
        (r"\bCapEx\b", "Cap-Ex"),
        (r"\bDOA\b", "D-O-A"),
    ]
    out = text
    for pat, rep in repls:
        out = re.sub(pat, rep, out)
    return out


def synth_chapter(api_key, voice_id, model_id, text, out_path):
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}?output_format=mp3_44100_192"
    payload = json.dumps({
        "text": apply_pronunciation(text),
        "model_id": model_id,
        "voice_settings": {
            "stability": 0.42,
            "similarity_boost": 0.78,
        },
    }).encode()
    req = urllib.request.Request(
        url,
        data=payload,
        headers={
            "xi-api-key": api_key,
            "Content-Type": "application/json",
            "Accept": "audio/mpeg",
            "User-Agent": "curl/8.5.0",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=60) as r:
        audio = r.read()
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_bytes(audio)
    return len(audio)


def probe_duration(path):
    try:
        out = subprocess.check_output(
            ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
            text=True,
        ).strip()
        return round(float(out), 2)
    except Exception:
        return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", type=int, nargs="*", help="Only synthesize these chapter IDs (e.g. --only 3 5)")
    args = ap.parse_args()

    cfg = json.loads(CHAPTERS_FILE.read_text())
    api_key = load_elevenlabs_key()
    voice_id = cfg["voice_id"]
    model_id = cfg.get("model_id", "eleven_multilingual_v2")
    only_set = set(args.only) if args.only else None

    total_sec = 0.0
    total_chars = 0
    for ch in cfg["chapters"]:
        cid = ch["id"]
        if only_set and cid not in only_set:
            continue
        out_path = ROOT / "site" / ch["audio"]
        nbytes = synth_chapter(api_key, voice_id, model_id, ch["text"], out_path)
        dur = probe_duration(out_path)
        if dur:
            ch["durationSec"] = dur
            total_sec += dur
        total_chars += len(ch["text"])
        print(f"[ch {cid:02d}] {ch['slug']:24s} -> {out_path.name} ({nbytes/1024:.1f} KiB, {dur}s, {len(ch['text'])} chars)")

    # Write measured durations back into chapters.json for accurate UI progress
    CHAPTERS_FILE.write_text(json.dumps(cfg, indent=2) + "\n")
    print(f"DONE: {total_chars} chars synthesized, total duration = {total_sec:.1f}s ({total_sec/60:.2f} min)")


if __name__ == "__main__":
    main()
