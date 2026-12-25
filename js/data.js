// Deutschly course content — A1, A2 & B1 German, 16 units (B1 units continue the chain).
// Word: {de, en, art?}  — NOTE: `de` is the TARGET-language field (historical name);
// in the Spanish course (js/data-es.js) it holds the Spanish word. art = article.
// Sentence: {de, en}
window.COURSES = window.COURSES || {};
window.COURSES.de = {
  lang: 'de',
  uiName: 'Deutsch',
  uiNameEn: 'German',        // English name used in task instructions ("Write in German")
  srsPrefix: '',            // German SRS keys are stored unprefixed (legacy data)
  speechLang: 'de-DE',      // Web Speech fallback locale
  articles: ['der', 'die', 'das'],
  artEmoji: { der: '👦', die: '👧', das: '🧒' },
  chars: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'],  // on-screen keyboard for type exercises
  units: [
    {
      id: 'u1', level: 'A1', title: 'Begrüßungen', subtitle: 'Greetings', emoji: '👋', color: '#1cb0f6',
      grammar: {
        title: 'Du oder Sie?',
        text: 'Use "du" with friends, family and young people. Use "Sie" (always capitalized) with strangers, in shops and in formal situations. When in doubt, "Sie" is the safe choice.'
      },
      lessons: [
        {
          id: 'u1l1', title: 'Hallo!',
          words: [
            { de: 'hallo', en: 'hello' },
            { de: 'tschüss', en: 'bye' },
            { de: 'danke', en: 'thank you' },
            { de: 'bitte', en: 'please' },
            { de: 'ja', en: 'yes' },
            { de: 'nein', en: 'no' }
          ],
          sentences: [
            { de: 'Ja, das ist gut.', en: 'Yes, that is good.' }
          ]
        },
        {
          id: 'u1l2', title: 'Hallo! II',
          words: [
            { de: 'gut', en: 'good' },
            { de: 'bis bald', en: 'see you soon' },
            { de: 'wie', en: 'how' },
            { de: 'dir', en: 'to you' },
            { de: 'es', en: 'it' },
            { de: 'gehen', en: 'to go' }
          ],
          sentences: [
            { de: 'Wie geht es dir?', en: 'How are you?' },
            { de: 'Mir geht es gut, danke.', en: 'I am fine, thanks.' },
            { de: 'Und dir?', en: 'And you?' },
            { de: 'Danke, bis bald!', en: 'Thanks, see you soon!' },
            { de: 'Hallo! Wie geht es dir?', en: 'Hi! How are you?' }
          ]
        },
        {
          id: 'u1l3', title: 'Wie geht\'s?',
          words: [
            { de: 'sehr', en: 'very' },
            { de: 'schlecht', en: 'bad' },
            { de: 'auch', en: 'also, too' },
            { de: 'mir', en: 'to me' },
            { de: 'Guten Morgen', en: 'good morning' },
            { de: 'Gute Nacht', en: 'good night' }
          ],
          sentences: [
            { de: 'Es geht auch.', en: 'It\'s okay too.' },
            { de: 'Es tut mir leid.', en: 'I am sorry.' }
          ]
        },
        {
          id: 'u1l4', title: 'Guten Morgen!',
          words: [
            { de: 'Entschuldigung', art: 'die', en: 'excuse me; sorry' },
            { de: 'es tut mir leid', en: 'I am sorry' },
            { de: 'kein Problem', en: 'no problem' },
            { de: 'bitte schön', en: 'you\'re welcome' },
            { de: 'gern', en: 'gladly, with pleasure' }
          ],
          sentences: [
            { de: 'Kein Problem!', en: 'No problem!' },
            { de: 'Guten Morgen!', en: 'Good morning!' },
            { de: 'Entschuldigung, wie geht es Ihnen?', en: 'Excuse me, how are you?' }
          ]
        },
        { id: 'u1l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u2', level: 'A1', title: 'Sich vorstellen', subtitle: 'Introductions', emoji: '🙋', color: '#ce82ff',
      grammar: {
        title: 'heißen & Länder',
        text: '"heißen" (to be called): ich heiße, du heißt, er/sie heißt. Countries: "aus Deutschland" (no article), but feminine countries take "aus der": aus der Schweiz, aus der Türkei.'
      },
      lessons: [
        {
          id: 'u2l1', title: 'Mein Name',
          words: [
            { de: 'ich', en: 'I' },
            { de: 'heißen', en: 'to be called' },
            { de: 'Name', art: 'der', en: 'name' },
            { de: 'kommen', en: 'to come' },
            { de: 'wohnen', en: 'to live' },
            { de: 'aus', en: 'from' }
          ],
          sentences: [
            { de: 'Ich heiße Lena.', en: 'My name is Lena.' },
            { de: 'Woher kommst du?', en: 'Where are you from?' }
          ]
        },
        {
          id: 'u2l2', title: 'Mein Name II',
          words: [
            { de: 'Deutschland', en: 'Germany' },
            { de: 'woher', en: 'where from' },
            { de: 'Österreich', en: 'Austria' },
            { de: 'Schweiz', art: 'die', en: 'Switzerland' },
            { de: 'Türkei', art: 'die', en: 'Turkey' },
            { de: 'Syrien', en: 'Syria' }
          ],
          sentences: [
            { de: 'Wo wohnst du?', en: 'Where do you live?' },
            { de: 'Ich komme aus der Türkei.', en: 'I come from Turkey.', clozeAlts: { tuerkei: ['schweiz'] } },
            { de: 'Ich komme aus Deutschland.', en: 'I come from Germany.', clozeAlts: { deutschland: ['oesterreich', 'syrien'] } }
          ]
        },
        {
          id: 'u2l3', title: 'Länder und Sprachen',
          words: [
            { de: 'Sprache', art: 'die', en: 'language' },
            { de: 'Deutsch', en: 'German' },
            { de: 'Englisch', en: 'English' },
            { de: 'sprechen', en: 'to speak' },
            { de: 'Jahr', art: 'das', en: 'year' },
            { de: 'jung', en: 'young' }
          ],
          sentences: [
            { de: 'Ich wohne in Deutschland.', en: 'I live in Germany.', clozeAlts: { deutschland: ['oesterreich', 'syrien'] } },
            { de: 'Ich spreche ein bisschen Deutsch.', en: 'I speak a little German.', clozeAlts: { deutsch: ['englisch'] } },
            { de: 'Ich bin 25 Jahre alt.', en: 'I am 25 years old.' },
            { de: 'Sprichst du Englisch?', en: 'Do you speak English?', clozeAlts: { englisch: ['deutsch'] } }
          ]
        },
        {
          id: 'u2l4', title: 'Alter und Beruf',
          words: [
            { de: 'alt', en: 'old' },
            { de: 'Beruf', art: 'der', en: 'profession' },
            { de: 'arbeiten', en: 'to work' },
            { de: 'Lehrer', art: 'der', en: 'teacher' },
            { de: 'Student', art: 'der', en: 'student' },
            { de: 'machen', en: 'to do, to make' }
          ],
          sentences: [
            { de: 'Was machst du von Beruf?', en: 'What do you do for a living?' },
            { de: 'Ich bin Lehrer.', en: 'I am a teacher.', clozeAlts: { lehrer: ['student'] } },
            { de: 'Mein Bruder ist Student.', en: 'My brother is a student.', clozeAlts: { student: ['lehrer'], bruder: ['vater'] } }
          ]
        },
        { id: 'u2l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u3', level: 'A1', title: 'Essen & Trinken', subtitle: 'Food & Drink', emoji: '🍽️', color: '#ff9600',
      grammar: {
        title: 'der, die, das',
        text: 'Every German noun has a gender: der (masc.), die (fem.), das (neut.). Always learn the noun with its article: der Apfel, die Banane, das Wasser. It will make everything clearer later!'
      },
      lessons: [
        {
          id: 'u3l1', title: 'Am Frühstückstisch',
          words: [
            { de: 'Brot', art: 'das', en: 'bread' },
            { de: 'Butter', art: 'die', en: 'butter' },
            { de: 'Ei', art: 'das', en: 'egg' },
            { de: 'Kaffee', art: 'der', en: 'coffee' },
            { de: 'Tee', art: 'der', en: 'tea' },
            { de: 'Milch', art: 'die', en: 'milk' }
          ],
          sentences: [
            { de: 'Möchtest du Tee?', en: 'Would you like some tea?', clozeAlts: { tee: ['kaffee', 'milch', 'wasser', 'saft'] } }
          ]
        },
        {
          id: 'u3l2', title: 'Am Frühstückstisch II',
          words: [
            { de: 'Müsli', art: 'das', en: 'muesli' },
            { de: 'trinken', en: 'to drink' },
            { de: 'Frühstück', art: 'das', en: 'breakfast' },
            { de: 'Restaurant', art: 'das', en: 'restaurant' },
            { de: 'essen', en: 'to eat' }
          ],
          sentences: [
            // clozeAlts (2026-12 user request: "if multiple options are possible,
            // both should be accepted"): other target words that ALSO complete the
            // sentence in the "choose the missing word" exercise. Keys = the
            // blanked word, values ASCII-folded (normDe folds umlauts/accents at
            // build time). Only matters when the alt is among the offered options.
            { de: 'Ich esse gern Brot.', en: 'I like eating bread.', clozeAlts: { brot: ['kaese', 'muesli', 'apfel', 'banane', 'butter', 'ei', 'fleisch', 'obst', 'gemuese'] } },
            { de: 'Ich möchte eine Pizza, bitte.', en: 'I would like a pizza, please.', clozeAlts: { pizza: ['banane'] } },
            { de: 'Ich trinke Kaffee mit Milch.', en: 'I drink coffee with milk.', clozeAlts: { kaffee: ['tee'] } }
          ]
        },
        {
          id: 'u3l3', title: 'Im Restaurant',
          words: [
            { de: 'Speisekarte', art: 'die', en: 'menu' },
            { de: 'bestellen', en: 'to order' },
            { de: 'Wasser', art: 'das', en: 'water' },
            { de: 'Bier', art: 'das', en: 'beer' },
            { de: 'Wein', art: 'der', en: 'wine' }
          ],
          sentences: [
            { de: 'Die Speisekarte, bitte!', en: 'The menu, please!', clozeAlts: { speisekarte: ['rechnung'] } },
            { de: 'Wir zahlen, bitte.', en: 'We would like the bill, please.' }
          ]
        },
        {
          id: 'u3l4', title: 'Im Restaurant II',
          words: [
            { de: 'Saft', art: 'der', en: 'juice' },
            { de: 'Rechnung', art: 'die', en: 'bill' },
            { de: 'kaufen', en: 'to buy' },
            { de: 'Supermarkt', art: 'der', en: 'supermarket' },
            { de: 'Obst', art: 'das', en: 'fruit' }
          ],
          sentences: [
            { de: 'Das Wasser, bitte.', en: 'The water, please.', clozeAlts: { wasser: ['bier', 'brot', 'ei', 'muesli', 'obst', 'gemuese'] } },
            { de: 'Ich kaufe Obst und Gemüse.', en: 'I buy fruit and vegetables.', clozeAlts: { obst: ['brot', 'kaese', 'fleisch'], gemuese: ['brot', 'kaese', 'fleisch'] } }
          ]
        },
        {
          id: 'u3l5', title: 'Einkaufen',
          words: [
            { de: 'Gemüse', art: 'das', en: 'vegetables' },
            { de: 'Apfel', art: 'der', en: 'apple' },
            { de: 'Banane', art: 'die', en: 'banana' },
            { de: 'Fleisch', art: 'das', en: 'meat' },
            { de: 'Käse', art: 'der', en: 'cheese' }
          ],
          sentences: [
            { de: 'Der Apfel ist sehr gut.', en: 'The apple is very good.', clozeAlts: { apfel: ['kaese', 'tee', 'kaffee', 'wein', 'saft'] } },
            { de: 'Wir kaufen Käse und Brot.', en: 'We buy cheese and bread.', clozeAlts: { kaese: ['obst', 'gemuese', 'fleisch', 'apfel', 'banane'], brot: ['obst', 'gemuese', 'fleisch', 'apfel', 'banane'] } },
            { de: 'Das Brot ist frisch.', en: 'The bread is fresh.', clozeAlts: { brot: ['fleisch', 'gemuese', 'obst', 'ei'] } }
          ]
        },
        { id: 'u3l6', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u4', level: 'A1', title: 'Familie & Zuhause', subtitle: 'Family & Home', emoji: '👪', color: '#00cd9c',
      grammar: {
        title: 'haben & mein/meine',
        text: '"haben" (to have): ich habe, du hast, er/sie hat. The possessive follows the gender of the noun: mein Bruder (masc.), meine Schwester (fem.), mein Kind (neut.).'
      },
      lessons: [
        {
          id: 'u4l1', title: 'Meine Familie',
          words: [
            { de: 'Familie', art: 'die', en: 'family' },
            { de: 'Vater', art: 'der', en: 'father' },
            { de: 'Mutter', art: 'die', en: 'mother' },
            { de: 'Bruder', art: 'der', en: 'brother' },
            { de: 'Schwester', art: 'die', en: 'sister' },
            { de: 'Eltern', art: 'die', en: 'parents' }
          ],
          sentences: [
            { de: 'Meine Schwester heißt Mia.', en: 'My sister is called Mia.', clozeAlts: { schwester: ['mutter'] } },
            { de: 'Ich habe einen Bruder.', en: 'I have a brother.', clozeAlts: { bruder: ['vater'] } },
            { de: 'Meine Eltern wohnen in der Türkei.', en: 'My parents live in Turkey.', clozeAlts: { tuerkei: ['schweiz'] } }
          ]
        },
        {
          id: 'u4l2', title: 'Meine Familie II',
          words: [
            { de: 'Kind', art: 'das', en: 'child' },
            { de: 'Mann', art: 'der', en: 'man' },
            { de: 'Frau', art: 'die', en: 'woman' },
            { de: 'Haus', art: 'das', en: 'house' },
            { de: 'Wohnung', art: 'die', en: 'apartment' },
            { de: 'Zimmer', art: 'das', en: 'room' }
          ],
          sentences: [
            { de: 'Das ist mein Vater.', en: 'This is my father.' },
            { de: 'Meine Wohnung ist klein.', en: 'My apartment is small.', clozeAlts: { wohnung: ['kueche'] } }
          ]
        },
        {
          id: 'u4l3', title: 'Mein Zuhause',
          words: [
            { de: 'Küche', art: 'die', en: 'kitchen' },
            { de: 'Bad', art: 'das', en: 'bathroom' },
            { de: 'Schlafzimmer', art: 'das', en: 'bedroom' },
            { de: 'Tisch', art: 'der', en: 'table' },
            { de: 'groß', en: 'big, tall' },
            { de: 'klein', en: 'small' }
          ],
          sentences: [
            { de: 'Der Tisch ist neu.', en: 'The table is new.', clozeAlts: { neu: ['schoen', 'klein', 'gross'] } },
            { de: 'Die Wohnung ist schön.', en: 'The apartment is beautiful.', clozeAlts: { schoen: ['neu', 'klein', 'gross'] } },
            { de: 'Die Küche ist groß und neu.', en: 'The kitchen is big and new.', clozeAlts: { neu: ['schoen'] } }
          ]
        },
        {
          id: 'u4l4', title: 'Beschreiben',
          words: [
            { de: 'freundlich', en: 'friendly' },
            { de: 'lustig', en: 'funny' },
            { de: 'müde', en: 'tired' },
            { de: 'schön', en: 'beautiful' },
            { de: 'neu', en: 'new' }
          ],
          sentences: [
            { de: 'Ich bin müde.', en: 'I am tired.', clozeAlts: { muede: ['freundlich', 'lustig'] } },
            { de: 'Das Haus ist groß.', en: 'The house is big.', clozeAlts: { gross: ['schoen', 'neu'] } },
            { de: 'Mein Bruder ist lustig.', en: 'My brother is funny.', clozeAlts: { lustig: ['freundlich', 'muede'] } }
          ]
        },
        { id: 'u4l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u5', level: 'A1', title: 'Zahlen, Zeit & Tage', subtitle: 'Numbers & Time', emoji: '🔢', color: '#58cc02',
      grammar: {
        title: 'Zahlen & Uhrzeit',
        text: 'Numbers 21–99 say the ones digit first: 25 = fünfundzwanzig ("five-and-twenty"). Telling time: "halb drei" means half TO three — it is 2:30, not 3:30! "Viertel nach drei" = 3:15, "Viertel vor vier" = 3:45.'
      },
      lessons: [
        {
          id: 'u5l1', title: 'Zahlen 0–10',
          words: [
            { de: 'null', en: 'zero' },
            { de: 'eins', en: 'one' },
            { de: 'zwei', en: 'two' },
            { de: 'drei', en: 'three' },
            { de: 'vier', en: 'four' },
            { de: 'fünf', en: 'five' }
          ],
          sentences: [
            { de: 'Ich habe zwei Brüder.', en: 'I have two brothers.', clozeAlts: { zwei: ['drei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwoelf'] } },
            { de: 'Das Kind ist drei Jahre alt.', en: 'The child is three years old.', clozeAlts: { drei: ['zwei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwoelf'] } }
          ]
        },
        {
          id: 'u5l2', title: 'Zahlen 0–10 II',
          words: [
            { de: 'sechs', en: 'six' },
            { de: 'sieben', en: 'seven' },
            { de: 'acht', en: 'eight' },
            { de: 'neun', en: 'nine' },
            { de: 'zehn', en: 'ten' },
            { de: 'elf', en: 'eleven' },
            { de: 'zweiundzwanzig', en: 'twenty-two' }
          ],
          sentences: [
            { de: 'Er ist zweiundzwanzig.', en: 'He is twenty-two.', clozeAlts: { zweiundzwanzig: ['zwei', 'drei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwoelf', 'dreizehn', 'zwanzig', 'dreissig', 'vierzig', 'fuenfzig'] } }
          ]
        },
        {
          id: 'u5l3', title: 'Zahlen bis 100',
          words: [
            { de: 'zwölf', en: 'twelve' },
            { de: 'dreizehn', en: 'thirteen' },
            { de: 'zwanzig', en: 'twenty' },
            { de: 'dreißig', en: 'thirty' },
            { de: 'vierzig', en: 'forty' },
            { de: 'fünfzig', en: 'fifty' }
          ],
          sentences: [
            { de: 'Wie spät ist es?', en: 'What time is it?' },
            { de: 'Es ist halb drei.', en: 'It is half past two.', clozeAlts: { drei: ['eins', 'zwei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwoelf'] } },
            { de: 'Sie ist dreißig Jahre alt.', en: 'She is thirty years old.', clozeAlts: { dreissig: ['zwei', 'drei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwoelf', 'dreizehn', 'zwanzig', 'vierzig', 'fuenfzig'] } }
          ]
        },
        {
          id: 'u5l4', title: 'Zahlen bis 100 II',
          words: [
            { de: 'hundert', en: 'hundred' },
            { de: 'Stunde', art: 'die', en: 'hour' },
            { de: 'Minute', art: 'die', en: 'minute' },
            { de: 'halb', en: 'half' },
            { de: 'Viertel', art: 'das', en: 'quarter' }
          ],
          sentences: [
            { de: 'Es ist Viertel nach acht.', en: 'It is a quarter past eight.', clozeAlts: { acht: ['eins', 'zwei', 'drei', 'vier', 'fuenf', 'sechs', 'sieben', 'neun', 'zehn', 'elf', 'zwoelf'] } }
          ]
        },
        {
          id: 'u5l5', title: 'Wie spät ist es?',
          words: [
            { de: 'Wie spät ist es?', en: 'What time is it?' },
            { de: 'heute', en: 'today' },
            { de: 'morgen', en: 'tomorrow' },
            { de: 'gestern', en: 'yesterday' },
            { de: 'Uhr', art: 'die', en: 'clock' }
          ],
          sentences: [
            { de: 'Gestern war ich müde.', en: 'Yesterday I was tired.' }
          ]
        },
        {
          id: 'u5l6', title: 'Heute und morgen',
          words: [
            { de: 'Tag', art: 'der', en: 'day' },
            { de: 'Woche', art: 'die', en: 'week' },
            { de: 'Wochenende', art: 'das', en: 'weekend' },
            { de: 'Montag', art: 'der', en: 'Monday' },
            { de: 'Samstag', art: 'der', en: 'Saturday' }
          ],
          sentences: [
            { de: 'Morgen arbeite ich.', en: 'Tomorrow I am working.' },
            { de: 'Heute ist Montag.', en: 'Today is Monday.' }
          ]
        }
      ]
    },
    {
      id: 'u6', level: 'A1', title: 'Unterwegs', subtitle: 'Getting Around', emoji: '🚇', color: '#ff4b4b',
      grammar: {
        title: 'Wegbeschreibung',
        text: 'Directions: links (left), rechts (right), geradeaus (straight on). The direct object takes the accusative: der Bus → den Bus nehme ich. Formal commands end in -en Sie: Gehen Sie! Kommen Sie!'
      },
      lessons: [
        {
          id: 'u6l1', title: 'In der Stadt',
          words: [
            { de: 'Stadt', art: 'die', en: 'city' },
            { de: 'Bahnhof', art: 'der', en: 'train station' },
            { de: 'Haltestelle', art: 'die', en: 'stop (bus/tram)' },
            { de: 'Museum', art: 'das', en: 'museum' },
            { de: 'Park', art: 'der', en: 'park' },
            { de: 'links', en: 'left' }
          ],
          sentences: [
            { de: 'Der Bahnhof ist links.', en: 'The train station is on the left.', clozeAlts: { bahnhof: ['park'] } },
            { de: 'Der Park ist rechts.', en: 'The park is on the right.', clozeAlts: { park: ['bahnhof'] } }
          ]
        },
        {
          id: 'u6l2', title: 'In der Stadt II',
          words: [
            { de: 'rechts', en: 'right' },
            { de: 'geradeaus', en: 'straight ahead' },
            { de: 'fahren', en: 'to drive, to ride' },
            { de: 'gehen', en: 'to go, to walk' },
            { de: 'Bus', art: 'der', en: 'bus' },
            { de: 'Bahn', art: 'die', en: 'railway' }
          ],
          sentences: [
            { de: 'Ich nehme den Bus.', en: 'I take the bus.' },
            { de: 'Wir fahren mit der Bahn.', en: 'We travel by train.' },
            { de: 'Ich gehe zu Fuß.', en: 'I go on foot.' },
            { de: 'Gehen Sie geradeaus.', en: 'Go straight ahead.', clozeAlts: { geradeaus: ['links', 'rechts'] } }
          ]
        },
        {
          id: 'u6l3', title: 'Mit dem Bus',
          words: [
            { de: 'Taxi', art: 'das', en: 'taxi' },
            { de: 'Flugzeug', art: 'das', en: 'airplane' },
            { de: 'nehmen', en: 'to take' },
            { de: 'Hotel', art: 'das', en: 'hotel' },
            { de: 'buchen', en: 'to book' }
          ],
          sentences: [
            { de: 'Ich möchte ein Zimmer.', en: 'I would like a room.', clozeAlts: { zimmer: ['hotel'] } },
            { de: 'Der Preis ist zu teuer.', en: 'The price is too expensive.' }
          ]
        },
        {
          id: 'u6l4', title: 'Im Hotel',
          words: [
            { de: 'Schlüssel', art: 'der', en: 'key' },
            { de: 'Preis', art: 'der', en: 'price' },
            { de: 'teuer', en: 'expensive' },
            { de: 'billig', en: 'cheap' },
            { de: 'Reise', art: 'die', en: 'trip' }
          ],
          sentences: [
            { de: 'Wo ist mein Schlüssel?', en: 'Where is my key?' },
            { de: 'Wir buchen ein Hotel.', en: 'We book a hotel.' }
          ]
        },
        { id: 'u6l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u7', level: 'A2', title: 'Alltag & Routine', subtitle: 'Daily Routine', emoji: '⏰', color: '#5c7cfa',
      grammar: {
        title: 'Trennbare Verben',
        text: 'Many German verbs have a separable prefix: aufstehen, einkaufen, anrufen. In a main clause the prefix goes to the END: "Ich stehe um sieben Uhr auf." The verb stays in position 2: "Zuerst dusche ich."'
      },
      lessons: [
        {
          id: 'u7l1', title: 'Morgenroutine',
          words: [
            { de: 'aufstehen', en: 'to get up' },
            { de: 'duschen', en: 'to shower' },
            { de: 'anziehen', en: 'to get dressed' },
            { de: 'Wecker', art: 'der', en: 'alarm clock' },
            { de: 'früh', en: 'early' },
            { de: 'spät', en: 'late' },
            { de: 'klingeln', en: 'to ring' }
          ],
          sentences: [
            { de: 'Ich stehe um sechs Uhr auf.', en: 'I get up at six o\'clock.', clozeAlts: { sechs: ['zwei', 'drei', 'vier', 'fuenf', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwoelf'] } },
            { de: 'Danach dusche ich und ziehe mich an.', en: 'After that I shower and get dressed.' },
            { de: 'Mein Wecker klingelt um sieben Uhr.', en: 'My alarm clock rings at seven.', clozeAlts: { sieben: ['zwei', 'drei', 'vier', 'fuenf', 'sechs', 'acht', 'neun', 'zehn', 'elf', 'zwoelf'] } }
          ]
        },
        {
          id: 'u7l2', title: 'Morgenroutine II',
          words: [
            { de: 'oft', en: 'often' },
            { de: 'manchmal', en: 'sometimes' },
            { de: 'kochen', en: 'to cook' },
            { de: 'schwimmen', en: 'to swim' },
            { de: 'Rad fahren', en: 'to ride a bike' },
            { de: 'Freunde', art: 'die', en: 'friends' }
          ],
          sentences: [
            { de: 'Am Morgen bin ich oft müde.', en: 'In the morning I am often tired.', clozeAlts: { oft: ['manchmal'] } },
            { de: 'Am Wochenende koche ich oft.', en: 'On the weekend I often cook.', clozeAlts: { oft: ['manchmal'] } }
          ]
        },
        {
          id: 'u7l3', title: 'Am Wochenende',
          words: [
            { de: 'treffen', en: 'to meet' },
            { de: 'Hobby', art: 'das', en: 'hobby' },
            { de: 'Kino', art: 'das', en: 'cinema' },
            { de: 'Konzert', art: 'das', en: 'concert' },
            { de: 'zuerst', en: 'first' },
            { de: 'dann', en: 'then' }
          ],
          sentences: [
            { de: 'Wir gehen am Sonntag ins Kino.', en: 'We are going to the cinema on Sunday.', clozeAlts: { kino: ['konzert'] } },
            { de: 'Mein Hobby ist Schwimmen.', en: 'My hobby is swimming.' },
            { de: 'Zuerst arbeite ich, dann esse ich zu Mittag.', en: 'First I work, then I have lunch.', clozeAlts: { dann: ['danach'] } },
            { de: 'Ich treffe mich mit Freunden.', en: 'I meet up with friends.' }
          ]
        },
        {
          id: 'u7l4', title: 'Tagesablauf',
          words: [
            { de: 'danach', en: 'after that' },
            { de: 'später', en: 'later' },
            { de: 'Mittag', art: 'der', en: 'noon' },
            { de: 'Abend', art: 'der', en: 'evening' },
            { de: 'schlafen', en: 'to sleep' },
            { de: 'gegen', en: 'around (time)' }
          ],
          sentences: [
            { de: 'Am Abend lese ich ein Buch.', en: 'In the evening I read a book.', clozeAlts: { abend: ['mittag'] } },
            { de: 'Gegen zehn Uhr gehe ich schlafen.', en: 'Around ten o\'clock I go to sleep.', clozeAlts: { zehn: ['zwei', 'drei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'elf', 'zwoelf'] } },
            { de: 'Später bin ich müde.', en: 'Later I am tired.', clozeAlts: { spaeter: ['danach'] } },
            { de: 'Am Wochenende schlafe ich lange.', en: 'On the weekend I sleep in.' }
          ]
        },
        { id: 'u7l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u8', level: 'A2', title: 'Vergangenheit', subtitle: 'Talking About the Past', emoji: '🕰️', color: '#845ef7',
      grammar: {
        title: 'Das Perfekt',
        text: 'To talk about the past use Perfekt: haben or sein + the participle at the END. "Ich habe gearbeitet." With movement or change of state use sein: "Ich bin gegangen", "Wir sind gefahren." Regular participle: ge + stem + t (gearbeitet).'
      },
      lessons: [
        {
          id: 'u8l1', title: 'Schon einmal?',
          words: [
            { de: 'früher', en: 'in the past, formerly' },
            { de: 'damals', en: 'back then' },
            { de: 'immer', en: 'always' },
            { de: 'nie', en: 'never' },
            { de: 'schon', en: 'already' },
            { de: 'noch', en: 'still, yet' }
          ],
          sentences: [
            { de: 'Früher hatte ich einen Hund.', en: 'In the past I had a dog.', clozeAlts: { frueher: ['damals'] } },
            { de: 'Warst du schon einmal in der Türkei?', en: 'Have you ever been to Turkey?', clozeAlts: { tuerkei: ['schweiz'] } },
            { de: 'Ich habe gestern wenig geschlafen.', en: 'I slept little yesterday.' }
          ]
        },
        {
          id: 'u8l2', title: 'Schon einmal? II',
          words: [
            { de: 'fast', en: 'almost' },
            { de: 'vielleicht', en: 'maybe' },
            { de: 'besuchen', en: 'to visit' },
            { de: 'Spaziergang', art: 'der', en: 'walk' },
            { de: 'einkaufen', en: 'to go shopping' },
            { de: 'ausgehen', en: 'to go out' }
          ],
          sentences: [
            { de: 'Das habe ich noch nie gemacht!', en: 'I have never done that!' },
            { de: 'Am Samstag habe ich meine Tante besucht.', en: 'On Saturday I visited my aunt.' },
            { de: 'Wir sind im Park spazieren gegangen.', en: 'We went for a walk in the park.' }
          ]
        },
        {
          id: 'u8l3', title: 'Am Samstag',
          words: [
            { de: 'feiern', en: 'to celebrate' },
            { de: 'anrufen', en: 'to call (phone)' },
            { de: 'schreiben', en: 'to write' },
            { de: 'lesen', en: 'to read' },
            { de: 'Urlaub', art: 'der', en: 'vacation' },
            { de: 'Strand', art: 'der', en: 'beach' }
          ],
          sentences: [
            { de: 'Ich habe meine Oma angerufen.', en: 'I called my grandma.' },
            { de: 'Gestern habe ich einen Brief geschrieben.', en: 'Yesterday I wrote a letter.' },
            { de: 'Letzten Sommer waren wir am Strand.', en: 'Last summer we were at the beach.', clozeAlts: { strand: ['berg'] } }
          ]
        },
        {
          id: 'u8l4', title: 'Im Urlaub',
          words: [
            { de: 'Berg', art: 'der', en: 'mountain' },
            { de: 'wandern', en: 'to hike' },
            { de: 'fotografieren', en: 'to take photos' },
            { de: 'spazieren', en: 'to stroll' },
            { de: 'toll', en: 'great' },
            { de: 'draußen', en: 'outside' },
            { de: 'Foto', art: 'das', en: 'photo; picture' }
          ],
          sentences: [
            { de: 'Wir sind den ganzen Tag gewandert.', en: 'We hiked the whole day.' },
            { de: 'Ich habe viele Fotos gemacht.', en: 'I took many photos.' },
            { de: 'Das war ein toller Tag!', en: 'That was a great day!', clozeAlts: { tag: ['abend'] } }
          ]
        },
        { id: 'u8l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u9', level: 'A2', title: 'Kleidung & Einkaufen', subtitle: 'Clothes & Shopping', emoji: '👕', color: '#12b886',
      grammar: {
        title: 'Der Akkusativ',
        text: 'The direct object takes the accusative. Only masculine changes: der → den, ein → einen, mein → meinen. "Ich kaufe den Mantel." Feminine, neuter and plural stay the same: "Ich suche eine Hose."'
      },
      lessons: [
        {
          id: 'u9l1', title: 'Neue Kleidung',
          words: [
            { de: 'Kleidung', art: 'die', en: 'clothing' },
            { de: 'Hemd', art: 'das', en: 'shirt' },
            { de: 'Hose', art: 'die', en: 'trousers' },
            { de: 'Jacke', art: 'die', en: 'jacket' },
            { de: 'Tasche', art: 'die', en: 'bag' },
            { de: 'Größe', art: 'die', en: 'size' }
          ],
          sentences: [
            { de: 'Ich suche eine neue Hose.', en: 'I am looking for new trousers.', clozeAlts: { hose: ['jacke', 'tasche'] } },
            { de: 'Kann ich die Jacke anprobieren?', en: 'Can I try on the jacket?', clozeAlts: { jacke: ['hose'] } },
            { de: 'Die Größe passt mir gut.', en: 'The size fits me well.' }
          ]
        },
        {
          id: 'u9l2', title: 'Neue Kleidung II',
          words: [
            { de: 'anprobieren', en: 'to try on' },
            { de: 'passen', en: 'to fit' },
            { de: 'Geschäft', art: 'das', en: 'shop' },
            { de: 'Verkäufer', art: 'der', en: 'salesman' },
            { de: 'bezahlen', en: 'to pay' },
            { de: 'Kreditkarte', art: 'die', en: 'credit card' }
          ],
          sentences: [
            { de: 'Das Hemd ist zu teuer.', en: 'The shirt is too expensive.', clozeAlts: { hemd: ['taxi', 'hotel'] } },
            { de: 'Ich möchte das T-Shirt umtauschen.', en: 'I would like to exchange the T-shirt.' },
            { de: 'Kann ich mit Kreditkarte bezahlen?', en: 'Can I pay by credit card?' }
          ]
        },
        {
          id: 'u9l3', title: 'Im Geschäft',
          words: [
            { de: 'Quittung', art: 'die', en: 'receipt' },
            { de: 'umtauschen', en: 'to exchange' },
            { de: 'kaputt', en: 'broken' },
            { de: 'Rabatt', art: 'der', en: 'discount' },
            { de: 'Termin', art: 'der', en: 'appointment' },
            { de: 'absagen', en: 'to cancel' }
          ],
          sentences: [
            { de: 'Die Schuhe sind kaputt.', en: 'The shoes are broken.' },
            { de: 'Gibt es einen Rabatt?', en: 'Is there a discount?' },
            { de: 'Ich habe heute einen Termin um drei Uhr.', en: 'I have an appointment at three today.' }
          ]
        },
        {
          id: 'u9l4', title: 'Termine',
          words: [
            { de: 'pünktlich', en: 'on time' },
            { de: 'bringen', en: 'to bring' },
            { de: 'vergessen', en: 'to forget' },
            { de: 'wichtig', en: 'important' },
            { de: 'hoffen', en: 'to hope' },
            { de: 'leider', en: 'unfortunately' }
          ],
          sentences: [
            { de: 'Kann ich den Termin absagen?', en: 'Can I cancel the appointment?' },
            { de: 'Ich vergesse oft meinen Schlüssel.', en: 'I often forget my key.' },
            { de: 'Leider habe ich keine Zeit.', en: 'Unfortunately I have no time.' }
          ]
        },
        { id: 'u9l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u10', level: 'A2', title: 'Gesundheit', subtitle: 'Health & at the Doctor', emoji: '🩺', color: '#fa5252',
      grammar: {
        title: 'Modalverben',
        text: 'Modal verbs (können, müssen, wollen, dürfen, sollen, mögen) + Infinitiv at the END: "Ich muss heute arbeiten." "Kannst du mir helfen?" In the singular most modals change their stem vowel: ich kann, du kannst, er muss (but ich soll).'
      },
      lessons: [
        {
          id: 'u10l1', title: 'Beim Arzt',
          words: [
            { de: 'Arzt', art: 'der', en: 'doctor' },
            { de: 'krank', en: 'ill, sick' },
            { de: 'Kopf', art: 'der', en: 'head' },
            { de: 'Hals', art: 'der', en: 'throat' },
            { de: 'Fieber', art: 'das', en: 'fever' },
            { de: 'Rezept', art: 'das', en: 'prescription' }
          ],
          sentences: [
            { de: 'Mir tut der Kopf weh.', en: 'My head hurts.', clozeAlts: { kopf: ['hals'] } },
            { de: 'Ich habe Fieber und bin krank.', en: 'I have a fever and am ill.' },
            { de: 'Der Arzt schreibt mir ein Rezept.', en: 'The doctor writes me a prescription.' }
          ]
        },
        {
          id: 'u10l2', title: 'Beim Arzt II',
          words: [
            { de: 'Apotheke', art: 'die', en: 'pharmacy' },
            { de: 'gesund', en: 'healthy' },
            { de: 'müssen', en: 'to have to' },
            { de: 'können', en: 'can, to be able' },
            { de: 'dürfen', en: 'to be allowed' },
            { de: 'wollen', en: 'to want' },
            { de: 'nebenan', en: 'next door' }
          ],
          sentences: [
            { de: 'Die Apotheke ist nebenan.', en: 'The pharmacy is next door.' },
            { de: 'Ich muss heute lange arbeiten.', en: 'I have to work a long time today.' },
            { de: 'Kannst du mir bitte helfen?', en: 'Can you please help me?' }
          ]
        },
        {
          id: 'u10l3', title: 'Können & Müssen',
          words: [
            { de: 'sollen', en: 'to be supposed to, should' },
            { de: 'mögen', en: 'to like' },
            { de: 'helfen', en: 'to help' },
            { de: 'versuchen', en: 'to try' },
            { de: 'Sport', art: 'der', en: 'sport' },
            { de: 'Fußball', art: 'der', en: 'football' }
          ],
          sentences: [
            { de: 'Die Kinder dürfen hier spielen.', en: 'The children are allowed to play here.' },
            { de: 'Wir wollen am Wochenende ausgehen.', en: 'We want to go out on the weekend.' },
            { de: 'Ich mache gern Sport.', en: 'I like doing sport.' }
          ]
        },
        {
          id: 'u10l4', title: 'Sport & Bewegung',
          words: [
            { de: 'joggen', en: 'to jog' },
            { de: 'fit', en: 'fit' },
            { de: 'Training', art: 'das', en: 'training' },
            { de: 'Pause', art: 'die', en: 'break' },
            { de: 'verletzen', en: 'to injure' },
            { de: 'tanzen', en: 'to dance' }
          ],
          sentences: [
            { de: 'Ich spiele gern Fußball.', en: 'I like playing football.' },
            { de: 'Nach dem Training machen wir eine Pause.', en: 'After the training we take a break.' },
            { de: 'Vorsicht! Du kannst dich verletzen.', en: 'Careful! You can hurt yourself.' }
          ]
        },
        { id: 'u10l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u11', level: 'A2', title: 'Reisen & Planung', subtitle: 'Travel & Planning', emoji: '🧳', color: '#4dabf7',
      grammar: {
        title: 'nach, in, an + Kasus',
        text: 'Direction (where to?) with in, an, auf takes the accusative: "Ich gehe in die Stadt", "Wir fahren an den See." Position (where?) takes the dative: "in der Stadt", "am Bahnhof", "im Park". "nach" always takes the dative, and cities take no article: "Ich fliege nach Wien."'
      },
      lessons: [
        {
          id: 'u11l1', title: 'Zug & Bahn',
          words: [
            { de: 'abfahren', en: 'to depart' },
            { de: 'ankommen', en: 'to arrive' },
            { de: 'umsteigen', en: 'to change (trains)' },
            { de: 'Verspätung', art: 'die', en: 'delay' },
            { de: 'Gleis', art: 'das', en: 'platform' },
            { de: 'Fahrkarte', art: 'die', en: 'travel ticket' }
          ],
          sentences: [
            { de: 'Der Zug fährt um acht Uhr ab.', en: 'The train departs at eight o\'clock.' },
            { de: 'Wir steigen in Frankfurt um.', en: 'We change trains in Frankfurt.' },
            { de: 'Entschuldigung, wo ist Gleis 5?', en: 'Excuse me, where is platform 5?' }
          ]
        },
        {
          id: 'u11l2', title: 'Zug & Bahn II',
          words: [
            { de: 'Zug', art: 'der', en: 'train' },
            { de: 'reservieren', en: 'to reserve' },
            { de: 'Flughafen', art: 'der', en: 'airport' },
            { de: 'Flug', art: 'der', en: 'flight' },
            { de: 'einchecken', en: 'to check in' },
            { de: 'Gepäck', art: 'das', en: 'luggage' }
          ],
          sentences: [
            { de: 'Die Fahrkarte nach Berlin, bitte.', en: 'The ticket to Berlin, please.' },
            { de: 'Ich muss früh am Flughafen sein.', en: 'I have to be at the airport early.' },
            { de: 'Das Gepäck ist sehr schwer.', en: 'The luggage is very heavy.' }
          ]
        },
        {
          id: 'u11l3', title: 'Am Flughafen',
          words: [
            { de: 'Koffer', art: 'der', en: 'suitcase' },
            { de: 'starten', en: 'to take off' },
            { de: 'mieten', en: 'to rent' },
            { de: 'übernachten', en: 'to stay overnight' },
            { de: 'Ferien', art: 'die', en: 'school holidays' },
            { de: 'Ausflug', art: 'der', en: 'excursion' }
          ],
          sentences: [
            { de: 'Ich habe zwei Koffer.', en: 'I have two suitcases.', clozeAlts: { zwei: ['drei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwoelf'] } },
            { de: 'Wir übernachten in einem kleinen Hotel.', en: 'We are staying in a small hotel.', clozeAlts: { hotel: ['zimmer'] } },
            { de: 'Im Sommer machen wir einen Ausflug ans Meer.', en: 'In summer we are taking a trip to the sea.' }
          ]
        },
        {
          id: 'u11l4', title: 'Ferien & Ausflüge',
          words: [
            { de: 'besichtigen', en: 'to sightsee, to visit' },
            { de: 'Führer', art: 'der', en: 'guide' },
            { de: 'Dauer', art: 'die', en: 'duration' },
            { de: 'mitten', en: 'in the middle' },
            { de: 'nah', en: 'near' },
            { de: 'weit', en: 'far' }
          ],
          sentences: [
            { de: 'Wir besichtigen die alte Stadt.', en: 'We are visiting the old town.' },
            { de: 'Der Ausflug dauert zwei Stunden.', en: 'The excursion lasts two hours.', clozeAlts: { zwei: ['drei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwoelf'] } },
            { de: 'Das Hotel ist nah am Bahnhof.', en: 'The hotel is near the station.', clozeAlts: { bahnhof: ['flughafen', 'park'] } }
          ]
        },
        { id: 'u11l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u12', level: 'A2', title: 'Wetter & Meinungen', subtitle: 'Weather & Opinions', emoji: '🌦️', color: '#fab005',
      grammar: {
        title: 'weil & dass',
        text: 'In a Nebensatz (subordinate clause) with weil or dass, the conjugated verb goes to the END: "Ich lerne Deutsch, weil es wichtig ist." "Ich glaube, dass du Recht hast." Unlike English, the verb is never in position 2 after weil or dass!'
      },
      lessons: [
        {
          id: 'u12l1', title: 'Das Wetter',
          words: [
            { de: 'Wetter', art: 'das', en: 'weather' },
            { de: 'regnen', en: 'to rain' },
            { de: 'schneien', en: 'to snow' },
            { de: 'sonnig', en: 'sunny' },
            { de: 'bewölkt', en: 'cloudy' },
            { de: 'kalt', en: 'cold' }
          ],
          sentences: [
            { de: 'Heute regnet es in Hamburg.', en: 'It is raining in Hamburg today.' },
            { de: 'Morgen ist es sonnig.', en: 'Tomorrow it will be sunny.', clozeAlts: { sonnig: ['kalt', 'warm'] } },
            { de: 'Im Winter schneit es oft.', en: 'In winter it often snows.', clozeAlts: { oft: ['manchmal'] } }
          ]
        },
        {
          id: 'u12l2', title: 'Das Wetter II',
          words: [
            { de: 'warm', en: 'warm' },
            { de: 'Wind', art: 'der', en: 'wind' },
            { de: 'glauben', en: 'to believe, to think' },
            { de: 'meinen', en: 'to think, to opine' },
            { de: 'eigentlich', en: 'actually' },
            { de: 'natürlich', en: 'of course' }
          ],
          sentences: [
            { de: 'Der Wind ist heute sehr stark.', en: 'The wind is very strong today.' },
            { de: 'Ich glaube, dass Deutsch wichtig ist.', en: 'I believe that German is important.' }
          ]
        },
        {
          id: 'u12l3', title: 'Meinung sagen',
          words: [
            { de: 'wahrscheinlich', en: 'probably' },
            { de: 'interessant', en: 'interesting' },
            { de: 'langweilig', en: 'boring' },
            { de: 'schwierig', en: 'difficult' },
            { de: 'planen', en: 'to plan' },
            { de: 'Traum', art: 'der', en: 'dream' }
          ],
          sentences: [
            { de: 'Ich komme natürlich gern mit.', en: 'Of course I\'d be glad to come along.' },
            { de: 'Ich finde Mathe schwierig.', en: 'I find math difficult.', clozeAlts: { schwierig: ['interessant', 'langweilig'] } },
            { de: 'Im nächsten Jahr lerne ich mehr.', en: 'Next year I will learn more.' },
            { de: 'Ich finde das sehr interessant.', en: 'I find that very interesting.', clozeAlts: { interessant: ['langweilig', 'schwierig'] } }
          ]
        },
        {
          id: 'u12l4', title: 'Pläne & Träume',
          words: [
            { de: 'Zukunft', art: 'die', en: 'future' },
            { de: 'werden', en: 'will, to become' },
            { de: 'lernen', en: 'to learn' },
            { de: 'schaffen', en: 'to manage, to achieve' },
            { de: 'zusammen', en: 'together' },
            { de: 'endlich', en: 'finally' }
          ],
          sentences: [
            { de: 'Ich plane eine große Reise.', en: 'I am planning a big trip.' },
            { de: 'Wir werden das schon schaffen!', en: 'We will manage it!' },
            { de: 'Mein Traum ist ein Haus am Meer.', en: 'My dream is a house by the sea.', clozeAlts: { haus: ['hotel'] } }
          ]
        },
        { id: 'u12l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u13', level: 'B1', title: 'Arbeit & Büro', subtitle: 'Work & Office', emoji: '💼', color: '#20c997',
      grammar: {
        title: 'Relativsätze',
        text: 'Relative clauses describe a noun: der Mann, der dort arbeitet (masc.), die Frau, die dort arbeitet (fem.), das Kind, das dort spielt (neut.). The relative article keeps the gender of the noun, but its case depends on the role inside the clause: der Kollege, dem ich schreibe (dative inside).'
      },
      lessons: [
        {
          id: 'u13l1', title: 'Der Arbeitsplatz',
          words: [
            { de: 'Bewerbung', art: 'die', en: 'application' },
            { de: 'Lebenslauf', art: 'der', en: 'CV, résumé' },
            { de: 'Vorstellungsgespräch', art: 'das', en: 'job interview' },
            { de: 'Chef', art: 'der', en: 'boss' },
            { de: 'Kollegin', art: 'die', en: 'colleague (fem.)' },
            { de: 'Gehalt', art: 'das', en: 'salary' },
            { de: 'Entwickler', art: 'der', en: 'developer' }
          ],
          sentences: [
            { de: 'Ich schreibe eine Bewerbung als Entwickler.', en: 'I am writing an application as a developer.', clozeAlts: { entwickler: ['chef'] } },
            { de: 'Der Lebenslauf ist nur eine Seite lang.', en: 'The CV is only one page long.', clozeAlts: { lebenslauf: ['vertrag'] } },
            { de: 'Das Vorstellungsgespräch war gestern.', en: 'The job interview was yesterday.' }
          ]
        },
        {
          id: 'u13l2', title: 'Der Arbeitsplatz II',
          words: [
            { de: 'Erfahrung', art: 'die', en: 'experience' },
            { de: 'Fähigkeit', art: 'die', en: 'skill' },
            { de: 'Besprechung', art: 'die', en: 'meeting' },
            { de: 'Aufgabe', art: 'die', en: 'task' },
            { de: 'Kollege', art: 'der', en: 'colleague (masc.)' },
            { de: 'Frist', art: 'die', en: 'deadline' }
          ],
          sentences: [
            { de: 'Ich habe drei Jahre Erfahrung.', en: 'I have three years of experience.', clozeAlts: { drei: ['zwei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwoelf'] } },
            { de: 'Wir haben eine Besprechung um zehn Uhr.', en: 'We have a meeting at ten.', clozeAlts: { zehn: ['zwei', 'drei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'elf', 'zwoelf'] } },
            { de: 'Die Aufgabe ist nicht zu schwer.', en: 'The task is not too difficult.' }
          ]
        },
        {
          id: 'u13l3', title: 'Im Büro',
          words: [
            { de: 'erreichen', en: 'to reach, to achieve' },
            { de: 'verbessern', en: 'to improve' },
            { de: 'zusammenarbeiten', en: 'to collaborate' },
            { de: 'übernehmen', en: 'to take over' },
            { de: 'verhandeln', en: 'to negotiate' },
            { de: 'Vertrag', art: 'der', en: 'contract' }
          ],
          sentences: [
            { de: 'Ich arbeite mit einem Kollegen zusammen.', en: 'I collaborate with a colleague.', clozeAlts: { kollegen: ['chef', 'mitarbeiter'] } },
            { de: 'Wir müssen die Frist erreichen.', en: 'We have to meet the deadline.' },
            { de: 'Der Chef verhandelt mit dem neuen Mitarbeiter.', en: 'The boss is negotiating with the new employee.', clozeAlts: { chef: ['kollege'] } }
          ]
        },
        {
          id: 'u13l4', title: 'Verhandeln',
          words: [
            { de: 'kündigen', en: 'to resign, to fire' },
            { de: 'Beförderung', art: 'die', en: 'promotion' },
            { de: 'Karriere', art: 'die', en: 'career' },
            { de: 'ablehnen', en: 'to refuse' },
            { de: 'Verhandlung', art: 'die', en: 'negotiation' },
            { de: 'Mitarbeiter', art: 'der', en: 'employee' }
          ],
          sentences: [
            { de: 'Sie möchte eine Beförderung.', en: 'She would like a promotion.' },
            { de: 'Er hat den Vertrag unterschrieben.', en: 'He signed the contract.' },
            { de: 'Sie lehnt das Angebot ab.', en: 'She refuses the offer.' }
          ]
        },
        { id: 'u13l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u14', level: 'B1', title: 'Wohnen & Umzug', subtitle: 'Housing & Moving', emoji: '🏠', color: '#f76707',
      grammar: {
        title: 'Präpositionen mit zwei Fällen',
        text: 'Two-way prepositions (in, an, auf, über, unter, vor, hinter, neben, zwischen) take the DATIVE for position (wo?) and the ACCUSATIVE for direction (wohin?). "Ich bin in der Küche" (dative, where) vs. "Ich gehe in die Küche" (accusative, where to).'
      },
      lessons: [
        {
          id: 'u14l1', title: 'Die Wohnung',
          words: [
            { de: 'Miete', art: 'die', en: 'rent' },
            { de: 'Vermieter', art: 'der', en: 'landlord' },
            { de: 'Umzug', art: 'der', en: 'move, relocation' },
            { de: 'Möbelstück', art: 'das', en: 'piece of furniture' },
            { de: 'Balkon', art: 'der', en: 'balcony' },
            { de: 'Keller', art: 'der', en: 'basement' },
            { de: 'Stock', art: 'der', en: 'floor; storey' }
          ],
          sentences: [
            { de: 'Die Miete ist zurzeit zu hoch.', en: 'The rent is too high at the moment.' },
            { de: 'Der Vermieter wohnt im ersten Stock.', en: 'The landlord lives on the first floor.' },
            { de: 'Wir ziehen nächsten Monat um.', en: 'We are moving next month.' }
          ]
        },
        {
          id: 'u14l2', title: 'Die Wohnung II',
          words: [
            { de: 'einziehen', en: 'to move in' },
            { de: 'ausziehen', en: 'to move out' },
            { de: 'Nachbarschaft', art: 'die', en: 'neighbourhood' },
            { de: 'Gegend', art: 'die', en: 'area, region' },
            { de: 'Stadtmitte', art: 'die', en: 'city centre' },
            { de: 'Umgebung', art: 'die', en: 'surroundings' }
          ],
          sentences: [
            { de: 'Die Wohnung hat einen großen Balkon.', en: 'The apartment has a large balcony.', clozeAlts: { balkon: ['keller'] } },
            { de: 'Wir besichtigen drei Wohnungen am Samstag.', en: 'We are viewing three apartments on Saturday.', clozeAlts: { drei: ['zwei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwoelf'] } }
          ]
        },
        {
          id: 'u14l3', title: 'Die neue Gegend',
          words: [
            { de: 'Makler', art: 'der', en: 'estate agent' },
            { de: 'Karton', art: 'der', en: 'box, cardboard' },
            { de: 'umziehen', en: 'to move (house)' },
            { de: 'ruhig', en: 'quiet' },
            { de: 'Regal', art: 'das', en: 'shelf, bookcase' },
            { de: 'Schrank', art: 'der', en: 'cupboard, wardrobe' }
          ],
          sentences: [
            { de: 'Der Makler zeigt uns die Stadtmitte.', en: 'The agent shows us the city centre.', clozeAlts: { stadtmitte: ['umgebung', 'gegend'] } },
            { de: 'Die Umgebung ist sehr grün.', en: 'The surroundings are very green.', clozeAlts: { umgebung: ['gegend', 'nachbarschaft'] } },
            { de: 'Das Regal steht an der Wand.', en: 'The shelf stands against the wall.' },
            { de: 'Die Gegend ist sehr ruhig.', en: 'The area is very quiet.', clozeAlts: { gegend: ['umgebung'] } }
          ]
        },
        {
          id: 'u14l4', title: 'Möbel & Räume',
          words: [
            { de: 'Sessel', art: 'der', en: 'armchair' },
            { de: 'Lampe', art: 'die', en: 'lamp' },
            { de: 'Teppich', art: 'der', en: 'carpet, rug' },
            { de: 'aufräumen', en: 'to tidy up' },
            { de: 'ordentlich', en: 'tidy, orderly' },
            { de: 'gemütlich', en: 'cosy' },
            { de: 'hängen', en: 'to hang' }
          ],
          sentences: [
            { de: 'Der Sessel steht neben dem Tisch.', en: 'The armchair is next to the table.', clozeAlts: { tisch: ['schrank'] } },
            { de: 'Die Lampe hängt über dem Sofa.', en: 'The lamp hangs above the sofa.' },
            { de: 'Ich räume mein Zimmer jeden Samstag auf.', en: 'I tidy my room every Saturday.' }
          ]
        },
        { id: 'u14l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u15', level: 'B1', title: 'Umwelt & Natur', subtitle: 'Environment & Nature', emoji: '🌱', color: '#37b24d',
      grammar: {
        title: 'Komparativ & Superlativ',
        text: 'Comparative: adjective + -er + als (than): "schöner als", "kälter als". Superlative: am + adjective + -sten: "am schönsten", "am kältesten". Irregular: gut, besser, am besten; viel, mehr, am meisten.'
      },
      lessons: [
        {
          id: 'u15l1', title: 'Die Natur',
          words: [
            { de: 'Umwelt', art: 'die', en: 'environment' },
            { de: 'Wald', art: 'der', en: 'forest' },
            { de: 'Meer', art: 'das', en: 'sea' },
            { de: 'Luft', art: 'die', en: 'air' },
            { de: 'Natur', art: 'die', en: 'nature' },
            { de: 'verschmutzen', en: 'to pollute' },
            { de: 'Plastik', art: 'das', en: 'plastic' }
          ],
          sentences: [
            { de: 'Die Luft in der Stadt ist oft verschmutzt.', en: 'The air in the city is often polluted.', clozeAlts: { luft: ['umwelt'] } },
            { de: 'Wir müssen die Natur schützen.', en: 'We have to protect nature.', clozeAlts: { natur: ['umwelt'] } },
            { de: 'Ich recycle Plastik und Glas.', en: 'I recycle plastic and glass.' }
          ]
        },
        {
          id: 'u15l2', title: 'Die Natur II',
          words: [
            { de: 'schützen', en: 'to protect' },
            { de: 'recyceln', en: 'to recycle' },
            { de: 'Klima', art: 'das', en: 'climate' },
            { de: 'Klimawandel', art: 'der', en: 'climate change' },
            { de: 'steigen', en: 'to rise' },
            { de: 'sinken', en: 'to fall, to sink' }
          ],
          sentences: [
            { de: 'Das Meer ist nicht mehr so sauber.', en: 'The sea is not as clean as before.' },
            { de: 'Der Klimawandel ist ein großes Problem.', en: 'Climate change is a big problem.' }
          ]
        },
        {
          id: 'u15l3', title: 'Klima & Energie',
          words: [
            { de: 'Temperatur', art: 'die', en: 'temperature' },
            { de: 'Energie', art: 'die', en: 'energy' },
            { de: 'Sonnenenergie', art: 'die', en: 'solar energy' },
            { de: 'Strom', art: 'der', en: 'electricity' },
            { de: 'Fahrrad', art: 'das', en: 'bicycle' },
            { de: 'Auto', art: 'das', en: 'car' }
          ],
          sentences: [
            { de: 'Wir nutzen immer mehr Sonnenenergie.', en: 'We use more and more solar energy.' },
            { de: 'Strom aus der Sonne ist sauber.', en: 'Electricity from the sun is clean.', clozeAlts: { strom: ['energie'] } },
            { de: 'Ich fahre öfter mit dem Fahrrad.', en: 'I ride my bike more often.', clozeAlts: { fahrrad: ['auto', 'bus'] } },
            { de: 'Die Temperatur steigt jeden Sommer.', en: 'The temperature rises every summer.' }
          ]
        },
        {
          id: 'u15l4', title: 'Grüne Ideen',
          words: [
            { de: 'zu Fuß', en: 'on foot' },
            { de: 'sparen', en: 'to save' },
            { de: 'weniger', en: 'less, fewer' },
            { de: 'mehr', en: 'more' },
            { de: 'Entscheidung', art: 'die', en: 'decision' },
            { de: 'verändern', en: 'to change' },
            { de: 'produzieren', en: 'to produce' }
          ],
          sentences: [
            { de: 'Wir produzieren weniger Müll.', en: 'We produce less trash.' },
            { de: 'Zu Fuß zur Arbeit ist gesund.', en: 'Going to work on foot is healthy.' },
            { de: 'Jede Entscheidung ist wichtig.', en: 'Every decision is important.' }
          ]
        },
        { id: 'u15l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u16', level: 'B1', title: 'Nachrichten & Medien', subtitle: 'News & Media', emoji: '📰', color: '#e8590c',
      grammar: {
        title: 'Passiv',
        text: 'Passive voice: werden + participle II. "Das Auto wird repariert" (the car is being repaired). Past: "Das Auto wurde repariert". Perfect: "Es ist repariert worden". The agent takes von (a person) or durch (a means).'
      },
      lessons: [
        {
          id: 'u16l1', title: 'In den Nachrichten',
          words: [
            { de: 'Nachricht', art: 'die', en: 'news, message' },
            { de: 'Zeitung', art: 'die', en: 'newspaper' },
            { de: 'Radio', art: 'das', en: 'radio' },
            { de: 'Fernseher', art: 'der', en: 'television' },
            { de: 'berichten', en: 'to report' },
            { de: 'aktuell', en: 'current, latest' },
            { de: 'Politik', art: 'die', en: 'politics' }
          ],
          sentences: [
            { de: 'In den Nachrichten sprechen sie über Politik.', en: 'In the news they talk about politics.' },
            { de: 'Die Zeitung kommt jeden Morgen.', en: 'The newspaper arrives every morning.' },
            { de: 'Das ist ein sehr aktuelles Thema.', en: 'That is a very current topic.' }
          ]
        },
        {
          id: 'u16l2', title: 'In den Nachrichten II',
          words: [
            { de: 'Medium', art: 'das', en: 'medium' },
            { de: 'Sendung', art: 'die', en: 'programme, broadcast' },
            { de: 'Internet', art: 'das', en: 'internet' },
            { de: 'Website', art: 'die', en: 'website' },
            { de: 'E-Mail', art: 'die', en: 'email' },
            { de: 'chatten', en: 'to chat' }
          ],
          sentences: [
            { de: 'Die Sendung fängt um acht Uhr an.', en: 'The programme starts at eight.', clozeAlts: { acht: ['zwei', 'drei', 'vier', 'fuenf', 'sechs', 'sieben', 'neun', 'zehn', 'elf', 'zwoelf'] } },
            { de: 'Ich lese die Nachrichten immer online.', en: 'I always read the news online.' },
            { de: 'Sie chattet gern mit ihren Freunden.', en: 'She likes chatting with her friends.', clozeAlts: { freunden: ['eltern'] } }
          ]
        },
        {
          id: 'u16l3', title: 'Online',
          words: [
            { de: 'downloaden', en: 'to download' },
            { de: 'teilen', en: 'to share' },
            { de: 'folgen', en: 'to follow' },
            { de: 'Account', art: 'der', en: 'account' },
            { de: 'Meinung', art: 'die', en: 'opinion' },
            { de: 'diskutieren', en: 'to discuss' }
          ],
          sentences: [
            { de: 'Ich folge vielen Accounts.', en: 'I follow many accounts.' },
            { de: 'Er teilt das Video mit uns.', en: 'He shares the video with us.', clozeAlts: { uns: ['dir', 'mir'] } },
            { de: 'Wir diskutieren oft über die Nachrichten.', en: 'We often discuss the news.', clozeAlts: { nachrichten: ['politik'] } }
          ]
        },
        {
          id: 'u16l4', title: 'Meinung & Kritik',
          words: [
            { de: 'behaupten', en: 'to claim, to assert' },
            { de: 'widersprechen', en: 'to contradict' },
            { de: 'Beweis', art: 'der', en: 'proof' },
            { de: 'Quelle', art: 'die', en: 'source' },
            { de: 'zuverlässig', en: 'reliable' },
            { de: 'bezweifeln', en: 'to doubt' }
          ],
          sentences: [
            { de: 'Ich stimme deiner Meinung zu.', en: 'I agree with your opinion.' },
            { de: 'Die Quelle ist zuverlässig.', en: 'The source is reliable.', clozeAlts: { quelle: ['zeitung'] } },
            { de: 'Ich bezweifle den Beweis.', en: 'I doubt the proof.' }
          ]
        },
        { id: 'u16l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u17', level: 'B1', title: 'Bildung & Lernen', subtitle: 'Education & Learning', emoji: '🎓', color: '#7048e8',
      grammar: {
        title: 'Indirekte Fragen',
        text: 'Indirect questions: the verb goes to the END. With a question word: "Kannst du sagen, wann die Prüfung beginnt?" (not "wann beginnt die Prüfung?"). Yes/No indirect questions use ob: "Ich weiß nicht, ob ich bestehe." (I don\'t know whether I\'ll pass.)'
      },
      lessons: [
        {
          id: 'u17l1', title: 'Schule & Universität',
          words: [
            { de: 'Note', art: 'die', en: 'grade' },
            { de: 'bestehen', en: 'to pass (an exam)' },
            { de: 'durchfallen', en: 'to fail (an exam)' },
            { de: 'Prüfung', art: 'die', en: 'exam' },
            { de: 'studieren', en: 'to study at university' },
            { de: 'Vorlesung', art: 'die', en: 'lecture' }
          ],
          sentences: [
            { de: 'Ich habe die Prüfung bestanden.', en: 'I passed the exam.' },
            { de: 'Kannst du sagen, wann die nächste Vorlesung beginnt?', en: 'Can you say when the next lecture starts?' },
            { de: 'Wir bereiten uns auf die Prüfung vor.', en: 'We are preparing for the exam.' }
          ]
        },
        {
          id: 'u17l2', title: 'Schule & Universität II',
          words: [
            { de: 'Campus', art: 'der', en: 'campus' },
            { de: 'sich vorbereiten auf', en: 'to prepare for' },
            { de: 'Test', art: 'der', en: 'test' },
            { de: 'Frage', art: 'die', en: 'question' },
            { de: 'beantworten', en: 'to answer' },
            { de: 'korrigieren', en: 'to correct, to mark' },
            { de: 'erwarten', en: 'to expect' }
          ],
          sentences: [
            { de: 'Meine Note war besser als erwartet.', en: 'My grade was better than expected.' },
            { de: 'Ich weiß nicht, wie ich die Frage beantworten soll.', en: 'I don\'t know how I should answer the question.' },
            { de: 'Die Lehrerin hat meine Fehler korrigiert.', en: 'The teacher corrected my mistakes.' }
          ]
        },
        {
          id: 'u17l3', title: 'Prüfung & Ergebnis',
          words: [
            { de: 'wiederholen', en: 'to revise, to repeat' },
            { de: 'Ergebnis', art: 'das', en: 'result' },
            { de: 'sich irren', en: 'to be wrong, to make a mistake' },
            { de: 'auswendig lernen', en: 'to learn by heart' },
            { de: 'Bildung', art: 'die', en: 'education' },
            { de: 'Talent', art: 'das', en: 'talent' },
            { de: 'Vokabel', art: 'die', en: 'vocabulary word' }
          ],
          sentences: [
            { de: 'Können Sie sagen, wann wir das Ergebnis bekommen?', en: 'Can you tell us when we get the result?' },
            { de: 'Wir lernen die Vokabeln auswendig.', en: 'We are learning the vocabulary by heart.' },
            { de: 'Weißt du, wie man am besten lernt?', en: 'Do you know how one learns best?' }
          ]
        },
        {
          id: 'u17l4', title: 'Lernen & Ziele',
          words: [
            { de: 'selbstständig', en: 'independent, on one\'s own' },
            { de: 'sich entwickeln', en: 'to develop' },
            { de: 'Ziel', art: 'das', en: 'goal' },
            { de: 'verfolgen', en: 'to pursue, to follow (a goal)' },
            { de: 'zusätzlich', en: 'additional, extra' },
            { de: 'Chance', art: 'die', en: 'chance, opportunity' }
          ],
          sentences: [
            { de: 'Ich lerne gerne selbstständig.', en: 'I like to learn independently.' },
            { de: 'Ich arbeite zusätzlich neben dem Studium.', en: 'I also work alongside my studies.' },
            { de: 'Die Bildung gibt dir viele Chancen im Leben.', en: 'Education gives you many chances in life.' }
          ]
        },
        { id: 'u17l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u18', level: 'B1', title: 'Kino & Kultur', subtitle: 'Movies & Culture', emoji: '🎬', color: '#0ca678',
      grammar: {
        title: 'Konjunktiv II',
        text: 'Konjunktiv II = politeness + unreal things. Forms: würde + Infinitiv, hätte, wäre, könnte, möchte. Invitations: "Hättest du Lust, mit mir ins Kino zu gehen?" Polite wish: "Ich würde gern die Hauptrolle spielen." Unreal: "Und wenn der Film langweilig wäre?"'
      },
      lessons: [
        {
          id: 'u18l1', title: 'Filme & Tickets',
          words: [
            { de: 'Film', art: 'der', en: 'movie, film' },
            { de: 'Ticket', art: 'das', en: 'ticket' },
            { de: 'laufen', en: 'to run; (of films) to be showing' },
            { de: 'Hauptrolle', art: 'die', en: 'leading role' },
            { de: 'schauspielern', en: 'to act' },
            { de: 'Streifen', art: 'der', en: 'film, movie (coll.)' },
            { de: 'empfehlen', en: 'to recommend' }
          ],
          sentences: [
            { de: 'Hättest du Lust, mit mir ins Kino zu gehen?', en: 'Would you like to go to the cinema with me?', clozeAlts: { kino: ['konzert'] } },
            { de: 'Welchen Film könntest du empfehlen?', en: 'Which movie could you recommend?', clozeAlts: { film: ['streifen'] } },
            { de: 'Sie würde gern die Hauptrolle spielen.', en: 'She would love to play the leading role.' }
          ]
        },
        {
          id: 'u18l2', title: 'Filme & Tickets II',
          words: [
            { de: 'Leinwand', art: 'die', en: 'screen' },
            { de: 'Vorstellung', art: 'die', en: 'screening, performance' },
            { de: 'Bühne', art: 'die', en: 'stage' },
            { de: 'aufführen', en: 'to stage, to perform' },
            { de: 'Stück', art: 'das', en: 'play, piece' },
            { de: 'Künstler', art: 'der', en: 'artist' }
          ],
          sentences: [
            { de: 'Könnten Sie uns bitte zwei Tickets für die Vorstellung geben?', en: 'Could you please give us two tickets for the screening?', clozeAlts: { vorstellung: ['ausstellung', 'premiere'], zwei: ['drei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwoelf'] } },
            { de: 'Wir könnten am Samstag ins Konzert gehen.', en: 'We could go to the concert on Saturday.', clozeAlts: { konzert: ['kino'] } },
            { de: 'Könnten wir die Ausstellung morgen besuchen?', en: 'Could we visit the exhibition tomorrow?', clozeAlts: { ausstellung: ['vorstellung', 'premiere'] } }
          ]
        },
        {
          id: 'u18l3', title: 'Bühne & Stücke',
          words: [
            { de: 'Ausstellung', art: 'die', en: 'exhibition' },
            { de: 'Premiere', art: 'die', en: 'premiere' },
            { de: 'Publikum', art: 'das', en: 'audience' },
            { de: 'Oper', art: 'die', en: 'opera' },
            { de: 'Kultur', art: 'die', en: 'culture' },
            { de: 'kulturell', en: 'cultural' }
          ],
          sentences: [
            { de: 'Möchtest du eine Karte für die Premiere?', en: 'Would you like a ticket for the premiere?', clozeAlts: { premiere: ['vorstellung', 'ausstellung'] } },
            { de: 'Wie würden Sie das Stück beschreiben?', en: 'How would you describe the play?' }
          ]
        },
        {
          id: 'u18l4', title: 'Kultur & Genre',
          words: [
            { de: 'traditionell', en: 'traditional' },
            { de: 'modern', en: 'modern' },
            { de: 'berühmt', en: 'famous' },
            { de: 'spannend', en: 'exciting' },
            { de: 'unterhaltsam', en: 'entertaining' },
            { de: 'Genre', art: 'das', en: 'genre' },
            { de: 'Europa', en: 'Europe' }
          ],
          sentences: [
            { de: 'Dieser Roman ist in ganz Europa berühmt.', en: 'This novel is famous all over Europe.' },
            { de: 'Ich würde gern mehr über andere Kulturen erfahren.', en: 'I would like to learn more about other cultures.' },
            { de: 'Und wenn der Film langweilig wäre?', en: 'And what if the film were boring?', clozeAlts: { film: ['streifen'] } },
            { de: 'Kultur kann traditionell und modern zugleich sein.', en: 'Culture can be traditional and modern at the same time.' }
          ]
        },
        { id: 'u18l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u19', level: 'B2', title: 'Technik & Zukunft', subtitle: 'Tech & Future', emoji: '🤖', color: '#1098ad',
      grammar: {
        title: 'Futur I',
        text: 'Future I: werden (ich werde, du wirst, er wird, wir werden, ihr werdet, sie werden) + Infinitive at the end. Predictions and plans: "Morgen werde ich die Datei hochladen." Also for assumptions: "Er wird zu Hause sein." (He is probably at home.)'
      },
      lessons: [
        {
          id: 'u19l1', title: 'Internet & Geräte',
          words: [
            { de: 'Gerät', art: 'das', en: 'device' },
            { de: 'Erfindung', art: 'die', en: 'invention' },
            { de: 'Chip', art: 'der', en: 'chip' },
            { de: 'Netzwerk', art: 'das', en: 'network' },
            { de: 'vernetzt', en: 'networked, connected' },
            { de: 'Sicherheit', art: 'die', en: 'security' },
            { de: 'Technik', art: 'die', en: 'technology' }
          ],
          sentences: [
            { de: 'In zehn Jahren werden Geräte noch kleiner sein.', en: 'In ten years, devices will be even smaller.', clozeAlts: { zehn: ['zwei', 'drei', 'vier', 'fuenf', 'sechs', 'sieben', 'acht', 'neun', 'elf', 'zwoelf', 'dreizehn', 'zwanzig', 'dreissig'] } },
            { de: 'Wirst du bald ein neues Gerät kaufen?', en: 'Will you buy a new device soon?' },
            { de: 'Neue Technik wird das Netzwerk sicherer machen.', en: 'New technology will make the network safer.', clozeAlts: { netzwerk: ['geraet'] } }
          ]
        },
        {
          id: 'u19l2', title: 'Internet & Geräte II',
          words: [
            { de: 'verschlüsseln', en: 'to encrypt' },
            { de: 'Software', art: 'die', en: 'software' },
            { de: 'Sensor', art: 'der', en: 'sensor' },
            { de: 'automatisieren', en: 'to automate' },
            { de: 'hochladen', en: 'to upload' },
            { de: 'Passwort', art: 'das', en: 'password' },
            { de: 'funktionieren', en: 'to work; to function' }
          ],
          sentences: [
            { de: 'Ohne den Chip würde nichts funktionieren.', en: 'Without the chip, nothing would work.', clozeAlts: { chip: ['sensor'] } },
            { de: 'Morgen werden wir die Datei hochladen.', en: 'Tomorrow we will upload the file.', clozeAlts: { datei: ['software'] } },
            { de: 'Bald werden viele Geräte automatisch arbeiten.', en: 'Soon many devices will work automatically.', clozeAlts: { geraete: ['roboter'] } }
          ]
        },
        {
          id: 'u19l3', title: 'Zuhause & Daten',
          words: [
            { de: 'Verbindung', art: 'die', en: 'connection' },
            { de: 'aktualisieren', en: 'to update' },
            { de: 'Datei', art: 'die', en: 'file' },
            { de: 'empfangen', en: 'to receive' },
            { de: 'Roboter', art: 'der', en: 'robot' },
            { de: 'künstlich', en: 'artificial' }
          ],
          sentences: [
            { de: 'Die neue Software aktualisiert sich ganz von selbst.', en: 'The new software updates itself completely on its own.' },
            { de: 'Wann wirst du die Nachrichten empfangen?', en: 'When will you receive the messages?' },
            { de: 'Roboter werden viele einfache Arbeiten übernehmen.', en: 'Robots will take over many simple jobs.' }
          ]
        },
        {
          id: 'u19l4', title: 'Roboter & Vorhersagen',
          words: [
            { de: 'intelligent', en: 'intelligent' },
            { de: 'vorhersagen', en: 'to predict, to foretell' },
            { de: 'Folge', art: 'die', en: 'consequence' },
            { de: 'Herausforderung', art: 'die', en: 'challenge' },
            { de: 'Möglichkeit', art: 'die', en: 'possibility, option' },
            { de: 'Fortschritt', art: 'der', en: 'progress, advance' }
          ],
          sentences: [
            { de: 'Können wir die Zukunft vorhersagen?', en: 'Can we predict the future?' },
            { de: 'Jede Erfindung wird auch neue Herausforderungen bringen.', en: 'Every invention will also bring new challenges.' },
            { de: 'Wirst du in Zukunft öfter mit Robotern zusammenarbeiten?', en: 'Will you work together with robots more often in the future?' }
          ]
        },
        { id: 'u19l5', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u20', level: 'B2', title: 'Menschen & Beziehungen', subtitle: 'People & Relationships', emoji: '🤝', color: '#e64980',
      grammar: {
        title: 'Reflexive Verben mit Präpositionen',
        text: 'These verbs are reflexive AND lock a preposition: sich freuen auf (future) vs. über (something present), sich interessieren für, sich ärgern über, sich beschweren über, sich treffen mit, sich engagieren für, sich entschuldigen bei. "Ich freue mich auf die Ferien."'
      },
      lessons: [
        {
          id: 'u20l1', title: 'Freunde & Treffen',
          words: [
            { de: 'sich freuen auf', en: 'to look forward to' },
            { de: 'sich freuen über', en: 'to be glad about' },
            { de: 'sich treffen mit', en: 'to meet (up with)' },
            { de: 'Verabredung', art: 'die', en: 'appointment, date' },
            { de: 'Freundschaft', art: 'die', en: 'friendship' },
            { de: 'loyal', en: 'loyal' },
            { de: 'Geschenk', art: 'das', en: 'gift; present' }
          ],
          sentences: [
            { de: 'Ich freue mich schon auf das lange Wochenende.', en: 'I\'m already looking forward to the long weekend.' },
            { de: 'Wir haben uns über das Geschenk sehr gefreut.', en: 'We were very glad about the gift.' },
            { de: 'Hast du eine Verabredung mit Anna?', en: 'Do you have plans with Anna?' }
          ]
        },
        {
          id: 'u20l2', title: 'Freunde & Treffen II',
          words: [
            { de: 'Vertrauen', art: 'das', en: 'trust' },
            { de: 'gemeinsam', en: 'together, jointly' },
            { de: 'sich interessieren für', en: 'to be interested in' },
            { de: 'sich engagieren für', en: 'to be committed to' },
            { de: 'Verein', art: 'der', en: 'club, association' },
            { de: 'mitmachen', en: 'to participate, to join in' }
          ],
          sentences: [
            { de: 'Eine echte Freundschaft braucht Vertrauen.', en: 'A real friendship needs trust.', clozeAlts: { vertrauen: ['respekt'] } },
            { de: 'Ich interessiere mich sehr für Geschichte und Politik.', en: 'I\'m very interested in history and politics.', clozeAlts: { politik: ['kultur'] } }
          ]
        },
        {
          id: 'u20l3', title: 'Interessen & Vereine',
          words: [
            { de: 'Veranstaltung', art: 'die', en: 'event' },
            { de: 'unterstützen', en: 'to support' },
            { de: 'aktiv', en: 'active' },
            { de: 'sozial', en: 'social' },
            { de: 'sich ärgern über', en: 'to be annoyed about' },
            { de: 'sich beschweren über', en: 'to complain about' },
            { de: 'Projekt', art: 'das', en: 'project' }
          ],
          sentences: [
            { de: 'Willst du bei uns im Verein mitmachen?', en: 'Do you want to join our club?', clozeAlts: { verein: ['projekt'] } },
            { de: 'Kannst du mich bei der Veranstaltung unterstützen?', en: 'Can you support me at the event?', clozeAlts: { veranstaltung: ['vorstellung', 'ausstellung'] } },
            { de: 'Ärgere dich nicht über kleine Dinge!', en: 'Don\'t get annoyed about small things!' },
            { de: 'Er engagiert sich für soziale Projekte in der Stadt.', en: 'He is committed to social projects in the city.' }
          ]
        },
        {
          id: 'u20l4', title: 'Streit & Versöhnung',
          words: [
            { de: 'Streit', art: 'der', en: 'argument, quarrel' },
            { de: 'sich versöhnen', en: 'to reconcile, to make up' },
            { de: 'verzeihen', en: 'to forgive' },
            { de: 'Respekt', art: 'der', en: 'respect' },
            { de: 'Konflikt', art: 'der', en: 'conflict' },
            { de: 'Laune', art: 'die', en: 'mood' }
          ],
          sentences: [
            { de: 'In jeder Freundschaft gibt es Konflikte.', en: 'In every friendship there are conflicts.', clozeAlts: { konflikte: ['streit'] } },
            { de: 'Nach dem Streit haben sie sich schnell versöhnt.', en: 'After the argument they quickly made up.', clozeAlts: { streit: ['konflikt'] } },
            { de: 'Kannst du mir das verzeihen?', en: 'Can you forgive me for that?' }
          ]
        },
        { id: 'u20l5', title: 'Wiederholung', review: true }
      ]
    }

  ]
};

// ---------- course switching ----------
// Make `lang`'s course the active one: window.DATA points at it and the
// derived indexes (LESSON_ORDER, WORD_INDEX) are rebuilt for it. Called at
// boot (js/app.js) and whenever the user switches language in the top bar.
window.applyCourse = function (lang) {
  const c = (window.COURSES && window.COURSES[lang]) || window.COURSES.de;
  window.DATA = c;
  window.LESSON_ORDER = (function () {
    const out = [];
    for (const u of c.units) for (const l of u.lessons) out.push({ unit: u, lesson: l });
    return out;
  })();
  // word key -> {unit, lesson}
  window.WORD_INDEX = (function () {
    const idx = {};
    for (const u of c.units) {
      for (const l of u.lessons) {
        if (!l.words) continue;
        for (const w of l.words) if (!idx[w.de]) idx[w.de] = { unit: u, lesson: l };
      }
    }
    return idx;
  })();
  // NB: document lang stays "en" (static in index.html): the app UI is
  // English by design (2026-12); only the lesson CONTENT is target-language.
};

// Keep only the SRS keys belonging to `lang` (default: active course).
// German keys are unprefixed legacy data; other courses carry an srsPrefix.
window.srsKeysForLang = function (keys, lang) {
  lang = lang || (window.DATA && window.DATA.lang) || 'de';
  const own = (window.COURSES[lang] && window.COURSES[lang].srsPrefix) || '';
  const foreign = [];
  for (const l in window.COURSES) {
    if (l !== lang && window.COURSES[l].srsPrefix) foreign.push(window.COURSES[l].srsPrefix);
  }
  return keys.filter(k => own ? k.indexOf(own) === 0 : !foreign.some(p => k.indexOf(p) === 0));
};