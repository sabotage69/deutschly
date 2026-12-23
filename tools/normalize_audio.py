#!/usr/bin/env python3
"""Batch loudness-normalize every course clip so words play at a consistent level.

Why: Voicebox renders each clip at its own level (measured 2026-12 spread on a
40-file sample: -17.3 .. -21.1 LUFS integrated, peaks -1.9 .. -10.8 dB), so some
words sound noticeably louder/quieter than others. This re-encodes every
audio/*.mp3 through ffmpeg's two-pass loudnorm (linear mode = constant gain,
dynamics preserved) to a common target. Filenames are sha1-of-key and never
change, so js/audio-map.js stays valid; the map's ?v= stamp cache-busters devices.

Resumable / idempotent: pass 1 measures each file, files already within
SKIP_I_TOL LU of the target (and with true peak under the ceiling) are skipped,
so re-running after an interruption never double-encodes finished files.

Usage:
  python tools/normalize_audio.py               # full batch
  python tools/normalize_audio.py --dry-run     # measure only, report spread
  python tools/normalize_audio.py a.mp3 b.mp3   # specific files (smoke test)
  python tools/normalize_audio.py --workers 8
"""
import json
import os
import random
import re
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed

PROJ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO = os.path.join(PROJ, 'audio')
FFMPEG = (r'C:\Users\hassa\AppData\Local\Microsoft\WinGet\Packages'
          r'\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe'
          r'\ffmpeg-9.0.1-full_build\bin\ffmpeg.exe')

TARGET_I = -18.0     # integrated loudness target (LUFS)
TARGET_TP = -1.5     # true-peak ceiling (dBTP)
LRA = 11
SKIP_I_TOL = 0.4     # LU within target => considered done


def _run(args, timeout=120):
    return subprocess.run([FFMPEG, '-hide_banner'] + args,
                          capture_output=True, text=True, timeout=timeout)


def measure(path):
    """Pass 1: loudnorm measurement. Returns (dict, I, TP) or None."""
    r = _run(['-i', path,
              '-af', 'loudnorm=I=%g:TP=%g:LRA=%g:print_format=json' % (TARGET_I, TARGET_TP, LRA),
              '-f', 'null', '-'])
    m = re.search(r'\{[^{}]*"input_i"[^{}]*\}', r.stderr, re.S)
    if not m:
        return None
    try:
        d = json.loads(m.group(0))
        i_val = float(d['input_i'])
        tp_val = float(d['input_tp'])
        return d, i_val, tp_val
    except (ValueError, KeyError):
        return None  # digital silence / unreadable


def needs_work(d, i_val, tp_val):
    if abs(i_val - TARGET_I) > SKIP_I_TOL:
        return True
    if tp_val > TARGET_TP + 0.1:  # hot peak even at target loudness
        return True
    return False


def apply_norm(path, meas):
    """Pass 2: linear two-pass loudnorm to a temp file, verify, swap in."""
    af = ('loudnorm=I=%g:TP=%g:LRA=%g'
          ':measured_I=%s:measured_TP=%s:measured_thresh=%s:linear=true'
          % (TARGET_I, TARGET_TP, LRA, meas['input_i'], meas['input_tp'], meas['input_thresh']))
    tmp = path + '.normtmp.mp3'
    r = _run(['-y', '-loglevel', 'error', '-i', path,
              '-af', af, '-ar', '24000', '-ac', '1', '-b:a', '80k', tmp])
    if r.returncode != 0 or not os.path.exists(tmp) or os.path.getsize(tmp) < 500:
        if os.path.exists(tmp):
            os.remove(tmp)
        return False, r.stderr[-200:]
    # decode check before replacing the original
    v = _run(['-v', 'error', '-i', tmp, '-f', 'null', '-'])
    if v.returncode != 0:
        os.remove(tmp)
        return False, 'decode check failed'
    os.replace(tmp, path)
    return True, ''


def process(path, dry=False):
    """Returns (status, detail): status in skip/done/fail/silent."""
    meas = measure(path)
    if meas is None:
        return 'silent', path
    d, i_val, tp_val = meas
    if not needs_work(d, i_val, tp_val):
        return 'skip', '%.1f LUFS' % i_val
    if dry:
        return 'done', '%.1f (dry)' % i_val
    ok, err = apply_norm(path, d)
    return ('done', '%.1f -> target' % i_val) if ok else ('fail', err)


def main():
    args = sys.argv[1:]
    workers = 8
    dry = '--dry-run' in args
    files = [a for a in args if not a.startswith('--')]
    if '--workers' in args:
        workers = int(args[args.index('--workers') + 1])
        files = [f for f in files if f != str(workers)]
    if not files:
        files = [os.path.join(AUDIO, f) for f in sorted(os.listdir(AUDIO))
                 if f.endswith('.mp3')]
    t0 = time.time()
    counts = {'skip': 0, 'done': 0, 'fail': 0, 'silent': 0}
    fails = []
    with ThreadPoolExecutor(max_workers=workers) as ex:
        futs = {ex.submit(process, p, dry): p for p in files}
        for n, fut in enumerate(as_completed(futs), 1):
            status, detail = fut.result()
            counts[status] += 1
            if status == 'fail':
                fails.append((futs[fut], detail))
            if n % 250 == 0 or n == len(files):
                print('[%d/%d] skip=%d done=%d fail=%d silent=%d (%.0fs)'
                      % (n, len(files), counts['skip'], counts['done'],
                         counts['fail'], counts['silent'], time.time() - t0),
                      flush=True)
    for p, err in fails[:20]:
        print('FAIL', os.path.basename(p), err)
    print('SUMMARY', json.dumps(counts), 'in %.0fs' % (time.time() - t0))
    if dry:
        print('(dry run: nothing written)')


if __name__ == '__main__':
    main()