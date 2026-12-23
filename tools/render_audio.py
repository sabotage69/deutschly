"""Batch-render all Deutschly audio with Voicebox's Hannah (cloned) voice.

For each unique spoken text: POST /generate -> poll voicebox.db -> ffmpeg WAV->MP3
-> record in js/audio-map.js. Resumable via a state file. Cleans up its own
WAVs and DB rows at the end.
"""
import hashlib
import json
import os
import re
import sqlite3
import subprocess
import sys
import time
import urllib.request

BASE = 'http://127.0.0.1:8788'
# Voicebox profile per text language. German + English feedback clips: Greta
# (designed native-German voice). Spanish: María (designed qwen_voice_design
# voice, same pipeline as Greta — replaces the robotic Kokoro ef_dora preset).
PROFILES = {
    'de': 'd1f4e238-2c19-4dde-84b6-a22cf8036de1',  # Greta — Deutschly German
    'en': 'd1f4e238-2c19-4dde-84b6-a22cf8036de1',  # English feedback clips (legacy: Greta)
    'es': '01c97b4f-37aa-4ca7-a722-a28aa92b9cd5',  # María — designed native Spanish
}
PROFILE_ID = PROFILES['de']  # default
HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
DATA_DIR = os.path.expandvars(r'%APPDATA%\sh.voicebox.app')
DB_PATH = os.path.join(DATA_DIR, 'voicebox.db')
AUDIO_DIR = os.path.join(PROJ, 'audio')
MAP_JS = os.path.join(PROJ, 'js', 'audio-map.js')
STATE_PATH = os.path.join(HERE, 'render_state.json')
EXTRACT_JS = os.path.join(HERE, 'extract_texts.js')
FFMPEG = (r'C:\Users\hassa\AppData\Local\Microsoft\WinGet\Packages'
          r'\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe'
          r'\ffmpeg-9.0.1-full_build\bin\ffmpeg.exe')


def post(path, body, timeout=120):
    req = urllib.request.Request(BASE + path, data=json.dumps(body).encode(),
                                 headers={'Content-Type': 'application/json'}, method='POST')
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode())


def db_query(sql, args=()):
    for attempt in range(3):
        try:
            con = sqlite3.connect('file:' + DB_PATH.replace(os.sep, '/') + '?mode=ro', uri=True, timeout=10)
            try:
                return con.execute(sql, args).fetchall()
            finally:
                con.close()
        except sqlite3.Error:
            time.sleep(1)
    return []


def load_state():
    try:
        with open(STATE_PATH, encoding='utf-8') as f:
            return json.load(f)
    except Exception:
        return {'done': {}, 'ids': []}


def save_state(state):
    tmp = STATE_PATH + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        json.dump(state, f, ensure_ascii=False)
    os.replace(tmp, STATE_PATH)


# Cache-bust stamp for every clip URL (2026-12): filenames are sha1-of-KEY, so
# a re-recorded or loudness-normalized clip keeps its name and devices would
# serve stale bytes from cache. Bumped on every render run; tools/
# normalize_audio.py batches carry the same idea via their own map rewrite.
AUDIO_STAMP = time.strftime('%Y%m%d%H%M')


def write_map(mapping):
    stamped = {k: v + '?v=' + AUDIO_STAMP for k, v in mapping.items()}
    body = 'window.AUDIO_MAP = ' + json.dumps(stamped, ensure_ascii=False, sort_keys=True) + ';\n'
    tmp = MAP_JS + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        f.write(body)
    os.replace(tmp, MAP_JS)


def convert_to_mp3(wav_path, mp3_path):
    # loudnorm single-pass: new clips land at the same -18 LUFS target as the
    # batch-normalized library (tools/normalize_audio.py), so word levels stay
    # consistent without a second lossy generation (input here is still WAV).
    r = subprocess.run([FFMPEG, '-y', '-loglevel', 'error', '-i', wav_path,
                        '-af', 'loudnorm=I=-18:TP=-1.5:LRA=11',
                        '-ar', '24000', '-ac', '1', '-b:a', '80k', mp3_path],
                       capture_output=True, text=True, timeout=60)
    return r.returncode == 0 and os.path.exists(mp3_path) and os.path.getsize(mp3_path) > 1000


