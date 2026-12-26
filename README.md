# 🦜 Deutschly — Deutsch & Español lernen (Telegram Mini App)

A Duolingo-style app for learning **German or Spanish** — same core mechanics, zero ads, zero popups, zero account.
**The app interface is in English** — German/Spanish appears only inside the lessons (words, sentences, drills).
Pick your language with the 🇩🇪/🇪🇸 switch at the top of the home screen; each course keeps its own progress.
Everything runs on your device; progress is stored locally (with optional sync via Telegram Cloud Storage).

## Features

| Duolingo | Deutschly |
|---|---|
| Course / language picker | ✅ 🇩🇪 Deutsch + 🇪🇸 Español — switch at the top, separate progress per language |
| Lesson path with units & locks | ✅ 20 units × 2 languages, 205 lessons (A1 + A2 + B1 + B2 each) — **all units open, no locks** |
| Hearts / lives (5, regen over time) | ❌ none — unlimited practice, learn as much as you want |
| XP + daily goal | ✅ configurable goal (10/20/50/100 XP) |
| Daily streak 🔥 | ✅ with best-streak tracking |
| Leagues / leaderboard | ✅ weekly XP league (opponents simulated & labeled as such) |
| Spaced repetition review | ✅ SM-2-lite scheduling per language; the 🔁 review lessons show due words, and finishing one marks its whole unit solved. Plus a 📕 **Mistake bank**: every word you get wrong (including wrong match pairings) is remembered until you answer it right again — drill exactly those from the Üben screen, most-missed first |
| Multiple exercise types | ✅ translate both ways, listen & pick, hear & type, **listen & translate whole sentences** (hear the target sentence → type the English), **speaking exercises** (say a word from its English meaning, or repeat a sentence — graded with Web Speech recognition, with a listen-and-repeat self-grade fallback when no mic is available), **cloze** (a content word is blanked out of a sentence — pick the right tile to complete it), **sentence listening MC** (hear a full target sentence → choose its English translation), **flashcard stacks** (Duolingo Flashcards style: say or type the translation — correct cards clear, wrong ones flip, reveal & speak the answer, then go to the back of the stack; pass at 3 recalled, with a 🃏 flashcard trainer on the Üben screen once you've learned words), word bank (with 2–3 extra words that don't fit — you decide which tiles belong; **drag placed tiles to reorder** instead of rebuilding), match pairs, article gender (der/die/das · el/la), intro cards |
| Forgiving grading | ✅ small typos are auto-accepted (and mentioned); **umlaut-free spellings** ("grun" for "grün") count as near hits and show the correct spelling; **spoken numbers match both ways** ("25" ≡ "fünfundzwanzig" ≡ "veinticinco" — speech recognition digits/words are normalized before grading); **translation tasks accept semantic correctness** — "Hello, how are you?" passes for "Hi! How are you?" (synonyms, contractions, word order and extra function words are fine; exact wording is NOT required); German nouns asked in type exercises expect their article — writing it without gets a hint showing the article and asks you to rewrite; a one-word miss (missing / extra / misplaced) asks you to **try again** and highlights the spot instead of marking you wrong. All task instructions, explanations & hints are in **English**; exercise content stays in the learning language |
| Autoplay audio | ✅ intro cards and listening/dictation/sentence-repeat exercises start their clip automatically — **audio is strictly target-language, never English**; 🔊 replays on demand and 🐢 plays it back **slower** (exercises whose clip would spoil the answer stay silent until you answer); every word-bank tile speaks its word the instant you tap it (all tiles are preloaded as blobs) |
| Progress that remembers where you are | ✅ the learning path always opens **centered on your next unfinished lesson** (right after the last completed one); finishing a **repetition/review lesson marks every lesson of that unit as solved** — including repetition lessons you completed before this rule existed (backfilled automatically on startup) |
| Cute sound effects | ✅ synthesized "ding-di!" (right), soft "oya~" (wrong), playful boing (almost), an ultra-soft "tik" on every tap/selection/word placement, and a **lesson-completion fanfare** — Web Audio, no files, respects the 🔊 setting |
| Native audio, no foreign accent | ✅ every word, sentence & answer clip is a pre-rendered MP3 bundled in `audio/`, so it works offline in any browser/Telegram. Device Web Speech API is only a fallback for texts not in `js/audio-map.js`. |
| Can't listen / can't speak now | ✅ a button on every listening and speaking exercise skips it without a mistake and leaves out that type for 15 minutes; starting listening practice brings listening back right away |
| Characters | ✅ six people aged 18 to 60 speak the sentences, each with their own voice, face and personality (Profile → Your characters). Story dialogues are spoken by two of them |
| Profile & stats | ✅ streak, XP, words learned (per language), accuracy, league rank |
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

## Audio pipeline (Voicebox)

