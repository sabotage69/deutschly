# 🦜 Deutschly — Deutsch lernen (Telegram Mini App)

A Duolingo-style app for learning German — **same core mechanics, zero ads, zero popups, zero account.**
Everything runs on your device; progress is stored locally (with optional sync via Telegram Cloud Storage).

## Features

| Duolingo | Deutschly |
|---|---|
| Lesson path with units & locks | ✅ 12 units, 48 lessons (A1 + A2) — **all units open, no locks** |
| Hearts / lives (5, regen over time) | ❌ none — unlimited practice, learn as much as you want |
| XP + daily goal | ✅ configurable goal (10/20/50/100 XP) |
| Daily streak 🔥 | ✅ with best-streak tracking |
| Leagues / leaderboard | ✅ weekly XP league (opponents simulated & labeled as such) |
| Spaced repetition review | ✅ SM-2-lite scheduling, "Wiederholung" shows due words |
| Multiple exercise types | ✅ translate both ways, listen & pick, hear & type, word bank, match pairs, der/die/das gender, intro cards |
| Forgiving grading | ✅ small typos are auto-accepted (and mentioned); a one-word miss (missing / extra / misplaced) asks you to **try again** and highlights the spot instead of marking you wrong |
| Auto-play audio | ✅ German clips play automatically as each exercise opens (no extra tap) |
| Cute sound effects | ✅ synthesized "ding-di!" (right), soft "oya~" (wrong), playful boing (almost), an ultra-soft "tik" on every tap/selection/word placement, and a **lesson-completion fanfare** — Web Audio, no files, respects the 🔊 setting |
| German audio | ✅ **Pre-rendered with the native German Voicebox voice "Greta"** (Qwen voice-design engine, local RTX GPU) — every word, sentence & answer clip is an MP3 bundled in `audio/`, so it works offline in any browser/Telegram. Device Web Speech API is only a fallback for texts not in `js/audio-map.js`. |
| Profile & stats | ✅ streak, XP, words learned, accuracy, league rank |
| Dark mode | ✅ follows Telegram theme / system |
| **Ads** | ❌ none, forever |
| **Annoying popups / nag screens** | ❌ none — the only confirmation is when *you* choose to quit a lesson |
| **Account / login / paywall** | ❌ none |

## Try it locally (2 minutes)

```bash
cd deutschly
python -m http.server 8080
```

Open http://localhost:8080 — that's it. Works in any browser, no Telegram needed.

> Tip: for the full Mini App experience (theme, haptics, cloud sync) open it inside Telegram (see below).
> German voice uses your device's installed TTS voices. On Windows: Settings → Time & Language → Speech → add a "Deutsch" voice.

## Make it a real Telegram Mini App

Telegram Mini Apps must be served over **HTTPS**. Two steps: host + connect a bot.

### 1. Host the app

Any static HTTPS host works (the app is plain HTML/CSS/JS, no build step):

- **GitHub Pages**: push the `deutschly/` folder to a repo → Settings → Pages → deploy from branch. URL looks like `https://USER.github.io/REPO/`.
- **Netlify / Vercel / Cloudflare Pages**: drag & drop the folder (Netlify) or `vercel` deploy.
- **Own server**: copy the folder to your nginx/Caddy root.

### 2. Connect it to Telegram