def main():
    os.makedirs(AUDIO_DIR, exist_ok=True)
    # 1. texts
    r = subprocess.run(['node', EXTRACT_JS], capture_output=True, text=True, timeout=60)
    if r.returncode != 0:
        print('extract failed:', r.stderr[:400]); sys.exit(1)
    texts = json.loads(r.stdout)
    print('unique texts to render:', len(texts))

    state = load_state()
    done = state['done']          # key -> {file}
    gen_ids = state['ids']        # voicebox generation ids (for cleanup)
    mapping = {k: v['file'] for k, v in done.items()}
    write_map(mapping)

    fails = []
    t_start = time.time()
    n = len(texts)
    for i, t in enumerate(texts, 1):
        key = t['key']
        if key in done:
            continue
        # --- generate ---
        wav = None
        gid = None
        for attempt in (1, 2):
            try:
                lang = t.get('lang', 'de')
                gen = post('/generate', {'profile_id': PROFILES.get(lang, PROFILE_ID), 'text': t['text'],
                                         'language': lang, 'model_size': '1.7B'})
                gid = gen.get('id')
                if gid:
                    gen_ids.append(gid)
                # poll DB (status endpoint is SSE; DB is simpler)
                deadline = time.time() + 240
                while time.time() < deadline:
                    rows = db_query('select status, audio_path, error from generations where id=?', (gid,))
                    if rows:
                        status, apath, err = rows[0]
                        if status == 'completed' and apath:
                            wav = apath if os.path.isabs(apath) else os.path.join(DATA_DIR, apath)
                            break
                        if status == 'failed':
                            raise RuntimeError('generation failed: %s' % (err or '?'))
                    time.sleep(0.7)
                if wav and os.path.exists(wav):
                    break
                raise RuntimeError('no audio produced')
            except Exception as e:
                if attempt == 2:
                    fails.append((key, t['text'], str(e)[:120]))
                    print('[%d/%d] FAIL %r -> %s' % (i, n, t['text'][:40], str(e)[:100]))
                else:
                    time.sleep(2)
        if not wav or not os.path.exists(wav):
            continue
        # --- convert ---
        fname = hashlib.sha1(key.encode('utf-8')).hexdigest()[:16] + '.mp3'
        mp3 = os.path.join(AUDIO_DIR, fname)
        if not convert_to_mp3(wav, mp3):
            fails.append((key, t['text'], 'ffmpeg conversion failed'))
            print('[%d/%d] FAIL convert %r' % (i, n, t['text'][:40]))
            continue
        done[key] = {'file': 'audio/' + fname, 'gen': gid}
        mapping[key] = 'audio/' + fname
        el = time.time() - t_start
        print('[%d/%d] ok %r (%.0fs elapsed)' % (i, n, t['text'][:40], el), flush=True)
        if i % 10 == 0:
            state['done'] = done; state['ids'] = gen_ids
            save_state(state); write_map(mapping)

    # final save
    state['done'] = done; state['ids'] = gen_ids
    save_state(state)
    write_map(mapping)

    # --- cleanup: remove our WAVs + DB rows from Voicebox history ---
    removed_files = removed_rows = 0
    if gen_ids:
        q = ','.join('?' * len(gen_ids))
        try:
            con = sqlite3.connect(DB_PATH.replace(os.sep, '/'), timeout=10)
            con.execute('begin')
            cur1 = con.execute('delete from generation_versions where generation_id in (%s)' % q, gen_ids)
            cur2 = con.execute('delete from generations where id in (%s)' % q, gen_ids)
            con.commit(); con.close()
            removed_rows = cur2.rowcount
        except Exception as e:
            print('db cleanup skipped:', e)
        for gid in gen_ids:
            p = os.path.join(DATA_DIR, 'generations', gid + '.wav')
            try:
                if os.path.exists(p):
                    os.remove(p); removed_files += 1
            except Exception:
                pass
    print('DONE: %d rendered, %d failed, cleanup: %d files %d rows' %
          (len(mapping), len(fails), removed_files, removed_rows))
    if fails:
        print('failures:')
        for k, txt, err in fails[:20]:
            print(' -', repr(txt[:50]), err)


if __name__ == '__main__':
    main()