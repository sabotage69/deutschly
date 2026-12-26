// The six characters who voice the course (2026-12). Clip names in
// js/audio-map.js start with the id of who speaks ("lena-1f2e3d…"), so the face
// on screen always matches the voice. Clips without an id are single words,
// read by the narrator (Mira's voice, no face).
// Voices: tools/voices/cast.json. Who says what: tools/casting.json.
// Node-safe: extract_texts.js requires this file for the intro lines.
(function () {
  'use strict';

  const CAST = {
    lena: {
      age: 18, de: 'Lena', es: 'Lena',
      bio: 'Just finished school. Wants to see the whole world, preferably today.',
      intro: { de: 'Hallo, ich bin Lena! Komm, wir lernen zusammen!', es: '¡Hola, soy Lena! ¡Ven, aprendemos juntos!' }
    },
    ali: {
      age: 21, de: 'Ali', es: 'Mateo',
      bio: 'Student and football player. Always tired in the morning, never in the evening.',
      intro: { de: 'Hey, ich bin Ali. Nach dem Lernen spielen wir Fußball!', es: '¡Hola, soy Mateo! Después de estudiar jugamos al fútbol.' }
    },
    mira: {
      age: 28, de: 'Mira', es: 'Lucía',
      bio: 'Calm, kind and always travelling. Also reads every single word to you.',
      intro: { de: 'Hallo, ich bin Mira. Ich lese dir jedes Wort vor.', es: 'Hola, soy Lucía. Yo te leo cada palabra.' }
    },
    jonas: {
      age: 35, de: 'Jonas', es: 'Diego',
      bio: 'Software developer with a plan for everything. Runs on coffee.',
      intro: { de: 'Guten Tag, ich bin Jonas. Zuerst ein Kaffee, dann die Arbeit.', es: 'Buenas tardes, soy Diego. Primero un café, luego el trabajo.' }
    },
    sabine: {
      age: 48, de: 'Sabine', es: 'Carmen',
      bio: 'News anchor. Elegant, quick-witted and never late.',
      intro: { de: 'Guten Abend, ich bin Sabine. Hier sind die Nachrichten.', es: 'Buenas noches, soy Carmen. Aquí están las noticias.' }
    },
    lang: {
      age: 60, de: 'Herr Lang', es: 'Señor Lang',
      bio: 'Former teacher. Has a good story for everything, and time to tell it.',
      intro: { de: 'Guten Morgen, ich bin Herr Lang. Wir haben viel Zeit.', es: 'Buenos días, soy el señor Lang. Tenemos mucho tiempo.' }
    }
  };

  // Per face: background, skin, shirt, behind the head, in front of the head.
  const DARK = '#3c3c3c';
  const ART = {
    lena: ['#ffe3ec', '#ffd9bd', '#ff6fa3',
      '<circle cx="50" cy="13" r="10" fill="#f08a24"/><path d="M25 62V42a25 25 0 0 1 50 0v20z" fill="#f08a24"/>',
      '<path d="M28 44c2-18 14-22 22-22s20 4 22 22c-8-2-14-6-17-12-5 7-15 11-27 12z" fill="#f08a24"/>' +
      '<g fill="#e09a6c"><circle cx="38" cy="53" r="1"/><circle cx="41" cy="55" r="1"/><circle cx="59" cy="55" r="1"/><circle cx="62" cy="53" r="1"/></g>'],
    ali: ['#d9f5c4', '#c98d5e', '#58cc02', '',
      '<g fill="#2b1d16"><circle cx="31" cy="34" r="8"/><circle cx="38" cy="26" r="9"/><circle cx="50" cy="23" r="10"/><circle cx="62" cy="26" r="9"/><circle cx="69" cy="34" r="8"/></g>' +
      '<path d="M43 77v12M57 77v12" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>'],
    mira: ['#fff1c2', '#e9b48c', '#ffc800',
      '<path d="M24 80V44a26 26 0 0 1 52 0v36z" fill="#4a2c20"/>',
      '<path d="M28 47c-1-18 10-25 22-25s23 7 22 25c-4-9-9-14-14-17-8 7-20 9-30 17z" fill="#4a2c20"/>' +
      '<circle cx="28.5" cy="58" r="2.5" fill="#1cb0f6"/><circle cx="71.5" cy="58" r="2.5" fill="#1cb0f6"/>'],
    jonas: ['#d5effd', '#f3c6a0', '#2b70c9', '',
      '<path d="M29 47c0 18 8 26 21 26s21-8 21-26c-3 8-7 9-10 9-4-2-18-2-22 0-3 0-7-1-10-9z" fill="#7a4a2b"/>' +
      '<path d="M28 42c-2-16 9-22 24-21 13 0 21 7 20 21-3-6-6-9-9-10-11 2-26 0-31 3-2 2-3 4-4 7z" fill="#7a4a2b"/>' +
      '<path d="M41 75l9 9 9-9 4 4-9 11-4-5-4 5-9-11z" fill="#fff"/>'],
    sabine: ['#ffdcdc', '#f6cfb2', '#d33131',
      '<path d="M23 64V42a27 26 0 0 1 54 0v22c-5 5-10 4-12 0H35c-2 4-7 5-12 0z" fill="#8c2f39"/>',
      '<path d="M28 48c0-18 8-26 24-26 13 0 21 8 20 26-3-8-8-13-26-17-5 8-12 12-18 17z" fill="#8c2f39"/>' +
      '<path d="M46 31c-4 6-9 10-14 13 3-8 7-13 13-20z" fill="#d9d4d2"/>' +
      '<g fill="#fff"><circle cx="42" cy="77" r="2"/><circle cx="46" cy="79" r="2"/><circle cx="50" cy="80" r="2"/><circle cx="54" cy="79" r="2"/><circle cx="58" cy="77" r="2"/></g>'],
    lang: ['#e8dcf7', '#f4c9ad', '#8b5e3c',
      '<circle cx="29" cy="46" r="8" fill="#eceff1"/><circle cx="71" cy="46" r="8" fill="#eceff1"/>',
      '<g fill="none" stroke="#3c3c3c" stroke-width="2"><circle cx="41.5" cy="47" r="7"/><circle cx="58.5" cy="47" r="7"/><path d="M48.500 47h3"/></g>' +
      '<path d="M50 56c-5-3-12-1-13 5 5 1 10 0 13-2 3 2 8 3 13 2-1-6-8-8-13-5z" fill="#eceff1"/>' +
      '<path d="M50 80l-10-5v10zM50 80l10-5v10z" fill="#d33131"/>']
  };

  function face(id) {
    const [bg, skin, shirt, back, front] = ART[id];
    const lips = id === 'sabine' ? '#c2293d' : DARK;
    return '<svg class="face" viewBox="0 0 100 100" aria-hidden="true">' +
      '<circle cx="50" cy="50" r="50" fill="' + bg + '"/>' + back +
      '<path d="M16 94c1-15 16-21 34-21s33 6 34 21a50 50 0 0 1-68 0z" fill="' + shirt + '"/>' +
      '<path d="M42 62h16v12a8 6 0 0 1-16 0z" fill="' + skin + '"/>' +
      '<ellipse cx="50" cy="46" rx="21" ry="23.5" fill="' + skin + '"/>' +
      '<path d="M44 61q6 5 12 0" fill="none" stroke="' + lips + '" stroke-width="2.5" stroke-linecap="round"/>' +
      front +
      (id === 'jonas' ? '<path d="M44 61q6 5 12 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>' : '') +
      '<g fill="' + DARK + '"><circle cx="42" cy="47" r="2.7"/><circle cx="58" cy="47" r="2.7"/></g>' +
      '</svg>';
  }

  // Who speaks this text in the active course, or null (word, or no clip).
  function speaker(text) {
    const m = /\/([a-z]+)-/.exec(TTS.fileUrl(text) || '');
    return m && CAST[m[1]] ? m[1] : null;
  }

  const name = id => CAST[id][window.DATA.lang] || CAST[id].de;

  // Face + name of whoever speaks the text; empty when nobody in particular does.
  function badge(text) {
    const id = speaker(text);
    return id ? '<div class="speaker">' + face(id) + '<span>' + name(id) + '</span></div>' : '';
  }

  window.CAST = { list: CAST, face, name, badge };
})();