All speech is pre-rendered locally with Voicebox (Qwen3-TTS 1.7B) on your GPU, target language only. Sentences are divided between six characters:

| id | 🇩🇪 | 🇪🇸 | Age | Personality |
|---|---|---|---|---|
| `lena` | Lena | Lena | 18 | curious, wants to see the world |
| `ali` | Ali | Mateo | 21 | student, football, relaxed |
| `mira` | Mira | Lucía | 28 | calm, kind; also reads all single words |
| `jonas` | Jonas | Diego | 35 | developer, planner, coffee |
| `sabine` | Sabine | Carmen | 48 | news anchor, elegant |
| `lang` | Herr Lang | Señor Lang | 60 | former teacher, storyteller |

```
deutschly/
├── audio/               # <who>-<hash>.mp3 for lines, <hash>.mp3 for single words
├── js/audio-map.js      # "lang:text" -> file name (generated)
├── js/cast.js           # names, faces, bios, intro lines
└── tools/
    ├── casting.json     # which character says which sentence
    ├── voices/          # <lang>-<who>.wav + transcript: the fixed voice of each character
    │   └── cast.json    # prompts the voices were designed with
    ├── design_voices.py # invents candidate voices from cast.json
    ├── extract_texts.js # every text the app can speak, and who says it (node)
    ├── render_audio.py  # renders missing or recast clips and checks each with Whisper
    ├── audio_audit.py   # re-checks the finished library with Whisper
    ├── _audiotest.js    # every session text has a clip by the right character
    ├── _ordertest.js    # same-sentence exercises stay apart, cards come before drills
    └── _pausetest.js    # can't listen / can't speak drops the right exercises
```

**New or changed sentences:**

1. Start Voicebox once (or run its server manually):
   `"%APPDATA%\sh.voicebox.appackends\cudaoicebox-server-cuda.exe" --host 127.0.0.1 --port 8788 --data-dir "%APPDATA%\sh.voicebox.app"`. If renders fail with "CUDA error", restart it.
2. Give each new sentence a speaker in `tools/casting.json` (match gender and age: "Estoy cansado" needs a man). To recast a line, change its id there. `node tools/_audiotest.js` lists sentences you forgot.
3. `python tools/render_audio.py` is resumable and renders only what is missing or recast. `--keys k.json --salt x` makes new takes of the listed keys.
4. `node tools/_audiotest.js`, then `python tools/bump_cache.py`, commit & push.

**New or different voice:** edit its prompt in `tools/voices/cast.json`, run `python tools/design_voices.py out_dir <id>`, listen, and copy the best take to `tools/voices/<lang>-<id>.wav` with its text in the `.txt` next to it. Delete the Voicebox profile `Deutschly <lang> <id>` and that character's clips in `audio/`, then render. Never render lines with a prompt-only "designed" profile: it invents a new speaker for every clip.

The in-app speed slider adjusts playback rate of the clips (Web Speech fallback included).

**Instant playback:** when you select a lesson, `js/preload.js` lazily fetches every clip that lesson can speak — in play order — and keeps them ready in memory, so tapping 🔊 (or any auto-play) starts immediately instead of fetching + decoding the MP3 on the spot. Clips stay cached (LRU) across lessons and practice sessions.

## How the learning model works

