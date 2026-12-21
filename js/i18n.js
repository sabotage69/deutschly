// Deutschly UI strings — German (default) + Spanish, plus an English layer.
// t(key, params) resolves against the ACTIVE course language (window.DATA.lang),
// then I18N.en, then de. TASK INSTRUCTIONS are always English (2026-12 user
// decision): prompts/subs/placeholders telling the learner what to do ("Write
// in German", "Translate and write in English", …) live ONLY in `en`, as do
// all mistake/rule explanations and hints. The de/es dicts keep chrome (tabs,
// buttons, sheets) plus target-language content like qGender drills. New
// instruction/explanation strings go in `en` ONLY; {lang} params are filled
// from DATA.uiNameEn. Values may be strings ({param} placeholders) or arrays
// (e.g. PRAISE).
(function () {
  'use strict';

  window.I18N = {
    // English explanation layer — mistake/rule feedback, always English.
    en: {
      FIX: ['The correct answer is:', 'Almost! The answer is:', 'The solution:'],
      fbTypo: 'Typo spotted: \u201E{u}\u201C \u2192 \u201E{a}\u201C — still counts as correct ✓',
      fbSpelling: 'Near hit! The correct spelling is \u201E{a}\u201C (umlauts/accents) — counted as correct ✓',
      fbRetryFixed: 'You corrected it yourself after the hint — well done! 💪',
      fbSelfGrade: 'Self-graded — saying it out loud still counts as practice! 💪',
      fbHeard: 'What you said: \u201E{u}\u201C',
      hintMissing: 'Almost! ➕ A word is missing — type \u201E{w}\u201C at the marked spot.',
      hintExtra: 'Almost! ➖ \u201E{w}\u201C doesn\u2019t belong here — delete it.',
      hintMove: 'Almost! ✋ \u201E{want}\u201C goes here — swap it with \u201E{got}\u201C.',
      hintArticle: 'Don\u2019t forget the article! Write: \u201E{a}\u201C — try again with the correct article.',
      hintWrongArt: 'Not that article! The correct form is \u201E{a}\u201C — write it again.',
      bankAllWords: 'Place all the words of the sentence first. 🧩',
      bankHintMove: 'Almost! ✋ Wrong order: \u201E{want}\u201C belongs at the marked spot. Drag the tiles to reorder them, or tap \u201E{got}\u201C and every word after it, then place them again.',
      bankHintMissingEnd: 'Almost! ➕ \u201E{w}\u201C is still missing — just tap it in the word bank.',
      bankHintMissing: 'Almost! ➕ \u201E{w}\u201C is missing. Tap the marked word and every word after it, then rebuild the sentence with \u201E{w}\u201C.',
      bankHintExtra: 'Almost! ➖ \u201E{w}\u201C doesn\u2019t belong in the sentence — tap it to remove it.',
      speakNoMic: 'No microphone available (or nothing was heard). No problem — listen, repeat it out loud, then mark yourself:',
      // Task instructions are ALWAYS English (user decision 2026-12): what the
      // learner must do reads "Write in German", "Translate and write in
      // English", etc. — regardless of the course language. {lang} = the
      // target language's English name (DATA.uiNameEn). Only target-language
      // CONTENT (the word/sentence being exercised, qGender drills) stays in
      // the course language.
      subChoiceEnDe: 'Choose the {lang} translation',
      subWhatMeans: 'What does it mean?',
      qWhatYouHear: 'What do you hear?',
      listenSub: 'Listen and choose',
      listenPickMeaning: 'Listen and choose the meaning',
      qWriteWhatYouHear: 'Write what you hear',
      subWriteInLang: 'Write in {lang}',
      phWrite: 'Type in {lang}\u2026',
      qListenTranslate: 'Listen and translate',
      subTranslateEn: 'Translate and write in English',
      phTranslate: 'Write in English\u2026',
      qSpeak: 'Repeat!',
      speakSubWord: 'Say the word in {lang}',
      speakRepeatSub: 'Listen and repeat the sentence',
      micTap: '\uD83C\uDFA4 Tap to speak',
      micListening: 'Listening\u2026',
      micNoCatch: 'Nothing heard \u2014 tap \uD83C\uDFA4 and try again.',
      btnSelfGrade: 'I said it out loud \u2713',
      qMatch: 'Match the words',
      matchSub: 'Tap {lang} first, then English',
      bankSub: 'Build the sentence \u2014 some words don\u2019t fit!',
      btnCheck: 'Check',
      cardUnderstood: 'Got it',
      fbSemantic: 'Close in meaning \u2014 counts as correct \u2713 The usual translation is \u201E{a}\u201C',
      // New exercise types (2026-12): cloze, sentence-listening MC and
      // Flashcards stacks — Duolingo-style. Instructions stay English-only.
      qCloze: 'Complete the sentence',
      subCloze: 'Choose the missing word',
      qListenSent: 'Listen and choose the translation',
      flashTitle: 'Flashcards',
      flashSub: 'Say it in {lang} \u2014 or type it if you can\u2019t speak out loud',
      flashSay: '\uD83C\uDFA4 Tap to speak, or type the translation',
      flashTypeOnly: 'Type the translation',
      flashMissed: 'Not quite \u2014 the card comes back around. Listen and try it again!',
      flashSummary: '{n} of {m} cards recalled \u2014 nice work! \uD83D\uDCAA'
    },

    de: {
      // tabs & home
      tabLearn: 'Lernen', tabTrain: 'Üben', tabLeague: 'Liga', tabProfile: 'Profil',
      startBub: 'START',
      footNote: 'Keine Ads. Keine Popups. Kein Konto. Nur Deutsch. 🎉',
      lvlA1Name: 'Niveau A1', lvlA1Desc: 'Anfänger · Die Grundlagen',
      lvlA2Name: 'Niveau A2', lvlA2Desc: 'Fortgeschritten Anfänger · Perfekt, Modalverben, Nebensätze',
      lvlB1Name: 'Niveau B1', lvlB1Desc: 'Mittelstufe · Relativsätze, Passiv, Komparativ, indirekte Fragen, Konjunktiv II',
      lvlB2Name: 'Niveau B2', lvlB2Desc: 'Fortgeschritten · Futur I, reflexive Verben mit Präpositionen',
      langSwitched: 'Kurs: Deutsch 🇩🇪',

      // lesson sheet
      sheetReview: '· wiederhole Gelerntes',
      sheetNewWords: '{n} neue Wörter',
      btnLetsGo: 'Los geht\u2019s', btnLater: 'Später',

      // train
      trainLead: 'Unbegrenztes Training — übe so viel und so oft du willst.',
      trainDueTitle: 'Wiederholung',
      trainDueCount: '{n} Wörter sind fällig', trainDueNone: 'Nichts fällig — stark!',
      trainListenTitle: 'Hören & verstehen',
      trainListenSub1: 'Training für deine Ohren', trainListenSub2: 'Lerne erst ein paar Wörter',
      trainAllTitle: 'Alles gemischt',
      trainAllSub: '{a} von {b} Wörtern gemeistert',
      trainFlashTitle: 'Karteikarten',
      trainFlashSub: 'Aktives Erinnern: sag oder schreibe die Übersetzung',
      btnStart: 'Start',

      // league / profile / settings
      leagueLead: 'Wöchentliche XP. Die oberen 3 steigen auf. (Gegner sind simuliert — lern einfach fleißig weiter!)',
      leagueMe: '(du)',
      phYourName: 'Dein Name', btnSettings: '⚙️ Einstellungen', settingsTitle: 'Einstellungen', toastSaved: 'Gespeichert ✓',
      tileStreak: 'Tage-Serie', tileBest: 'Beste Serie', tileXp: 'XP gesamt',
      tileWords: 'Wörter gelernt', tileAcc: 'Genauigkeit', tileRank: 'Liga-Platz',
      setSound: '🔊 Ton & Sprache', setSoundSub: 'Deutsche Aussprache (TTS)',
      setRate: 'Sprechgeschwindigkeit',
      setHaptics: '📳 Haptik', setHapticsSub: 'Vibration bei Antworten (in Telegram)',
      setGoal: '🎯 Tägliches XP-Ziel',
      setReset: '🔄 Fortschritt zurücksetzen', setResetSub: 'Löscht XP, Serie und alle Wörter',
      btnReset: 'Zurücksetzen', resetConfirm: 'Wirklich? Tippe nochmal', toastReset: 'Alles zurückgesetzt.',
      aboutText: 'Eine Duolingo-artige App für Deutsch — ohne Ads, ohne Popups, ohne Konto. Deine Daten bleiben auf diesem Gerät (optional synchronisiert mit Telegram Cloud Storage).',
      testSound: 'Hallo!', testRate: 'Das ist eine Testgeschwindigkeit.',

      // results & app flow
      resLesson: 'Lektion geschafft!', resPractice: 'Training geschafft!',
      statAcc: 'Genauigkeit', statTime: 'Zeit', statStreak: 'Serie', btnContinue: 'Weiter',
      toastCloudLoaded: 'Fortschritt von einem anderen Gerät geladen ✓',
      toastStreak: '🔥 {n} Tage-Serie!',
      lessonEmpty: 'Diese Lektion ist leer.',
      nothingToPractice: 'Momentan nichts zu üben — mach zuerst eine Lektion!',
      quitTitle: 'Wirklich beenden?',
      quitSub: 'Dein Fortschritt in dieser Übung geht verloren.',
      quitYes: 'Beenden', quitNo: 'Weiter üben',

      // exercises — task instructions live in I18N.en (always English);
      // only target-language content/drill prompts remain here
      PRAISE: ['Sehr gut! 🎉', 'Richtig! 👍', 'Exzellent! ✨', 'Genau! 🎯', 'Starke Arbeit! 💪', 'Perfekt! 🌟'],
      qGender: 'der, die oder das …?',
      labelReview: 'Wiederholung',
      practiceDueLabel: 'Wiederholung ({n} fällig)',
      practiceListenLabel: 'Hören & verstehen',
      practiceMixedLabel: 'Alles gemischt'
    },

    es: {
      tabLearn: 'Aprender', tabTrain: 'Practicar', tabLeague: 'Liga', tabProfile: 'Perfil',
      startBub: 'EMPEZAR',
      footNote: 'Sin anuncios. Sin popups. Sin cuenta. Solo español. 🎉',
      lvlA1Name: 'Nivel A1', lvlA1Desc: 'Principiante · Lo básico',
      lvlA2Name: 'Nivel A2', lvlA2Desc: 'Principiante avanzado · Pretérito, modales, subordinales',
      lvlB1Name: 'Nivel B1', lvlB1Desc: 'Intermedio · Relativas, pasiva con se, comparativos, subjuntivo, condicional',
      lvlB2Name: 'Nivel B2', lvlB2Desc: 'Avanzado · futuro simple, perífrasis verbales',
      langSwitched: 'Curso: Español 🇪🇸',

      sheetReview: '· repasa lo aprendido',
      sheetNewWords: '{n} palabras nuevas',
      btnLetsGo: '¡Vamos!', btnLater: 'Más tarde',

      trainLead: 'Entrenamiento ilimitado — practica tanto y tan a menudo como quieras.',
      trainDueTitle: 'Repaso',
      trainDueCount: '{n} palabras pendientes', trainDueNone: 'Nada pendiente — ¡genial!',
      trainListenTitle: 'Escuchar y entender',
      trainListenSub1: 'Entrenamiento para tu oído', trainListenSub2: 'Primero aprende algunas palabras',
      trainAllTitle: 'Todo mezclado',
      trainAllSub: '{a} de {b} palabras dominadas',
      trainFlashTitle: 'Fichas',
      trainFlashSub: 'Recuerdo activo: di o escribe la traducción',
      btnStart: 'Start',

      leagueLead: 'XP semanal. Los 3 primeros suben. (Los rivales son simulados — ¡sigue practicando!)',
      leagueMe: '(tú)',
      phYourName: 'Tu nombre', btnSettings: '⚙️ Ajustes', settingsTitle: 'Ajustes', toastSaved: 'Guardado ✓',
      tileStreak: 'Racha de días', tileBest: 'Mejor racha', tileXp: 'XP total',
      tileWords: 'Palabras aprendidas', tileAcc: 'Precisión', tileRank: 'Puesto en liga',
      setSound: '🔊 Sonido e idioma', setSoundSub: 'Pronunciación en español (TTS)',
      setRate: 'Velocidad de voz',
      setHaptics: '📳 Vibración', setHapticsSub: 'Vibración al responder (en Telegram)',
      setGoal: '🎯 Objetivo diario de XP',
      setReset: '🔄 Reiniciar progreso', setResetSub: 'Borra XP, racha y todas las palabras',
      btnReset: 'Reiniciar', resetConfirm: '¿De verdad? Toca otra vez', toastReset: 'Todo reiniciado.',
      aboutText: 'Una app estilo Duolingo para español — sin anuncios, sin popups, sin cuenta. Tus datos se quedan en este dispositivo (opcionalmente sincronizados con Telegram Cloud Storage).',
      testSound: '¡Hola!', testRate: 'Esta es una prueba de velocidad.',

      resLesson: '¡Lección completada!', resPractice: '¡Entrenamiento completado!',
      statAcc: 'Precisión', statTime: 'Tiempo', statStreak: 'Racha', btnContinue: 'Seguir',
      toastCloudLoaded: 'Progreso cargado desde otro dispositivo ✓',
      toastStreak: '🔥 ¡Racha de {n} días!',
      lessonEmpty: 'Esta lección está vacía.',
      nothingToPractice: 'Por ahora no hay nada que practicar — ¡haz primero una lección!',
      quitTitle: '¿Seguro que quieres salir?',
      quitSub: 'Perderás el progreso de este ejercicio.',
      quitYes: 'Salir', quitNo: 'Seguir practicando',

      // exercises — task instructions live in I18N.en (always English);
      // only target-language content/drill prompts remain here
      PRAISE: ['¡Muy bien! 🎉', '¡Correcto! 👍', '¡Excelente! ✨', '¡Exacto! 🎯', '¡Gran trabajo! 💪', '¡Perfecto! 🌟'],
      qGender: '¿el o la …?',
      labelReview: 'Repaso',
      practiceDueLabel: 'Repaso ({n} pendientes)',
      practiceListenLabel: 'Escuchar y entender',
      practiceMixedLabel: 'Todo mezclado'
    }
  };

  window.t = function (key, params) {
    const lang = (window.DATA && window.DATA.lang) ||
                 (window.ST && ST.state && ST.state.lang) || 'de';
    let v = (window.I18N[lang] && window.I18N[lang][key]);
    if (v == null) v = window.I18N.en[key];   // explanations & meta stay English
    if (v == null) v = window.I18N.de[key];
    if (v == null) return key;
    if (params && typeof v === 'string') {
      v = v.replace(/\{(\w+)\}/g, (m, k) => (k in params ? params[k] : m));
    }
    return v;
  };
})();
