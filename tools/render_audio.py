"""Render every Deutschly clip that js/audio-map.js does not have yet.

Six characters speak the sentences (tools/casting.json: who says what). Single
words are read by the narrator, who is Mira. Each voice is cloned from one fixed
take, tools/voices/<lang>-<who>.wav. Never render with a prompt-only "designed"
profile: it invents a new speaker for every clip, so tapped word-bank tiles
sounded like a different person each.

Per text: generate -> transcribe with Whisper -> retry with a new seed until the
transcript matches -> trim silence, level to -18 LUFS -> audio/<who>-<hash>.mp3
(words: <hash>.mp3). The name hashes the content, so unchanged clips stay cached
on devices; the app reads the speaker from it (js/cast.js).

  python tools/render_audio.py                 # missing or recast texts only (resumable)
  python tools/render_audio.py --keys k.json   # re-render these keys
  python tools/render_audio.py --report r.json # write QA result per clip
"""
import argparse
import hashlib
import json
import os
import re
import subprocess
import tempfile
import time
import urllib.request
import uuid
from concurrent.futures import ThreadPoolExecutor, as_completed

from audio_audit import BASE, PROJ, best_sim, dur_tolerance, load_map, load_texts, transcribe

HERE = os.path.dirname(os.path.abspath(__file__))
NARRATOR = 'mira'
AUDIO_DIR = os.path.join(PROJ, 'audio')
MAP_JS = os.path.join(PROJ, 'js', 'audio-map.js')
FFMPEG = (r'C:\Users\hassa\AppData\Local\Microsoft\WinGet\Packages'
          r'\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe'
          r'\ffmpeg-9.0.1-full_build\bin\ffmpeg.exe')
ATTEMPTS = 6
TARGET_LUFS = -18.0
TRIM = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,'
        'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse')


def api(method, path, body=None, headers=None, timeout=120):
    if isinstance(body, dict):
        body, headers = json.dumps(body).encode(), {'Content-Type': 'application/json'}
    req = urllib.request.Request(BASE + path, data=body, headers=headers or {}, method=method)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def voice_id(lang, who):
    """Profile id of the locked voice; created from tools/voices/ on first use."""
    name = 'Deutschly %s %s' % (lang, who)
    for p in json.loads(api('GET', '/profiles')):
        if p['name'] == name:
            return p['id']
    ref = os.path.join(HERE, 'voices', '%s-%s' % (lang, who))
    with tempfile.TemporaryDirectory() as tmp:
        # without silence at the end of the reference, short lines come out empty
        ffmpeg('-i', ref + '.wav', '-af', 'apad=pad_dur=0.6', os.path.join(tmp, 'ref.wav'))
        with open(os.path.join(tmp, 'ref.wav'), 'rb') as f:
            wav = f.read()
    with open(ref + '.txt', encoding='utf-8') as f:
        text = f.read().strip()
    pid = json.loads(api('POST', '/profiles', {'name': name, 'language': lang,
                                               'voice_type': 'cloned', 'default_engine': 'qwen'}))['id']
    b = uuid.uuid4().hex
    body = (('--%s\r\nContent-Disposition: form-data; name="reference_text"\r\n\r\n%s\r\n'
             '--%s\r\nContent-Disposition: form-data; name="file"; filename="ref.wav"\r\n'
             'Content-Type: audio/wav\r\n\r\n') % (b, text, b)).encode() + wav + ('\r\n--%s--\r\n' % b).encode()
    api('POST', '/profiles/%s/samples' % pid, body, {'Content-Type': 'multipart/form-data; boundary=' + b})
    return pid


def generate(pid, text, lang, seed, out, engine='qwen'):
    gid = json.loads(api('POST', '/generate', {'profile_id': pid, 'text': text, 'language': lang, 'seed': seed,
                                               'engine': engine, 'model_size': '1.7B'}))['id']
    try:
        deadline = time.time() + 300
        while time.time() < deadline:
            g = json.loads(api('GET', '/history/' + gid))
            if g['status'] == 'completed':
                with open(out, 'wb') as f:
                    f.write(api('GET', '/audio/' + gid))
                return
            if g['status'] == 'failed':
                raise RuntimeError(g.get('error') or 'generation failed')
            time.sleep(0.4)
        raise RuntimeError('generation timed out')
    finally:
        try:
            api('DELETE', '/history/' + gid)
        except OSError:
            pass


def ffmpeg(*args):
    return subprocess.run([FFMPEG, '-y', '-hide_banner', *args], capture_output=True, text=True,
                          encoding='utf-8', errors='replace', timeout=60, check=True).stderr


