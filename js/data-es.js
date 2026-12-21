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
            { de: 'no', en: 'no' },
            { de: 'bien', en: 'good' },
            { de: 'hasta pronto', en: 'see you soon' }
          ],
          sentences: [
            { de: '¡Hola! ¿Cómo estás?', en: 'Hi! How are you?' },
            { de: 'Gracias, ¡hasta pronto!', en: 'Thanks, see you soon!' },
            { de: 'Sí, eso está bien.', en: 'Yes, that is fine.' }
          ]
        },
        {
          id: 'esu1l2', title: '¿Cómo estás?',
          words: [
            { de: 'cómo', en: 'how' },
            { de: 'tú', en: 'you' },
            { de: 'estar', en: 'to be' },
            { de: 'muy', en: 'very' },
            { de: 'mal', en: 'bad' },
            { de: 'también', en: 'also, too' },
            { de: 'aquí', en: 'here' },
            { de: 'ahora', en: 'now' }
          ],
          sentences: [
            { de: '¿Cómo estás?', en: 'How are you?' },
            { de: 'Estoy bien, gracias.', en: 'I am fine, thanks.' },
            { de: '¿Y tú?', en: 'And you?' },
            { de: 'Yo también.', en: 'Me too.' }
          ]
        },
        {
          id: 'esu1l3', title: '¡Buenos días!',
          words: [
            { de: 'buenos días', en: 'good morning' },
            { de: 'buenas noches', en: 'good night' },
            { de: 'perdón', en: 'excuse me; sorry' },
            { de: 'lo siento', en: 'I am sorry' },
            { de: 'no pasa nada', en: 'no problem' },
            { de: 'de nada', en: 'you\u2019re welcome' },
            { de: 'con gusto', en: 'gladly, with pleasure' }
          ],
          sentences: [
            { de: 'Perdón, ¿cómo está usted?', en: 'Excuse me, how are you?' },
            { de: 'Lo siento.', en: 'I am sorry.' },
            { de: '¡No pasa nada!', en: 'No problem!' },
            { de: '¡Buenos días!', en: 'Good morning!' }
          ]
        },
        { id: 'esu1l4', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu2', level: 'A1', title: 'Presentarse', subtitle: 'Introductions', emoji: '🙋', color: '#ce82ff',
      grammar: {
        title: 'llamarse & países',
        text: '"Llamarse" (to be called): me llamo, te llamas, se llama. Countries usually take no article with "de": vengo de España, soy de México, viajo a Chile.'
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
            { de: 'de', en: 'from' },
            { de: 'España', en: 'Spain' },
            { de: 'de dónde', en: 'where from' }
          ],
          sentences: [
            { de: 'Me llamo Lena.', en: 'My name is Lena.' },
            { de: 'Vengo de España.', en: 'I come from Spain.' },
            { de: '¿De dónde eres tú?', en: 'Where are you from?' },
            { de: '¿Dónde vives?', en: 'Where do you live?' }
          ]
        },
        {
          id: 'esu2l2', title: 'Países e idiomas',
          words: [
            { de: 'México', en: 'Mexico' },
            { de: 'Argentina', en: 'Argentina' },
            { de: 'Chile', en: 'Chile' },
            { de: 'Alemania', en: 'Germany' },
            { de: 'idioma', art: 'el', en: 'language' },
            { de: 'español', en: 'Spanish' },
            { de: 'inglés', en: 'English' },
            { de: 'hablar', en: 'to speak' }
          ],
          sentences: [
            { de: 'Vengo de México.', en: 'I come from Mexico.' },
            { de: '¿Hablas inglés?', en: 'Do you speak English?' },
            { de: 'Vivo en Alemania.', en: 'I live in Germany.' },
            { de: 'Hablo un poco de español.', en: 'I speak a little Spanish.' }
          ]
        },
        {
          id: 'esu2l3', title: 'Edad y profesión',
          words: [
            { de: 'año', art: 'el', en: 'year' },
            { de: 'joven', en: 'young' },
            { de: 'viejo', en: 'old' },
            { de: 'profesión', art: 'la', en: 'profession' },
            { de: 'trabajar', en: 'to work' },
            { de: 'profesor', art: 'el', en: 'teacher' },
            { de: 'estudiante', art: 'el', en: 'student' },
            { de: 'hacer', en: 'to do, to make' }
          ],
          sentences: [
            { de: 'Tengo veinticinco años.', en: 'I am 25 years old.' },
            { de: '¿Cuál es tu profesión?', en: 'What is your profession?' },
            { de: 'Soy profesor.', en: 'I am a teacher.' },
            { de: 'Mi hermano es estudiante.', en: 'My brother is a student.' }
          ]
        },
        { id: 'esu2l4', title: 'Repaso', review: true }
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
            { de: 'leche', art: 'la', en: 'milk' },
            { de: 'beber', en: 'to drink' },
            { de: 'desayuno', art: 'el', en: 'breakfast' }
          ],
          sentences: [
            { de: 'Bebo café con leche.', en: 'I drink coffee with milk.' },
            { de: '¿Quieres té?', en: 'Would you like some tea?' },
            { de: 'El pan está fresco.', en: 'The bread is fresh.' },
            { de: 'Me gusta comer pan.', en: 'I like eating bread.' }
          ]
        },
        {
          id: 'esu3l2', title: 'En el restaurante',
          words: [
            { de: 'restaurante', art: 'el', en: 'restaurant' },
            { de: 'comer', en: 'to eat' },
            { de: 'menú', art: 'el', en: 'menu' },
            { de: 'pedir', en: 'to order' },
            { de: 'agua', art: 'el', en: 'water' },
            { de: 'cerveza', art: 'la', en: 'beer' },
            { de: 'vino', art: 'el', en: 'wine' },
            { de: 'jugo', art: 'el', en: 'juice' },
            { de: 'cuenta', art: 'la', en: 'bill' }
          ],
          sentences: [
            { de: 'Quisiera una pizza, por favor.', en: 'I would like a pizza, please.' },
            { de: '¡El menú, por favor!', en: 'The menu, please!' },
            { de: 'La cuenta, por favor.', en: 'The bill, please.' },
            { de: 'El agua, por favor.', en: 'The water, please.' }
          ]
        },
        {
          id: 'esu3l3', title: 'En el mercado',
          words: [
            { de: 'comprar', en: 'to buy' },
            { de: 'supermercado', art: 'el', en: 'supermarket' },
            { de: 'fruta', art: 'la', en: 'fruit' },
            { de: 'verduras', art: 'las', en: 'vegetables' },
            { de: 'manzana', art: 'la', en: 'apple' },
            { de: 'plátano', art: 'el', en: 'banana' },
            { de: 'carne', art: 'la', en: 'meat' },
            { de: 'queso', art: 'el', en: 'cheese' }
          ],
          sentences: [
            { de: 'Compro fruta y verduras.', en: 'I buy fruit and vegetables.' },
            { de: 'La manzana está muy buena.', en: 'The apple is very good.' },
            { de: 'Compramos queso y pan.', en: 'We buy cheese and bread.' }
          ]
        },
        { id: 'esu3l4', title: 'Repaso', review: true }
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
            { de: 'padres', art: 'los', en: 'parents' },
            { de: 'niño', art: 'el', en: 'child' },
            { de: 'hombre', art: 'el', en: 'man' },
            { de: 'mujer', art: 'la', en: 'woman' }
          ],
          sentences: [
            { de: 'Mi hermana se llama Mia.', en: 'My sister is called Mia.' },
            { de: 'Tengo un hermano.', en: 'I have a brother.' },
            { de: 'Mis padres viven en México.', en: 'My parents live in Mexico.' },
            { de: 'Este es mi padre.', en: 'This is my father.' }
          ]
        },
        {
          id: 'esu4l2', title: 'Mi casa',
          words: [
            { de: 'casa', art: 'la', en: 'house' },
            { de: 'apartamento', art: 'el', en: 'apartment' },
            { de: 'cuarto', art: 'el', en: 'room' },
            { de: 'cocina', art: 'la', en: 'kitchen' },
            { de: 'baño', art: 'el', en: 'bathroom' },
            { de: 'dormitorio', art: 'el', en: 'bedroom' },
            { de: 'mesa', art: 'la', en: 'table' }
          ],
          sentences: [
            { de: 'Mi apartamento es pequeño.', en: 'My apartment is small.' },
            { de: 'La cocina es grande y nueva.', en: 'The kitchen is big and new.' },
            { de: 'La mesa es nueva.', en: 'The table is new.' }
          ]
        },
        {
          id: 'esu4l3', title: 'Describir',
          words: [
            { de: 'grande', en: 'big, tall' },
            { de: 'pequeño', en: 'small' },
            { de: 'amable', en: 'friendly' },
            { de: 'divertido', en: 'funny' },
            { de: 'cansado', en: 'tired' },
            { de: 'bonito', en: 'beautiful' },
            { de: 'nuevo', en: 'new' }
          ],
          sentences: [
            { de: 'Mi hermano es divertido.', en: 'My brother is funny.' },
            { de: 'El apartamento es bonito.', en: 'The apartment is beautiful.' },
            { de: 'Estoy cansado.', en: 'I am tired.' },
            { de: 'La casa es grande.', en: 'The house is big.' }
          ]
        },
        { id: 'esu4l4', title: 'Repaso', review: true }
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
            { de: 'cinco', en: 'five' },
            { de: 'seis', en: 'six' },
            { de: 'siete', en: 'seven' },
            { de: 'ocho', en: 'eight' },
            { de: 'nueve', en: 'nine' },
            { de: 'diez', en: 'ten' }
          ],
          sentences: [
            { de: 'Tengo dos hermanos.', en: 'I have two brothers.' },
            { de: 'El niño tiene tres años.', en: 'The child is three years old.' }
          ]
        },
        {
          id: 'esu5l2', title: 'Números hasta 100',
          words: [
            { de: 'once', en: 'eleven' },
            { de: 'doce', en: 'twelve' },
            { de: 'trece', en: 'thirteen' },
            { de: 'veinte', en: 'twenty' },
            { de: 'treinta', en: 'thirty' },
            { de: 'cuarenta', en: 'forty' },
            { de: 'cincuenta', en: 'fifty' },
            { de: 'cien', en: 'hundred' }
          ],
          sentences: [
            { de: 'Él tiene veintidós.', en: 'He is twenty-two.' },
            { de: 'Ella tiene treinta años.', en: 'She is thirty years old.' }
          ]
        },
        {
          id: 'esu5l3', title: '¿Qué hora es?',
          words: [
            { de: 'reloj', art: 'el', en: 'clock' },
            { de: 'hora', art: 'la', en: 'hour' },
            { de: 'minuto', art: 'el', en: 'minute' },
            { de: 'y media', en: 'thirty past' },
            { de: 'y cuarto', en: 'fifteen past' },
            { de: '¿qué hora es?', en: 'what time is it?' }
          ],
          sentences: [
            { de: '¿Qué hora es?', en: 'What time is it?' },
            { de: 'Es la una y media.', en: 'It is half past one.' },
            { de: 'Son las ocho y cuarto.', en: 'It is a quarter past eight.' }
          ]
        },
        {
          id: 'esu5l4', title: 'Hoy y mañana',
          words: [
            { de: 'hoy', en: 'today' },
            { de: 'mañana', en: 'tomorrow' },
            { de: 'ayer', en: 'yesterday' },
            { de: 'día', art: 'el', en: 'day' },
            { de: 'semana', art: 'la', en: 'week' },
            { de: 'fin de semana', art: 'el', en: 'weekend' },
            { de: 'lunes', art: 'el', en: 'Monday' },
            { de: 'sábado', art: 'el', en: 'Saturday' }
          ],
          sentences: [
            { de: 'Hoy es lunes.', en: 'Today is Monday.' },
            { de: 'Ayer estaba cansado.', en: 'Yesterday I was tired.' },
            { de: 'El fin de semana duermo mucho.', en: 'On the weekend I sleep a lot.' },
            { de: 'Mañana trabajo.', en: 'Tomorrow I work.' }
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
            { de: 'a la izquierda', en: 'left' },
            { de: 'a la derecha', en: 'right' },
            { de: 'todo recto', en: 'straight ahead' }
          ],
          sentences: [
            { de: 'La estación de tren está a la izquierda.', en: 'The train station is on the left.' },
            { de: 'Vaya todo recto, por favor.', en: 'Go straight ahead, please.' },
            { de: 'El parque está a la derecha.', en: 'The park is on the right.' }
          ]
        },
        {
          id: 'esu6l2', title: 'En autobús',
          words: [
            { de: 'ir', en: 'to go' },
            { de: 'a pie', en: 'on foot' },
            { de: 'tomar', en: 'to take' },
            { de: 'viajar', en: 'to travel' },
            { de: 'autobús', art: 'el', en: 'bus' },
            { de: 'taxi', art: 'el', en: 'taxi' },
            { de: 'avión', art: 'el', en: 'airplane' }
          ],
          sentences: [
            { de: 'Tomo el autobús.', en: 'I take the bus.' },
            { de: 'Viajamos en tren.', en: 'We travel by train.' },
            { de: 'Voy a pie.', en: 'I go on foot.' }
          ]
        },
        {
          id: 'esu6l3', title: 'En el hotel',
          words: [
            { de: 'hotel', art: 'el', en: 'hotel' },
            { de: 'reservar', en: 'to book' },
            { de: 'llave', art: 'la', en: 'key' },
            { de: 'precio', art: 'el', en: 'price' },
            { de: 'caro', en: 'expensive' },
            { de: 'barato', en: 'cheap' },
            { de: 'viaje', art: 'el', en: 'trip' }
          ],
          sentences: [
            { de: 'Quisiera una habitación.', en: 'I would like a room.' },
            { de: 'El precio es demasiado caro.', en: 'The price is too expensive.' },
            { de: '¿Dónde está mi llave?', en: 'Where is my key?' },
            { de: 'Reservamos un hotel.', en: 'We book a hotel.' }
          ]
        },
        { id: 'esu6l4', title: 'Repaso', review: true }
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
            { de: 'tarde', en: 'late' },
            { de: 'a menudo', en: 'often' },
            { de: 'a veces', en: 'sometimes' }
          ],
          sentences: [
            { de: 'Me levanto a las seis.', en: 'I get up at six o\u2019clock.' },
            { de: 'Después me ducho y me visto.', en: 'After that I shower and get dressed.' },
            { de: 'Mi despertador suena a las siete.', en: 'My alarm clock rings at seven.' },
            { de: 'Por la mañana a menudo estoy cansado.', en: 'In the morning I am often tired.' }
          ]
        },
        {
          id: 'esu7l2', title: 'El fin de semana',
          words: [
            { de: 'cocinar', en: 'to cook' },
            { de: 'nadar', en: 'to swim' },
            { de: 'montar en bici', en: 'to ride a bike' },
            { de: 'amigos', art: 'los', en: 'friends' },
            { de: 'encontrarse', en: 'to meet' },
            { de: 'hobby', art: 'el', en: 'hobby' },
            { de: 'cine', art: 'el', en: 'cinema' },
            { de: 'concierto', art: 'el', en: 'concert' }
          ],
          sentences: [
            { de: 'El fin de semana a menudo cocino.', en: 'On the weekend I often cook.' },
            { de: 'Me encuentro con mis amigos.', en: 'I meet up with friends.' },
            { de: 'Vamos al cine el domingo.', en: 'We are going to the cinema on Sunday.' },
            { de: 'Mi hobby es nadar.', en: 'My hobby is swimming.' }
          ]
        },
        {
          id: 'esu7l3', title: 'Las cosas del día',
          words: [
            { de: 'primero', en: 'first' },
            { de: 'después', en: 'then' },
            { de: 'luego', en: 'then, later' },
            { de: 'más tarde', en: 'later' },
            { de: 'mediodía', art: 'el', en: 'noon' },
            { de: 'por la noche', en: 'in the evening' },
            { de: 'dormir', en: 'to sleep' },
            { de: 'alrededor de', en: 'around (time)' }
          ],
          sentences: [
            { de: 'Primero trabajo, luego como al mediodía.', en: 'First I work, then I eat at noon.' },
            { de: 'Por la noche leo un libro.', en: 'In the evening I read a book.' },
            { de: 'Alrededor de las diez me voy a dormir.', en: 'Around ten o\u2019clock I go to sleep.' },
            { de: 'Más tarde estoy cansado.', en: 'Later I am tired.' }
          ]
        },
        { id: 'esu7l4', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu8', level: 'A2', title: 'El pasado', subtitle: 'Talking About the Past', emoji: '🕰️', color: '#845ef7',
      grammar: {
        title: 'el pretérito',
        text: 'To talk about the past use the preterite. Regular endings —ar: hablé, hablaste, habló, hablamos, hablaron; -er/-ir: comí, comiste, comió; viví, viviste, vivió. Key irregulars: fui (I went/was), estuve (I was), tuve (I had), hice (I did/made).'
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
            { de: 'casi', en: 'almost' },
            { de: 'quizás', en: 'maybe' },
            { de: 'alguna vez', en: 'ever, sometime' }
          ],
          sentences: [
            { de: 'Antes tenía un perro.', en: 'In the past I had a dog.' },
            { de: '¿Alguna vez estuviste en México?', en: 'Have you ever been to Mexico?' },
            { de: 'Ayer dormí poco.', en: 'I slept little yesterday.' },
            { de: '¡Nunca hice eso!', en: 'I have never done that!' }
          ]
        },
        {
          id: 'esu8l2', title: 'El sábado',
          words: [
            { de: 'visitar', en: 'to visit' },
            { de: 'paseo', art: 'el', en: 'walk' },
            { de: 'ir de compras', en: 'to go shopping' },
            { de: 'salir', en: 'to go out' },
            { de: 'celebrar', en: 'to celebrate' },
            { de: 'llamar', en: 'to call (phone)' },
            { de: 'escribir', en: 'to write' },
            { de: 'leer', en: 'to read' }
          ],
          sentences: [
            { de: 'El sábado visité a mi tía.', en: 'On Saturday I visited my aunt.' },
            { de: 'Fuimos de paseo al parque.', en: 'We went for a walk in the park.' },
            { de: 'Llamé a mi abuela.', en: 'I called my grandma.' },
            { de: 'Ayer escribí una carta.', en: 'Yesterday I wrote a letter.' }
          ]
        },
        {
          id: 'esu8l3', title: 'De vacaciones',
          words: [
            { de: 'vacaciones', art: 'las', en: 'vacation' },
            { de: 'playa', art: 'la', en: 'beach' },
            { de: 'montaña', art: 'la', en: 'mountain' },
            { de: 'caminar', en: 'to hike' },
            { de: 'fotografiar', en: 'to take photos' },
            { de: 'pasear', en: 'to stroll' },
            { de: 'genial', en: 'great' },
            { de: 'afuera', en: 'outside' }
          ],
          sentences: [
            { de: 'El verano pasado estuvimos en la playa.', en: 'Last summer we were at the beach.' },
            { de: 'Caminamos todo el día.', en: 'We hiked the whole day.' },
            { de: 'Hice muchas fotos.', en: 'I took many photos.' },
            { de: '¡Fue un día genial!', en: 'That was a great day!' }
          ]
        },
        { id: 'esu8l4', title: 'Repaso', review: true }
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
            { de: 'talla', art: 'la', en: 'size' },
            { de: 'probarse', en: 'to try on' },
            { de: 'quedar', en: 'to fit' }
          ],
          sentences: [
            { de: 'Busco unos pantalones nuevos.', en: 'I am looking for new trousers.' },
            { de: '¿Puedo probarme la chaqueta?', en: 'Can I try on the jacket?' },
            { de: 'La talla me queda bien.', en: 'The size fits me well.' },
            { de: 'La camisa es demasiado cara.', en: 'The shirt is too expensive.' }
          ]
        },
        {
          id: 'esu9l2', title: 'En la tienda',
          words: [
            { de: 'tienda', art: 'la', en: 'shop' },
            { de: 'vendedor', art: 'el', en: 'salesman' },
            { de: 'pagar', en: 'to pay' },
            { de: 'tarjeta de crédito', art: 'la', en: 'credit card' },
            { de: 'recibo', art: 'el', en: 'receipt' },
            { de: 'cambiar', en: 'to exchange' },
            { de: 'roto', en: 'broken' },
            { de: 'descuento', art: 'el', en: 'discount' }
          ],
          sentences: [
            { de: 'Quiero cambiar esta camiseta.', en: 'I would like to exchange the T-shirt.' },
            { de: '¿Puedo pagar con tarjeta?', en: 'Can I pay with credit card?' },
            { de: 'Los zapatos están rotos.', en: 'The shoes are broken.' },
            { de: '¿Hay algún descuento?', en: 'Is there a discount?' }
          ]
        },
        {
          id: 'esu9l3', title: 'Citas',
          words: [
            { de: 'cita', art: 'la', en: 'appointment' },
            { de: 'cancelar', en: 'to cancel' },
            { de: 'a tiempo', en: 'on time' },
            { de: 'traer', en: 'to bring' },
            { de: 'olvidar', en: 'to forget' },
            { de: 'importante', en: 'important' },
            { de: 'esperar', en: 'to hope' },
            { de: 'desgraciadamente', en: 'unfortunately' }
          ],
          sentences: [
            { de: 'Hoy tengo una cita a las tres.', en: 'I have an appointment at three today.' },
            { de: '¿Puedo cancelar la cita?', en: 'Can I cancel the appointment?' },
            { de: 'A menudo olvido mis llaves.', en: 'I often forget my key.' },
            { de: 'Desgraciadamente no tengo tiempo.', en: 'Unfortunately I have no time.' }
          ]
        },
        { id: 'esu9l4', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu10', level: 'A2', title: 'Salud y médico', subtitle: 'Health & at the Doctor', emoji: '🩺', color: '#fa5252',
      grammar: {
        title: 'verbos modales',
        text: 'Modal verbs + infinitive: puedo, quiero, debo — or "tengo que" + infinitive: "hoy tengo que trabajar". Many change their stem: poder → puedo, querer → quiero, dormir → duermo (e→ie, u→ue).'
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
            { de: 'receta', art: 'la', en: 'prescription' },
            { de: 'farmacia', art: 'la', en: 'pharmacy' },
            { de: 'sano', en: 'healthy' }
          ],
          sentences: [
            { de: 'Me duele la cabeza.', en: 'My head hurts.' },
            { de: 'Tengo fiebre y estoy enfermo.', en: 'I have a fever and am ill.' },
            { de: 'El médico me escribe una receta.', en: 'The doctor writes me a prescription.' },
            { de: 'La farmacia está al lado.', en: 'The pharmacy is next door.' }
          ]
        },
        {
          id: 'esu10l2', title: 'Poder y querer',
          words: [
            { de: 'poder', en: 'can, to be able' },
            { de: 'querer', en: 'to want' },
            { de: 'deber', en: 'should, must' },
            { de: 'necesitar', en: 'to need' },
            { de: 'permitir', en: 'to allow' },
            { de: 'ayudar', en: 'to help' },
            { de: 'intentar', en: 'to try' },
            { de: 'gustar', en: 'to like' }
          ],
          sentences: [
            { de: 'Hoy tengo que trabajar mucho.', en: 'I have to work a long time today.' },
            { de: '¿Puedes ayudarme, por favor?', en: 'Can you please help me?' },
            { de: 'Los niños pueden jugar aquí.', en: 'The children are allowed to play here.' },
            { de: 'Queremos salir el fin de semana.', en: 'We want to go out on the weekend.' }
          ]
        },
        {
          id: 'esu10l3', title: 'Deporte y movimiento',
          words: [
            { de: 'deporte', art: 'el', en: 'sport' },
            { de: 'fútbol', art: 'el', en: 'football' },
            { de: 'correr', en: 'to jog' },
            { de: 'en forma', en: 'fit' },
            { de: 'entrenamiento', art: 'el', en: 'training' },
            { de: 'pausa', art: 'la', en: 'break' },
            { de: 'herir', en: 'to injure' },
            { de: 'bailar', en: 'to dance' }
          ],
          sentences: [
            { de: 'Me gusta hacer deporte.', en: 'I like doing sport.' },
            { de: 'Me gusta jugar al fútbol.', en: 'I like playing football.' },
            { de: 'Después del entrenamiento hacemos una pausa.', en: 'After the training we take a break.' },
            { de: '¡Cuidado! Puedes herirte.', en: 'Careful! You can hurt yourself.' }
          ]
        },
        { id: 'esu10l4', title: 'Repaso', review: true }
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
            { de: 'billete', art: 'el', en: 'ticket' },
            { de: 'tren', art: 'el', en: 'train' },
            { de: 'asiento', art: 'el', en: 'seat' }
          ],
          sentences: [
            { de: 'El tren parte a las ocho.', en: 'The train departs at eight o\u2019clock.' },
            { de: 'Transbordamos en Madrid.', en: 'We change trains in Madrid.' },
            { de: 'Perdón, ¿dónde está el andén 5?', en: 'Excuse me, where is platform 5?' },
            { de: 'El billete a Barcelona, por favor.', en: 'The ticket to Barcelona, please.' }
          ]
        },
        {
          id: 'esu11l2', title: 'En el aeropuerto',
          words: [
            { de: 'aeropuerto', art: 'el', en: 'airport' },
            { de: 'vuelo', art: 'el', en: 'flight' },
            { de: 'registrarse', en: 'to check in' },
            { de: 'equipaje', art: 'el', en: 'luggage' },
            { de: 'maleta', art: 'la', en: 'suitcase' },
            { de: 'despegar', en: 'to take off' },
            { de: 'alquilar', en: 'to rent' },
            { de: 'alojarse', en: 'to stay overnight' }
          ],
          sentences: [
            { de: 'Tengo que estar en el aeropuerto temprano.', en: 'I have to be at the airport early.' },
            { de: 'El equipaje está muy pesado.', en: 'The luggage is very heavy.' },
            { de: 'Tengo dos maletas.', en: 'I have two suitcases.' },
            { de: 'Nos alojamos en un hotel pequeño.', en: 'We are staying in a small hotel.' }
          ]
        },
        {
          id: 'esu11l3', title: 'Vacaciones y excursiones',
          words: [
            { de: 'destino', art: 'el', en: 'destination' },
            { de: 'excursión', art: 'la', en: 'excursion' },
            { de: 'recorrer', en: 'to sightsee, to visit' },
            { de: 'guía', art: 'el', en: 'guide' },
            { de: 'duración', art: 'la', en: 'duration' },
            { de: 'cerca', en: 'near' },
            { de: 'lejos', en: 'far' }
          ],
          sentences: [
            { de: 'En verano hacemos una excursión al mar.', en: 'In summer we are taking a trip to the sea.' },
            { de: 'Recorremos la ciudad vieja.', en: 'We are sightseeing the old town.' },
            { de: 'La excursión dura dos horas.', en: 'The excursion lasts two hours.' },
            { de: 'El hotel está cerca de la estación.', en: 'The hotel is near the station.' }
          ]
        },
        { id: 'esu11l4', title: 'Repaso', review: true }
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
            { de: 'caluroso', en: 'warm' },
            { de: 'viento', art: 'el', en: 'wind' }
          ],
          sentences: [
            { de: 'Hoy llueve en Madrid.', en: 'It is raining in Madrid today.' },
            { de: 'Mañana hace sol.', en: 'Tomorrow it will be sunny.' },
            { de: 'En invierno nieva a menudo.', en: 'In winter it often snows.' },
            { de: 'El viento está muy fuerte hoy.', en: 'The wind is very strong today.' }
          ]
        },
        {
          id: 'esu12l2', title: 'Dar tu opinión',
          words: [
            { de: 'creer', en: 'to believe, to think' },
            { de: 'parecer', en: 'to seem, to opine' },
            { de: 'en realidad', en: 'actually' },
            { de: 'por supuesto', en: 'of course' },
            { de: 'probablemente', en: 'probably' },
            { de: 'interesante', en: 'interesting' },
            { de: 'aburrido', en: 'boring' },
            { de: 'difícil', en: 'difficult' }
          ],
          sentences: [
            { de: 'Creo que el español es importante.', en: 'I believe that Spanish is important.' },
            { de: 'Me parece muy interesante.', en: 'I find that very interesting.' },
            { de: 'Por supuesto que me gusta ir contigo.', en: 'Of course I like to come along.' },
            { de: 'Creo que las matemáticas son difíciles.', en: 'I find math difficult.' }
          ]
        },
        {
          id: 'esu12l3', title: 'Planes y sueños',
          words: [
            { de: 'planear', en: 'to plan' },
            { de: 'sueño', art: 'el', en: 'dream' },
            { de: 'futuro', art: 'el', en: 'future' },
            { de: 'ir a', en: 'will, to be going to' },
            { de: 'aprender', en: 'to learn' },
            { de: 'lograr', en: 'to manage, to achieve' },
            { de: 'juntos', en: 'together' },
            { de: 'por fin', en: 'finally' }
          ],
          sentences: [
            { de: 'El próximo año aprendo más.', en: 'Next year I will learn more.' },
            { de: 'Estoy planeando un viaje grande.', en: 'I am planning a big trip.' },
            { de: '¡Lo lograremos, juntos!', en: 'We will manage it, together!' },
            { de: 'Mi sueño es una casa junto al mar.', en: 'My dream is a house by the sea.' }
          ]
        },
        { id: 'esu12l4', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu13', level: 'B1', title: 'Trabajo y oficina', subtitle: 'Work & Office', emoji: '💼', color: '#20c997',
      grammar: {
        title: 'oraciones de relativo',
        text: 'Relative clauses with "que": el compañero que trabaja aquí (the colleague who works here), la oferta que rechacé (the offer that I refused). "Que" joins the two parts and the verb of the relative clause goes at the end.'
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
            { de: 'sueldo', art: 'el', en: 'salary' },
            { de: 'experiencia', art: 'la', en: 'experience' },
            { de: 'habilidad', art: 'la', en: 'skill' }
          ],
          sentences: [
            { de: 'Escribo mi currículum hoy.', en: 'I am writing my CV today.' },
            { de: 'La entrevista fue ayer.', en: 'The interview was yesterday.' },
            { de: 'El jefe habla con los compañeros.', en: 'The boss talks with the colleagues.' },
            { de: 'Tengo tres años de experiencia.', en: 'I have three years of experience.' }
          ]
        },
        {
          id: 'esu13l2', title: 'En la oficina',
          words: [
            { de: 'reunión', art: 'la', en: 'meeting' },
            { de: 'tarea', art: 'la', en: 'task' },
            { de: 'plazo', art: 'el', en: 'deadline' },
            { de: 'conseguir', en: 'to get, to achieve' },
            { de: 'mejorar', en: 'to improve' },
            { de: 'colaborar', en: 'to collaborate' },
            { de: 'asumir', en: 'to take on, to assume' },
            { de: 'oficina', art: 'la', en: 'office' }
          ],
          sentences: [
            { de: 'Tenemos una reunión a las diez.', en: 'We have a meeting at ten.' },
            { de: 'La tarea no es muy difícil.', en: 'The task is not very difficult.' },
            { de: 'Colaboro con un compañero.', en: 'I collaborate with a colleague.' },
            { de: 'Debemos cumplir el plazo.', en: 'We have to meet the deadline.' }
          ]
        },
        {
          id: 'esu13l3', title: 'Negociar',
          words: [
            { de: 'contrato', art: 'el', en: 'contract' },
            { de: 'renunciar', en: 'to resign' },
            { de: 'ascenso', art: 'el', en: 'promotion' },
            { de: 'negociar', en: 'to negotiate' },
            { de: 'rechazar', en: 'to refuse' },
            { de: 'oferta', art: 'la', en: 'offer' },
            { de: 'negociación', art: 'la', en: 'negotiation' },
            { de: 'empleado', art: 'el', en: 'employee' }
          ],
          sentences: [
            { de: 'El jefe negocia con el nuevo empleado.', en: 'The boss is negotiating with the new employee.' },
            { de: 'Ella quiere un ascenso.', en: 'She wants a promotion.' },
            { de: 'Él firmó el contrato ayer.', en: 'He signed the contract yesterday.' },
            { de: 'Rechazé la oferta.', en: 'I refused the offer.' }
          ]
        },
        { id: 'esu13l4', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu14', level: 'B1', title: 'Vivienda y mudanza', subtitle: 'Housing & Moving', emoji: '🏠', color: '#f76707',
      grammar: {
        title: 'por o para',
        text: '"Por" for cause or exchange: "Gracias por la ayuda", "Pago por tarjeta". "Para" for purpose or destination: "Estudio para aprender", "Es para ti". But: "por la mañana" (in the morning) vs. "para mañana" (by tomorrow).'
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
            { de: 'sótano', art: 'el', en: 'basement' },
            { de: 'mudarse', en: 'to move (house)' },
            { de: 'amueblar', en: 'to furnish' }
          ],
          sentences: [
            { de: 'El alquiler es demasiado caro.', en: 'The rent is too expensive.' },
            { de: 'El propietario vive en el primer piso.', en: 'The owner lives on the first floor.' },
            { de: 'Nos mudamos el mes que viene.', en: 'We are moving next month.' },
            { de: 'El apartamento tiene un balcón.', en: 'The apartment has a balcony.' }
          ]
        },
        {
          id: 'esu14l2', title: 'El barrio',
          words: [
            { de: 'barrio', art: 'el', en: 'neighbourhood' },
            { de: 'zona', art: 'la', en: 'area, zone' },
            { de: 'centro', art: 'el', en: 'centre' },
            { de: 'agencia', art: 'la', en: 'agency' },
            { de: 'caja', art: 'la', en: 'box' },
            { de: 'visita', art: 'la', en: 'visit, viewing' },
            { de: 'tranquilo', en: 'quiet' },
            { de: 'encantar', en: 'to like very much' }
          ],
          sentences: [
            { de: 'La zona es muy tranquila.', en: 'The area is very quiet.' },
            { de: 'Hoy tenemos una visita del apartamento.', en: 'Today we have an apartment viewing.' },
            { de: 'La agencia nos enseña tres pisos.', en: 'The agency shows us three apartments.' },
            { de: 'Me encanta el barrio.', en: 'I love the neighbourhood.' }
          ]
        },
        {
          id: 'esu14l3', title: 'Muebles y habitaciones',
          words: [
            { de: 'estante', art: 'el', en: 'shelf' },
            { de: 'armario', art: 'el', en: 'wardrobe, cupboard' },
            { de: 'sillón', art: 'el', en: 'armchair' },
            { de: 'lámpara', art: 'la', en: 'lamp' },
            { de: 'alfombra', art: 'la', en: 'carpet, rug' },
            { de: 'ordenar', en: 'to tidy up' },
            { de: 'ordenado', en: 'tidy, orderly' },
            { de: 'acogedor', en: 'cosy' }
          ],
          sentences: [
            { de: 'El estante está contra la pared.', en: 'The shelf is against the wall.' },
            { de: 'El sillón está junto a la mesa.', en: 'The armchair is next to the table.' },
            { de: 'La lámpara está encima del sofá.', en: 'The lamp is above the sofa.' },
            { de: 'Ordeno mi cuarto cada sábado.', en: 'I tidy my room every Saturday.' }
          ]
        },
        { id: 'esu14l4', title: 'Repaso', review: true }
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
            { de: 'medio ambiente', en: 'environment' },
            { de: 'bosque', art: 'el', en: 'forest' },
            { de: 'mar', art: 'el', en: 'sea' },
            { de: 'aire', art: 'el', en: 'air' },
            { de: 'naturaleza', art: 'la', en: 'nature' },
            { de: 'contaminar', en: 'to pollute' },
            { de: 'proteger', en: 'to protect' },
            { de: 'reciclar', en: 'to recycle' }
          ],
          sentences: [
            { de: 'El aire de la ciudad está contaminado.', en: 'The air of the city is polluted.' },
            { de: 'Debemos proteger la naturaleza.', en: 'We must protect nature.' },
            { de: 'Reciclo el plástico y el vidrio.', en: 'I recycle plastic and glass.' },
            { de: 'El mar ya no está tan limpio.', en: 'The sea is not as clean as before.' }
          ]
        },
        {
          id: 'esu15l2', title: 'Energía limpia',
          words: [
            { de: 'temperatura', art: 'la', en: 'temperature' },
            { de: 'cambio climático', art: 'el', en: 'climate change' },
            { de: 'subir', en: 'to rise, to go up' },
            { de: 'bajar', en: 'to fall, to go down' },
            { de: 'energía', art: 'la', en: 'energy' },
            { de: 'panel solar', art: 'el', en: 'solar panel' },
            { de: 'electricidad', art: 'la', en: 'electricity' },
            { de: 'ahorrar', en: 'to save' }
          ],
          sentences: [
            { de: 'La temperatura sube cada verano.', en: 'The temperature rises every summer.' },
            { de: 'El cambio climático es un gran problema.', en: 'Climate change is a big problem.' },
            { de: 'Usamos cada vez más paneles solares.', en: 'We use more and more solar panels.' },
            { de: 'La electricidad del sol es limpia.', en: 'Electricity from the sun is clean.' }
          ]
        },
        {
          id: 'esu15l3', title: 'Ideas verdes',
          words: [
            { de: 'bicicleta', art: 'la', en: 'bicycle' },
            { de: 'coche', art: 'el', en: 'car' },
            { de: 'basura', art: 'la', en: 'trash' },
            { de: 'menos', en: 'less, fewer' },
            { de: 'más', en: 'more' },
            { de: 'decisión', art: 'la', en: 'decision' },
            { de: 'transformar', en: 'to change, to transform' },
            { de: 'transporte público', art: 'el', en: 'public transport' }
          ],
          sentences: [
            { de: 'Voy en bicicleta más a menudo.', en: 'I go by bike more often.' },
            { de: 'Queremos producir menos basura.', en: 'We want to produce less trash.' },
            { de: 'Cada decisión es importante.', en: 'Every decision is important.' },
            { de: 'El transporte público es mejor que el coche.', en: 'Public transport is better than the car.' }
          ]
        },
        { id: 'esu15l4', title: 'Repaso', review: true }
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
            { de: 'medio', art: 'el', en: 'medium' },
            { de: 'programa', art: 'el', en: 'programme, show' }
          ],
          sentences: [
            { de: 'En las noticias hablan de política.', en: 'In the news they talk about politics.' },
            { de: 'El periódico llega cada mañana.', en: 'The newspaper arrives every morning.' },
            { de: 'Ese es un tema muy actual.', en: 'That is a very current topic.' },
            { de: 'El programa empieza a las ocho.', en: 'The programme starts at eight.' }
          ]
        },
        {
          id: 'esu16l2', title: 'En línea',
          words: [
            { de: 'internet', art: 'el', en: 'internet' },
            { de: 'página web', en: 'website' },
            { de: 'mensaje', art: 'el', en: 'message' },
            { de: 'chatear', en: 'to chat' },
            { de: 'descargar', en: 'to download' },
            { de: 'compartir', en: 'to share' },
            { de: 'seguir', en: 'to follow' },
            { de: 'usuario', art: 'el', en: 'user, account' }
          ],
          sentences: [
            { de: 'Leo las noticias siempre en línea.', en: 'I always read the news online.' },
            { de: 'Ella chatea con sus amigos.', en: 'She chats with her friends.' },
            { de: 'Sigo a muchos usuarios.', en: 'I follow many users.' },
            { de: 'Él comparte el vídeo con nosotros.', en: 'He shares the video with us.' }
          ]
        },
        {
          id: 'esu16l3', title: 'Opinión y crítica',
          words: [
            { de: 'opinión', art: 'la', en: 'opinion' },
            { de: 'discutir', en: 'to discuss' },
            { de: 'afirmar', en: 'to claim, to assert' },
            { de: 'contradecir', en: 'to contradict' },
            { de: 'prueba', art: 'la', en: 'proof, test' },
            { de: 'fuente', art: 'la', en: 'source' },
            { de: 'fiable', en: 'reliable' },
            { de: 'dudar', en: 'to doubt' }
          ],
          sentences: [
            { de: 'Discutimos mucho sobre las noticias.', en: 'We discuss the news a lot.' },
            { de: 'Estoy de acuerdo contigo.', en: 'I agree with you.' },
            { de: 'La fuente no es fiable.', en: 'The source is not reliable.' },
            { de: '¿Por qué afirmas eso?', en: 'Why do you claim that?' }
          ]
        },
        { id: 'esu16l4', title: 'Repaso', review: true }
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
            { de: 'campus', art: 'el', en: 'campus' },
            { de: 'asignatura', art: 'la', en: 'subject' },
            { de: 'beca', art: 'la', en: 'scholarship' },
            { de: 'repasar', en: 'to review, to revise' }
          ],
          sentences: [
            { de: 'Espero que apruebes el examen.', en: 'I hope you pass the exam.' },
            { de: 'Ojalá no suspendas matemáticas.', en: 'I hope you don\'t fail math.' },
            { de: 'Es necesario que pidas la beca a tiempo.', en: 'It\'s necessary that you ask for the scholarship on time.' },
            { de: 'El profesor quiere que repasemos la asignatura.', en: 'The teacher wants us to review the subject.' }
          ]
        },
        {
          id: 'esu17l2', title: 'Exámenes y resultados',
          words: [
            { de: 'resultado', art: 'el', en: 'result' },
            { de: 'corregir', en: 'to correct, to mark' },
            { de: 'dificultad', art: 'la', en: 'difficulty' },
            { de: 'complicado', en: 'complicated' },
            { de: 'esfuerzo', art: 'el', en: 'effort' },
            { de: 'progresar', en: 'to progress, to make headway' },
            { de: 'concentrarse', en: 'to concentrate' },
            { de: 'repaso', art: 'el', en: 'review, revision' }
          ],
          sentences: [
            { de: 'Es posible que el examen sea mañana.', en: 'It\'s possible the exam is tomorrow.' },
            { de: 'Dudo que el resultado sea bueno.', en: 'I doubt the result will be good.' },
            { de: 'Hay que concentrarse para mejorar el resultado.', en: 'One has to concentrate to improve the result.' },
            { de: 'Tengo que repasar un poco cada día.', en: 'I have to review a little every day.' }
          ]
        },
        {
          id: 'esu17l3', title: 'Decidir y crecer',
          words: [
            { de: 'decidir', en: 'to decide' },
            { de: 'determinación', art: 'la', en: 'determination' },
            { de: 'crecer', en: 'to grow' },
            { de: 'desarrollo', art: 'el', en: 'development' },
            { de: 'capaz', en: 'capable, able' },
            { de: 'alcanzar', en: 'to reach, to achieve' },
            { de: 'oportunidad', art: 'la', en: 'opportunity' },
            { de: 'objetivo', art: 'el', en: 'goal' }
          ],
          sentences: [
            { de: 'Quiero que logres tu objetivo.', en: 'I want you to achieve your goal.' },
            { de: 'Creo que eres capaz de lograrlo.', en: 'I believe you are capable of achieving it.' },
            { de: 'Crecer y aprender lleva tiempo.', en: 'Growing and learning takes time.' },
            { de: 'La decisión de estudiar Medicina no es fácil.', en: 'The decision to study medicine isn\'t easy.' }
          ]
        },
        { id: 'esu17l4', title: 'Repaso', review: true }
      ]
    },
    {
      id: 'esu18', level: 'B1', title: 'Cine y cultura', subtitle: 'Movies & Culture', emoji: '🎬', color: '#0ca678',
      grammar: {
        title: 'el condicional simple',
        text: 'The conditional ("would"): infinitive + -ía endings (-aría, -ería, -iría). Irregular stems like the future: podría, tendría, haría, debería, gustaría. Politeness: "¿Podrías darme dos entradas?" Wish: "Me gustaría actuar en una película."'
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
            { de: 'taquilla', art: 'la', en: 'box office' },
            { de: 'función', art: 'la', en: 'show, screening' }
          ],
          sentences: [
            { de: '¿Te gustaría ir al cine conmigo?', en: 'Would you like to go to the cinema with me?' },
            { de: '¿Qué película me recomendarías?', en: 'Which movie would you recommend to me?' },
            { de: 'Me gustaría actuar en una película.', en: 'I would like to act in a movie.' },
            { de: '¿Podrías darme dos entradas para la función?', en: 'Could you give me two tickets for the show?' }
          ]
        },
        {
          id: 'esu18l2', title: 'Conciertos y obras',
          words: [
            { de: 'escenario', art: 'el', en: 'stage' },
            { de: 'representar', en: 'to perform, to stage' },
            { de: 'obra', art: 'la', en: 'play, work' },
            { de: 'artista', art: 'el', en: 'artist' },
            { de: 'estrenar', en: 'to premiere, to release' },
            { de: 'público', art: 'el', en: 'audience, public' },
            { de: 'exposición', art: 'la', en: 'exhibition' },
            { de: 'ópera', art: 'la', en: 'opera' }
          ],
          sentences: [
            { de: 'Podríamos ir al concierto el sábado.', en: 'We could go to the concert on Saturday.' },
            { de: '¿Podríamos visitar la exposición mañana?', en: 'Could we visit the exhibition tomorrow?' },
            { de: '¿Te gustaría una entrada para el estreno?', en: 'Would you like a ticket for the premiere?' },
            { de: '¿Cómo describirías la obra?', en: 'How would you describe the play?' }
          ]
        },
        {
          id: 'esu18l3', title: 'Cultura y géneros',
          words: [
            { de: 'cultura', art: 'la', en: 'culture' },
            { de: 'cultural', en: 'cultural' },
            { de: 'tradicional', en: 'traditional' },
            { de: 'moderno', en: 'modern' },
            { de: 'famoso', en: 'famous' },
            { de: 'fascinante', en: 'fascinating' },
            { de: 'tedioso', en: 'boring, tedious' },
            { de: 'género', art: 'el', en: 'genre' }
          ],
          sentences: [
            { de: 'La cultura puede ser tradicional y moderna a la vez.', en: 'Culture can be traditional and modern at the same time.' },
            { de: 'Esta novela es famosa en toda Europa.', en: 'This novel is famous throughout Europe.' },
            { de: 'Me gustaría aprender más sobre otras culturas.', en: 'I would like to learn more about other cultures.' },
            { de: '¿Y si la película fuera aburrida?', en: 'And what if the movie were boring?' }
          ]
        },
        { id: 'esu18l4', title: 'Repaso', review: true }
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
            { de: 'antivirus', art: 'el', en: 'antivirus software' },
            { de: 'contraseña', art: 'la', en: 'password' }
          ],
          sentences: [
            { de: 'Los dispositivos serán cada vez más pequeños.', en: 'Devices will be smaller and smaller.' },
            { de: 'En 2030 habrá conexiones mucho más rápidas.', en: 'In 2030 there will be much faster connections.' },
            { de: 'Nadie podrá entrar sin la contraseña.', en: 'No one will be able to enter without the password.' },
            { de: 'La invención del chip lo cambiará todo.', en: 'The invention of the chip will change everything.' }
          ]
        },
        {
          id: 'esu19l2', title: 'En casa y datos',
          words: [
            { de: 'cargar', en: 'to load, to upload' },
            { de: 'copiar', en: 'to copy' },
            { de: 'archivo', art: 'el', en: 'file' },
            { de: 'actualizar', en: 'to update' },
            { de: 'sensor', art: 'el', en: 'sensor' },
            { de: 'automatizar', en: 'to automate' },
            { de: 'dato', art: 'el', en: 'piece of data' },
            { de: 'apagar', en: 'to turn off' }
          ],
          sentences: [
            { de: 'Los archivos se guardarán en la nube.', en: 'The files will be saved in the cloud.' },
            { de: '¿Actualizarás el software hoy?', en: 'Will you update the software today?' },
            { de: 'Los sensores medirán la temperatura automáticamente.', en: 'The sensors will measure the temperature automatically.' },
            { de: 'Descargaré los archivos antes de apagar el dispositivo.', en: 'I\'ll download the files before turning off the device.' }
          ]
        },
        {
          id: 'esu19l3', title: 'Robots y predicciones',
          words: [
            { de: 'robot', art: 'el', en: 'robot' },
            { de: 'inteligente', en: 'intelligent' },
            { de: 'artificial', en: 'artificial' },
            { de: 'predecir', en: 'to predict' },
            { de: 'consecuencia', art: 'la', en: 'consequence' },
            { de: 'reto', art: 'el', en: 'challenge' },
            { de: 'posibilidad', art: 'la', en: 'possibility' },
            { de: 'predicción', art: 'la', en: 'prediction' }
          ],
          sentences: [
            { de: 'Los robots harán muchos trabajos del hogar.', en: 'Robots will do many household jobs.' },
            { de: '¿Podremos predecir el futuro?', en: 'Will we be able to predict the future?' },
            { de: 'Cada invención tendrá también sus consecuencias.', en: 'Every invention will also have its consequences.' },
            { de: 'La inteligencia artificial traerá muchos retos.', en: 'AI will bring many challenges.' }
          ]
        },
        { id: 'esu19l4', title: 'Repaso', review: true }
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
            { de: 'quedar', en: 'to meet up, to arrange to meet' },
            { de: 'confiar', en: 'to trust' },
            { de: 'apoyar', en: 'to support' }
          ],
          sentences: [
            { de: 'Mañana voy a quedar con mis amigos.', en: 'Tomorrow I\'m going to meet up with my friends.' },
            { de: '¿Qué estás haciendo este fin de semana?', en: 'What are you doing this weekend?' },
            { de: 'Acabo de recibir un mensaje de mi mejor amigo.', en: 'I just received a message from my best friend.' },
            { de: 'Los amigos verdaderos comparten y se apoyan.', en: 'True friends share and support each other.' }
          ]
        },
        {
          id: 'esu20l2', title: 'Intereses y actividades',
          words: [
            { de: 'interesarse por', en: 'to be interested in' },
            { de: 'pasatiempo', art: 'el', en: 'hobby' },
            { de: 'participar', en: 'to participate' },
            { de: 'organizar', en: 'to organize' },
            { de: 'club', art: 'el', en: 'club' },
            { de: 'grupo', art: 'el', en: 'group' },
            { de: 'entretenido', en: 'entertaining' },
            { de: 'actividad', art: 'la', en: 'activity' }
          ],
          sentences: [
            { de: 'Él se interesa por organizar eventos.', en: 'He is interested in organizing events.' },
            { de: 'El club está organizando una actividad entretenida.', en: 'The club is organizing an entertaining activity.' },
            { de: 'Vamos a participar en el grupo de teatro.', en: 'We\'re going to participate in the theater group.' },
            { de: 'Escuchar música es mi pasatiempo favorito.', en: 'Listening to music is my favorite hobby.' }
          ]
        },
        {
          id: 'esu20l3', title: 'Descanso y equilibrio',
          words: [
            { de: 'ocio', art: 'el', en: 'leisure time' },
            { de: 'relajarse', en: 'to relax' },
            { de: 'caminata', art: 'la', en: 'walk, hike' },
            { de: 'descanso', art: 'el', en: 'rest' },
            { de: 'equilibrio', art: 'el', en: 'balance' },
            { de: 'humor', art: 'el', en: 'mood, humor' },
            { de: 'aprovechar', en: 'to make the most of' },
            { de: 'agradable', en: 'pleasant, nice' }
          ],
          sentences: [
            { de: 'El domingo voy a pasear por el campo.', en: 'On Sunday I\'m going to walk in the countryside.' },
            { de: 'Trato de relajarme todos los días.', en: 'I try to relax every day.' },
            { de: 'Tengo que desconectar del trabajo para descansar.', en: 'I have to disconnect from work in order to rest.' },
            { de: '¡Aprovecha cada momento!', en: 'Make the most of every moment!' }
          ]
        },
        { id: 'esu20l4', title: 'Repaso', review: true }
      ]
    }
  ]
};
