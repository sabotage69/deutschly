// Deutschly conjugation engine: present-tense forms for VERB cards.
// Powers two features: the "show forms" table on verb intro-cards and the
// conj drills in lesson sessions ("er — sprechen → sprichst!").
// Design rules:
//  - Regular verbs are GENERATED from endings; irregulars come from small
//    hand-checked override tables (full paradigms or du/er-only patches).
//  - German: sibilant stems (s/ß/z/x) take du-form -t only (du heißt, tanzt);
//    t/d stems insert an -e- (du arbeitest). Verified against course usage.
//  - Separable prefixes (de), reflexive pronouns (sich / -se), trailing
//    particles/prepositions ("sich freuen auf") and two-word object verbs
//    ("Rad fahren", "ir a") are handled generically.
//  - forms() returns null for anything it is not confident about — callers
//    (drills, card tables, audio extraction) simply skip those.
// Node-safe: extract_texts.js requires this file with a window stub.
(function () {
  'use strict';

  const DE_PRON = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
  const ES_PRON = ['yo', 'tú', 'él/ella/usted', 'nosotros', 'vosotros', 'ellos/ustedes'];
  // reflexive pronoun per person index (ich, du, er, wir, ihr, sie)
  const DE_REFL = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];
  const ES_REFL = ['me', 'te', 'se', 'nos', 'os', 'se'];

  // Separable prefixes for the PRESENT tense, LONGEST FIRST (regex
  // alternation is first-match: 'zu' would eat 'zusammen…'/'zurück…').
  // NOTE: 'durch' added vs the exercises.js list (durchfallen); inseparable
  // prefixes (be-, ge-, er-, ver-, ent-, emp-, zer-, miss-) are absent.
  const DE_SEP_RE = /^(zusammen|zurück|zurueck|an|auf|ein|aus|bei|mit|nach|vor|zu|um|ab|da|weg|wieder|fest|los|hoch|durch)/;
  // Verbs that merely LOOK separable but aren't (in the course's sense).
  const INSEPARABLE_DE = ['wiederholen']; // "to repeat/revise" — ich wiederhole, nicht "hole wieder"

  // Words that LOOK like verbs but aren't (false positives of the
  // -en / -ar-er-ir heuristics), checked case-insensitively on the raw card.
  const NOT_VERBS_DE = ['guten morgen', 'syrien', 'sieben', 'morgen', 'draußen', 'draussen',
    'gegen', 'wie spät ist es?', 'zu fuß', 'zusammen', // adverb/noun lookalikes
    'regnen', 'schneien', // 3rd-person-only weather verbs (es regnet) — full tables mislead
    'vorhersagen', // prefix behavior ambiguous; skip rather than risk wrong forms
    'sich vorbereiten auf']; // reflexive+prefix+particle order collision ("bereite mich vor auf" ≠ correct)
  const NOT_VERBS_ES = ['ayer', 'gustar', 'encantar', 'importar', 'doler', 'mañana',
    'mujer', 'alquiler', // noun lookalikes (-er/-ar endings)
    'llover', 'nevar']; // 3rd-person-only weather verbs (llueve/neva)

  // ---------- German irregulars ----------
  // Full paradigm (6 forms: ich, du, er/sie/es, wir, ihr, sie/Sie) or a
  // {du, er} patch merged onto the regular generation. Strong verbs usually
  // only change in du/er — plurals stay regular.
  const IRREG_DE = {
    sein: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'],
    haben: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'],
    werden: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'],
    müssen: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'],
    können: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'],
    wollen: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'],
    dürfen: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'],
    sollen: ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'],
    mögen: ['mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen'],
    wissen: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'],
    essen: ['esse', 'isst', 'isst', 'essen', 'esst', 'essen'],
    lesen: ['lese', 'liest', 'liest', 'lesen', 'lest', 'lesen'],
    sehen: ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'],
    geben: ['gebe', 'gibst', 'gibt', 'geben', 'gebt', 'geben'],
    nehmen: ['nehme', 'nimmst', 'nimmt', 'nehmen', 'nehmt', 'nehmen'],
    helfen: ['helfe', 'hilfst', 'hilft', 'helfen', 'helft', 'helfen'],
    sprechen: ['spreche', 'sprichst', 'spricht', 'sprechen', 'sprecht', 'sprechen'],
    fahren: ['fahre', 'fährst', 'fährt', 'fahren', 'fahrt', 'fahren'],
    schlafen: ['schlafe', 'schläfst', 'schläft', 'schlafen', 'schlaft', 'schlafen'],
    laufen: ['laufe', 'läufst', 'läuft', 'laufen', 'lauft', 'laufen'],
    treffen: ['treffe', 'triffst', 'trifft', 'treffen', 'trefft', 'treffen'],
    empfehlen: ['empfehle', 'empfiehlst', 'empfiehlt', 'empfehlen', 'empfehlt', 'empfehlen'],
    vergessen: ['vergesse', 'vergisst', 'vergisst', 'vergessen', 'vergesst', 'vergessen'],
    widersprechen: ['widerspreche', 'widersprichst', 'widerspricht', 'widersprechen', 'widersprecht', 'widersprechen'],
    übernehmen: ['übernehme', 'übernimmst', 'übernimmt', 'übernehmen', 'übernehmt', 'übernehmen'],
    durchfallen: { du: 'fällst', er: 'fällt' }, // separable prefix added generically
    fallen: { du: 'fällst', er: 'fällt' },      // strong: ich falle, du fällst, er fällt
    empfangen: { du: 'empfängst', er: 'empfängt' },
    laden: { du: 'lädst', er: 'lädt' },         // strong (hochladen → "lädst hoch" via prefix split)
    lassen: ['lasse', 'lässt', 'lässt', 'lassen', 'lasst', 'lassen'],
    tun: ['tu', 'tust', 'tut', 'tun', 'tut', 'tun'],
    stehen: ['stehe', 'stehst', 'steht', 'stehen', 'steht', 'stehen'],
    bringen: ['bringe', 'bringst', 'bringt', 'bringen', 'bringt', 'bringen'],
    denken: ['denke', 'denkst', 'denkt', 'denken', 'denkt', 'denken'],
    finden: ['finde', 'findest', 'findet', 'finden', 'findet', 'finden']
  };

  // ---------- Spanish irregulars (full present indicative) ----------
  const IRREG_ES = {
    ser: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
    estar: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
    ir: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
    'ir a': ['voy a', 'vas a', 'va a', 'vamos a', 'vais a', 'van a'],
    tener: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
    hacer: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'],
    poder: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'],
    querer: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
    decir: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
    traer: ['traigo', 'traes', 'trae', 'traemos', 'traéis', 'traen'],
    venir: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
    salir: ['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'],
    poner: ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'],
    ver: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
    dar: ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
    saber: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'],
    conocer: ['conozco', 'conoces', 'conoce', 'conocemos', 'conocéis', 'conocen'],
    parecer: ['parezco', 'pareces', 'parece', 'parecemos', 'parecéis', 'parecen'],
    proteger: ['protejo', 'proteges', 'protege', 'protegemos', 'protegéis', 'protegen'],
    fotografiar: ['fotografío', 'fotografías', 'fotografía', 'fotografiamos', 'fotografiáis', 'fotografían'],
    aprobar: ['apruebo', 'apruebas', 'aprueba', 'aprobamos', 'aprobáis', 'aprueban'],
    oír: ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'],
    seguir: ['sigo', 'sigues', 'sigue', 'seguimos', 'seguís', 'siguen'],
    jugar: ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'],
    ayudar: ['ayudo', 'ayudas', 'ayuda', 'ayudamos', 'ayudáis', 'ayudan'],
    intentar: ['intento', 'intentas', 'intenta', 'intentamos', 'intentáis', 'intentan'],
    pedir: ['pido', 'pides', 'pide', 'pedimos', 'pedís', 'piden'],
    servir: ['sirvo', 'sirves', 'sirve', 'servimos', 'servís', 'sirven'],
    vestir: ['visto', 'vistes', 'viste', 'vestimos', 'vestís', 'visten'],
    encontrar: ['encuentro', 'encuentras', 'encuentra', 'encontramos', 'encontráis', 'encuentran'],
    probar: ['pruebo', 'pruebas', 'prueba', 'probamos', 'probáis', 'prueban'],
    herir: ['hiero', 'hieres', 'hiere', 'herimos', 'herís', 'hieren'],
    dormir: ['duermo', 'duermes', 'duerme', 'dormimos', 'dormís', 'duermen'],
    morir: ['muero', 'mueres', 'muere', 'morimos', 'morís', 'mueren'],
    empezar: ['empiezo', 'empiezas', 'empieza', 'empezamos', 'empezáis', 'empiezan'],
    cerrar: ['cierro', 'cierras', 'cierra', 'cerramos', 'cerráis', 'cierran'],
    perder: ['pierdo', 'pierdes', 'pierde', 'perdemos', 'perdéis', 'pierden'],
    pensar: ['pienso', 'piensas', 'piensa', 'pensamos', 'pensáis', 'piensan'],
    entender: ['entiendo', 'entiendes', 'entiende', 'entendemos', 'entendéis', 'entienden'],
    preferir: ['prefiero', 'prefieres', 'prefiere', 'preferimos', 'preferís', 'prefieren'],
    repetir: ['repito', 'repites', 'repite', 'repetimos', 'repetís', 'repiten'],
    mencionar: ['menciono', 'mencionas', 'menciona', 'mencionamos', 'mencionáis', 'mencionan'],
    sentir: ['siento', 'sientes', 'siente', 'sentimos', 'sentís', 'sienten'],
    conseguir: ['consigo', 'consigues', 'consigue', 'conseguimos', 'conseguís', 'consiguen'],
    corregir: ['corrijo', 'corriges', 'corrige', 'corregimos', 'corregís', 'corrigen'],
    dirigir: ['dirijo', 'diriges', 'dirige', 'dirigimos', 'dirigís', 'dirigen'],
    predecir: ['predigo', 'predices', 'predice', 'predecimos', 'predecís', 'predicen'],
    contradecir: ['contradigo', 'contradices', 'contradice', 'contradecimos', 'contradecís', 'contradicen'],
    crecer: ['crezco', 'creces', 'crece', 'crecemos', 'crecéis', 'crecen'],
    producir: ['produzco', 'produces', 'produce', 'producimos', 'producís', 'producen'],
    recomendar: ['recomiendo', 'recomiendas', 'recomienda', 'recomendamos', 'recomendáis', 'recomiendan'],
    actuar: ['actúo', 'actúas', 'actúa', 'actuamos', 'actuáis', 'actúan'],
    confiar: ['confío', 'confías', 'confía', 'confiamos', 'confiáis', 'confían']
  };

  // ---------- German generation ----------
  function deRegBase(stem) {
    // endings for a regular verb stem: ich -e, du (see below), er -t,
    // wir -en, ihr -t, sie -en. t/d stems ALSO take an -e- in er/ihr
    // (arbeiten → er arbeitet, chatten → er chattet).
    const last = stem.slice(-1);
    const strong = 'td'.indexOf(last) >= 0;
    let du;
    if (strong) du = stem + 'est';               // arbeiten → arbeitest
    else if ('sßszx'.indexOf(last) >= 0) du = stem + 't'; // heißen → heißt, tanzen → tanzt
    else du = stem + 'st';                       // lernen → lernst
    const er = strong ? stem + 'et' : stem + 't';
    return [stem + 'e', du, er, stem + 'en', er, stem + 'en'];
  }

  function deCoreForms(base) {
    // base: bare infinitive without prefix/reflexive/phrase context
    const key = base.toLowerCase();
    if (IRREG_DE[key]) {
      const e = IRREG_DE[key];
      if (Array.isArray(e)) return e.slice();
      const stem = /en$/.test(base) && base.length > 3 ? base.slice(0, -2) : base;
      const reg = deRegBase(stem);
      return [reg[0], e.du || reg[1], e.er || reg[2], reg[3], reg[4], reg[5]];
    }
    if (!/en$/.test(base)) return null; // only -en infinitives (sein/tun covered above)
    const stem = base.slice(0, -2);
    if (stem.length < 2) return null;
    return deRegBase(stem);
  }

  // ---------- Spanish generation ----------
  function esCoreForms(base) {
    const key = base.toLowerCase();
    if (IRREG_ES[key]) return IRREG_ES[key].slice();
    let end = null;
    if (/ar$/.test(key)) end = ['o', 'as', 'a', 'amos', 'áis', 'an'];
    else if (/er$/.test(key)) end = ['o', 'es', 'e', 'emos', 'éis', 'en'];
    else if (/ir$/.test(key)) end = ['o', 'es', 'e', 'imos', 'ís', 'en'];
    if (!end) return null;
    const stem = base.slice(0, -2);
    if (stem.length < 2) return null;
    return end.map(suf => stem + suf);
  }

  // ---------- public API ----------
  const CONJ = {
    DE_PRON, ES_PRON,

    isVerb(lang, de) {
      return !!this.forms(lang, de);
    },

    // Returns { rows: [{p, f} x6], simple: bool } or null.
    // `simple` = no prefix/reflexive/phrase machinery — drills prefer those.
    forms(lang, de) {
      if (!de || typeof de !== 'string') return null;
      const raw = String(de).trim();
      const low = raw.toLowerCase();
      if (lang === 'es') return this._es(raw, low);
      return this._de(raw, low);
    },

    _de(raw, low) {
      if (NOT_VERBS_DE.indexOf(low) >= 0) return null;
      let toks = raw.split(/\s+/);
      let refl = false, tail = '', objTail = '', prefix = '';

      // "sich freuen auf" → reflexive verb (+ optional trailing particle)
      if (/^sich\b/i.test(toks[0])) { refl = true; toks = toks.slice(1); }
      if (refl && toks.length >= 2 && !/en$/i.test(toks[toks.length - 1]) &&
          toks[toks.length - 1].length <= 6) {
        tail = toks.pop();
      }
      // two-word object verbs: "Rad fahren" — the verb is the final -en token,
      // everything before it is the object. Guard: the first token must not
      // itself end in -en (that would be two verbs / a phrase we can't parse).
      if (!refl && toks.length >= 2 && /en$/i.test(toks[toks.length - 1]) &&
          !/en$/i.test(toks[0])) {
        objTail = toks.slice(0, -1).join(' ');
        toks = [toks[toks.length - 1]];
      }

      let base = toks.join(' ');
      // "wiederholen" (to repeat) is inseparable in the course's sense —
      // never split it into "hole wieder".
      if (INSEPARABLE_DE.indexOf(base.toLowerCase()) < 0) {
        const m = base.match(DE_SEP_RE);
        if (m && base.length > m[1].length + 2) {
          prefix = m[1];
          base = base.slice(m[1].length);
        }
      }
      const core = deCoreForms(base);
      if (!core) return null;

      const rows = [];
      for (let i = 0; i < 6; i++) {
        let f = core[i];
        if (refl) f += ' ' + DE_REFL[i];
        if (prefix) f += ' ' + prefix;
        if (tail) f += ' ' + tail;
        if (objTail) f += ' ' + objTail;
        rows.push({ p: DE_PRON[i], f });
      }
      return { rows, simple: !refl && !prefix && !tail && !objTail };
    },

    _es(raw, low) {
      if (NOT_VERBS_ES.indexOf(low) >= 0) return null;
      // "ir a" periphrastic card
      if (/^ir\s+a$/i.test(raw)) {
        return { rows: IRREG_ES['ir a'].map((x, i) => ({ p: ES_PRON[i], f: x })), simple: true };
      }
      let refl = false, tail = '';
      // reflexive infinitives: levantarse, ducharse, vestirse, interesarse por
      let base = raw;
      const rm = raw.match(/^(\S+?)se(?:\s+(por|con|de|a))?$/i);
      if (rm && /(ar|er|ir)$/i.test(rm[1])) { refl = true; base = rm[1]; tail = rm[2] || ''; }
      // anything still multi-token ("panel solar") is not a conjugatable verb
      if (/\s/.test(base)) return null;

      const core = esCoreForms(base);
      if (!core) return null;
      const rows = [];
      for (let i = 0; i < 6; i++) {
        let f = core[i];
        if (refl) f = ES_REFL[i] + ' ' + f;
        if (tail) f += ' ' + tail;
        rows.push({ p: ES_PRON[i], f });
      }
      return { rows, simple: !refl && !tail };
    },

    // All conjugatable verb cards of a course — used by the audio extractor
    // and by session builders. Returns [{word, forms}]. Noun cards (with an
    // article) are never verbs — skipped here; callers outside this helper
    // must apply the same !w.art rule.
    courseVerbs(lang, units) {
      const out = [];
      for (const u of (units || [])) {
        for (const l of (u.lessons || [])) {
          for (const w of (l.words || [])) {
            if (w.art) continue; // nouns carry the article — never conjugate
            const f = this.forms(lang, w.de);
            if (f) out.push({ word: w, forms: f });
          }
        }
      }
      return out;
    }
  };

  window.CONJ = CONJ;
})();