**Option A — Menu button (no bot process needed):**
1. Talk to [@BotFather](https://t.me/BotFather) → `/newbot` → name it (e.g. "Deutschly") → copy the token.
2. `/mybots` → your bot → **Bot Settings** → **Menu Button** → specify the URL → paste your HTTPS app URL.
3. Users open the bot and tap the menu button. Done.

**Option B — Bundled bot (sends an open-button + optional daily nudges):**
```bash
cd deutschly/bot
copy config.example.json config.json   # (cp on Linux/Mac)
# edit config.json: BOT_TOKEN from BotFather, WEBAPP_URL = your HTTPS URL
python bot.py
```
The bot replies to `/start` with a "🦜 Deutsch lernen" button that opens the Mini App.
Set `REMINDER_HOUR` (e.g. `19`) in config.json for an optional daily streak nudge at that local hour — users are nudged at most once per day. The bot needs no libraries (pure stdlib) and no inbound ports (long polling).

> Optionally register the app properly with BotFather (`/newapp`) so it appears in the user's app list — same URL.

### Inside Telegram the app also gets:
- user's first name as profile name (auto)
- dark/light theme sync
- haptic feedback on answers (if enabled)
- progress backup via Telegram Cloud Storage (last-write-wins, so progress follows you across devices)

## Audio pipeline (Voicebox / Greta)

All speech you hear is pre-rendered with the **Greta (German)** voice profile from
[Voicebox](https://voicebox.sh) (designed native-German voice, Qwen voice-design engine) running on your local GPU:

```
deutschly/
├── audio/               # ~720 MP3 clips (Greta's German voice)
├── js/audio-map.js      # normalized-text -> audio file mapping (generated)
└── tools/
    ├── extract_texts.js # pulls every spoken text out of js/data.js (node)
    └── render_audio.py  # batch-renders via the local Voicebox server API
```

To re-render after changing course content:

1. Start Voicebox once (or run its server manually):
   `"%APPDATA%\sh.voicebox.app\backends\cuda\voicebox-server.exe" --host 127.0.0.1 --port 8788 --data-dir "%APPDATA%\sh.voicebox.app"`
2. `node tools/extract_texts.js` (sanity check) then `python tools/render_audio.py`
   — resumable; skips clips already rendered; updates `js/audio-map.js` automatically.
3. Commit & push.

The in-app speed slider adjusts playback rate of the clips (Web Speech fallback included).

**Instant playback:** when you select a lesson, `js/preload.js` lazily fetches every clip that lesson can speak — in play order — and keeps them ready in memory, so tapping 🔊 (or any auto-play) starts immediately instead of fetching + decoding the MP3 on the spot. Clips stay cached (LRU) across lessons and practice sessions.

## How the learning model works

- **Lessons** introduce words with an audio card, then drill them with 6 exercise types. A lesson takes ~2–4 minutes.
- **No lives, no locks**: every unit and lesson is open from the start and wrong answers never block you — learn as much as you want, whenever you want.
- **Spaced repetition**: every graded word is tracked (SM-2-lite: ease factor, intervals). The **Üben → Wiederholung** tab shows exactly the words that are due today; missed words come back after 20 minutes.
- **Streak**: any lesson or practice session with XP keeps the daily streak alive.
- **League**: weekly XP vs. simulated opponents (transparently labeled — it's motivation, not fake social pressure).

## Course content

A1 + A2 German (CEFR), written into `js/data.js`. All units are open from the start; the home path shows a **Niveau A1 / Niveau A2** banner.

**Niveau A1 — Anfänger**

1. 👋 Begrüßungen (Greetings) — *du vs. Sie*
2. 🙋 Sich vorstellen (Introductions) — *heißen, countries*
3. 🍽️ Essen & Trinken (Food & Drink) — *der/die/das*
4. 👪 Familie & Zuhause (Family & Home) — *haben, possessives*
5. 🔢 Zahlen, Zeit & Tage (Numbers & Time) — *fünfundzwanzig, halb drei*
6. 🚇 Unterwegs (Getting Around) — *directions, nehmen*

**Niveau A2 — Fortgeschrittene Anfänger**

7. ⏰ Alltag & Routine (Daily Routine) — *trennbare Verben (aufstehen → ich stehe … auf)*
8. 🕰️ Vergangenheit (The Past) — *das Perfekt (ich habe gearbeitet, ich bin gegangen)*
9. 👕 Kleidung & Einkaufen (Clothes & Shopping) — *der Akkusativ (den, einen, meinen)*
10. 🩺 Gesundheit (Health) — *Modalverben (können, müssen, dürfen …)*
11. 🧳 Reisen & Planung (Travel & Planning) — *nach/in/an + Akkusativ/Dativ*
12. 🌦️ Wetter & Meinungen (Weather & Opinions) — *weil & dass (Nebensätze)*

~320 words with articles, example sentences and a grammar tip per unit.

### Extending the course

Edit `js/data.js` — add a unit or lesson:

```js
{
  id: 'u7l1', title: 'Meine Woche',
  words: [ { de: 'Montag', art: 'der', en: 'Monday' }, ... ],
  sentences: [ { de: 'Ich arbeite am Montag.', en: 'I work on Monday.' }, ... ]
}
```

Units need `id, level ('A1'/'A2'), title, subtitle, emoji, color, grammar, lessons`. Review lessons are `{ id, title, review: true }`. The optional `level` field only drives the Niveau banner on the home path — the unlock chain works across all units regardless.
Everything else (unlocking, SRS, exercises) is generated automatically. After adding content, run `node tools/extract_texts.js` and `python tools/render_audio.py` (Voicebox server on :8788) to give the new texts a Hannah voice; texts without a clip fall back to the device TTS.

## Project structure

```
deutschly/
├── index.html          # app shell (loads Telegram WebApp SDK)
├── css/style.css       # Duolingo-style theme, light + dark
├── js/
│   ├── data.js         # course content (units/lessons/words/sentences)
│   ├── core.js         # state, storage, streaks, hearts, XP, SRS, TTS
│   ├── preload.js      # lazy audio preloader: lesson clips ready before you tap 🔊
│   ├── exercises.js    # session builder + 7 exercise types + grading
│   ├── screens.js      # path, train, league, profile, settings, results
│   └── app.js          # boot, Telegram glue, cloud sync, session flow
└── bot/
    ├── bot.py          # zero-dependency Telegram bot (launcher + nudges)
    └── config.example.json
```

## Privacy

No servers of ours, no analytics, no tracking, no account. Progress lives in your browser's
localStorage and (only inside Telegram, only if you use the bot's app) your personal Telegram
Cloud Storage. Reset anytime: Profil → Einstellungen → Fortschritt zurücksetzen.

Viel Erfolg! 🦜🇩🇪