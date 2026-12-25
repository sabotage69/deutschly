"""Audio QA for Deutschly: transcribe every clip and verify it matches its
expected text — catches TTS hallucinations (wrong language, rambles,
repetition loops) and duration outliers (extra trailing audio).

Usage:
  python tools/audio_audit.py               # audit all clips -> print summary
  python tools/audio_audit.py --json out.jsonl
  python tools/audio_audit.py --keys k.json # only keys listed in JSON file
  python tools/audio_audit.py --consensus N # transcribe each clip N times, best wins
  python tools/audio_audit.py --model large # use whisper-large (better for short words)

Exit code 1 if any clip fails. Requires the Voicebox server on :8788.
Two-stage workflow: fast default-model pass, then --model large on flagged keys.
"""
import json, os, re, sys, uuid, urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from difflib import SequenceMatcher

BASE = os.environ.get('VOICEBOX_URL', 'http://127.0.0.1:8788')
HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
SIM_THRESHOLD = 0.72     # below this a transcript is considered mismatched
DUR_BASE, DUR_PER_CHAR = 0.73, 0.0451
def dur_expected(text):
    return DUR_BASE + DUR_PER_CHAR * len(text)
def dur_tolerance(text):
    # absolute trailing allowance: short words get ~1.5 s slack (a drawn-out
    # 0.9 s "war" is fine; a 28 s ramble is not)
    return dur_expected(text) * 1.5 + 1.5

def norm(s):
    s = str(s).lower()
    s = s.replace('\u2018', "'").replace('\u2019', "'")
    for a, b in [('ä','ae'),('ö','oe'),('ü','ue'),('ß','ss'),
                 ('á','a'),('é','e'),('í','i'),('ó','o'),('ú','u'),
                 ('ñ','n'),('ç','s')]:
        s = s.replace(a, b)
    s = re.sub(r"[.,!?;:„“”'´`–—¿¡\[\]()]", '', s)
    return re.sub(r'\s+', ' ', s).strip()

def similarity(expected, got):
    e, g = norm(expected), norm(got)
    if not e or not g:
        return 0.0
    r = SequenceMatcher(None, e, g).ratio()
    ew, gw = e.split(), g.split()
    cont = sum(1 for w in ew if w in gw) / len(ew)
    return max(r, cont * 0.95)

# --- number folding: whisper writes spoken numbers as digits and vice versa ---
DE_ONES = ['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf']
DE_TEENS = ['zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn']
DE_TENS = ['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig']
def de_num(n):
    if n < 13: return DE_ONES[n]
    if n < 20: return DE_TEENS[n-10]
    t, o = divmod(n, 10)
    if not o: return DE_TENS[t]
    return ('ein' if o == 1 else DE_ONES[o]) + 'und' + DE_TENS[t]
def de_full(n):
    if n < 100: return de_num(n)
    if n < 1000:
        h, r = divmod(n, 100)
        return ('einhundert' if h == 1 else DE_ONES[h]+'hundert') + (de_num(r) if r else '')
    return str(n)
ES_ONES = ['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince']
ES_TENS = ['','','veinte','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa']
ES_H = ['','','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos']
def es_num(n):
    if n <= 15: return ES_ONES[n]
    if n < 20: return ['dieciséis','diecisiete','dieciocho','diecinueve'][n-16]
    if n < 30:
        o = n - 20
        return 'veinti'+ES_ONES[o] if o else 'veinte'
    t, o = divmod(n, 10)
    return ES_TENS[t] + (' y '+ES_ONES[o] if o else '')
def es_full(n):
    if n < 100: return es_num(n)
    if n == 100: return 'cien'
    if n < 200: return 'ciento'+(' '+es_num(n-100) if n != 100 else '')
    if n < 1000:
        h, r = divmod(n, 100)
        return ES_H[h]+(' '+es_num(r) if r else '')
    return str(n)

def fold_nums(s, lang):
    fn = de_full if lang == 'de' else es_full
    def rep(m):
        n = int(m.group(0))
        return fn(n) if n <= 999 else m.group(0)
    return re.sub(r'\b\d+\b', rep, str(s))

def best_sim(text, transcript, lang):
    """Similarity to the transcript as heard or with its digits spelled out."""
    return max(similarity(text, transcript), similarity(text, fold_nums(transcript, lang)))

