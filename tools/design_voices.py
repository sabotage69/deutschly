"""Invent reference takes for the cast in tools/voices/cast.json.

Voicebox makes up a new speaker for every "designed" take, so this only produces
candidates. Listen, then keep one: copy it to tools/voices/<lang>-<id>.wav.
render_audio.py clones that file for every line the character speaks.

  python tools/design_voices.py out_dir                # 6 takes of every character
  python tools/design_voices.py out_dir lena -n 12     # 12 takes of one character
"""
import argparse
import json
import os

from render_audio import HERE, api, generate


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('out')
    ap.add_argument('who', nargs='*')
    ap.add_argument('-n', type=int, default=6)
    ap.add_argument('--seed', type=int, default=1)
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    with open(os.path.join(HERE, 'voices', 'cast.json'), encoding='utf-8') as f:
        cast = json.load(f)
    for who in a.who or cast:
        for lang, v in cast[who].items():
            pid = json.loads(api('POST', '/profiles', {
                'name': 'design %s %s' % (who, lang), 'language': lang, 'voice_type': 'designed',
                'default_engine': 'qwen_voice_design', 'design_prompt': v['design']}))['id']
            try:
                for seed in range(a.seed, a.seed + a.n):
                    out = os.path.join(a.out, '%s-%s-%d.wav' % (lang, who, seed))
                    generate(pid, v['text'], lang, seed, out, 'qwen_voice_design')
                    print(out, flush=True)
            finally:
                api('DELETE', '/profiles/' + pid)


if __name__ == '__main__':
    main()
