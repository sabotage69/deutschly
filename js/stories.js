// Deutschly unit stories (2026-12): one short story per unit, per course.
// Stories reuse the unit's vocabulary and mirror its grammar focus (u8 uses
// the Perfekt, u13 relative clauses, u16 the Passiv, u18 Konjunktiv II,
// u19 Futur I, u20 reflexive verbs mit Präpositionen …), so reading practice
// reinforces exactly what the lessons teach. High-frequency glue words
// outside the cumulative list are allowed (geben, brauchen, day names, city
// names) — every sentence has an English gloss one tap away, and this is
// reading practice, not a test.
// Shape: { title, titleEn, sentences: [{ t: target-language, en: gloss }] }
// Node-safe: extract_texts.js requires this file with a window stub.
window.STORIES = {
  de: {
    u1: {
      title: 'Guten Morgen, Herr Lang!',
      titleEn: 'Good morning, Mr. Lang!',
      sentences: [
        { t: 'Guten Morgen, Herr Lang! Wie geht es Ihnen?', en: 'Good morning, Mr. Lang! How are you?' },
        { t: 'Mir geht es sehr gut, danke! Und Ihnen?', en: 'I\u2019m very well, thank you! And you?' },
        { t: 'Auch gut. Entschuldigung, ich muss jetzt gehen.', en: 'Good too. Excuse me, I have to go now.' },
        { t: 'Kein Problem! Bis bald!', en: 'No problem! See you soon!' },
        { t: 'Auf Wiedersehen, bis morgen!', en: 'Goodbye, see you tomorrow!' },
        { t: 'Ihnen auch einen schönen Tag!', en: 'You too, have a nice day!' }
      ]
    },
    u2: {
      title: 'Woher kommst du?',
      titleEn: 'Where are you from?',
      sentences: [
        { t: 'Hallo! Wie heißt du?', en: 'Hello! What\u2019s your name?' },
        { t: 'Ich heiße Mira. Und du?', en: 'My name is Mira. And you?' },
        { t: 'Ich heiße Ali. Ich komme aus der Türkei.', en: 'My name is Ali. I come from Turkey.' },
        { t: 'Ich komme aus der Schweiz und wohne in Deutschland.', en: 'I come from Switzerland and live in Germany.' },
        { t: 'Sprichst du auch Deutsch?', en: 'Do you also speak German?' },
        { t: 'Ja, sehr gut! Ich bin Student und arbeite hier.', en: 'Yes, very well! I\u2019m a student and work here.' }
      ]
    },
    u3: {
      title: 'Im Restaurant',
      titleEn: 'At the restaurant',
      sentences: [
        { t: 'Ich habe Hunger. Gehen wir essen?', en: 'I\u2019m hungry. Shall we go eat?' },
        { t: 'Das Restaurant hier ist sehr gut.', en: 'The restaurant here is very good.' },
        { t: 'Die Speisekarte, bitte! Ich bestelle das Fleisch und ein Glas Wasser.', en: 'The menu, please! I\u2019ll order the meat and a glass of water.' },
        { t: 'Trinkst du Kaffee oder Tee?', en: 'Do you drink coffee or tea?' },
        { t: 'Tee mit Milch, bitte. Das Brot und der Käse sind auch gut.', en: 'Tea with milk, please. The bread and the cheese are good too.' },
        { t: 'Die Rechnung, bitte! Das war sehr gut.', en: 'The bill, please! That was very good.' }
      ]
    },
    u4: {
      title: 'Meine Familie',
      titleEn: 'My family',
      sentences: [
        { t: 'Das ist meine Familie: mein Vater, meine Mutter und ich.', en: 'This is my family: my father, my mother and me.' },
        { t: 'Ich habe einen Bruder und eine Schwester.', en: 'I have one brother and one sister.' },
        { t: 'Mein Bruder ist groß, meine Schwester ist lustig.', en: 'My brother is tall, my sister is funny.' },
        { t: 'Mein Zimmer ist klein, aber schön.', en: 'My room is small but beautiful.' },
        { t: 'Am Abend sind alle müde — die Eltern auch.', en: 'In the evening everyone is tired — the parents too.' },
        { t: 'Wir sind eine große und freundliche Familie!', en: 'We are a big and friendly family!' }
      ]
    },
    u5: {
      title: 'Wie spät ist es?',
      titleEn: 'What time is it?',
      sentences: [
        { t: 'Entschuldigung, wie spät ist es?', en: 'Excuse me, what time is it?' },
        { t: 'Es ist halb acht.', en: 'It\u2019s half past seven.' },
        { t: 'Danke! Heute ist Montag.', en: 'Thanks! Today is Monday.' },
        { t: 'Gestern war ich sehr müde.', en: 'Yesterday I was very tired.' },
        { t: 'Am Samstag mache ich nichts — das Wochenende ist toll.', en: 'On Saturday I\u2019ll do nothing — the weekend is great.' },
        { t: 'Bis bald und einen schönen Abend!', en: 'See you soon and have a nice evening!' }
      ]
    },
    u6: {
      title: 'Fahrplan',
      titleEn: 'Timetable',
      sentences: [
        { t: 'Entschuldigung, wie komme ich zum Bahnhof?', en: 'Excuse me, how do I get to the train station?' },
        { t: 'Gehen Sie geradeaus und dann links.', en: 'Go straight ahead and then left.' },
        { t: 'Danke! Nehme ich den Bus oder die Bahn?', en: 'Thanks! Do I take the bus or the train?' },
        { t: 'Ich nehme den Bus — der Preis ist billig.', en: 'I\u2019ll take the bus — the price is cheap.' },
        { t: 'Das Museum und der Park sind auch in der Stadt.', en: 'The museum and the park are also in the city.' },
        { t: 'Bitte schön! Gute Reise!', en: 'You\u2019re welcome! Have a good trip!' }
      ]
    },
    u7: {
      title: 'Ein normaler Tag',
      titleEn: 'A normal day',
      sentences: [
        { t: 'Ich stehe jeden Tag um sechs Uhr auf.', en: 'I get up at six o\u2019clock every day.' },
        { t: 'Der Wecker klingelt oft um fünf Uhr — zu früh!', en: 'The alarm often rings at five — too early!' },
        { t: 'Zuerst dusche ich, dann koche ich Frühstück.', en: 'First I shower, then I cook breakfast.' },
        { t: 'Ich fahre Rad und schwimme sehr gern.', en: 'I ride my bike and like swimming very much.' },
        { t: 'Am Abend gehe ich ins Kino oder treffe meine Freunde.', en: 'In the evening I go to the cinema or meet my friends.' },
        { t: 'Später bin ich sehr müde. Gute Nacht!', en: 'Later I\u2019m very tired. Good night!' }
      ]
    },
    u8: {
      title: 'Mein letzter Urlaub',
      titleEn: 'My last vacation',
      sentences: [
        { t: 'Ich habe einen tollen Urlaub gemacht!', en: 'I had a great vacation!' },
        { t: 'Wir sind an den Strand gefahren und oft gewandert.', en: 'We drove to the beach and hiked often.' },
        { t: 'Ich habe viele Fotos von den Bergen gemacht.', en: 'I took many photos of the mountains.' },
        { t: 'Abends bin ich mit den Freunden ausgegangen.', en: 'In the evenings I went out with the friends.' },
        { t: 'Ich habe meine Familie besucht und bin spazieren gegangen.', en: 'I visited my family and went for strolls.' },
        { t: 'Das war ein toller Urlaub — vielleicht machen wir das wieder!', en: 'That was a great vacation — maybe we\u2019ll do it again!' }
      ]
    },
    u9: {
      title: 'Neue Kleidung',
      titleEn: 'New clothes',
      sentences: [
        { t: 'Ich suche eine neue Hose und ein Hemd.', en: 'I\u2019m looking for new trousers and a shirt.' },
        { t: 'Kann ich die Hose anprobieren?', en: 'Can I try on the trousers?' },
        { t: 'Leider passt sie nicht — sie ist zu klein.', en: 'Unfortunately it doesn\u2019t fit — it\u2019s too small.' },
        { t: 'Haben Sie die Hose auch in einer anderen Größe?', en: 'Do you have the trousers also in another size?' },
        { t: 'Super! Ich nehme die Hose und bezahle mit der Kreditkarte.', en: 'Great! I\u2019ll take the trousers and pay with the credit card.' },
        { t: 'Danke, hier ist die Quittung — noch einen schönen Tag!', en: 'Thanks, here\u2019s the receipt — have a nice rest of the day!' }
      ]
    },
    u10: {
      title: 'Beim Arzt',
      titleEn: 'At the doctor',
      sentences: [
        { t: 'Ich bin krank und muss zum Arzt gehen.', en: 'I\u2019m ill and have to go to the doctor.' },
        { t: 'Der Arzt hilft mir und schreibt ein Rezept.', en: 'The doctor helps me and writes a prescription.' },
        { t: 'Kann ich morgen joggen oder soll ich bleiben?', en: 'Can I jog tomorrow or should I stay?' },
        { t: 'Ich darf heute keinen Sport machen.', en: 'I\u2019m not allowed to do sport today.' },
        { t: 'Aber ich will bald wieder fit sein.', en: 'But I want to be fit again soon.' },
        { t: 'Sport ist wichtig — heute mache ich aber Pause.', en: 'Sport is important — but today I\u2019ll take a break.' }
      ]
    },
    u11: {
      title: 'Die Reise',
      titleEn: 'The trip',
      sentences: [
        { t: 'Der Zug fährt um acht Uhr ab und kommt um zehn an.', en: 'The train departs at eight and arrives at ten.' },
        { t: 'Wir müssen in Köln umsteigen — leider gibt es Verspätung.', en: 'We have to change in Cologne — unfortunately there\u2019s a delay.' },
        { t: 'Am Flughafen checke ich ein und miete ein Auto.', en: 'At the airport I check in and rent a car.' },
        { t: 'In den Ferien übernachten wir mitten in den Bergen.', en: 'In the holidays we stay in the middle of the mountains.' },
        { t: 'Mit einem Führer besichtigen wir die Stadt.', en: 'With a guide we sightsee the city.' },
        { t: 'Der Ausflug ist weit und schön — wir kommen gern wieder!', en: 'The excursion is far and beautiful — we\u2019ll happily come again!' }
      ]
    },
    u12: {
      title: 'Wetter und Träume',
      titleEn: 'Weather and dreams',
      sentences: [
        { t: 'Heute regnet es und das Wetter ist kalt.', en: 'Today it\u2019s raining and the weather is cold.' },
        { t: 'Ich glaube, dass es morgen sonnig und warm wird.', en: 'I think that tomorrow it will be sunny and warm.' },
        { t: 'Eigentlich ist diese Woche das Wetter langweilig.', en: 'Actually this week the weather is boring.' },
        { t: 'Weil ich Deutsch lernen will, übe ich jeden Tag.', en: 'Because I want to learn German, I practice every day.' },
        { t: 'Ich meine, dass wir es zusammen schaffen!', en: 'I think that we can manage it together!' },
        { t: 'Endlich ist Wochenende — wir planen einen Ausflug.', en: 'Finally it\u2019s the weekend — we\u2019re planning an excursion.' }
      ]
    },
    u13: {
      title: 'Das Vorstellungsgespräch',
      titleEn: 'The job interview',
      sentences: [
        { t: 'Ich schreibe eine Bewerbung für einen Job als Entwickler.', en: 'I\u2019m writing an application for a job as a developer.' },
        { t: 'Ich habe drei Jahre Erfahrung — mein Lebenslauf ist fertig.', en: 'I have three years of experience — my CV is finished.' },
        { t: 'Im Vorstellungsgespräch spricht der Chef über die Aufgabe.', en: 'In the job interview the boss talks about the task.' },
        { t: 'Die Kollegin, mit der ich zusammenarbeite, ist sehr freundlich.', en: 'The colleague I work with is very friendly.' },
        { t: 'Die Besprechung ist morgen, die Frist ist nächste Woche.', en: 'The meeting is tomorrow, the deadline is next week.' },
        { t: 'Der neue Vertrag bringt eine Beförderung — meine Karriere beginnt!', en: 'The new contract brings a promotion — my career begins!' }
      ]
    },
    u14: {
      title: 'Umzug',
      titleEn: 'Moving house',
      sentences: [
        { t: 'Wir ziehen in eine neue Wohnung — in die Stadtmitte!', en: 'We\u2019re moving to a new apartment — into the city centre!' },
        { t: 'Die Miete ist nicht billig, aber die Umgebung ist ruhig.', en: 'The rent is not cheap, but the surroundings are quiet.' },
        { t: 'Schon nächste Woche ziehe ich in den neuen Stock ein.', en: 'Already next week I\u2019m moving into the new floor.' },
        { t: 'Im neuen Zimmer ist ein großes Regal und ein gemütlicher Sessel.', en: 'In the new room there is a big shelf and a cosy armchair.' },
        { t: 'Am Wochenende räume ich die Kartons im Zimmer aus.', en: 'On the weekend I unpack the boxes in the room.' },
        { t: 'Endlich ist alles ordentlich — eine schöne Nachbarschaft!', en: 'Finally everything is tidy — a nice neighbourhood!' }
      ]
    },
    u15: {
      title: 'Grüner Alltag',
      titleEn: 'Green everyday life',
      sentences: [
        { t: 'Ich fahre mit dem Fahrrad — das ist besser als das Auto.', en: 'I ride the bike — that\u2019s better than the car.' },
        { t: 'Zu Fuß in den Park zu gehen ist am schönsten!', en: 'Walking to the park is the nicest!' },
        { t: 'Wir sparen Strom und verwenden mehr Sonnenenergie.', en: 'We save electricity and use more solar energy.' },
        { t: 'Plastik verschmutzt das Meer — wir recyceln und schützen den Wald.', en: 'Plastic pollutes the sea — we recycle and protect the forest.' },
        { t: 'Die Temperatur steigt — der Klimawandel ist ein großes Problem.', en: 'The temperature rises — climate change is a big problem.' },
        { t: 'Jede Entscheidung verändert die Zukunft — wir schützen die Natur!', en: 'Every decision changes the future — we protect nature!' }
      ]
    },
    u16: {
      title: 'Die Nachrichten',
      titleEn: 'The news',
      sentences: [
        { t: 'Aktuelle Nachrichten werden täglich berichtet.', en: 'Current news is reported daily.' },
        { t: 'Über die Politik wird im Radio gesprochen.', en: 'Politics is talked about on the radio.' },
        { t: 'Im Internet werden Meinungen diskutiert.', en: 'On the internet opinions are discussed.' },
        { t: 'Ich folge keinem Account, der ohne Beweis etwas behauptet.', en: 'I don\u2019t follow any account that claims things without proof.' },
        { t: 'Die Quelle ist nicht zuverlässig — das bezweifle ich!', en: 'The source is not reliable — I doubt that!' },
        { t: 'Eine gute Meinung braucht einen Beweis.', en: 'A good opinion needs proof.' }
      ]
    },
    u17: {
      title: 'Prüfungszeit',
      titleEn: 'Exam time',
      sentences: [
        { t: 'Ich weiß nicht, ob ich die Prüfung bestehe.', en: 'I don\u2019t know whether I\u2019ll pass the exam.' },
        { t: 'Können Sie mir sagen, wo die Vorlesung heute ist?', en: 'Can you tell me where the lecture is today?' },
        { t: 'Auf dem Campus wiederhole ich die Vokabeln — auswendig lernen ist wichtig.', en: 'On campus I revise the vocabulary — learning by heart is important.' },
        { t: 'Ich hoffe, dass der Test nicht zu schwierig ist.', en: 'I hope that the test isn\u2019t too difficult.' },
        { t: 'Die Lehrerin korrigiert den Test und gibt uns die Note.', en: 'The teacher corrects the test and gives us the grade.' },
        { t: 'Mein Ziel: gut bestehen und später studieren — die Chance ist groß!', en: 'My goal: pass well and study later — the chance is big!' }
      ]
    },
    u18: {
      title: 'Kino und Kultur',
      titleEn: 'Cinema and culture',
      sentences: [
        { t: 'Wenn ich mehr Zeit hätte, würde ich öfter ins Kino gehen.', en: 'If I had more time, I would go to the cinema more often.' },
        { t: 'Könntest du mir einen guten Film empfehlen?', en: 'Could you recommend a good film to me?' },
        { t: 'Der Film ist spannend und unterhaltsam — die Hauptrolle spielt ein berühmter Künstler.', en: 'The film is exciting and entertaining — the leading role is played by a famous artist.' },
        { t: 'Wir könnten auch das Stück auf der Bühne sehen.', en: 'We could also see the play on stage.' },
        { t: 'Die Premiere ist kulturell sehr interessant — traditionell und modern zugleich.', en: 'The premiere is culturally very interesting — traditional and modern at once.' },
        { t: 'Super, ich reserviere zwei Tickets!', en: 'Great, I\u2019ll book two tickets!' }
      ]
    },
    u19: {
      title: 'Technik von morgen',
      titleEn: 'Technology of tomorrow',
      sentences: [
        { t: 'In zwanzig Jahren werden wir andere Geräte haben.', en: 'In twenty years we will have different devices.' },
        { t: 'Der Chip wird kleiner und intelligenter.', en: 'The chip will become smaller and more intelligent.' },
        { t: 'Die Technik wird die Sicherheit verbessern.', en: 'Technology will improve security.' },
        { t: 'Der Roboter wird die Software aktualisieren.', en: 'The robot will update the software.' },
        { t: 'Ich werde die Datei hochladen und das Passwort ändern — wird dann alles funktionieren?', en: 'I will upload the file and change the password — will everything work then?' },
        { t: 'Die Herausforderung ist groß, aber die Möglichkeit auch!', en: 'The challenge is big, but so is the possibility!' }
      ]
    },
    u20: {
      title: 'Freundschaft',
      titleEn: 'Friendship',
      sentences: [
        { t: 'Ich freue mich schon auf das Wochenende mit meinen Freunden.', en: 'I\u2019m already looking forward to the weekend with my friends.' },
        { t: 'Ich treffe mich mit Lena — unsere Verabredung ist um sieben Uhr.', en: 'I\u2019m meeting Lena — our appointment is at seven.' },
        { t: 'Ich interessiere mich sehr für Musik und engagiere mich für den Verein.', en: 'I\u2019m very interested in music and committed to the club.' },
        { t: 'Ich freue mich über das Geschenk, das du mir gebracht hast.', en: 'I\u2019m glad about the gift you brought me.' },
        { t: 'Wir haben nie lange Streit: Wir versöhnen uns schnell und vergessen den Konflikt.', en: 'We never argue for long: we make up quickly and forget the conflict.' },
        { t: 'Gemeinsam ist jede Veranstaltung schön — Vertrauen, Respekt, Freundschaft!', en: 'Together every event is nice — trust, respect, friendship!' }
      ]
    }
  },

  es: {
    esu1: {
      title: '¡Buenos días!',
      titleEn: 'Good morning!',
      sentences: [
        { t: '¡Buenos días, señor Lang! ¿Cómo está usted?', en: 'Good morning, Mr. Lang! How are you?' },
        { t: 'Muy bien, gracias. ¿Y usted?', en: 'Very well, thank you. And you?' },
        { t: 'También estoy bien. Perdón, tengo que irme ahora.', en: 'I\u2019m fine too. Sorry, I have to go now.' },
        { t: 'No pasa nada. ¡Hasta pronto!', en: 'No problem. See you soon!' },
        { t: '¡Adiós! Gracias y hasta mañana.', en: 'Bye! Thanks and see you tomorrow.' },
        { t: '¡Que tenga un buen día!', en: 'Have a nice day!' }
      ]
    },
    esu2: {
      title: '¿De dónde eres?',
      titleEn: 'Where are you from?',
      sentences: [
        { t: '¡Hola! ¿Cómo te llamas?', en: 'Hello! What\u2019s your name?' },
        { t: 'Me llamo Lucía. ¿Y tú?', en: 'My name is Lucía. And you?' },
        { t: 'Me llamo Mateo. Vengo de Argentina.', en: 'My name is Mateo. I come from Argentina.' },
        { t: 'Yo vivo en España ahora, pero vengo de México.', en: 'I live in Spain now, but I come from Mexico.' },
        { t: '¿Hablas español e inglés?', en: 'Do you speak Spanish and English?' },
        { t: '¡Sí, muy bien! Soy estudiante y trabajo aquí.', en: 'Yes, very well! I\u2019m a student and work here.' }
      ]
    },
    esu3: {
      title: 'En el restaurante',
      titleEn: 'At the restaurant',
      sentences: [
        { t: 'Tengo hambre. ¿Vamos a comer?', en: 'I\u2019m hungry. Shall we go eat?' },
        { t: '¡Sí! El restaurante es muy bueno.', en: 'Yes! The restaurant is very good.' },
        { t: 'El menú, por favor. Quiero pan y queso.', en: 'The menu, please. I\u2019d like bread and cheese.' },
        { t: '¿Bebes café o té?', en: 'Do you drink coffee or tea?' },
        { t: 'Té con leche, por favor. Y un vaso de agua.', en: 'Tea with milk, please. And a glass of water.' },
        { t: 'La cuenta, por favor — ¡está delicioso!', en: 'The bill, please — it\u2019s delicious!' }
      ]
    },
    esu4: {
      title: 'Mi familia',
      titleEn: 'My family',
      sentences: [
        { t: 'Esta es mi familia: mi padre, mi madre y yo.', en: 'This is my family: my father, my mother and me.' },
        { t: 'Tengo un hermano y una hermana.', en: 'I have one brother and one sister.' },
        { t: 'La casa es nueva y grande — el espacio es bonito.', en: 'The house is new and big — the space is nice.' },
        { t: 'Mi cuarto es pequeño pero bonito.', en: 'My room is small but pretty.' },
        { t: 'Por la noche mi hermano está cansado y mi hermana es divertida.', en: 'At night my brother is tired and my sister is funny.' },
        { t: '¡Somos una familia grande y amable!', en: 'We are a big and kind family!' }
      ]
    },
    esu5: {
      title: '¿Qué hora es?',
      titleEn: 'What time is it?',
      sentences: [
        { t: 'Perdona, ¿qué hora es?', en: 'Excuse me, what time is it?' },
        { t: 'Son las siete y media.', en: 'It\u2019s half past seven.' },
        { t: '¡Gracias! Hoy es lunes.', en: 'Thanks! Today is Monday.' },
        { t: 'Ayer estuve muy cansado.', en: 'Yesterday I was very tired.' },
        { t: 'El sábado no hago nada — ¡el fin de semana es genial!', en: 'On Saturday I do nothing — the weekend is great!' },
        { t: '¡Hasta pronto y buenas noches!', en: 'See you soon and good night!' }
      ]
    },
    esu6: {
      title: 'Por la ciudad',
      titleEn: 'Around town',
      sentences: [
        { t: 'Perdona, ¿cómo llego a la estación de tren?', en: 'Excuse me, how do I get to the train station?' },
        { t: 'Ve todo recto y luego a la izquierda.', en: 'Go straight ahead and then to the left.' },
        { t: '¡Gracias! ¿Tomo el autobús o el taxi?', en: 'Thanks! Do I take the bus or the taxi?' },
        { t: 'Tomo el autobús — el precio es barato.', en: 'I\u2019ll take the bus — the price is cheap.' },
        { t: 'El museo y el parque también están en la ciudad.', en: 'The museum and the park are also in the city.' },
        { t: '¡De nada! ¡Buen viaje!', en: 'You\u2019re welcome! Have a good trip!' }
      ]
    },
    esu7: {
      title: 'Un día normal',
      titleEn: 'A normal day',
      sentences: [
        { t: 'Me levanto a las seis todos los días.', en: 'I get up at six every day.' },
        { t: 'El despertador suena a las cinco — ¡muy temprano!', en: 'The alarm rings at five — very early!' },
        { t: 'Primero me ducho y después cocino el desayuno.', en: 'First I shower and then I cook breakfast.' },
        { t: 'A veces nado, a veces monto en bici.', en: 'Sometimes I swim, sometimes I ride my bike.' },
        { t: 'Por la noche voy al cine o me encuentro con mis amigos.', en: 'In the evening I go to the cinema or meet my friends.' },
        { t: 'Más tarde estoy muy cansado. ¡Buenas noches!', en: 'Later I\u2019m very tired. Good night!' }
      ]
    },
    esu8: {
      title: 'Mis vacaciones',
      titleEn: 'My vacation',
      sentences: [
        { t: 'El verano pasado visité a mis amigos.', en: 'Last summer I visited my friends.' },
        { t: 'Fuimos a la playa y caminamos por la montaña.', en: 'We went to the beach and hiked in the mountain.' },
        { t: 'Hice muchas fotos — ¡fue genial!', en: 'I took many photos — it was great!' },
        { t: 'También salí por la noche para celebrar el cumpleaños de mi hermana.', en: 'I also went out at night to celebrate my sister\u2019s birthday.' },
        { t: 'Leí un libro y escribí cartas a casa.', en: 'I read a book and wrote letters home.' },
        { t: 'Quiero repetir las vacaciones pronto.', en: 'I want to repeat the vacation soon.' }
      ]
    },
    esu9: {
      title: 'Ropa nueva',
      titleEn: 'New clothes',
      sentences: [
        { t: 'Busco un pantalón y una camisa.', en: 'I\u2019m looking for trousers and a shirt.' },
        { t: '¿Me puedo probar la camisa?', en: 'Can I try on the shirt?' },
        { t: 'No me queda — es muy pequeña.', en: 'It doesn\u2019t fit — it\u2019s very small.' },
        { t: '¿La tienen también en otra talla?', en: 'Do you have it also in another size?' },
        { t: '¡Perfecto! Pago con tarjeta de crédito.', en: 'Perfect! I\u2019ll pay with credit card.' },
        { t: 'Gracias, aquí está el recibo — ¡que tenga buen día!', en: 'Thanks, here\u2019s the receipt — have a nice day!' }
      ]
    },
    esu10: {
      title: 'En el médico',
      titleEn: 'At the doctor',
      sentences: [
        { t: 'Estoy enfermo y tengo que ir al médico.', en: 'I\u2019m ill and have to go to the doctor.' },
        { t: 'El médico me ayuda y escribe la receta.', en: 'The doctor helps me and writes the prescription.' },
        { t: '¿Puedo correr mañana o debo quedarme?', en: 'Can I run tomorrow or must I stay?' },
        { t: 'No puedo hacer deporte hoy.', en: 'I can\u2019t do sport today.' },
        { t: 'Pero quiero estar en forma pronto.', en: 'But I want to be fit soon.' },
        { t: 'El deporte es importante — ¡hoy hago una pausa!', en: 'Sport is important — today I\u2019ll take a break!' }
      ]
    },
    esu11: {
      title: 'El viaje',
      titleEn: 'The trip',
      sentences: [
        { t: 'El tren sale a las ocho y llega a las diez.', en: 'The train leaves at eight and arrives at ten.' },
        { t: 'Tenemos que transbordar en Zaragoza — hay un retraso.', en: 'We have to change in Zaragoza — there\u2019s a delay.' },
        { t: 'En el aeropuerto registro el equipaje y alquilo un coche.', en: 'At the airport I check in the luggage and rent a car.' },
        { t: 'En las vacaciones nos alojamos cerca de la montaña.', en: 'On vacation we stay near the mountain.' },
        { t: 'Con el guía recorremos la ciudad.', en: 'With the guide we tour the city.' },
        { t: 'La excursión queda lejos y es bonita — ¡queremos volver!', en: 'The excursion is far away and pretty — we want to come back!' }
      ]
    },
    esu12: {
      title: 'Clima y sueños',
      titleEn: 'Weather and dreams',
      sentences: [
        { t: 'Hoy llueve y el clima está frío.', en: 'Today it\u2019s raining and the weather is cold.' },
        { t: 'Creo que mañana estará soleado y cálido.', en: 'I think tomorrow it will be sunny and warm.' },
        { t: 'En realidad, esta semana el clima es aburrido.', en: 'Actually, this week the weather is boring.' },
        { t: 'Como quiero aprender español, estudio cada día.', en: 'Because I want to learn Spanish, I study every day.' },
        { t: 'Pienso que lo lograremos juntos.', en: 'I think we\u2019ll manage it together.' },
        { t: 'Por fin es el fin de semana — planeamos una excursión.', en: 'Finally it\u2019s the weekend — we\u2019re planning an excursion.' }
      ]
    },
    esu13: {
      title: 'La entrevista',
      titleEn: 'The interview',
      sentences: [
        { t: 'Escribo el currículum para una oferta de trabajo.', en: 'I\u2019m writing the CV for a job offer.' },
        { t: 'Tengo tres años de experiencia y mucha habilidad.', en: 'I have three years of experience and a lot of skill.' },
        { t: 'En la entrevista, el jefe habla de la tarea.', en: 'In the interview, the boss talks about the task.' },
        { t: 'La compañera con quien colaboro es muy amable.', en: 'The colleague I collaborate with is very kind.' },
        { t: 'La reunión es mañana, el plazo es la semana que viene.', en: 'The meeting is tomorrow, the deadline is next week.' },
        { t: '¡El contrato nuevo significa un ascenso — mi carrera comienza!', en: 'The new contract means a promotion — my career begins!' }
      ]
    },
    esu14: {
      title: 'Mudanza',
      titleEn: 'Moving house',
      sentences: [
        { t: 'Nos mudamos a un apartamento nuevo — ¡cerca del centro!', en: 'We\u2019re moving to a new apartment — near the centre!' },
        { t: 'El alquiler no es barato, pero el barrio es tranquilo.', en: 'The rent is not cheap, but the neighbourhood is quiet.' },
        { t: 'El propietario nos enseña el balcón y el sótano.', en: 'The owner shows us the balcony and the basement.' },
        { t: 'En el cuarto nuevo hay un estante grande y un sillón acogedor.', en: 'In the new room there is a big shelf and a cosy armchair.' },
        { t: 'El fin de semana amueblamos el dormitorio y ordenamos las cajas.', en: 'On the weekend we furnish the bedroom and tidy the boxes.' },
        { t: '¡Por fin! El piso nuevo es acogedor y ordenado.', en: 'At last! The new flat is cosy and tidy.' }
      ]
    },
    esu15: {
      title: 'Vida verde',
      titleEn: 'Green life',
      sentences: [
        { t: 'Voy al trabajo en bicicleta — eso es mejor que el coche.', en: 'I go to work by bicycle — that\u2019s better than the car.' },
        { t: '¡Ir a pie al parque es lo más bonito!', en: 'Going on foot to the park is the nicest!' },
        { t: 'En casa ahorramos energía y usamos el panel solar.', en: 'At home we save energy and use the solar panel.' },
        { t: 'El plástico contamina el mar — reciclamos y protegemos el bosque.', en: 'Plastic pollutes the sea — we recycle and protect the forest.' },
        { t: 'La temperatura sube — el cambio climático es un gran problema.', en: 'The temperature rises — climate change is a big problem.' },
        { t: '¡Cada decisión transforma el medio ambiente — protegemos la naturaleza!', en: 'Every decision transforms the environment — we protect nature!' }
      ]
    },
    esu16: {
      title: 'Las noticias',
      titleEn: 'The news',
      sentences: [
        { t: 'Las noticias actuales se informan todos los días.', en: 'Current news is reported every day.' },
        { t: 'De la política se habla en la radio.', en: 'Politics is talked about on the radio.' },
        { t: 'En internet se discuten las opiniones.', en: 'On the internet opinions are discussed.' },
        { t: 'No sigo a ningún usuario que afirme cosas sin prueba.', en: 'I don\u2019t follow any user who claims things without proof.' },
        { t: 'La fuente no es fiable — ¡eso lo dudo!', en: 'The source is not reliable — I doubt that!' },
        { t: 'Una buena opinión necesita una prueba.', en: 'A good opinion needs proof.' }
      ]
    },
    esu17: {
      title: 'Época de exámenes',
      titleEn: 'Exam time',
      sentences: [
        { t: 'No sé si voy a aprobar el examen.', en: 'I don\u2019t know if I\u2019ll pass the exam.' },
        { t: '¿Puedes decirme dónde está la clase hoy?', en: 'Can you tell me where the class is today?' },
        { t: 'En el campus repaso el vocabulario todos los días.', en: 'On campus I review the vocabulary every day.' },
        { t: 'Espero que el examen no sea muy difícil.', en: 'I hope the exam isn\u2019t very difficult.' },
        { t: 'El profesor corrige el examen y nos da la nota.', en: 'The teacher corrects the exam and gives us the grade.' },
        { t: 'Mi objetivo: aprobar bien y estudiar después — ¡la oportunidad es mía!', en: 'My goal: pass well and study later — the opportunity is mine!' }
      ]
    },
    esu18: {
      title: 'Cine y cultura',
      titleEn: 'Cinema and culture',
      sentences: [
        { t: 'Si tuviera más tiempo, iría al cine más a menudo.', en: 'If I had more time, I would go to the cinema more often.' },
        { t: '¿Me recomendarías una buena película?', en: 'Would you recommend a good movie to me?' },
        { t: 'La película es fascinante — la estrella hace un papel famoso.', en: 'The movie is fascinating — the star plays a famous role.' },
        { t: 'También podríamos ver la obra en el escenario.', en: 'We could also see the play on stage.' },
        { t: 'El estreno es culturalmente interesante — tradicional y moderno.', en: 'The premiere is culturally interesting — traditional and modern.' },
        { t: '¡Genial, reservo dos entradas!', en: 'Great, I\u2019ll book two tickets!' }
      ]
    },
    esu19: {
      title: 'Tecnología del mañana',
      titleEn: 'Technology of tomorrow',
      sentences: [
        { t: 'Dentro de veinte años tendremos otros dispositivos.', en: 'In twenty years we will have other devices.' },
        { t: 'El chip será más pequeño e inteligente.', en: 'The chip will be smaller and more intelligent.' },
        { t: 'La tecnología mejorará la seguridad.', en: 'Technology will improve security.' },
        { t: 'El robot actualizará el software solo.', en: 'The robot will update the software by itself.' },
        { t: 'Subiré el archivo y cambiaré la contraseña — ¿funcionará todo?', en: 'I\u2019ll upload the file and change the password — will everything work?' },
        { t: 'El reto es grande, ¡pero también la posibilidad!', en: 'The challenge is big, but so is the possibility!' }
      ]
    },
    esu20: {
      title: 'Amistad',
      titleEn: 'Friendship',
      sentences: [
        { t: 'Este fin de semana tengo que quedar con mis amigos.', en: 'This weekend I have to meet up with my friends.' },
        { t: 'Vamos a organizar una caminata por el parque.', en: 'We\u2019re going to organize a walk through the park.' },
        { t: 'Ellos se interesan por la música y van a participar en el club.', en: 'They are interested in music and are going to participate in the club.' },
        { t: 'Un amigo verdadero siempre me apoya y puedo confiar en él.', en: 'A true friend always supports me and I can trust him.' },
        { t: 'Necesito descanso: voy a relajarme y a escuchar música.', en: 'I need rest: I\u2019m going to relax and listen to music.' },
        { t: 'Podemos aprovechar cada momento — ¡nuestra amistad es real y agradable!', en: 'We can make the most of every moment — our friendship is real and pleasant!' }
      ]
    }
  }
};

// Attach stories to course units (runs after data.js/data-es.js define COURSES).
(function () {
  if (!window.COURSES) return;
  for (const lang in window.STORIES) {
    const course = window.COURSES[lang];
    if (!course) continue;
    for (const u of (course.units || [])) {
      if (window.STORIES[lang][u.id]) u.story = window.STORIES[lang][u.id];
    }
  }
})();