def transcribe(path, language=None, model=None):
    boundary = uuid.uuid4().hex
    with open(path, 'rb') as f:
        data = f.read()
    body = b''
    body += ('--%s\r\nContent-Disposition: form-data; name="file"; filename="clip.mp3"\r\n'
             'Content-Type: audio/mpeg\r\n\r\n' % boundary).encode() + data + b'\r\n'
    if language:
        body += ('--%s\r\nContent-Disposition: form-data; name="language"\r\n\r\n%s\r\n'
                 % (boundary, language)).encode()
    if model:
        body += ('--%s\r\nContent-Disposition: form-data; name="model"\r\n\r\n%s\r\n'
                 % (boundary, model)).encode()
    body += ('--%s--\r\n' % boundary).encode()
    req = urllib.request.Request(BASE + '/transcribe', data=body,
        headers={'Content-Type': 'multipart/form-data; boundary=' + boundary}, method='POST')
    with urllib.request.urlopen(req, timeout=300) as r:
        return json.loads(r.read().decode())

def audit_one(t, consensus=1, model=None):
    key, text, lang = t['key'], t['text'], t.get('lang', 'de')
    fname = AUDIO_MAP.get(key, 'missing') + '.mp3'
    path = os.path.join(PROJ, 'audio', fname)
    rec = {'key': key, 'text': text, 'lang': lang, 'file': 'audio/' + fname}
    if not os.path.exists(path):
        rec['status'] = 'missing'
        return rec
    transcripts = []
    duration = None
    try:
        for i in range(max(1, consensus)):
            res = transcribe(path, lang, model)
            transcripts.append(res.get('text', ''))
            if duration is None:
                duration = res.get('duration')
        rec['transcript'] = transcripts[0]
        rec['transcripts'] = transcripts
        rec['duration'] = duration
        rec['sim'] = round(max(best_sim(text, tr, lang) for tr in transcripts), 3)
        rec['dur_tol'] = round(dur_tolerance(text), 2)
        ok = rec['sim'] >= SIM_THRESHOLD and (duration or 0) <= dur_tolerance(text)
        rec['status'] = 'ok' if ok else ('mismatch' if rec['sim'] < SIM_THRESHOLD else 'too_long')
    except Exception as e:
        rec.update(status='error', error=str(e)[:150])
    return rec

def load_map():
    with open(os.path.join(PROJ, 'js', 'audio-map.js'), encoding='utf-8') as f:
        return json.loads(f.read().split('=', 1)[1].rstrip().rstrip(';'))

AUDIO_MAP = load_map()

def load_texts():
    import subprocess
    r = subprocess.run(['node', os.path.join(HERE, 'extract_texts.js')],
                       capture_output=True, text=True, encoding='utf-8', timeout=120, cwd=PROJ)
    if r.returncode != 0:
        raise SystemExit('extract_texts.js failed: ' + r.stderr[:300])
    return json.loads(r.stdout)

def main():
    args = sys.argv[1:]
    consensus = 1
    keys_file = None
    json_out = None
    workers = 4
    model = None
    i = 0
    while i < len(args):
        if args[i] == '--consensus':
            consensus = int(args[i+1]); i += 2
        elif args[i] == '--keys':
            keys_file = args[i+1]; i += 2
        elif args[i] == '--json':
            json_out = args[i+1]; i += 2
        elif args[i] == '--workers':
            workers = int(args[i+1]); i += 2
        elif args[i] == '--model':
            model = args[i+1]; i += 2
        else:
            i += 1
    texts = load_texts()
    if keys_file:
        want = set(json.load(open(keys_file, encoding='utf-8')))
        texts = [t for t in texts if t['key'] in want]
    print('auditing %d clips (consensus=%d, workers=%d)' % (len(texts), consensus, workers), flush=True)
    results = []
    t0 = __import__('time').time()
    with ThreadPoolExecutor(max_workers=workers) as ex:
        futs = {ex.submit(audit_one, t, consensus, model): t for t in texts}
        for n, fut in enumerate(as_completed(futs), 1):
            r = fut.result()
            results.append(r)
            if r['status'] != 'ok':
                print('FAIL [%s] sim=%.2f dur=%s tol=%s %r -> %r' % (r['status'], r.get('sim', -1),
                      r.get('duration'), r.get('dur_tol'), r['text'][:35],
                      str(r.get('transcript'))[:50]), flush=True)
            if n % 200 == 0:
                print('... %d/%d (%.1f min)' % (n, len(texts), (__import__('time').time()-t0)/60), flush=True)
    if json_out:
        with open(json_out, 'w', encoding='utf-8') as f:
            for r in results:
                f.write(json.dumps(r, ensure_ascii=False) + '\n')
    bad = [r for r in results if r['status'] != 'ok']
    print('AUDIT DONE: %d ok, %d failed (%.1f min)' % (len(results)-len(bad), len(bad),
          (__import__('time').time()-t0)/60))
    sys.exit(1 if bad else 0)

if __name__ == '__main__':
    main()
