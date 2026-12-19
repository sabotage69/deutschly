// Deutschly UI strings — German (default) + Spanish. t(key, params) resolves
// against the ACTIVE course language (window.DATA.lang), falling back to de.
// Values may be strings (with {param} placeholders) or arrays (e.g. PRAISE).
(function () {
  'use strict';

  window.I18N = {
    de: {
      // tabs & home
      tabLearn: 'Lernen', tabTrain: 'Üben', tabLeague: 'Liga', tabProfile: 'Profil',
      startBub: 'START',
      footNote: 'Keine Ads. Keine Popups. Kein Konto. Nur Deutsch. 🎉',
      lvlA1Name: 'Niveau A1', lvlA1Desc: 'Anfänger · Die Grundlagen',
      lvlA2Name: 'Niveau A2', lvlA2Desc: 'Fortgeschritten Anfänger · Perfekt, Modalverben, Nebensätze',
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

      // exercises
      PRAISE: ['Sehr gut! 🎉', 'Richtig! 👍', 'Exzellent! ✨', 'Genau! 🎯', 'Starke Arbeit! 💪', 'Perfekt! 🌟'],
      FIX: ['Richtig ist:', 'Fast! Richtig ist:', 'Die Lösung:'],
      subChoiceEnDe: 'Wähle die deutsche Übersetzung',
      subWhatMeans: 'Was bedeutet das?',
      qWhatYouHear: 'Was hörst du?', listenSub: 'Hör zu und wähle',
      listenPickMeaning: 'Hör zu und wähle die Bedeutung',
      qWriteWhatYouHear: 'Schreib, was du hörst',
      subWriteInLang: 'Schreib auf Deutsch', phWrite: 'Tippe auf Deutsch…',
      qGender: 'der, die oder das …?',
      qMatch: 'Paire die Wörter', matchSub: 'Tippe erst Deutsch, dann Englisch',
      bankSub: 'Setze den Satz — passen nicht alle Wörter!', btnCheck: 'Prüfen', cardUnderstood: 'Verstanden',
      bankAllWords: 'Setze erst alle Wörter des Satzes ein. 🧩',
      fbTypo: 'Tippfehler erkannt: „{u}\u201C → „{a}\u201C — zählt als richtig ✓',
      fbRetryFixed: 'Du hast es nach dem Hinweis selbst korrigiert — stark! 💪',
      hintMissing: 'Fast! ➕ Ein Wort fehlt — tippe „{w}\u201C an der markierten Stelle ein.',
      hintExtra: 'Fast! ➖ „{w}\u201C gehört nicht hier — lösche es.',
      hintMove: 'Fast! ✋ „{want}\u201C muss hierhin — tausche es mit „{got}\u201C.',
      bankHintMove: 'Fast! ✋ Falsche Reihenfolge: „{want}\u201C gehört an die markierte Stelle. Tippe „{got}\u201C und alle Wörter danach an und lege sie neu an.',
      bankHintMissingEnd: 'Fast! ➕ „{w}\u201C fehlt noch — tippe es einfach in der Wortbank an.',
      bankHintMissing: 'Fast! ➕ „{w}\u201C fehlt. Tippe das markierte Wort und alle danach an, dann baue den Satz mit „{w}\u201C neu auf.',
      bankHintExtra: 'Fast! ➖ „{w}\u201C gehört nicht in den Satz — tippe es an, um es zu entfernen.',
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

      PRAISE: ['¡Muy bien! 🎉', '¡Correcto! 👍', '¡Excelente! ✨', '¡Exacto! 🎯', '¡Gran trabajo! 💪', '¡Perfecto! 🌟'],
      FIX: ['La respuesta es:', '¡Casi! La respuesta es:', 'La solución:'],
      subChoiceEnDe: 'Elige la traducción al español',
      subWhatMeans: '¿Qué significa?',
      qWhatYouHear: '¿Qué escuchas?', listenSub: 'Escucha y elige',
      listenPickMeaning: 'Escucha y elige el significado',
      qWriteWhatYouHear: 'Escribe lo que escuchas',
      subWriteInLang: 'Escribe en español', phWrite: 'Escribe en español…',
      qGender: '¿el o la …?',
      qMatch: 'Une las palabras', matchSub: 'Toca primero español, luego inglés',
      bankSub: 'Forma la frase — ¡algunas palabras no encajan!', btnCheck: 'Comprobar', cardUnderstood: 'Entendido',
      bankAllWords: 'Usa primero todas las palabras de la frase. 🧩',
      fbTypo: 'Error tipográfico: «{u}» → «{a}» — cuenta como correcto ✓',
      fbRetryFixed: 'Lo corregiste tú tras la pista — ¡genial! 💪',
      hintMissing: '¡Casi! ➕ Falta una palabra — toca «{w}» en el lugar marcado.',
      hintExtra: '¡Casi! ➖ «{w}» no va aquí — bórralo.',
      hintMove: '¡Casi! ✋ «{want}» va aquí — Intercámbialo con «{got}».',
      bankHintMove: '¡Casi! ✋ Orden incorrecto: «{want}» va en el lugar marcado. Toca «{got}» y todas las palabras siguientes, y vuelve a colocarlas.',
      bankHintMissingEnd: '¡Casi! ➕ Falta «{w}» — tócalo en el banco de palabras.',
      bankHintMissing: '¡Casi! ➕ Falta «{w}». Toca la palabra marcada y todas las siguientes, y vuelve a formar la frase con «{w}».',
      bankHintExtra: '¡Casi! ➖ «{w}» no va en la frase — tócala para quitarla.',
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
    if (v == null) v = window.I18N.de[key];
    if (v == null) return key;
    if (params && typeof v === 'string') {
      v = v.replace(/\{(\w+)\}/g, (m, k) => (k in params ? params[k] : m));
    }
    return v;
  };
})();
