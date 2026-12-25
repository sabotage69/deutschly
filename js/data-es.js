// Deutschly Spanish course — mirrors the German A1, A2 & B1 course unit by unit.
// Word: {de, en, art?}  — `de` is the TARGET-language field (historical name);
// here it holds the Spanish word. art = el/la (los/las allowed, skipped in gender drills).
// Sentence: {de, en}   — lesson ids are prefixed 'es' so they never collide with German state.
window.COURSES = window.COURSES || {};
window.COURSES.es = {
  lang: 'es',
  uiName: 'Español',
  uiNameEn: 'Spanish',       // English name used in task instructions ("Write in Spanish")
  srsPrefix: 'es|',           // SRS keys stored per language; German keys stay unprefixed (legacy)
  speechLang: 'es-ES',        // Web Speech fallback locale
  articles: ['el', 'la'],
  artEmoji: { el: '👦', la: '👧', los: '👦', las: '👧' },
  chars: ['á', 'é', 'í', 'ó', 'ú', 'ñ'],  // on-screen keyboard for type exercises
  units: [
    {
      id: 'esu1', level: 'A1', title: 'Saludos', subtitle: 'Greetings', emoji: '👋', color: '#1cb0f6',
      grammar: {
        title: '¿Tú o usted?',
        text: 'Use "tú" with friends, family and young people. Use "usted" with strangers, in shops and in formal situations. When in doubt, "usted" is the safe choice.'
      },
      lessons: [
        {
          id: 'esu1l1', title: '¡Hola!',
          words: [
            { de: 'hola', en: 'hello' },
            { de: 'adiós', en: 'bye' },
            { de: 'gracias', en: 'thank you' },
            { de: 'por favor', en: 'please' },
            { de: 'sí', en: 'yes' },
            { de: 'no', en: 'no' }
          ],
          sentences: [
            { de: '¡Hola! ¿Cómo estás?', en: 'Hi! How are you?' }
          ]
        },
        {
          id: 'esu1l2', title: '¡Hola! II',
          words: [
            { de: 'bien', en: 'well, fine' },
            { de: 'hasta pronto', en: 'see you soon' },
            { de: 'cómo', en: 'how' },
            { de: 'tú', en: 'you' },
            { de: 'estar', en: 'to be' },
            { de: 'muy', en: 'very' }
          ],
          sentences: [
            { de: '¿Cómo estás?', en: 'How are you?' },
            { de: 'Estoy bien, gracias.', clozeAlts: { bien: ['mal'] }, en: 'I am fine, thanks.' },
            { de: '¿Y tú?', en: 'And you?' },
            { de: 'Sí, eso está bien.', clozeAlts: { bien: ['mal'] }, en: 'Yes, that is fine.' },
            { de: 'Gracias, ¡hasta pronto!', en: 'Thanks, see you soon!' }
          ]
        },
        {
          id: 'esu1l3', title: '¿Cómo estás?',
          words: [
            { de: 'mal', en: 'bad' },
            { de: 'también', en: 'also, too' },
            { de: 'aquí', en: 'here' },
            { de: 'ahora', en: 'now' },
            { de: 'buenos días', en: 'good morning' },
            { de: 'buenas noches', en: 'good night' }
          ],
          sentences: [
            { de: 'Yo también.', en: 'Me too.' },
            { de: 'Lo siento.', en: 'I am sorry.' }
          ]
        },
        {
          id: 'esu1l4', title: '¡Buenos días!',
          words: [
            { de: 'perdón', en: 'excuse me; sorry' },
            { de: 'lo siento', en: 'I am sorry' },
            { de: 'no pasa nada', en: 'no problem' },
            { de: 'de nada', en: 'you’re welcome' },
            { de: 'con gusto', en: 'gladly, with pleasure' }
          ],
          sentences: [
            { de: '¡No pasa nada!', en: 'No problem!' },
            { de: '¡Buenos días!', en: 'Good morning!' },
            { de: 'Perdón, ¿cómo está usted?', clozeAlts: { Perdón: ['hola'] }, en: 'Excuse me, how are you?' }
          ]
        },
        { id: 'esu1l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu2', level: 'A1', title: 'Presentarse', subtitle: 'Introductions', emoji: '🙋', color: '#ce82ff',
      grammar: {
        title: 'llamarse & países',
        text: '"Llamarse" (to be called): me llamo, te llamas, se llama. Countries usually take no article: vengo de España, soy de México, viajo a Chile.'
      },
      lessons: [
        {
          id: 'esu2l1', title: 'Mi nombre',
          words: [
            { de: 'yo', en: 'I' },
            { de: 'llamarse', en: 'to be called' },
            { de: 'nombre', art: 'el', en: 'name' },
            { de: 'venir', en: 'to come' },
            { de: 'vivir', en: 'to live' },
            { de: 'de', en: 'from' }
          ],
          sentences: [
            { de: 'Me llamo Lena.', en: 'My name is Lena.' },
            { de: 'Vengo de España.', clozeAlts: { España: ['México', 'Argentina', 'Chile', 'Alemania'] }, en: 'I come from Spain.' },
            { de: '¿De dónde eres tú?', en: 'Where are you from?' }
          ]
        },
        {
          id: 'esu2l2', title: 'Mi nombre II',
          words: [
            { de: 'España', en: 'Spain' },
            { de: 'de dónde', en: 'where from' },
            { de: 'México', en: 'Mexico' },
            { de: 'Argentina', en: 'Argentina' },
            { de: 'Chile', en: 'Chile' },
            { de: 'Alemania', en: 'Germany' }
          ],
          sentences: [
            { de: '¿Dónde vives?', en: 'Where do you live?' },
            { de: 'Vengo de México.', clozeAlts: { México: ['España', 'Argentina', 'Chile', 'Alemania'] }, en: 'I come from Mexico.' }
          ]
        },
        {
          id: 'esu2l3', title: 'Países e idiomas',
          words: [
            { de: 'idioma', art: 'el', en: 'language' },
            { de: 'español', en: 'Spanish' },
            { de: 'inglés', en: 'English' },
            { de: 'hablar', en: 'to speak' },
            { de: 'año', art: 'el', en: 'year' },
            { de: 'joven', en: 'young' }
          ],
          sentences: [
            { de: 'Vivo en Alemania.', clozeAlts: { Alemania: ['España', 'México', 'Argentina', 'Chile'] }, en: 'I live in Germany.' },
            { de: 'Hablo un poco de español.', clozeAlts: { español: ['inglés'] }, en: 'I speak a little Spanish.' },
            { de: '¿Hablas inglés?', clozeAlts: { inglés: ['español'] }, en: 'Do you speak English?' }
          ]
        },
        {
          id: 'esu2l4', title: 'Edad y profesión',
          words: [
            { de: 'viejo', en: 'old' },
            { de: 'profesión', art: 'la', en: 'profession' },
            { de: 'trabajar', en: 'to work' },
            { de: 'profesor', art: 'el', en: 'teacher' },
            { de: 'estudiante', art: 'el', en: 'student' },
            { de: 'hacer', en: 'to do, to make' }
          ],
          sentences: [
            { de: '¿Cuál es tu profesión?', en: 'What is your profession?' },
            { de: 'Soy profesor.', clozeAlts: { profesor: ['estudiante'] }, en: 'I am a teacher.' }
          ]
        },
        { id: 'esu2l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu3', level: 'A1', title: 'Comer y beber', subtitle: 'Food & Drink', emoji: '🍽️', color: '#ff9600',
      grammar: {
        title: 'el y la',
        text: 'Every Spanish noun has a gender: el (masc.), la (fem.). Always learn the noun with its article: el pan, la leche, el agua (feminine — but "el" because of the stressed a!). It will make everything clearer later!'
      },
      lessons: [
        {
          id: 'esu3l1', title: 'En el desayuno',
          words: [
            { de: 'pan', art: 'el', en: 'bread' },
            { de: 'mantequilla', art: 'la', en: 'butter' },
            { de: 'huevo', art: 'el', en: 'egg' },
            { de: 'café', art: 'el', en: 'coffee' },
            { de: 'té', art: 'el', en: 'tea' },
            { de: 'fresco', en: 'fresh' }
          ],
          sentences: [
            { de: 'El pan está fresco.', clozeAlts: { pan: ['huevo', 'queso', 'plátano', 'jugo'] }, en: 'The bread is fresh.' }
          ]
        },
        {
          id: 'esu3l2', title: 'En el desayuno II',
          words: [
            { de: 'leche', art: 'la', en: 'milk' },
            { de: 'beber', en: 'to drink' },
            { de: 'desayuno', art: 'el', en: 'breakfast' },
            { de: 'restaurante', art: 'el', en: 'restaurant' },
            { de: 'comer', en: 'to eat' }
          ],
          sentences: [
            // clozeAlts — see the note in the German course (unit 3): words that
            // ALSO complete the sentence are accepted in the missing-word exercise.
            { de: 'Me gusta comer pan.', en: 'I like eating bread.', clozeAlts: { pan: ['queso', 'carne', 'manzana', 'plátano', 'fruta', 'verduras', 'huevo', 'mantequilla'] } },
            { de: 'Quisiera una pizza, por favor.', en: 'I would like a pizza, please.', clozeAlts: { pizza: ['manzana', 'cerveza', 'fruta'] } },
            { de: 'Bebo café con leche.', clozeAlts: { café: ['té'] }, en: 'I drink coffee with milk.' }
          ]
        },
        {
          id: 'esu3l3', title: 'En el restaurante',
          words: [
            { de: 'menú', art: 'el', en: 'menu' },
            { de: 'pedir', en: 'to order' },
            { de: 'agua', art: 'el', en: 'water' },
            { de: 'cerveza', art: 'la', en: 'beer' },
            { de: 'vino', art: 'el', en: 'wine' }
          ],
          sentences: [
            { de: '¡El menú, por favor!', clozeAlts: { menú: ['agua', 'vino', 'jugo', 'pan', 'café', 'té'] }, en: 'The menu, please!' }
          ]
        },
        {
          id: 'esu3l4', title: 'En el restaurante II',
          words: [
            { de: 'jugo', art: 'el', en: 'juice' },
            { de: 'cuenta', art: 'la', en: 'bill' },
            { de: 'comprar', en: 'to buy' },
            { de: 'supermercado', art: 'el', en: 'supermarket' },
            { de: 'fruta', art: 'la', en: 'fruit' }
          ],
          sentences: [
            { de: 'El agua, por favor.', en: 'The water, please.', clozeAlts: { agua: ['pan', 'café', 'té', 'jugo', 'vino', 'menú'] } },
            { de: 'La cuenta, por favor.', clozeAlts: { cuenta: ['cerveza', 'carne'] }, en: 'The bill, please.' }
          ]
        },
        {
          id: 'esu3l5', title: 'En el mercado',
          words: [
            { de: 'verduras', art: 'las', en: 'vegetables' },
            { de: 'manzana', art: 'la', en: 'apple' },
            { de: 'plátano', art: 'el', en: 'banana' },
            { de: 'carne', art: 'la', en: 'meat' },
            { de: 'queso', art: 'el', en: 'cheese' }
          ],
          sentences: [
            { de: 'La manzana está muy buena.', clozeAlts: { manzana: ['fruta', 'carne', 'cerveza', 'leche', 'mantequilla'] }, en: 'The apple is very good.' },
            { de: 'Compramos queso y pan.', en: 'We buy cheese and bread.', clozeAlts: { queso: ['fruta', 'carne', 'manzana', 'verduras', 'leche', 'huevo', 'plátano', 'mantequilla', 'agua', 'vino', 'cerveza'], pan: ['fruta', 'carne', 'manzana', 'verduras', 'leche', 'huevo', 'plátano', 'mantequilla', 'agua', 'vino', 'cerveza'] } },
            { de: '¿Quieres té?', en: 'Would you like some tea?' },
            { de: 'Compro fruta y verduras.', clozeAlts: { fruta: ['pan', 'queso', 'carne', 'manzana', 'plátano', 'huevo', 'leche'], verduras: ['pan', 'queso', 'carne', 'huevo', 'leche'] }, en: 'I buy fruit and vegetables.' }
          ]
        },
        { id: 'esu3l6', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu4', level: 'A1', title: 'Familia y casa', subtitle: 'Family & Home', emoji: '👪', color: '#00cd9c',
      grammar: {
        title: 'tener & mi/mis',
        text: '"tener" (to have): yo tengo, tú tienes, él/ella tiene. Possessives agree with the thing owned: mi hermano (masc.), mi hermana (fem.), mis padres (plural). Age uses tener, not ser: "tengo 25 años" = I am 25 years old.'
      },
      lessons: [
        {
          id: 'esu4l1', title: 'Mi familia',
          words: [
            { de: 'familia', art: 'la', en: 'family' },
            { de: 'padre', art: 'el', en: 'father' },
            { de: 'madre', art: 'la', en: 'mother' },
            { de: 'hermano', art: 'el', en: 'brother' },
            { de: 'hermana', art: 'la', en: 'sister' },
            { de: 'padres', art: 'los', en: 'parents' }
          ],
          sentences: [
            { de: 'Mi hermana se llama Mia.', clozeAlts: { hermana: ['hermano', 'madre', 'padre'] }, en: 'My sister is called Mia.' },
            { de: 'Tengo un hermano.', clozeAlts: { hermano: ['padre', 'niño', 'apartamento', 'cuarto', 'dormitorio', 'baño'] }, en: 'I have a brother.' },
            { de: 'Mis padres viven en México.', en: 'My parents live in Mexico.' },
            { de: 'Mi hermano es estudiante.', clozeAlts: { hermano: ['hermana', 'padre'], estudiante: ['amable', 'divertido'] }, en: 'My brother is a student.' }
          ]
        },
        {
          id: 'esu4l2', title: 'Mi familia II',
          words: [
            { de: 'niño', art: 'el', en: 'child' },
            { de: 'hombre', art: 'el', en: 'man' },
            { de: 'mujer', art: 'la', en: 'woman' },
            { de: 'casa', art: 'la', en: 'house' },
            { de: 'apartamento', art: 'el', en: 'apartment' },
            { de: 'cuarto', art: 'el', en: 'room' }
          ],
          sentences: [
            { de: 'Este es mi padre.', clozeAlts: { padre: ['hermano'] }, en: 'This is my father.' }
          ]
        },
        {
          id: 'esu4l3', title: 'Mi casa',
          words: [
            { de: 'cocina', art: 'la', en: 'kitchen' },
            { de: 'baño', art: 'el', en: 'bathroom' },
            { de: 'dormitorio', art: 'el', en: 'bedroom' },
            { de: 'mesa', art: 'la', en: 'table' },
            { de: 'grande', en: 'big, large' },
            { de: 'pequeño', en: 'small' }
          ],
          sentences: [
            { de: 'La mesa es nueva.', clozeAlts: { mesa: ['casa', 'cocina'], nueva: ['grande'] }, en: 'The table is new.' },
            { de: 'La cocina es grande y nueva.', clozeAlts: { cocina: ['casa', 'mesa'] }, en: 'The kitchen is big and new.' },
            { de: 'Mi apartamento es pequeño.', clozeAlts: { apartamento: ['cuarto', 'baño', 'dormitorio'], pequeño: ['grande'] }, en: 'My apartment is small.' }
          ]
        },
        {
          id: 'esu4l4', title: 'Describir',
          words: [
            { de: 'amable', en: 'friendly' },
            { de: 'divertido', en: 'funny' },
            { de: 'cansado', en: 'tired' },
            { de: 'bonito', en: 'beautiful' },
            { de: 'nuevo', en: 'new' }
          ],
          sentences: [
            { de: 'Estoy cansado.', en: 'I am tired.' },
            { de: 'La casa es grande.', clozeAlts: { casa: ['mesa', 'cocina'] }, en: 'The house is big.' },
            { de: 'El apartamento es bonito.', clozeAlts: { apartamento: ['cuarto', 'baño', 'dormitorio'], bonito: ['grande', 'pequeño', 'nuevo'] }, en: 'The apartment is beautiful.' },
            { de: 'Mi hermano es divertido.', clozeAlts: { hermano: ['padre'], divertido: ['amable'] }, en: 'My brother is funny.' }
          ]
        },
        { id: 'esu4l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu5', level: 'A1', title: 'Números y tiempo', subtitle: 'Numbers & Time', emoji: '🔢', color: '#58cc02',
      grammar: {
        title: 'números & hora',
        text: 'Numbers 16–29 are one word: dieciséis, veintiuno, veintidós… From 31 on, use "y": treinta y uno (31), cuarenta y dos (42). Telling time: "es la una" (1:00), "son las dos" (2:00); "y media" = :30, "y cuarto" = :15, "menos cuarto" = :45.'
      },
      lessons: [
        {
          id: 'esu5l1', title: 'Números 0–10',
          words: [
            { de: 'cero', en: 'zero' },
            { de: 'uno', en: 'one' },
            { de: 'dos', en: 'two' },
            { de: 'tres', en: 'three' },
            { de: 'cuatro', en: 'four' },
            { de: 'cinco', en: 'five' }
          ],
          sentences: [
            { de: 'Tengo dos hermanos.', en: 'I have two brothers.' },
            { de: 'El niño tiene tres años.', clozeAlts: { tres: ['dos', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'veinticinco', 'veintidós'] }, en: 'The child is three years old.' }
          ]
        },
        {
          id: 'esu5l2', title: 'Números 0–10 II',
          words: [
            { de: 'seis', en: 'six' },
            { de: 'siete', en: 'seven' },
            { de: 'ocho', en: 'eight' },
            { de: 'nueve', en: 'nine' },
            { de: 'diez', en: 'ten' },
            { de: 'once', en: 'eleven' },
            { de: 'veintidós', en: 'twenty-two' }
          ],
          sentences: [
            { de: 'Él tiene veintidós años.', clozeAlts: { veintidós: ['dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'veinticinco'] }, en: 'He is twenty-two.' }
          ]
        },
        {
          id: 'esu5l3', title: 'Números hasta 100',
          words: [
            { de: 'doce', en: 'twelve' },
            { de: 'trece', en: 'thirteen' },
            { de: 'veinte', en: 'twenty' },
            { de: 'treinta', en: 'thirty' },
            { de: 'cuarenta', en: 'forty' },
            { de: 'cincuenta', en: 'fifty' },
            { de: 'veinticinco', en: 'twenty-five' }
          ],
          sentences: [
            { de: '¿Qué hora es?', clozeAlts: { hora: ['día'] }, en: 'What time is it?' },
            { de: 'Es la una y media.', en: 'It is half past one.' },
            { de: 'Ella tiene treinta años.', clozeAlts: { treinta: ['dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'veinte', 'cuarenta', 'cincuenta', 'veinticinco', 'veintidós'] }, en: 'She is thirty years old.' },
            { de: 'Tengo veinticinco años.', clozeAlts: { veinticinco: ['dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'veintidós'] }, en: 'I am 25 years old.' }
          ]
        },
        {
          id: 'esu5l4', title: 'Números hasta 100 II',
          words: [
            { de: 'cien', en: 'hundred' },
            { de: 'reloj', art: 'el', en: 'clock' },
            { de: 'hora', art: 'la', en: 'hour' },
            { de: 'minuto', art: 'el', en: 'minute' },
            { de: 'y media', en: 'thirty past' }
          ],
          sentences: [
            { de: 'Son las ocho y cuarto.', clozeAlts: { ocho: ['dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'nueve', 'diez', 'once', 'doce'] }, en: 'It is a quarter past eight.' },
            { de: 'Hoy es lunes.', clozeAlts: { lunes: ['sábado'] }, en: 'Today is Monday.' }
          ]
        },
        {
          id: 'esu5l5', title: '¿Qué hora es?',
          words: [
            { de: 'y cuarto', en: 'fifteen past' },
            { de: '¿qué hora es?', en: 'what time is it?' },
            { de: 'hoy', en: 'today' },
            { de: 'mañana', en: 'tomorrow' },
            { de: 'ayer', en: 'yesterday' }
          ],
          sentences: [
            { de: 'Ayer estaba cansado.', clozeAlts: { Ayer: ['hoy'] }, en: 'Yesterday I was tired.' },
            { de: 'El fin de semana duermo mucho.', en: 'On the weekend I sleep a lot.' }
          ]
        },
        {
          id: 'esu5l6', title: 'Hoy y mañana',
          words: [
            { de: 'día', art: 'el', en: 'day' },
            { de: 'semana', art: 'la', en: 'week' },
            { de: 'fin de semana', art: 'el', en: 'weekend' },
            { de: 'lunes', art: 'el', en: 'Monday' },
            { de: 'sábado', art: 'el', en: 'Saturday' }
          ],
          sentences: [
            { de: 'Mañana trabajo.', clozeAlts: { Mañana: ['hoy'] }, en: 'Tomorrow I work.' }
          ]
        }
      ]
    },
    {
      id: 'esu6', level: 'A1', title: 'Por la ciudad', subtitle: 'Getting Around', emoji: '🚇', color: '#ff4b4b',
      grammar: {
        title: 'cómo llegar',
        text: 'Directions: a la izquierda (left), a la derecha (right), todo recto (straight on). With "tomar" (to take): tomo el autobús. Be formal with strangers: "Disculpe, ¿dónde está…?" — that is the usted form.'
      },
      lessons: [
        {
          id: 'esu6l1', title: 'En la ciudad',
          words: [
            { de: 'ciudad', art: 'la', en: 'city' },
            { de: 'estación de tren', art: 'la', en: 'train station' },
            { de: 'parada', art: 'la', en: 'stop (bus/tram)' },
            { de: 'museo', art: 'el', en: 'museum' },
            { de: 'parque', art: 'el', en: 'park' },
            { de: 'a la izquierda', en: 'left' }
          ],
          sentences: [
            { de: 'La estación de tren está a la izquierda.', clozeAlts: { estación: ['parada'] }, en: 'The train station is on the left.' },
            { de: 'Vaya todo recto, por favor.', en: 'Go straight ahead, please.' }
          ]
        },
        {
          id: 'esu6l2', title: 'En la ciudad II',
          words: [
            { de: 'a la derecha', en: 'right' },
            { de: 'todo recto', en: 'straight ahead' },
            { de: 'ir', en: 'to go' },
            { de: 'a pie', en: 'on foot' },
            { de: 'tomar', en: 'to take' },
            { de: 'viajar', en: 'to travel' }
          ],
          sentences: [
            { de: 'Viajamos en tren.', clozeAlts: { tren: ['autobús', 'avión', 'taxi'] }, en: 'We travel by train.' },
            { de: 'Voy a pie.', en: 'I go on foot.' },
            { de: 'El parque está a la derecha.', clozeAlts: { parque: ['museo', 'hotel', 'autobús', 'taxi'] }, en: 'The park is on the right.' }
          ]
        },
        {
          id: 'esu6l3', title: 'En autobús',
          words: [
            { de: 'autobús', art: 'el', en: 'bus' },
            { de: 'taxi', art: 'el', en: 'taxi' },
            { de: 'avión', art: 'el', en: 'airplane' },
            { de: 'hotel', art: 'el', en: 'hotel' },
            { de: 'reservar', en: 'to book' },
            { de: 'habitación', art: 'la', en: 'room' }
          ],
          sentences: [
            { de: 'Quisiera una habitación.', en: 'I would like a room.' },
            { de: 'El precio es demasiado caro.', clozeAlts: { precio: ['viaje', 'hotel', 'taxi', 'avión', 'autobús'] }, en: 'The price is too expensive.' },
            { de: 'Tomo el autobús.', clozeAlts: { autobús: ['taxi', 'avión'] }, en: 'I take the bus.' }
          ]
        },
        {
          id: 'esu6l4', title: 'En el hotel',
          words: [
            { de: 'llave', art: 'la', en: 'key' },
            { de: 'precio', art: 'el', en: 'price' },
            { de: 'caro', en: 'expensive' },
            { de: 'barato', en: 'cheap' },
            { de: 'viaje', art: 'el', en: 'trip' }
          ],
          sentences: [
            { de: '¿Dónde está mi llave?', en: 'Where is my key?' },
            { de: 'Reservamos un hotel.', clozeAlts: { hotel: ['taxi', 'avión', 'viaje'] }, en: 'We book a hotel.' }
          ]
        },
        { id: 'esu6l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu7', level: 'A2', title: 'La rutina', subtitle: 'Daily Routine', emoji: '⏰', color: '#5c7cfa',
      grammar: {
        title: 'verbos reflexivos',
        text: 'Daily routines use reflexive verbs: levantarse (to get up) → me levanto, te levantas, se levanta. The reflexive pronoun (me, te, se, nos) agrees with the subject and goes before the conjugated verb.'
      },
      lessons: [
        {
          id: 'esu7l1', title: 'La mañana',
          words: [
            { de: 'levantarse', en: 'to get up' },
            { de: 'ducharse', en: 'to shower' },
            { de: 'vestirse', en: 'to get dressed' },
            { de: 'despertador', art: 'el', en: 'alarm clock' },
            { de: 'temprano', en: 'early' },
            { de: 'tarde', en: 'late' }
          ],
          sentences: [
            { de: 'Me levanto a las seis.', en: 'I get up at six o’clock.' },
            { de: 'Después me ducho y me visto.', clozeAlts: { Después: ['luego', 'primero'] }, en: 'After that I shower and get dressed.' },
            { de: 'Mi despertador suena a las siete.', en: 'My alarm clock rings at seven.' }
          ]
        },
        {
          id: 'esu7l2', title: 'La mañana II',
          words: [
            { de: 'a menudo', en: 'often' },
            { de: 'a veces', en: 'sometimes' },
            { de: 'cocinar', en: 'to cook' },
            { de: 'nadar', en: 'to swim' },
            { de: 'montar en bici', en: 'to ride a bike' },
            { de: 'amigos', art: 'los', en: 'friends' }
          ],
          sentences: [
            { de: 'Por la mañana a menudo estoy cansado.', en: 'In the morning I am often tired.' },
            { de: 'El fin de semana a menudo cocino.', en: 'On the weekend I often cook.' }
          ]
        },
        {
          id: 'esu7l3', title: 'El fin de semana',
          words: [
            { de: 'encontrarse', en: 'to meet' },
            { de: 'hobby', art: 'el', en: 'hobby' },
            { de: 'cine', art: 'el', en: 'cinema' },
            { de: 'concierto', art: 'el', en: 'concert' },
            { de: 'primero', en: 'first' },
            { de: 'después', en: 'then' }
          ],
          sentences: [
            { de: 'Vamos al cine el domingo.', clozeAlts: { cine: ['concierto'] }, en: 'We are going to the cinema on Sunday.' },
            { de: 'Mi hobby es nadar.', clozeAlts: { nadar: ['cocinar', 'dormir'] }, en: 'My hobby is swimming.' },
            { de: 'Me encuentro con mis amigos.', en: 'I meet up with my friends.' }
          ]
        },
        {
          id: 'esu7l4', title: 'Las cosas del día',
          words: [
            { de: 'luego', en: 'then, later' },
            { de: 'más tarde', en: 'later' },
            { de: 'mediodía', art: 'el', en: 'noon' },
            { de: 'por la noche', en: 'in the evening' },
            { de: 'dormir', en: 'to sleep' },
            { de: 'alrededor de', en: 'around (time)' },
            { de: 'libro', art: 'el', en: 'book' }
          ],
          sentences: [
            { de: 'Por la noche leo un libro.', en: 'In the evening I read a book.' },
            { de: 'Alrededor de las diez me voy a dormir.', en: 'Around ten o’clock I go to sleep.' },
            { de: 'Más tarde estoy cansado.', clozeAlts: { tarde: ['temprano'] }, en: 'Later I am tired.' },
            { de: 'Primero trabajo, luego como al mediodía.', clozeAlts: { Primero: ['después'], luego: ['después'] }, en: 'First I work, then I eat at noon.' }
          ]
        },
        { id: 'esu7l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu8', level: 'A2', title: 'El pasado', subtitle: 'Talking About the Past', emoji: '🕰️', color: '#845ef7',
      grammar: {
        title: 'el pretérito',
        text: 'To talk about the past use the preterite. Regular endings -ar: hablé, hablaste, habló, hablamos, hablaron; -er/-ir: comí, comiste, comió; viví, viviste, vivió. Key irregulars: fui (I went/was), estuve (I was), tuve (I had), hice (I did/made).'
      },
      lessons: [
        {
          id: 'esu8l1', title: '¿Alguna vez?',
          words: [
            { de: 'antes', en: 'in the past, formerly' },
            { de: 'siempre', en: 'always' },
            { de: 'nunca', en: 'never' },
            { de: 'ya', en: 'already' },
            { de: 'todavía', en: 'still, yet' },
            { de: 'casi', en: 'almost' }
          ],
          sentences: [
            { de: 'Antes tenía un perro.', clozeAlts: { Antes: ['siempre', 'nunca'] }, en: 'In the past I had a dog.' },
            { de: '¿Alguna vez estuviste en México?', en: 'Have you ever been to Mexico?' },
            { de: 'Ayer dormí poco.', clozeAlts: { Ayer: ['antes'] }, en: 'I slept little yesterday.' }
          ]
        },
        {
          id: 'esu8l2', title: '¿Alguna vez? II',
          words: [
            { de: 'quizás', en: 'maybe' },
            { de: 'alguna vez', en: 'ever, sometime' },
            { de: 'visitar', en: 'to visit' },
            { de: 'paseo', art: 'el', en: 'walk' },
            { de: 'ir de compras', en: 'to go shopping' },
            { de: 'salir', en: 'to go out' }
          ],
          sentences: [
            { de: '¡Nunca hice eso!', clozeAlts: { Nunca: ['siempre'] }, en: 'I have never done that!' },
            { de: 'El sábado visité a mi tía.', en: 'On Saturday I visited my aunt.' },
            { de: 'Fuimos de paseo al parque.', en: 'We went for a walk in the park.' }
          ]
        },
        {
          id: 'esu8l3', title: 'El sábado',
          words: [
            { de: 'celebrar', en: 'to celebrate' },
            { de: 'llamar', en: 'to call (phone)' },
            { de: 'escribir', en: 'to write' },
            { de: 'leer', en: 'to read' },
            { de: 'vacaciones', art: 'las', en: 'vacation' },
            { de: 'playa', art: 'la', en: 'beach' }
          ],
          sentences: [
            { de: 'Ayer escribí una carta.', en: 'Yesterday I wrote a letter.' },
            { de: 'El verano pasado estuvimos en la playa.', clozeAlts: { playa: ['montaña'] }, en: 'Last summer we were at the beach.' }
          ]
        },
        {
          id: 'esu8l4', title: 'De vacaciones',
          words: [
            { de: 'montaña', art: 'la', en: 'mountain' },
            { de: 'caminar', en: 'to walk, to hike' },
            { de: 'fotografiar', en: 'to take photos' },
            { de: 'pasear', en: 'to stroll' },
            { de: 'genial', en: 'great' },
            { de: 'afuera', en: 'outside' }
          ],
          sentences: [
            { de: 'Caminamos todo el día.', en: 'We hiked the whole day.' },
            { de: 'Hice muchas fotos.', en: 'I took many photos.' },
            { de: '¡Fue un día genial!', en: 'That was a great day!' },
            { de: 'Llamé a mi abuela.', en: 'I called my grandma.' }
          ]
        },
        { id: 'esu8l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu9', level: 'A2', title: 'Ropa y compras', subtitle: 'Clothes & Shopping', emoji: '👕', color: '#12b886',
      grammar: {
        title: 'adjetivos & demostrativos',
        text: 'Adjectives agree with the noun in gender and number: la camisa blanca, los zapatos negros. Pointing at things: este/esta (this), ese/esa (that). With "gustar" the thing causes the feeling: me gusta la camisa (literally: the shirt is pleasing to me).'
      },
      lessons: [
        {
          id: 'esu9l1', title: 'Ropa nueva',
          words: [
            { de: 'ropa', art: 'la', en: 'clothing' },
            { de: 'camisa', art: 'la', en: 'shirt' },
            { de: 'pantalón', art: 'el', en: 'trousers' },
            { de: 'chaqueta', art: 'la', en: 'jacket' },
            { de: 'bolsa', art: 'la', en: 'bag' },
            { de: 'talla', art: 'la', en: 'size' }
          ],
          sentences: [
            { de: 'Busco unos pantalones nuevos.', en: 'I am looking for new trousers.' },
            { de: 'La talla me queda bien.', clozeAlts: { talla: ['camisa', 'chaqueta', 'ropa'], bien: ['mal'] }, en: 'The size fits me well.' }
          ]
        },
        {
          id: 'esu9l2', title: 'Ropa nueva II',
          words: [
            { de: 'probarse', en: 'to try on' },
            { de: 'quedar', en: 'to fit' },
            { de: 'tienda', art: 'la', en: 'shop' },
            { de: 'vendedor', art: 'el', en: 'salesman' },
            { de: 'pagar', en: 'to pay' },
            { de: 'tarjeta de crédito', art: 'la', en: 'credit card' }
          ],
          sentences: [
            { de: 'La camisa es demasiado cara.', clozeAlts: { camisa: ['chaqueta', 'bolsa', 'ropa'] }, en: 'The shirt is too expensive.' },
            { de: 'Quiero cambiar esta camiseta.', clozeAlts: { cambiar: ['pagar', 'traer'] }, en: 'I want to exchange this T-shirt.' },
            { de: '¿Puedo pagar con tarjeta?', en: 'Can I pay by card?' },
            { de: '¿Puedo probarme la chaqueta?', clozeAlts: { chaqueta: ['camisa'] }, en: 'Can I try on the jacket?' }
          ]
        },
        {
          id: 'esu9l3', title: 'En la tienda',
          words: [
            { de: 'recibo', art: 'el', en: 'receipt' },
            { de: 'cambiar', en: 'to exchange' },
            { de: 'roto', en: 'broken' },
            { de: 'descuento', art: 'el', en: 'discount' },
            { de: 'cita', art: 'la', en: 'appointment' },
            { de: 'cancelar', en: 'to cancel' }
          ],
          sentences: [
            { de: 'Los zapatos están rotos.', en: 'The shoes are broken.' },
            { de: '¿Hay algún descuento?', clozeAlts: { descuento: ['recibo'] }, en: 'Is there a discount?' },
            { de: 'Hoy tengo una cita a las tres.', en: 'I have an appointment at three today.' }
          ]
        },
        {
          id: 'esu9l4', title: 'Citas',
          words: [
            { de: 'a tiempo', en: 'on time' },
            { de: 'traer', en: 'to bring' },
            { de: 'olvidar', en: 'to forget' },
            { de: 'importante', en: 'important' },
            { de: 'esperar', en: 'to hope' },
            { de: 'desgraciadamente', en: 'unfortunately' }
          ],
          sentences: [
            { de: '¿Puedo cancelar la cita?', clozeAlts: { cancelar: ['cambiar'] }, en: 'Can I cancel the appointment?' },
            { de: 'A menudo olvido mis llaves.', en: 'I often forget my keys.' },
            { de: 'Desgraciadamente no tengo tiempo.', en: 'Unfortunately I have no time.' }
          ]
        },
        { id: 'esu9l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu10', level: 'A2', title: 'Salud y médico', subtitle: 'Health & at the Doctor', emoji: '🩺', color: '#fa5252',
      grammar: {
        title: 'verbos modales',
        text: 'Modal verbs + infinitive: puedo, quiero, debo — or "tengo que" + infinitive: "hoy tengo que trabajar". Many change their stem: poder → puedo (o→ue), querer → quiero (e→ie), dormir → duermo (o→ue).'
      },
      lessons: [
        {
          id: 'esu10l1', title: 'En el médico',
          words: [
            { de: 'médico', art: 'el', en: 'doctor' },
            { de: 'enfermo', en: 'ill, sick' },
            { de: 'cabeza', art: 'la', en: 'head' },
            { de: 'garganta', art: 'la', en: 'throat' },
            { de: 'fiebre', art: 'la', en: 'fever' },
            { de: 'receta', art: 'la', en: 'prescription' }
          ],
          sentences: [
            { de: 'Me duele la cabeza.', clozeAlts: { cabeza: ['garganta'] }, en: 'My head hurts.' },
            { de: 'Tengo fiebre y estoy enfermo.', en: 'I have a fever and am ill.' },
            { de: 'El médico me escribe una receta.', en: 'The doctor writes me a prescription.' }
          ]
        },
        {
          id: 'esu10l2', title: 'En el médico II',
          words: [
            { de: 'farmacia', art: 'la', en: 'pharmacy' },
            { de: 'sano', en: 'healthy' },
            { de: 'poder', en: 'can, to be able' },
            { de: 'querer', en: 'to want' },
            { de: 'deber', en: 'should, must' },
            { de: 'necesitar', en: 'to need' }
          ],
          sentences: [
            { de: 'La farmacia está al lado.', en: 'The pharmacy is next door.' },
            { de: 'Hoy tengo que trabajar mucho.', clozeAlts: { trabajar: ['correr', 'bailar'] }, en: 'I have to work a lot today.' }
          ]
        },
        {
          id: 'esu10l3', title: 'Poder y querer',
          words: [
            { de: 'permitir', en: 'to allow' },
            { de: 'ayudar', en: 'to help' },
            { de: 'intentar', en: 'to try' },
            { de: 'gustar', en: 'to like' },
            { de: 'deporte', art: 'el', en: 'sport' },
            { de: 'fútbol', art: 'el', en: 'football' }
          ],
          sentences: [
            { de: 'Los niños pueden jugar aquí.', en: 'The children are allowed to play here.' },
            { de: 'Queremos salir el fin de semana.', en: 'We want to go out on the weekend.' },
            { de: 'Me gusta hacer deporte.', en: 'I like doing sport.' },
            { de: '¿Puedes ayudarme, por favor?', en: 'Can you please help me?' }
          ]
        },
        {
          id: 'esu10l4', title: 'Deporte y movimiento',
          words: [
            { de: 'correr', en: 'to jog' },
            { de: 'en forma', en: 'fit' },
            { de: 'entrenamiento', art: 'el', en: 'training' },
            { de: 'pausa', art: 'la', en: 'break' },
            { de: 'herir', en: 'to injure' },
            { de: 'bailar', en: 'to dance' }
          ],
          sentences: [
            { de: 'Me gusta jugar al fútbol.', en: 'I like playing football.' },
            { de: 'Después del entrenamiento hacemos una pausa.', clozeAlts: { entrenamiento: ['deporte'] }, en: 'After the training we take a break.' },
            { de: '¡Cuidado! Puedes herirte.', en: 'Careful! You can hurt yourself.' }
          ]
        },
        { id: 'esu10l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu11', level: 'A2', title: 'Viajes y planes', subtitle: 'Travel & Planning', emoji: '🧳', color: '#4dabf7',
      grammar: {
        title: 'a, en, de + dirección',
        text: 'Direction (where to?) uses "a": "viajo a Madrid", "voy al aeropuerto". Position (where?) uses "en": "estoy en Madrid". Origin uses "de": "salgo de casa". Near future: "ir a" + infinitive: "voy a estudiar" (I am going to study).'
      },
      lessons: [
        {
          id: 'esu11l1', title: 'El tren',
          words: [
            { de: 'partir', en: 'to depart' },
            { de: 'llegar', en: 'to arrive' },
            { de: 'transbordar', en: 'to change (trains)' },
            { de: 'retraso', art: 'el', en: 'delay' },
            { de: 'andén', art: 'el', en: 'platform' },
            { de: 'billete', art: 'el', en: 'ticket' }
          ],
          sentences: [
            { de: 'El tren parte a las ocho.', clozeAlts: { tren: ['vuelo'] }, en: 'The train departs at eight o’clock.' },
            { de: 'Transbordamos en Madrid.', en: 'We change trains in Madrid.' },
            { de: 'Perdón, ¿dónde está el andén 5?', clozeAlts: { andén: ['asiento'] }, en: 'Excuse me, where is platform 5?' }
          ]
        },
        {
          id: 'esu11l2', title: 'El tren II',
          words: [
            { de: 'tren', art: 'el', en: 'train' },
            { de: 'asiento', art: 'el', en: 'seat' },
            { de: 'aeropuerto', art: 'el', en: 'airport' },
            { de: 'vuelo', art: 'el', en: 'flight' },
            { de: 'registrarse', en: 'to check in' },
            { de: 'equipaje', art: 'el', en: 'luggage' }
          ],
          sentences: [
            { de: 'El billete a Barcelona, por favor.', clozeAlts: { billete: ['vuelo'] }, en: 'The ticket to Barcelona, please.' },
            { de: 'Tengo que estar en el aeropuerto temprano.', clozeAlts: { aeropuerto: ['andén'] }, en: 'I have to be at the airport early.' },
            { de: 'El equipaje está muy pesado.', en: 'The luggage is very heavy.' }
          ]
        },
        {
          id: 'esu11l3', title: 'En el aeropuerto',
          words: [
            { de: 'maleta', art: 'la', en: 'suitcase' },
            { de: 'despegar', en: 'to take off' },
            { de: 'alquilar', en: 'to rent' },
            { de: 'alojarse', en: 'to stay overnight' },
            { de: 'destino', art: 'el', en: 'destination' },
            { de: 'excursión', art: 'la', en: 'excursion' }
          ],
          sentences: [
            { de: 'Tengo dos maletas.', en: 'I have two suitcases.' },
            { de: 'Nos alojamos en un hotel pequeño.', en: 'We are staying in a small hotel.' },
            { de: 'En verano hacemos una excursión al mar.', en: 'In summer we are taking a trip to the sea.' }
          ]
        },
        {
          id: 'esu11l4', title: 'Vacaciones y excursiones',
          words: [
            { de: 'recorrer', en: 'to sightsee, to visit' },
            { de: 'guía', art: 'el', en: 'guide' },
            { de: 'duración', art: 'la', en: 'duration' },
            { de: 'cerca', en: 'near' },
            { de: 'lejos', en: 'far' }
          ],
          sentences: [
            { de: 'Recorremos la ciudad vieja.', en: 'We are sightseeing the old town.' },
            { de: 'La excursión dura dos horas.', en: 'The excursion lasts two hours.' },
            { de: 'El hotel está cerca de la estación.', clozeAlts: { hotel: ['aeropuerto'], cerca: ['lejos'] }, en: 'The hotel is near the station.' }
          ]
        },
        { id: 'esu11l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu12', level: 'A2', title: 'Clima y opiniones', subtitle: 'Weather & Opinions', emoji: '🌦️', color: '#fab005',
      grammar: {
        title: 'porque & que',
        text: 'Connect ideas with "porque" (because) and "que" (that): "Estudio español porque es importante", "Creo que el clima cambia". Unlike German, the verb order does not change after porque or que!'
      },
      lessons: [
        {
          id: 'esu12l1', title: 'El clima',
          words: [
            { de: 'clima', art: 'el', en: 'weather' },
            { de: 'llover', en: 'to rain' },
            { de: 'nevar', en: 'to snow' },
            { de: 'soleado', en: 'sunny' },
            { de: 'nublado', en: 'cloudy' },
            { de: 'frío', en: 'cold' },
            { de: 'invierno', art: 'el', en: 'winter' }
          ],
          sentences: [
            { de: 'Hoy llueve en Madrid.', en: 'It is raining in Madrid today.' },
            { de: 'Mañana hace sol.', en: 'Tomorrow it will be sunny.' },
            { de: 'En invierno nieva a menudo.', en: 'In winter it often snows.' }
          ]
        },
        {
          id: 'esu12l2', title: 'El clima II',
          words: [
            { de: 'caluroso', en: 'warm' },
            { de: 'viento', art: 'el', en: 'wind' },
            { de: 'creer', en: 'to believe, to think' },
            { de: 'parecer', en: 'to seem, to opine' },
            { de: 'en realidad', en: 'actually' },
            { de: 'por supuesto', en: 'of course' }
          ],
          sentences: [
            { de: 'El viento está muy fuerte hoy.', en: 'The wind is very strong today.' },
            { de: 'Creo que el español es importante.', en: 'I believe that Spanish is important.' }
          ]
        },
        {
          id: 'esu12l3', title: 'Dar tu opinión',
          words: [
            { de: 'probablemente', en: 'probably' },
            { de: 'interesante', en: 'interesting' },
            { de: 'aburrido', en: 'boring' },
            { de: 'difícil', en: 'difficult' },
            { de: 'planear', en: 'to plan' },
            { de: 'sueño', art: 'el', en: 'dream' },
            { de: 'matemática', art: 'la', en: 'math; mathematics' }
          ],
          sentences: [
            { de: 'Por supuesto que me gusta ir contigo.', en: 'Of course I like to come along.' },
            { de: 'Creo que las matemáticas son difíciles.', en: 'I think math is difficult.' },
            { de: 'Me parece muy interesante.', clozeAlts: { interesante: ['aburrido', 'difícil'] }, en: 'I find that very interesting.' }
          ]
        },
        {
          id: 'esu12l4', title: 'Planes y sueños',
          words: [
            { de: 'futuro', art: 'el', en: 'future' },
            { de: 'ir a', en: 'will, to be going to' },
            { de: 'aprender', en: 'to learn' },
            { de: 'lograr', en: 'to manage, to achieve' },
            { de: 'juntos', en: 'together' },
            { de: 'por fin', en: 'finally' },
            { de: 'próximo', en: 'next' }
          ],
          sentences: [
            { de: 'Estoy planeando un viaje grande.', en: 'I am planning a big trip.' },
            { de: '¡Lo lograremos, juntos!', en: 'We will manage it, together!' },
            { de: 'Mi sueño es una casa junto al mar.', clozeAlts: { sueño: ['futuro'] }, en: 'My dream is a house by the sea.' },
            { de: 'El próximo año aprendo más.', en: 'Next year I will learn more.' }
          ]
        },
        { id: 'esu12l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu13', level: 'B1', title: 'Trabajo y oficina', subtitle: 'Work & Office', emoji: '💼', color: '#20c997',
      grammar: {
        title: 'oraciones de relativo',
        text: 'Relative clauses with "que": el compañero que trabaja aquí (the colleague who works here), la oferta que rechacé (the offer that I refused). "Que" joins the two parts; the verb of the relative clause keeps its normal place.'
      },
      lessons: [
        {
          id: 'esu13l1', title: 'El puesto de trabajo',
          words: [
            { de: 'currículum', art: 'el', en: 'CV, résumé' },
            { de: 'entrevista', art: 'la', en: 'job interview' },
            { de: 'jefe', art: 'el', en: 'boss' },
            { de: 'compañero', art: 'el', en: 'colleague (masc.)' },
            { de: 'compañera', art: 'la', en: 'colleague (fem.)' },
            { de: 'sueldo', art: 'el', en: 'salary' }
          ],
          sentences: [
            { de: 'Escribo mi currículum hoy.', clozeAlts: { currículum: ['contrato'] }, en: 'I am writing my CV today.' },
            { de: 'La entrevista fue ayer.', clozeAlts: { entrevista: ['reunión'] }, en: 'The interview was yesterday.' },
            { de: 'El jefe habla con los compañeros.', clozeAlts: { jefe: ['empleado'] }, en: 'The boss talks with the colleagues.' }
          ]
        },
        {
          id: 'esu13l2', title: 'El puesto de trabajo II',
          words: [
            { de: 'experiencia', art: 'la', en: 'experience' },
            { de: 'habilidad', art: 'la', en: 'skill' },
            { de: 'reunión', art: 'la', en: 'meeting' },
            { de: 'tarea', art: 'la', en: 'task' },
            { de: 'plazo', art: 'el', en: 'deadline' },
            { de: 'conseguir', en: 'to get, to achieve' }
          ],
          sentences: [
            { de: 'Tengo tres años de experiencia.', en: 'I have three years of experience.' },
            { de: 'Tenemos una reunión a las diez.', clozeAlts: { reunión: ['entrevista'] }, en: 'We have a meeting at ten.' },
            { de: 'La tarea no es muy difícil.', en: 'The task is not very difficult.' }
          ]
        },
        {
          id: 'esu13l3', title: 'En la oficina',
          words: [
            { de: 'mejorar', en: 'to improve' },
            { de: 'colaborar', en: 'to collaborate' },
            { de: 'asumir', en: 'to take on, to assume' },
            { de: 'oficina', art: 'la', en: 'office' },
            { de: 'contrato', art: 'el', en: 'contract' },
            { de: 'renunciar', en: 'to resign' },
            { de: 'cumplir', en: 'to fulfill; to meet (a deadline)' }
          ],
          sentences: [
            { de: 'Colaboro con un compañero.', clozeAlts: { compañero: ['jefe', 'empleado'] }, en: 'I collaborate with a colleague.' },
            { de: 'Debemos cumplir el plazo.', clozeAlts: { plazo: ['contrato'] }, en: 'We have to meet the deadline.' }
          ]
        },
        {
          id: 'esu13l4', title: 'Negociar',
          words: [
            { de: 'ascenso', art: 'el', en: 'promotion' },
            { de: 'negociar', en: 'to negotiate' },
            { de: 'rechazar', en: 'to refuse' },
            { de: 'oferta', art: 'la', en: 'offer' },
            { de: 'negociación', art: 'la', en: 'negotiation' },
            { de: 'empleado', art: 'el', en: 'employee' }
          ],
          sentences: [
            { de: 'Ella quiere un ascenso.', clozeAlts: { ascenso: ['contrato', 'sueldo'] }, en: 'She wants a promotion.' },
            { de: 'Él firmó el contrato ayer.', en: 'He signed the contract yesterday.' },
            { de: 'Rechacé la oferta.', clozeAlts: { oferta: ['reunión', 'entrevista'] }, en: 'I refused the offer.' },
            { de: 'El jefe negocia con el nuevo empleado.', clozeAlts: { empleado: ['compañero'] }, en: 'The boss is negotiating with the new employee.' }
          ]
        },
        { id: 'esu13l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu14', level: 'B1', title: 'Vivienda y mudanza', subtitle: 'Housing & Moving', emoji: '🏠', color: '#f76707',
      grammar: {
        title: 'por o para',
        text: '"Por" for cause or exchange: "Gracias por la ayuda", "Pagué diez dólares por la camisa". "Para" for purpose or destination: "Estudio para aprender", "Es para ti". But: "por la mañana" (in the morning) vs. "para mañana" (by tomorrow).'
      },
      lessons: [
        {
          id: 'esu14l1', title: 'El apartamento',
          words: [
            { de: 'alquiler', art: 'el', en: 'rent' },
            { de: 'propietario', art: 'el', en: 'landlord, owner' },
            { de: 'mudanza', art: 'la', en: 'move, relocation' },
            { de: 'mueble', art: 'el', en: 'piece of furniture' },
            { de: 'balcón', art: 'el', en: 'balcony' },
            { de: 'sótano', art: 'el', en: 'basement' }
          ],
          sentences: [
            { de: 'El alquiler es demasiado caro.', clozeAlts: { alquiler: ['barrio', 'centro', 'balcón'] }, en: 'The rent is too expensive.' },
            { de: 'El propietario vive en el primer piso.', en: 'The owner lives on the first floor.' },
            { de: 'Nos mudamos el mes que viene.', en: 'We are moving next month.' }
          ]
        },
        {
          id: 'esu14l2', title: 'El apartamento II',
          words: [
            { de: 'mudarse', en: 'to move (house)' },
            { de: 'amueblar', en: 'to furnish' },
            { de: 'barrio', art: 'el', en: 'neighbourhood' },
            { de: 'zona', art: 'la', en: 'area, zone' },
            { de: 'centro', art: 'el', en: 'centre' },
            { de: 'agencia', art: 'la', en: 'agency' }
          ],
          sentences: [
            { de: 'El apartamento tiene un balcón.', clozeAlts: { balcón: ['sótano', 'armario'] }, en: 'The apartment has a balcony.' },
            { de: 'Hoy tenemos una visita del apartamento.', en: 'Today we have an apartment viewing.' }
          ]
        },
        {
          id: 'esu14l3', title: 'El barrio',
          words: [
            { de: 'caja', art: 'la', en: 'box' },
            { de: 'visita', art: 'la', en: 'visit, viewing' },
            { de: 'tranquilo', en: 'quiet' },
            { de: 'encantar', en: 'to like very much' },
            { de: 'estante', art: 'el', en: 'shelf' },
            { de: 'armario', art: 'el', en: 'wardrobe, cupboard' },
            { de: 'enseñar', en: 'to show; to teach' }
          ],
          sentences: [
            { de: 'La agencia nos enseña tres apartamentos.', en: 'The agency shows us three apartments.' },
            { de: 'Me encanta el barrio.', clozeAlts: { barrio: ['centro', 'balcón', 'sillón'] }, en: 'I love the neighbourhood.' },
            { de: 'El estante está contra la pared.', clozeAlts: { estante: ['sillón', 'armario', 'mueble'] }, en: 'The shelf is against the wall.' },
            { de: 'La zona es muy tranquila.', en: 'The area is very quiet.' }
          ]
        },
        {
          id: 'esu14l4', title: 'Muebles y habitaciones',
          words: [
            { de: 'sillón', art: 'el', en: 'armchair' },
            { de: 'lámpara', art: 'la', en: 'lamp' },
            { de: 'alfombra', art: 'la', en: 'carpet, rug' },
            { de: 'ordenar', en: 'to tidy up' },
            { de: 'ordenado', en: 'tidy, orderly' },
            { de: 'acogedor', en: 'cosy' }
          ],
          sentences: [
            { de: 'El sillón está junto a la mesa.', clozeAlts: { sillón: ['estante', 'armario'] }, en: 'The armchair is next to the table.' },
            { de: 'La lámpara está encima del sofá.', clozeAlts: { lámpara: ['alfombra'] }, en: 'The lamp is above the sofa.' },
            { de: 'Ordeno mi cuarto cada sábado.', en: 'I tidy my room every Saturday.' }
          ]
        },
        { id: 'esu14l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu15', level: 'B1', title: 'Medio ambiente y naturaleza', subtitle: 'Environment & Nature', emoji: '🌱', color: '#37b24d',
      grammar: {
        title: 'comparativos y superlativos',
        text: 'Comparatives: más ... que (more than), menos ... que (less than), tan ... como (as ... as). Superlatives: el más ..., la más ... The irregulars: mejor (better), peor (worse), mayor, menor.'
      },
      lessons: [
        {
          id: 'esu15l1', title: 'La naturaleza',
          words: [
            { de: 'medio ambiente', art: 'el', en: 'environment' },
            { de: 'bosque', art: 'el', en: 'forest' },
            { de: 'mar', art: 'el', en: 'sea' },
            { de: 'aire', art: 'el', en: 'air' },
            { de: 'naturaleza', art: 'la', en: 'nature' },
            { de: 'contaminar', en: 'to pollute' },
            { de: 'plástico', art: 'el', en: 'plastic' }
          ],
          sentences: [
            { de: 'El aire de la ciudad está contaminado.', clozeAlts: { contaminado: ['limpio'] }, en: 'The air of the city is polluted.' },
            { de: 'Reciclo el plástico y el vidrio.', en: 'I recycle plastic and glass.' }
          ]
        },
        {
          id: 'esu15l2', title: 'La naturaleza II',
          words: [
            { de: 'proteger', en: 'to protect' },
            { de: 'reciclar', en: 'to recycle' },
            { de: 'temperatura', art: 'la', en: 'temperature' },
            { de: 'cambio climático', art: 'el', en: 'climate change' },
            { de: 'subir', en: 'to rise, to go up' },
            { de: 'bajar', en: 'to fall, to go down' },
            { de: 'problema', art: 'el', en: 'problem' }
          ],
          sentences: [
            { de: 'La temperatura sube cada verano.', en: 'The temperature rises every summer.' },
            { de: 'El cambio climático es un gran problema.', en: 'Climate change is a big problem.' },
            { de: 'Debemos proteger la naturaleza.', en: 'We must protect nature.' }
          ]
        },
        {
          id: 'esu15l3', title: 'Energía limpia',
          words: [
            { de: 'energía', art: 'la', en: 'energy' },
            { de: 'panel solar', art: 'el', en: 'solar panel' },
            { de: 'electricidad', art: 'la', en: 'electricity' },
            { de: 'ahorrar', en: 'to save' },
            { de: 'bicicleta', art: 'la', en: 'bicycle' },
            { de: 'coche', art: 'el', en: 'car' },
            { de: 'limpio', en: 'clean' }
          ],
          sentences: [
            { de: 'Cada vez hay más paneles solares.', en: 'There are more and more solar panels.' },
            { de: 'La electricidad del sol es limpia.', clozeAlts: { electricidad: ['energía'] }, en: 'Electricity from the sun is clean.' },
            { de: 'Voy en bicicleta más a menudo.', clozeAlts: { bicicleta: ['coche'] }, en: 'I go by bike more often.' },
            { de: 'El mar ya no está tan limpio.', clozeAlts: { mar: ['aire'] }, en: 'The sea is not as clean as before.' }
          ]
        },
        {
          id: 'esu15l4', title: 'Ideas verdes',
          words: [
            { de: 'basura', art: 'la', en: 'trash' },
            { de: 'menos', en: 'less, fewer' },
            { de: 'más', en: 'more' },
            { de: 'decisión', art: 'la', en: 'decision' },
            { de: 'transformar', en: 'to change, to transform' },
            { de: 'transporte público', art: 'el', en: 'public transport' },
            { de: 'producir', en: 'to produce' }
          ],
          sentences: [
            { de: 'Queremos producir menos basura.', clozeAlts: { producir: ['reciclar'], basura: ['energía', 'electricidad'] }, en: 'We want to produce less trash.' },
            { de: 'Cada decisión es importante.', en: 'Every decision is important.' },
            { de: 'El transporte público es mejor que el coche.', en: 'Public transport is better than the car.' }
          ]
        },
        { id: 'esu15l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu16', level: 'B1', title: 'Noticias y medios', subtitle: 'News & Media', emoji: '📰', color: '#e8590c',
      grammar: {
        title: 'la pasiva con se',
        text: 'Impersonal "se": "Se habla español aquí" (Spanish is spoken here). With a thing as the subject, "se" agrees with it: "Se venden casas" (houses are sold), "Se alquilan habitaciones". Very common in news and signs.'
      },
      lessons: [
        {
          id: 'esu16l1', title: 'En las noticias',
          words: [
            { de: 'noticia', art: 'la', en: 'news item, message' },
            { de: 'periódico', art: 'el', en: 'newspaper' },
            { de: 'radio', art: 'la', en: 'radio' },
            { de: 'televisión', art: 'la', en: 'television' },
            { de: 'informar', en: 'to report, to inform' },
            { de: 'actual', en: 'current, latest' },
            { de: 'política', art: 'la', en: 'politics' }
          ],
          sentences: [
            { de: 'En las noticias hablan de política.', en: 'In the news they talk about politics.' },
            { de: 'El periódico llega cada mañana.', clozeAlts: { periódico: ['programa', 'mensaje'] }, en: 'The newspaper arrives every morning.' },
            { de: 'Ese es un tema muy actual.', en: 'That is a very current topic.' }
          ]
        },
        {
          id: 'esu16l2', title: 'En las noticias II',
          words: [
            { de: 'medio', art: 'el', en: 'medium' },
            { de: 'programa', art: 'el', en: 'programme, show' },
            { de: 'internet', art: 'el', en: 'internet' },
            { de: 'página web', art: 'la', en: 'website' },
            { de: 'mensaje', art: 'el', en: 'message' },
            { de: 'chatear', en: 'to chat' }
          ],
          sentences: [
            { de: 'El programa empieza a las ocho.', en: 'The programme starts at eight.' },
            { de: 'Leo las noticias siempre en línea.', en: 'I always read the news online.' },
            { de: 'Ella chatea con sus amigos.', en: 'She chats with her friends.' }
          ]
        },
        {
          id: 'esu16l3', title: 'En línea',
          words: [
            { de: 'descargar', en: 'to download' },
            { de: 'compartir', en: 'to share' },
            { de: 'seguir', en: 'to follow' },
            { de: 'usuario', art: 'el', en: 'user, account' },
            { de: 'opinión', art: 'la', en: 'opinion' },
            { de: 'discutir', en: 'to discuss' }
          ],
          sentences: [
            { de: 'Sigo a muchos usuarios.', en: 'I follow many users.' },
            { de: 'Él comparte el video con nosotros.', en: 'He shares the video with us.' },
            { de: 'Discutimos mucho sobre las noticias.', en: 'We discuss the news a lot.' }
          ]
        },
        {
          id: 'esu16l4', title: 'Opinión y crítica',
          words: [
            { de: 'afirmar', en: 'to claim, to assert' },
            { de: 'contradecir', en: 'to contradict' },
            { de: 'prueba', art: 'la', en: 'proof, test' },
            { de: 'fuente', art: 'la', en: 'source' },
            { de: 'fiable', en: 'reliable' },
            { de: 'dudar', en: 'to doubt' }
          ],
          sentences: [
            { de: 'Estoy de acuerdo contigo.', en: 'I agree with you.' },
            { de: 'La fuente no es fiable.', clozeAlts: { fuente: ['prueba'] }, en: 'The source is not reliable.' },
            { de: '¿Por qué afirmas eso?', en: 'Why do you claim that?' }
          ]
        },
        { id: 'esu16l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu17', level: 'B1', title: 'Educación y estudios', subtitle: 'Education & Learning', emoji: '🎓', color: '#7048e8',
      grammar: {
        title: 'el presente de subjuntivo',
        text: 'Subjunctive for wishes, doubts, emotions and influence — after espero que, ojalá, dudo que, es importante que, quiero que…: -AR verbs take -e endings, -ER/-IR take -a endings (hable, comas, vivas). Irregulars: sea, esté, tenga, vaya, haga. Contrast: creo que + indicative, dudo que + subjunctive.'
      },
      lessons: [
        {
          id: 'esu17l1', title: 'La escuela y la universidad',
          words: [
            { de: 'nota', art: 'la', en: 'grade' },
            { de: 'aprobar', en: 'to pass (an exam)' },
            { de: 'suspender', en: 'to fail (an exam)' },
            { de: 'examen', art: 'el', en: 'exam' },
            { de: 'carrera', art: 'la', en: 'degree' },
            { de: 'necesario', en: 'necessary' }
          ],
          sentences: [
            { de: 'Espero que apruebes el examen.', en: 'I hope you pass the exam.' },
            { de: 'Ojalá no suspendas matemáticas.', en: 'I hope you don\'t fail math.' },
            { de: 'Es necesario que pidas la beca a tiempo.', clozeAlts: { necesario: ['posible'] }, en: 'It\'s necessary that you ask for the scholarship on time.' }
          ]
        },
        {
          id: 'esu17l2', title: 'La escuela y la universidad II',
          words: [
            { de: 'campus', art: 'el', en: 'campus' },
            { de: 'asignatura', art: 'la', en: 'subject' },
            { de: 'beca', art: 'la', en: 'scholarship' },
            { de: 'repasar', en: 'to review, to revise' },
            { de: 'resultado', art: 'el', en: 'result' },
            { de: 'posible', en: 'possible' }
          ],
          sentences: [
            { de: 'El profesor quiere que repasemos la asignatura.', en: 'The teacher wants us to review the subject.' },
            { de: 'Es posible que el examen sea mañana.', clozeAlts: { posible: ['necesario'], examen: ['resultado', 'repaso'] }, en: 'It\'s possible the exam is tomorrow.' },
            { de: 'Dudo que el resultado sea bueno.', clozeAlts: { resultado: ['examen', 'repaso'] }, en: 'I doubt the result will be good.' }
          ]
        },
        {
          id: 'esu17l3', title: 'Exámenes y resultados',
          words: [
            { de: 'corregir', en: 'to correct, to mark' },
            { de: 'dificultad', art: 'la', en: 'difficulty' },
            { de: 'complicado', en: 'complicated' },
            { de: 'esfuerzo', art: 'el', en: 'effort' },
            { de: 'progresar', en: 'to progress, to make headway' }
          ],
          sentences: [
            { de: 'Tengo que repasar un poco cada día.', clozeAlts: { repasar: ['progresar'] }, en: 'I have to review a little every day.' }
          ]
        },
        {
          id: 'esu17l4', title: 'Exámenes y resultados II',
          words: [
            { de: 'concentrarse', en: 'to concentrate' },
            { de: 'repaso', art: 'el', en: 'review, revision' },
            { de: 'decidir', en: 'to decide' },
            { de: 'determinación', art: 'la', en: 'determination' },
            { de: 'crecer', en: 'to grow' }
          ],
          sentences: [
            { de: 'Creo que eres capaz de lograrlo.', en: 'I believe you are capable of achieving it.' },
            { de: 'Hay que concentrarse para mejorar el resultado.', clozeAlts: { concentrarse: ['repasar'] }, en: 'One has to concentrate to improve the result.' }
          ]
        },
        {
          id: 'esu17l5', title: 'Decidir y crecer',
          words: [
            { de: 'desarrollo', art: 'el', en: 'development' },
            { de: 'capaz', en: 'capable, able' },
            { de: 'alcanzar', en: 'to reach, to achieve' },
            { de: 'oportunidad', art: 'la', en: 'opportunity' },
            { de: 'objetivo', art: 'el', en: 'goal' }
          ],
          sentences: [
            { de: 'Crecer y aprender lleva tiempo.', clozeAlts: { Crecer: ['decidir', 'progresar', 'repasar'] }, en: 'Growing and learning takes time.' },
            { de: 'La decisión de estudiar medicina no es fácil.', en: 'The decision to study medicine isn\'t easy.' },
            { de: 'Quiero que logres tu objetivo.', clozeAlts: { objetivo: ['oportunidad'] }, en: 'I want you to achieve your goal.' }
          ]
        },
        { id: 'esu17l6', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu18', level: 'B1', title: 'Cine y cultura', subtitle: 'Movies & Culture', emoji: '🎬', color: '#0ca678',
      grammar: {
        title: 'el condicional simple',
        text: 'The conditional ("would"): infinitive + -ía endings (-aría, -ería, -iría). Irregular stems like the future: podría, tendría, haría, vendría. Politeness: "¿Podría darme dos entradas?" Wish: "Me gustaría actuar en una película."'
      },
      lessons: [
        {
          id: 'esu18l1', title: 'Películas y entradas',
          words: [
            { de: 'película', art: 'la', en: 'movie, film' },
            { de: 'entrada', art: 'la', en: 'ticket, admission' },
            { de: 'actuar', en: 'to act' },
            { de: 'papel', art: 'el', en: 'role, part' },
            { de: 'dirigir', en: 'to direct' },
            { de: 'estrella', art: 'la', en: 'star' },
            { de: 'recomendar', en: 'to recommend' }
          ],
          sentences: [
            { de: '¿Te gustaría ir al cine conmigo?', en: 'Would you like to go to the cinema with me?' },
            { de: '¿Qué película me recomendarías?', clozeAlts: { película: ['obra', 'ópera', 'exposición'] }, en: 'Which movie would you recommend to me?' },
            { de: 'Me gustaría actuar en una película.', clozeAlts: { película: ['obra', 'ópera'] }, en: 'I would like to act in a movie.' }
          ]
        },
        {
          id: 'esu18l2', title: 'Películas y entradas II',
          words: [
            { de: 'taquilla', art: 'la', en: 'box office' },
            { de: 'función', art: 'la', en: 'show, screening' },
            { de: 'escenario', art: 'el', en: 'stage' },
            { de: 'representar', en: 'to perform, to stage' },
            { de: 'obra', art: 'la', en: 'play, work' },
            { de: 'artista', art: 'el', en: 'artist' }
          ],
          sentences: [
            { de: '¿Podría darme dos entradas para la función?', clozeAlts: { función: ['obra', 'exposición', 'ópera', 'película'] }, en: 'Could you give me two tickets for the show?' },
            { de: 'Podríamos ir al concierto el sábado.', en: 'We could go to the concert on Saturday.' }
          ]
        },
        {
          id: 'esu18l3', title: 'Conciertos y obras',
          words: [
            { de: 'estrenar', en: 'to premiere, to release' },
            { de: 'público', art: 'el', en: 'audience, public' },
            { de: 'exposición', art: 'la', en: 'exhibition' },
            { de: 'ópera', art: 'la', en: 'opera' },
            { de: 'cultura', art: 'la', en: 'culture' },
            { de: 'cultural', en: 'cultural' }
          ],
          sentences: [
            { de: '¿Te gustaría una entrada para el estreno?', en: 'Would you like a ticket for the premiere?' },
            { de: '¿Cómo describirías la obra?', clozeAlts: { obra: ['película', 'exposición', 'ópera'] }, en: 'How would you describe the play?' },
            { de: '¿Podríamos visitar la exposición mañana?', en: 'Could we visit the exhibition tomorrow?' }
          ]
        },
        {
          id: 'esu18l4', title: 'Cultura y géneros',
          words: [
            { de: 'tradicional', en: 'traditional' },
            { de: 'moderno', en: 'modern' },
            { de: 'famoso', en: 'famous' },
            { de: 'fascinante', en: 'fascinating' },
            { de: 'tedioso', en: 'boring, tedious' },
            { de: 'género', art: 'el', en: 'genre' }
          ],
          sentences: [
            { de: 'Esta novela es famosa en toda Europa.', clozeAlts: { novela: ['película', 'obra', 'ópera'], famosa: ['tradicional', 'fascinante'] }, en: 'This novel is famous throughout Europe.' },
            { de: 'Me gustaría aprender más sobre otras culturas.', en: 'I would like to learn more about other cultures.' },
            { de: '¿Y si la película fuera aburrida?', clozeAlts: { película: ['obra', 'exposición', 'función', 'ópera'], aburrida: ['fascinante'] }, en: 'And what if the movie were boring?' },
            { de: 'La cultura puede ser tradicional y moderna a la vez.', clozeAlts: { cultura: ['obra', 'exposición', 'ópera', 'película'], tradicional: ['fascinante'] }, en: 'Culture can be traditional and modern at the same time.' }
          ]
        },
        { id: 'esu18l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu19', level: 'B2', title: 'Tecnología y futuro', subtitle: 'Tech & Future', emoji: '🤖', color: '#1098ad',
      grammar: {
        title: 'el futuro simple',
        text: 'Future ("will"): infinitive + endings -é, -ás, -á, -emos, -éis, -án. Some stems are irregular: tendrá (tener), podrá (poder), vendrá (venir), dirá (decir), hará (hacer), sabrá (saber). Use for predictions, plans and probability: "Mañana lloverá." / "¿Será verdad?"'
      },
      lessons: [
        {
          id: 'esu19l1', title: 'Internet y dispositivos',
          words: [
            { de: 'dispositivo', art: 'el', en: 'device' },
            { de: 'invención', art: 'la', en: 'invention' },
            { de: 'chip', art: 'el', en: 'chip' },
            { de: 'red', art: 'la', en: 'network' },
            { de: 'conectado', en: 'connected' },
            { de: 'seguridad', art: 'la', en: 'security' },
            { de: 'conexión', art: 'la', en: 'connection' }
          ],
          sentences: [
            { de: 'Los dispositivos serán cada vez más pequeños.', en: 'Devices will be smaller and smaller.' },
            { de: 'En 2030 habrá conexiones mucho más rápidas.', en: 'In 2030 there will be much faster connections.' },
            { de: 'Nadie podrá entrar sin la contraseña.', clozeAlts: { contraseña: ['conexión', 'red'] }, en: 'No one will be able to enter without the password.' }
          ]
        },
        {
          id: 'esu19l2', title: 'Internet y dispositivos II',
          words: [
            { de: 'antivirus', art: 'el', en: 'antivirus software' },
            { de: 'contraseña', art: 'la', en: 'password' },
            { de: 'cargar', en: 'to charge, to upload' },
            { de: 'copiar', en: 'to copy' },
            { de: 'archivo', art: 'el', en: 'file' },
            { de: 'actualizar', en: 'to update' }
          ],
          sentences: [
            { de: 'La invención del chip lo cambiará todo.', clozeAlts: { chip: ['robot', 'sensor'] }, en: 'The invention of the chip will change everything.' },
            { de: 'Los archivos se guardarán en la nube.', en: 'The files will be saved in the cloud.' },
            { de: '¿Actualizarás el software hoy?', en: 'Will you update the software today?' }
          ]
        },
        {
          id: 'esu19l3', title: 'En casa y datos',
          words: [
            { de: 'sensor', art: 'el', en: 'sensor' },
            { de: 'automatizar', en: 'to automate' },
            { de: 'dato', art: 'el', en: 'piece of data' },
            { de: 'apagar', en: 'to turn off' },
            { de: 'robot', art: 'el', en: 'robot' },
            { de: 'inteligente', en: 'intelligent' },
            { de: 'automáticamente', en: 'automatically' }
          ],
          sentences: [
            { de: 'Los sensores medirán la temperatura automáticamente.', en: 'The sensors will measure the temperature automatically.' },
            { de: 'Descargaré los archivos antes de apagar el dispositivo.', clozeAlts: { apagar: ['cargar', 'actualizar'], dispositivo: ['robot', 'sensor'] }, en: 'I\'ll download the files before turning off the device.' },
            { de: 'Los robots harán muchos trabajos del hogar.', en: 'Robots will do many household jobs.' }
          ]
        },
        {
          id: 'esu19l4', title: 'Robots y predicciones',
          words: [
            { de: 'artificial', en: 'artificial' },
            { de: 'predecir', en: 'to predict' },
            { de: 'consecuencia', art: 'la', en: 'consequence' },
            { de: 'reto', art: 'el', en: 'challenge' },
            { de: 'posibilidad', art: 'la', en: 'possibility' },
            { de: 'predicción', art: 'la', en: 'prediction' }
          ],
          sentences: [
            { de: '¿Podremos predecir el futuro?', en: 'Will we be able to predict the future?' },
            { de: 'Cada invención tendrá también sus consecuencias.', clozeAlts: { invención: ['predicción', 'reto', 'posibilidad'] }, en: 'Every invention will also have its consequences.' },
            { de: 'La inteligencia artificial traerá muchos retos.', en: 'AI will bring many challenges.' }
          ]
        },
        { id: 'esu19l5', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu20', level: 'B2', title: 'Amistad y relaciones', subtitle: 'Friendship & Relationships', emoji: '🤝', color: '#e64980',
      grammar: {
        title: 'perífrasis verbales',
        text: 'Verb combinations that add meaning: estar + gerundio (in progress: "estoy trabajando"), ir a + infinitivo (near future: "voy a quedar"), acabar de + infinitivo (just now: "acabo de llegar"), tratar de + infinitivo (to try to), tener que + infinitivo (have to).'
      },
      lessons: [
        {
          id: 'esu20l1', title: 'Amigos y planes',
          words: [
            { de: 'amistad', art: 'la', en: 'friendship' },
            { de: 'confianza', art: 'la', en: 'trust' },
            { de: 'leal', en: 'loyal' },
            { de: 'alegrarse', en: 'to be glad' },
            { de: 'extrañar', en: 'to miss (someone)' },
            { de: 'quedar con', en: 'to meet up, to arrange to meet' }
          ],
          sentences: [
            { de: 'Mañana voy a quedar con mis amigos.', en: 'Tomorrow I\'m going to meet up with my friends.' },
            { de: '¿Qué estás haciendo este fin de semana?', en: 'What are you doing this weekend?' },
            { de: 'Acabo de recibir un mensaje de mi mejor amigo.', clozeAlts: { recibir: ['escuchar'] }, en: 'I just received a message from my best friend.' }
          ]
        },
        {
          id: 'esu20l2', title: 'Amigos y planes II',
          words: [
            { de: 'confiar', en: 'to trust' },
            { de: 'apoyar', en: 'to support' },
            { de: 'interesarse por', en: 'to be interested in' },
            { de: 'pasatiempo', art: 'el', en: 'hobby' },
            { de: 'participar', en: 'to participate' },
            { de: 'organizar', en: 'to organize' },
            { de: 'verdadero', en: 'true; real' }
          ],
          sentences: [
            { de: 'Los amigos verdaderos comparten y se apoyan.', en: 'True friends share and support each other.' },
            { de: 'Él se interesa por organizar eventos.', en: 'He is interested in organizing events.' }
          ]
        },
        {
          id: 'esu20l3', title: 'Intereses y actividades',
          words: [
            { de: 'club', art: 'el', en: 'club' },
            { de: 'grupo', art: 'el', en: 'group' },
            { de: 'entretenido', en: 'entertaining' },
            { de: 'actividad', art: 'la', en: 'activity' },
            { de: 'ocio', art: 'el', en: 'leisure time' },
            { de: 'relajarse', en: 'to relax' },
            { de: 'escuchar', en: 'to listen (to)' }
          ],
          sentences: [
            { de: 'Vamos a participar en el grupo de teatro.', clozeAlts: { grupo: ['club'] }, en: 'We\'re going to participate in the theater group.' },
            { de: 'Escuchar música es mi pasatiempo favorito.', en: 'Listening to music is my favorite hobby.' },
            { de: 'El domingo voy a pasear por el campo.', en: 'On Sunday I\'m going to walk in the countryside.' },
            { de: 'El club está organizando una actividad entretenida.', clozeAlts: { club: ['grupo'], actividad: ['caminata'], entretenida: ['agradable'] }, en: 'The club is organizing an entertaining activity.' }
          ]
        },
        {
          id: 'esu20l4', title: 'Descanso y equilibrio',
          words: [
            { de: 'caminata', art: 'la', en: 'walk, hike' },
            { de: 'descanso', art: 'el', en: 'rest' },
            { de: 'equilibrio', art: 'el', en: 'balance' },
            { de: 'humor', art: 'el', en: 'mood, humor' },
            { de: 'aprovechar', en: 'to make the most of' },
            { de: 'agradable', en: 'pleasant, nice' },
            { de: 'momento', art: 'el', en: 'moment' }
          ],
          sentences: [
            { de: 'Trato de relajarme todos los días.', clozeAlts: { relajarme: ['escuchar', 'aprovechar'] }, en: 'I try to relax every day.' },
            { de: 'Tengo que descansar del trabajo.', en: 'I have to rest from work.' },
            { de: '¡Aprovecha cada momento!', clozeAlts: { momento: ['descanso', 'caminata'] }, en: 'Make the most of every moment!' }
          ]
        },
        { id: 'esu20l5', title: 'Repaso', review: true }
      ]
    }

  ]
};