- **Lessons** introduce words with an audio card (audio autoplays) and use them in a sentence **immediately** — every second word, the lesson's sentences go into play (word bank → listen & translate → say it), instead of drilling all words first and saving sentences for the end. **Short sessions by design (2026-12):** ~5–7 new words and ~20 exercises per lesson (~3–4 minutes) — more, smaller lessons instead of a few long ones.
- **No lives, no locks**: every unit and lesson is open from the start and wrong answers never block you — learn as much as you want, whenever you want.
- **Spaced repetition**: every graded word is tracked (SM-2-lite: ease factor, intervals). The **Üben → Wiederholung** tab shows exactly the words that are due today; missed words come back after 20 minutes.
- **Streak**: any lesson or practice session with XP keeps the daily streak alive.
- **League**: weekly XP vs. simulated opponents (transparently labeled — it's motivation, not fake social pressure).

## Course content

Two parallel A1 + A2 + B1 + B2 courses (CEFR) covering the same topics unit by unit:
German in `js/data.js`, Spanish in `js/data-es.js`. All units are open from the start; the home path shows a **Niveau/Nivel A1 / A2 / B1 / B2** banner. The UI language follows the selected course (`js/i18n.js`).

| # | 🇩🇪 Deutsch | 🇪🇸 Español | Grammar focus |
|---|---|---|---|
| 1 | 👋 Begrüßungen | Saludos | du vs. Sie · tú vs. usted |
| 2 | 🙋 Sich vorstellen | Presentarse | heißen · llamarse, countries |
| 3 | 🍽️ Essen & Trinken | Comer y beber | der/die/das · el/la |
| 4 | 👪 Familie & Zuhause | Familia y casa | haben · tener, possessives |
| 5 | 🔢 Zahlen, Zeit & Tage | Números y tiempo | numbers & clock |
| 6 | 🚇 Unterwegs | Por la ciudad | directions, formal commands |
| 7 | ⏰ Alltag & Routine | La rutina | separable verbs · reflexive verbs |
| 8 | 🕰️ Vergangenheit | El pasado | Perfekt · pretérito |
| 9 | 👕 Kleidung & Einkaufen | Ropa y compras | accusative · adjectives & demonstratives |
| 10 | 🩺 Gesundheit | Salud y médico | modal verbs (können… · poder/querer/deber) |
| 11 | 🧳 Reisen & Planung | Viajes y planes | cases with prepositions · a/en/de |
| 12 | 🌦️ Wetter & Meinungen | Clima y opiniones | weil/dass · porque/que |
| 13 | 💼 Arbeit & Büro | Trabajo y oficina | Relativsätze · oraciones de relativo |
| 14 | 🏠 Wohnen & Umzug | Vivienda y mudanza | Wechselpräpositionen · por/para |
| 15 | 🌱 Umwelt & Natur | Medio ambiente y naturaleza | Komparativ/Superlativ · comparativos |
| 16 | 📰 Nachrichten & Medien | Noticias y medios | Passiv · pasiva con se |
| 17 | 🎓 Bildung & Lernen | Educación y estudios | Indirekte Fragen · presente de subjuntivo |
| 18 | 🎬 Kino & Kultur | Cine y cultura | Konjunktiv II · condicional simple |
| 19 | 🤖 Technik & Zukunft | Tecnología y futuro | Futur I · futuro simple |
| 20 | 🤝 Menschen & Beziehungen | Amistad y relaciones | reflexive verbs mit Präpositionen · perífrasis verbales |

~505 words (German) / ~510 words (Spanish) + example sentences per language, plus a grammar tip per unit. Lessons hold 5–7 words each (2026-12 re-chunk for shorter sessions).

### Extending the course

Edit `js/data.js` (German) or `js/data-es.js` (Spanish) — add a unit or lesson:

```js
{
  id: 'u7l1', title: 'Meine Woche',
  words: [ { de: 'Montag', art: 'der', en: 'Monday' }, ... ],
  sentences: [ { de: 'Ich arbeite am Montag.', en: 'I work on Monday.' }, ... ]
}
```

(`de` is the target-language field — in the Spanish course it holds the Spanish word; lesson ids must be globally unique, the Spanish course prefixes them with `es`.)

Units need `id, level ('A1'/'A2'/'B1'/'B2'), title, subtitle, emoji, color, grammar, lessons`. Review lessons are `{ id, title, review: true }`. The optional `level` field only drives the Niveau banner on the home path.
Everything else (navigation, SRS, exercises) is generated automatically. After adding content, run `node tools/vocab_audit.js` — every word in every sentence must be taught by that lesson (the runtime degrades such word banks to no-distractor mode, and the audit exit code tells you the backlog), then `python tools/render_audio.py` (Voicebox server on :8788) to render the new texts with the right voice per language; texts without a clip fall back to the device TTS.

## Project structure

```
deutschly/
├── index.html          # app shell (loads Telegram WebApp SDK)
├── css/style.css       # Duolingo-style theme, light + dark
├── js/
│   ├── data.js         # German course content + course registry (applyCourse)
│   ├── data-es.js      # Spanish course content (mirrors the German units)
│   ├── i18n.js         # UI strings — task instructions + explanations in English (en layer), chrome/content in de/es — t(key, params)
│   ├── core.js         # state, storage, streaks, XP, SRS, TTS (language-aware)
│   ├── cast.js         # the six characters: names, faces, who is speaking
│   ├── preload.js      # lazy audio preloader: lesson clips ready before you tap 🔊
│   ├── exercises.js    # session builder + 13 exercise types (incl. cloze, flashcards & sentence-listening MC) + grading
│   ├── screens.js      # path (+ language switch), train, league, profile, settings, results
│   └── app.js          # boot, Telegram glue, cloud sync, session flow, setLang
└── bot/
    ├── bot.py          # zero-dependency Telegram bot (launcher + nudges)
    └── config.example.json
```

## Privacy

No servers of ours, no analytics, no tracking, no account. Progress lives in your browser's
localStorage and (only inside Telegram, only if you use the bot's app) your personal Telegram
Cloud Storage. Reset anytime: Profil → Einstellungen → Fortschritt zurücksetzen.

Viel Erfolg! ¡Mucha suerte! 🦜🇩🇪🇪🇸