def to_mp3(wav, mp3):
    """Trim, level, encode. Returns the duration in seconds."""
    # looped for measuring: loudness needs more than a one-syllable word
    log = ffmpeg('-i', wav, '-af', TRIM + ',aloop=4:size=2e6,ebur128', '-f', 'null', '-')
    lufs = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', log)[-1])
    if lufs < -50:
        raise RuntimeError('silent take')
    ffmpeg('-i', wav, '-af', '%s,volume=%.2fdB,alimiter=limit=0.84:level=false' % (TRIM, TARGET_LUFS - lufs),
           '-ar', '24000', '-ac', '1', '-b:a', '64k', '-map_metadata', '-1', '-write_xing', '0', mp3)
    out = ffmpeg('-i', mp3, '-f', 'null', '-')
    h, m, s = re.findall(r'time=(\d+):(\d+):([\d.]+)', out)[-1]
    return int(h) * 3600 + int(m) * 60 + float(s)


def render(t, pid, tmp):
    """Best of up to ATTEMPTS takes; stops at the first take Whisper reads back exactly."""
    best = None
    for n in range(ATTEMPTS):
        base = os.path.join(tmp, uuid.uuid4().hex)
        # a final period settles the intonation of a lone word
        text = t['text'] if n % 3 == 2 or t['text'][-1] in '.!?' else t['text'] + '.'
        try:
            seed = int(hashlib.sha1((t['key'] + str(n) + SALT).encode()).hexdigest()[:7], 16)
            generate(pid, text, t['lang'], seed, base + '.wav')
            dur = to_mp3(base + '.wav', base + '.mp3')
            heard = transcribe(base + '.mp3', t['lang'], 'large').get('text', '')
        except (OSError, RuntimeError, IndexError, subprocess.SubprocessError) as e:
            print('  retry %r: %s' % (t['text'][:40], str(e)[:120]), flush=True)
            continue
        sim = best_sim(t['text'], heard, t['lang'])
        # nobody says 30 characters a second: that take is cut off or silent
        if not max(0.2, len(t['text']) / 30) <= dur <= dur_tolerance(t['text']):
            sim -= 1
        if best is None or sim > best['sim']:
            best = {'key': t['key'], 'text': t['text'], 'sim': round(sim, 3), 'heard': heard, 'dur': dur,
                    'takes': n + 1, 'mp3': base + '.mp3'}
        if sim >= 0.999:
            break
    return best


def is_done(t, name):
    """Clip exists and is spoken by the character the text is cast to."""
    return name.rpartition('-')[0] == t.get('who', '') and os.path.exists(os.path.join(AUDIO_DIR, name + '.mp3'))


def write_map(mapping):
    with open(MAP_JS + '.tmp', 'w', encoding='utf-8', newline='\n') as f:
        f.write('window.AUDIO_MAP = ' + json.dumps(mapping, ensure_ascii=False, sort_keys=True,
                                                   separators=(',', ':')) + ';\n')
    os.replace(MAP_JS + '.tmp', MAP_JS)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--keys')
    ap.add_argument('--report')
    ap.add_argument('--workers', type=int, default=3)
    ap.add_argument('--salt', default='')  # changes every seed: new takes for a re-render
    a = ap.parse_args()
    global SALT
    SALT = a.salt
    texts = load_texts()
    wanted = {t['key'] for t in texts}
    mapping = {k: v for k, v in load_map().items() if k in wanted}
    if a.keys:
        with open(a.keys, encoding='utf-8') as f:
            redo = set(json.load(f))
        todo = [t for t in texts if t['key'] in redo]
    else:
        todo = [t for t in texts if not is_done(t, mapping.get(t['key'], ''))]
    print('%d of %d texts to render' % (len(todo), len(texts)), flush=True)
    voice = lambda t: (t['lang'], t.get('who', NARRATOR))
    pids = {v: voice_id(*v) for v in {voice(t) for t in todo}}
    report, failed, t0 = [], [], time.time()
    with tempfile.TemporaryDirectory() as tmp, ThreadPoolExecutor(a.workers) as ex:
        futs = {ex.submit(render, t, pids[voice(t)], tmp): t for t in todo}
        for n, fut in enumerate(as_completed(futs), 1):
            best = fut.result()
            if best is None or best['sim'] < 0:
                failed.append(futs[fut]['key'])
            if best is not None and best['sim'] >= 0:
                with open(best.pop('mp3'), 'rb') as f:
                    data = f.read()
                who = futs[fut].get('who')
                name = (who + '-' if who else '') + hashlib.sha1(data).hexdigest()[:12]
                with open(os.path.join(AUDIO_DIR, name + '.mp3'), 'wb') as f:
                    f.write(data)
                mapping[best['key']] = name
                report.append(best)
            if n % 25 == 0 or n == len(todo):
                write_map(mapping)
                if a.report:
                    with open(a.report, 'w', encoding='utf-8') as f:
                        json.dump(report, f, ensure_ascii=False, indent=0)
                print('[%d/%d] %.0fs, not exact: %d, failed: %d' % (
                    n, len(todo), time.time() - t0, sum(r['sim'] < 0.999 for r in report), len(failed)), flush=True)
    write_map(mapping)
    if set(mapping) == wanted:  # complete library: drop clips nothing points to
        keep = {v + '.mp3' for v in mapping.values()}
        for f in os.listdir(AUDIO_DIR):
            if f not in keep:
                os.remove(os.path.join(AUDIO_DIR, f))
    print('failed:', failed)


if __name__ == '__main__':
    main()
