// Deutschly course content — A1 German, 6 units.
// Word: {de, en, art?}  (art = der/die/das for nouns)
// Sentence: {de, en}
window.DATA = {
  units: [
    {
      id: 'u1', title: 'Begrüßungen', subtitle: 'Greetings', emoji: '👋', color: '#1cb0f6',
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
            { de: 'nein', en: 'no' },
            { de: 'gut', en: 'good' },
            { de: 'bis bald', en: 'see you soon' }
          ],
          sentences: [
            { de: 'Hallo! Wie geht es dir?', en: 'Hi! How are you?' },
            { de: 'Danke, bis bald!', en: 'Thanks, see you soon!' },
            { de: 'Ja, das ist gut.', en: 'Yes, that is good.' }
          ]
        },
        {
          id: 'u1l2', title: 'Wie geht\'s?',
          words: [
            { de: 'wie', en: 'how' },
            { de: 'dir', en: 'to you' },
            { de: 'es', en: 'it' },
            { de: 'gehen', en: 'to go' },
            { de: 'sehr', en: 'very' },
            { de: 'schlecht', en: 'bad' },
            { de: 'auch', en: 'also, too' },
            { de: 'mir', en: 'to me' }
          ],
          sentences: [
            { de: 'Wie geht es dir?', en: 'How are you?' },
            { de: 'Mir geht es gut, danke.', en: 'I am fine, thanks.' },
            { de: 'Und dir?', en: 'And you?' },
            { de: 'Es geht auch.', en: "It's okay too." }
          ]
        },
        {
          id: 'u1l3', title: 'Guten Morgen!',
          words: [
            { de: 'Guten Morgen', en: 'good morning' },
            { de: 'Gute Nacht', en: 'good night' },
            { de: 'Entschuldigung', art: 'die', en: 'excuse me; sorry' },
            { de: 'es tut mir leid', en: 'I am sorry' },
            { de: 'kein Problem', en: 'no problem' },
            { de: 'bitte schön', en: 'you\'re welcome' },
            { de: 'gern', en: 'gladly, with pleasure' }
          ],
          sentences: [
            { de: 'Entschuldigung, wie geht es Ihnen?', en: 'Excuse me, how are you?' },
            { de: 'Es tut mir leid.', en: 'I am sorry.' },
            { de: 'Kein Problem!', en: 'No problem!' },
            { de: 'Guten Morgen!', en: 'Good morning!' }
          ]
        },
        { id: 'u1l4', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u2', title: 'Sich vorstellen', subtitle: 'Introductions', emoji: '🙋', color: '#ce82ff',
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
            { de: 'aus', en: 'from' },
            { de: 'Deutschland', en: 'Germany' },
            { de: 'woher', en: 'where from' }
          ],
          sentences: [
            { de: 'Ich heiße Lena.', en: 'My name is Lena.' },
            { de: 'Ich komme aus Deutschland.', en: 'I come from Germany.' },
            { de: 'Woher kommst du?', en: 'Where are you from?' },
            { de: 'Wo wohnst du?', en: 'Where do you live?' }
          ]
        },
        {
          id: 'u2l2', title: 'Länder und Sprachen',
          words: [
            { de: 'Österreich', en: 'Austria' },
            { de: 'Schweiz', art: 'die', en: 'Switzerland' },
            { de: 'Türkei', art: 'die', en: 'Turkey' },
            { de: 'Syrien', en: 'Syria' },
            { de: 'Sprache', art: 'die', en: 'language' },
            { de: 'Deutsch', en: 'German' },
            { de: 'Englisch', en: 'English' },
            { de: 'sprechen', en: 'to speak' }
          ],
          sentences: [
            { de: 'Ich komme aus der Türkei.', en: 'I come from Turkey.' },
            { de: 'Sprichst du Englisch?', en: 'Do you speak English?' },
            { de: 'Ich wohne in Deutschland.', en: 'I live in Germany.' },
            { de: 'Ich spreche ein bisschen Deutsch.', en: 'I speak a little German.' }
          ]
        },
        {
          id: 'u2l3', title: 'Alter und Beruf',
          words: [
            { de: 'Jahr', art: 'das', en: 'year' },
            { de: 'jung', en: 'young' },
            { de: 'alt', en: 'old' },
            { de: 'Beruf', art: 'der', en: 'profession' },
            { de: 'arbeiten', en: 'to work' },
            { de: 'Lehrer', art: 'der', en: 'teacher' },
            { de: 'Student', art: 'der', en: 'student' },
            { de: 'machen', en: 'to do, to make' }
          ],
          sentences: [
            { de: 'Ich bin 25 Jahre alt.', en: 'I am 25 years old.' },
            { de: 'Was machst du von Beruf?', en: 'What do you do for a living?' },
            { de: 'Ich bin Lehrer.', en: 'I am a teacher.' },
            { de: 'Mein Bruder ist Student.', en: 'My brother is a student.' }
          ]
        },
        { id: 'u2l4', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u3', title: 'Essen & Trinken', subtitle: 'Food & Drink', emoji: '🍽️', color: '#ff9600',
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
            { de: 'Milch', art: 'die', en: 'milk' },
            { de: 'Müsli', art: 'das', en: 'muesli' },
            { de: 'trinken', en: 'to drink' },
            { de: 'Frühstück', art: 'das', en: 'breakfast' }
          ],
          sentences: [
            { de: 'Ich trinke Kaffee mit Milch.', en: 'I drink coffee with milk.' },
            { de: 'Möchtest du Tee?', en: 'Would you like some tea?' },
            { de: 'Das Brot ist frisch.', en: 'The bread is fresh.' },
            { de: 'Ich esse gern Brot.', en: 'I like eating bread.' }
          ]
        },
        {
          id: 'u3l2', title: 'Im Restaurant',
          words: [
            { de: 'Restaurant', art: 'das', en: 'restaurant' },
            { de: 'essen', en: 'to eat' },
            { de: 'Speisekarte', art: 'die', en: 'menu' },
            { de: 'bestellen', en: 'to order' },
            { de: 'Wasser', art: 'das', en: 'water' },
            { de: 'Bier', art: 'das', en: 'beer' },
            { de: 'Wein', art: 'der', en: 'wine' },
            { de: 'Saft', art: 'der', en: 'juice' },
            { de: 'Rechnung', art: 'die', en: 'bill' }
          ],
          sentences: [
            { de: 'Ich möchte eine Pizza, bitte.', en: 'I would like a pizza, please.' },
            { de: 'Die Speisekarte, bitte!', en: 'The menu, please!' },
            { de: 'Wir zahlen, bitte.', en: 'We would like the bill, please.' },
            { de: 'Das Wasser, bitte.', en: 'The water, please.' }
          ]
        },
        {
          id: 'u3l3', title: 'Einkaufen',
          words: [
            { de: 'kaufen', en: 'to buy' },
            { de: 'Supermarkt', art: 'der', en: 'supermarket' },
            { de: 'Obst', art: 'das', en: 'fruit' },
            { de: 'Gemüse', art: 'das', en: 'vegetables' },
            { de: 'Apfel', art: 'der', en: 'apple' },
            { de: 'Banane', art: 'die', en: 'banana' },
            { de: 'Fleisch', art: 'das', en: 'meat' },
            { de: 'Käse', art: 'der', en: 'cheese' }
          ],
          sentences: [
            { de: 'Ich kaufe Obst und Gemüse.', en: 'I buy fruit and vegetables.' },
            { de: 'Der Apfel ist sehr gut.', en: 'The apple is very good.' },
            { de: 'Wir kaufen Käse und Brot.', en: 'We buy cheese and bread.' }
          ]
        },
        { id: 'u3l4', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u4', title: 'Familie & Zuhause', subtitle: 'Family & Home', emoji: '👪', color: '#00cd9c',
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
            { de: 'Eltern', art: 'die', en: 'parents' },
            { de: 'Kind', art: 'das', en: 'child' },
            { de: 'Mann', art: 'der', en: 'man' },
            { de: 'Frau', art: 'die', en: 'woman' }
          ],
          sentences: [
            { de: 'Meine Schwester heißt Mia.', en: 'My sister is called Mia.' },
            { de: 'Ich habe einen Bruder.', en: 'I have a brother.' },
            { de: 'Meine Eltern wohnen in der Türkei.', en: 'My parents live in Turkey.' },
            { de: 'Das ist mein Vater.', en: 'This is my father.' }
          ]
        },
        {
          id: 'u4l2', title: 'Mein Zuhause',
          words: [
            { de: 'Haus', art: 'das', en: 'house' },
            { de: 'Wohnung', art: 'die', en: 'apartment' },
            { de: 'Zimmer', art: 'das', en: 'room' },
            { de: 'Küche', art: 'die', en: 'kitchen' },
            { de: 'Bad', art: 'das', en: 'bathroom' },
            { de: 'Schlafzimmer', art: 'das', en: 'bedroom' },
            { de: 'Tisch', art: 'der', en: 'table' }
          ],
          sentences: [
            { de: 'Meine Wohnung ist klein.', en: 'My apartment is small.' },
            { de: 'Die Küche ist groß und neu.', en: 'The kitchen is big and new.' },
            { de: 'Der Tisch ist neu.', en: 'The table is new.' }
          ]
        },
        {
          id: 'u4l3', title: 'Beschreiben',
          words: [
            { de: 'groß', en: 'big, tall' },
            { de: 'klein', en: 'small' },
            { de: 'freundlich', en: 'friendly' },
            { de: 'lustig', en: 'funny' },
            { de: 'müde', en: 'tired' },
            { de: 'schön', en: 'beautiful' },
            { de: 'neu', en: 'new' }
          ],
          sentences: [
            { de: 'Mein Bruder ist lustig.', en: 'My brother is funny.' },
            { de: 'Die Wohnung ist schön.', en: 'The apartment is beautiful.' },
            { de: 'Ich bin müde.', en: 'I am tired.' },
            { de: 'Das Haus ist groß.', en: 'The house is big.' }
          ]
        },
        { id: 'u4l4', title: 'Wiederholung', review: true }
      ]
    },
    {
      id: 'u5', title: 'Zahlen, Zeit & Tage', subtitle: 'Numbers & Time', emoji: '🔢', color: '#58cc02',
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
            { de: 'fünf', en: 'five' },
            { de: 'sechs', en: 'six' },
            { de: 'sieben', en: 'seven' },
            { de: 'acht', en: 'eight' },
            { de: 'neun', en: 'nine' },
            { de: 'zehn', en: 'ten' }
          ],
          sentences: [
            { de: 'Ich habe zwei Brüder.', en: 'I have two brothers.' },
            { de: 'Das Kind ist drei Jahre alt.', en: 'The child is three years old.' }
          ]
        },
        {
          id: 'u5l2', title: 'Zahlen bis 100',
          words: [
            { de: 'elf', en: 'eleven' },
            { de: 'zwölf', en: 'twelve' },
            { de: 'dreizehn', en: 'thirteen' },
            { de: 'zwanzig', en: 'twenty' },
            { de: 'dreißig', en: 'thirty' },
            { de: 'vierzig', en: 'forty' },
            { de: 'fünfzig', en: 'fifty' },
            { de: 'hundert', en: 'hundred' }
          ],
          sentences: [
            { de: 'Er ist zweiundzwanzig.', en: 'He is twenty-two.' },
            { de: 'Sie ist dreißig Jahre alt.', en: 'She is thirty years old.' }
          ]
        },
        {
          id: 'u5l3', title: 'Wie spät ist es?',
          words: [
            { de: 'Uhr', art: 'die', en: 'clock' },
            { de: 'Stunde', art: 'die', en: 'hour' },
            { de: 'Minute', art: 'die', en: 'minute' },
            { de: 'halb', en: 'half' },
            { de: 'Viertel', art: 'das', en: 'quarter' },
            { de: 'Wie spät ist es?', en: 'What time is it?' }
          ],
          sentences: [
            { de: 'Wie spät ist es?', en: 'What time is it?' },
            { de: 'Es ist halb drei.', en: 'It is half past two.' },
            { de: 'Es ist Viertel nach acht.', en: 'It is a quarter past eight.' }
          ]
        },
        {
          id: 'u5l4', title: 'Heute und morgen',
          words: [
            { de: 'heute', en: 'today' },
            { de: 'morgen', en: 'tomorrow' },
            { de: 'gestern', en: 'yesterday' },
            { de: 'Tag', art: 'der', en: 'day' },
            { de: 'Woche', art: 'die', en: 'week' },
            { de: 'Wochenende', art: 'das', en: 'weekend' },
            { de: 'Montag', art: 'der', en: 'Monday' },
            { de: 'Samstag', art: 'der', en: 'Saturday' }
          ],
          sentences: [
            { de: 'Heute ist Montag.', en: 'Today is Monday.' },
            { de: 'Gestern war ich müde.', en: 'Yesterday I was tired.' },
            { de: 'Am Wochenende schlafe ich lange.', en: 'On the weekend I sleep long.' },
            { de: 'Morgen arbeite ich.', en: 'Tomorrow I work.' }
          ]
        }
      ]
    },
    {
      id: 'u6', title: 'Unterwegs', subtitle: 'Getting Around', emoji: '🚇', color: '#ff4b4b',
      grammar: {
        title: 'Wegbeschreibung',
        text: 'Directions: links (left), rechts (right), geradeaus (straight on). With "nehmen" (to take) the article changes: der Bus → den Bus nehme ich (accusative). Formal commands end in -en Sie: Gehen Sie! Kommen Sie!'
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
            { de: 'links', en: 'left' },
            { de: 'rechts', en: 'right' },
            { de: 'geradeaus', en: 'straight ahead' }
          ],
          sentences: [
            { de: 'Der Bahnhof ist links.', en: 'The train station is on the left.' },
            { de: 'Gehen Sie geradeaus.', en: 'Go straight ahead.' },
            { de: 'Der Park ist rechts.', en: 'The park is on the right.' }
          ]
        },
        {
          id: 'u6l2', title: 'Mit dem Bus',
          words: [
            { de: 'fahren', en: 'to drive, to ride' },
            { de: 'gehen', en: 'to go, to walk' },
            { de: 'Bus', art: 'der', en: 'bus' },
            { de: 'Bahn', art: 'die', en: 'train' },
            { de: 'Taxi', art: 'das', en: 'taxi' },
            { de: 'Flugzeug', art: 'das', en: 'airplane' },
            { de: 'nehmen', en: 'to take' }
          ],
          sentences: [
            { de: 'Ich nehme den Bus.', en: 'I take the bus.' },
            { de: 'Wir fahren mit der Bahn.', en: 'We travel by train.' },
            { de: 'Ich gehe zu Fuß.', en: 'I go on foot.' }
          ]
        },
        {
          id: 'u6l3', title: 'Im Hotel',
          words: [
            { de: 'Hotel', art: 'das', en: 'hotel' },
            { de: 'buchen', en: 'to book' },
            { de: 'Schlüssel', art: 'der', en: 'key' },
            { de: 'Preis', art: 'der', en: 'price' },
            { de: 'teuer', en: 'expensive' },
            { de: 'billig', en: 'cheap' },
            { de: 'Reise', art: 'die', en: 'trip' }
          ],
          sentences: [
            { de: 'Ich möchte ein Zimmer.', en: 'I would like a room.' },
            { de: 'Der Preis ist zu teuer.', en: 'The price is too expensive.' },
            { de: 'Wo ist mein Schlüssel?', en: 'Where is my key?' },
            { de: 'Wir buchen ein Hotel.', en: 'We book a hotel.' }
          ]
        },
        { id: 'u6l4', title: 'Wiederholung', review: true }
      ]
    }
  ]
};

// Flat lesson order for unlock logic
window.LESSON_ORDER = (function () {
  const out = [];
  for (const u of window.DATA.units) for (const l of u.lessons) out.push({ unit: u, lesson: l });
  return out;
})();

// word key -> {unit, lesson}
window.WORD_INDEX = (function () {
  const idx = {};
  for (const u of window.DATA.units) {
    for (const l of u.lessons) {
      if (!l.words) continue;
      for (const w of l.words) if (!idx[w.de]) idx[w.de] = { unit: u, lesson: l };
    }
  }
  return idx;
})();