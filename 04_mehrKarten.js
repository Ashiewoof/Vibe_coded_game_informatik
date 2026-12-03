// 40 zusätzliche Karten: 15 Theorie, 15 Praxis, 10 beide.
const mehrKarten = [
  {
    personName: "Prof. Dr. Theo Riephase",
    personEmoji: "👨‍🏫",
    phase: "theorie",
    situationText: "Der Prof nennt den Beweis trivial. Die Tafel hat inzwischen mehr Verzweigungen als Stuttgart 21.",
    leftAnswerText: "Nachfragen, wo genau die Trivialität beginnt.",
    leftEffects: { energie: -5, noten: 10, betrieb: 0, sozialleben: -5 },
    rightAnswerText: "Überzeugend nicken und später die Lerngruppe fragen.",
    rightEffects: { energie: 5, noten: -5, betrieb: 0, sozialleben: 10 }
  },
  {
    personName: "Prof. Dr. Theo Riephase",
    personEmoji: "👨‍🏫",
    phase: "theorie",
    situationText: "In Algorithmen sollst du Quicksort an der Tafel erklären. Dein Gehirn liefert gerade nur HTTP 503.",
    leftAnswerText: "Mit einem schlechten Pivot tapfer loslegen.",
    leftEffects: { energie: -10, noten: 15, betrieb: 0, sozialleben: 0 },
    rightAnswerText: "Dem Sitznachbarn die Bühne überlassen.",
    rightEffects: { energie: 10, noten: -10, betrieb: 0, sozialleben: 5 }
  },
  {
    personName: "Prof. Dr. Theo Riephase",
    personEmoji: "👨‍🏫",
    phase: "theorie",
    situationText: "Für die Datenbankabgabe fehlt noch die Normalisierung. Deine Tabelle heißt alles_final_final2.",
    leftAnswerText: "Bis zur dritten Normalform aufräumen.",
    leftEffects: { energie: -15, noten: 15, betrieb: 5, sozialleben: 0 },
    rightAnswerText: "Eine hübsche Oberfläche über das Datenchaos bauen.",
    rightEffects: { energie: 5, noten: -10, betrieb: 0, sozialleben: 5 }
  },
  {
    personName: "Tim Überlauf",
    personEmoji: "🧑‍🎓",
    phase: "theorie",
    situationText: "Dein Kommilitone kennt angeblich alle Klausurthemen. Seine Quelle: jemand aus einem anderen Jahrgang, vermutlich Informatik.",
    leftAnswerText: "Den gesamten Stoff lernen, sicher ist sicher.",
    leftEffects: { energie: -15, noten: 15, betrieb: 0, sozialleben: -5 },
    rightAnswerText: "Auf seine Themenliste setzen und gemeinsam früher Schluss machen.",
    rightEffects: { energie: 10, noten: -10, betrieb: 0, sozialleben: 10 }
  },
  {
    personName: "Tim Überlauf",
    personEmoji: "🧑‍🎓",
    phase: "theorie",
    situationText: "Nach acht Stunden Vorlesung lockt der Schlossplatz. Das Übungsblatt lockt weniger, hat aber eine Deadline.",
    leftAnswerText: "Mitgehen und über Compiler lästern.",
    leftEffects: { energie: 10, noten: -10, betrieb: 0, sozialleben: 15 },
    rightAnswerText: "Im Lernraum bleiben und Rekursion verstehen.",
    rightEffects: { energie: -10, noten: 15, betrieb: 0, sozialleben: -10 }
  },
  {
    personName: "Tim Überlauf",
    personEmoji: "🧑‍🎓",
    phase: "theorie",
    situationText: "Die Gruppenabgabe liegt in einem ZIP namens bitte_dieses_wirklich_final.zip. Dein Kommilitone schlägt Git vor.",
    leftAnswerText: "Ein Repository einrichten und Merge-Konflikte erklären.",
    leftEffects: { energie: -10, noten: 10, betrieb: 10, sozialleben: -5 },
    rightAnswerText: "Beim ZIP bleiben und den Abend gemeinsam retten.",
    rightEffects: { energie: 10, noten: -5, betrieb: -5, sozialleben: 10 }
  },
  {
    personName: "Die Dualen Verzweifler",
    personEmoji: "📚",
    phase: "theorie",
    situationText: "Die Lerngruppe plant einen Marathon für Theoretische Informatik. Akzeptierender Zustand: niemand schläft ein.",
    leftAnswerText: "Bis zum letzten Automaten mitlernen.",
    leftEffects: { energie: -15, noten: 15, betrieb: 0, sozialleben: 5 },
    rightAnswerText: "Nach zwei Stunden den eigenen Schlafzustand akzeptieren.",
    rightEffects: { energie: 15, noten: -5, betrieb: 0, sozialleben: -5 }
  },
  {
    personName: "Die Dualen Verzweifler",
    personEmoji: "📚",
    phase: "theorie",
    situationText: "Alle wollen, dass du Pointer erklärst. Du hattest nur kurz verstanden, wohin deiner zeigt.",
    leftAnswerText: "Mit Tassen und Besteck Speicherverwaltung nachspielen.",
    leftEffects: { energie: -10, noten: 10, betrieb: 0, sozialleben: 10 },
    rightAnswerText: "Ein Tutorial schicken und allein weiterlernen.",
    rightEffects: { energie: 5, noten: 5, betrieb: 0, sozialleben: -10 }
  },
  {
    personName: "Die Dualen Verzweifler",
    personEmoji: "📚",
    phase: "theorie",
    situationText: "Der Lernplan hat zwölf Farben, aber niemand hat angefangen. Ihr diskutiert seit zwanzig Minuten über das Sprintziel.",
    leftAnswerText: "Die Planung abbrechen und Aufgaben verteilen.",
    leftEffects: { energie: -5, noten: 15, betrieb: 0, sozialleben: -10 },
    rightAnswerText: "Erst gemeinsam Kaffee holen und den Plan perfektionieren.",
    rightEffects: { energie: 5, noten: -10, betrieb: 0, sozialleben: 10 }
  },
  {
    personName: "Mensa-Monika von Maultasch",
    personEmoji: "👩‍🍳",
    phase: "theorie",
    situationText: "Es gibt Maultaschen. Die Schlange ist länger als dein Stacktrace, die nächste Vorlesung beginnt gleich.",
    leftAnswerText: "Für schwäbische Energieversorgung anstehen.",
    leftEffects: { energie: 15, noten: -10, betrieb: 0, sozialleben: 5 },
    rightAnswerText: "Mit einer Brezel pünktlich in die Vorlesung sprinten.",
    rightEffects: { energie: -5, noten: 10, betrieb: 0, sozialleben: -5 }
  },
  {
    personName: "Mensa-Monika von Maultasch",
    personEmoji: "👩‍🍳",
    phase: "theorie",
    situationText: "Die Mensa-Kraft fragt, ob du Gemüse möchtest. Dein bisheriger Ernährungsplan besteht aus Kaffee und Syntaxfehlern.",
    leftAnswerText: "Gemüse nehmen und eine richtige Mittagspause machen.",
    leftEffects: { energie: 10, noten: -5, betrieb: 0, sozialleben: 5 },
    rightAnswerText: "Nur schnell einen Snack holen und zurück zum Übungsblatt.",
    rightEffects: { energie: -10, noten: 10, betrieb: 0, sozialleben: -5 }
  },
  {
    personName: "Mensa-Monika von Maultasch",
    personEmoji: "👩‍🍳",
    phase: "theorie",
    situationText: "Beim Abräumen fällt dir eine Datenbankidee für die Tablettlogistik ein. Die Mensa-Kraft hätte lieber das Tablett zurück.",
    leftAnswerText: "Die Idee aufschreiben und der Lerngruppe präsentieren.",
    leftEffects: { energie: -5, noten: 10, betrieb: 5, sozialleben: -5 },
    rightAnswerText: "Tablett abgeben und draußen mit den anderen abschalten.",
    rightEffects: { energie: 10, noten: -5, betrieb: 0, sozialleben: 10 }
  },
  {
    personName: "Dr. Dora Dualström",
    personEmoji: "🧑‍💼",
    phase: "theorie",
    situationText: "Für den Studieninfotag wird jemand gesucht, der das duale Studium erklärt, ohne dabei nervös zu lachen.",
    leftAnswerText: "Mit ehrlichen Geschichten und frischen Augenringen helfen.",
    leftEffects: { energie: -10, noten: -5, betrieb: 10, sozialleben: 10 },
    rightAnswerText: "Absagen und die Zeit für Klausurvorbereitung nutzen.",
    rightEffects: { energie: 5, noten: 10, betrieb: -5, sozialleben: -5 }
  },
  {
    personName: "Dr. Dora Dualström",
    personEmoji: "🧑‍💼",
    phase: "theorie",
    situationText: "Dein Projektantrag ist fast fertig. Es fehlen nur Ziel, Methode und alles, was nicht dein Name ist.",
    leftAnswerText: "Jetzt einen sauberen Antrag ausarbeiten.",
    leftEffects: { energie: -15, noten: 10, betrieb: 10, sozialleben: 0 },
    rightAnswerText: "Erst ein Beratungsgespräch vereinbaren und heute durchatmen.",
    rightEffects: { energie: 10, noten: -5, betrieb: -5, sozialleben: 5 }
  },
  {
    personName: "Dr. Dora Dualström",
    personEmoji: "🧑‍💼",
    phase: "theorie",
    situationText: "Du kannst den Kurs im Feedbackgespräch vertreten. Alle haben Beschwerden, aber plötzlich sehr volle Kalender.",
    leftAnswerText: "Die Anliegen sammeln und sachlich vortragen.",
    leftEffects: { energie: -10, noten: -5, betrieb: 0, sozialleben: 15 },
    rightAnswerText: "Den Termin auslassen und deine eigene Abgabe fertigstellen.",
    rightEffects: { energie: 5, noten: 10, betrieb: 0, sozialleben: -10 }
  },
  {
    personName: "Bernd Betriebsbereit",
    personEmoji: "🧑‍🏫",
    phase: "praxis",
    situationText: "Dein Betreuer bietet dir ein echtes Feature an. Bisher war dein größter Produktionsbeitrag ein korrigiertes Komma im Wiki.",
    leftAnswerText: "Das Feature übernehmen und gründlich testen.",
    leftEffects: { energie: -15, noten: 5, betrieb: 15, sozialleben: 0 },
    rightAnswerText: "Bei kleinen Aufgaben bleiben und pünktlich Feierabend machen.",
    rightEffects: { energie: 10, noten: 0, betrieb: -10, sozialleben: 5 }
  },
  {
    personName: "Bernd Betriebsbereit",
    personEmoji: "🧑‍🏫",
    phase: "praxis",
    situationText: "Deine Praxisarbeit braucht eine Forschungsfrage. 'Warum funktioniert der Drucker nie?' sei leider zu breit.",
    leftAnswerText: "Ein messbares Thema mit dem Betreuer ausarbeiten.",
    leftEffects: { energie: -10, noten: 15, betrieb: 5, sozialleben: 0 },
    rightAnswerText: "Die Themenwahl vertagen und beim Teamprojekt mithelfen.",
    rightEffects: { energie: 5, noten: -10, betrieb: 10, sozialleben: 0 }
  },
  {
    personName: "Bernd Betriebsbereit",
    personEmoji: "🧑‍🏫",
    phase: "praxis",
    situationText: "Im Feedback heißt es, du sollst mehr Fragen stellen. Du hast bislang jedes Problem mit zwölf offenen Tabs begrüßt.",
    leftAnswerText: "Täglich eine kurze Fragerunde vereinbaren.",
    leftEffects: { energie: -5, noten: 5, betrieb: 10, sozialleben: 0 },
    rightAnswerText: "Weiter allein tüfteln und die Mittagspause verteidigen.",
    rightEffects: { energie: 10, noten: 0, betrieb: -10, sozialleben: 5 }
  },
  {
    personName: "Jana Sprintmeier",
    personEmoji: "👩‍💼",
    phase: "praxis",
    situationText: "Freitag, 16:42 Uhr: Ein kleiner Hotfix soll noch raus. Das Wort 'klein' trägt im Meeting einen falschen Schnurrbart.",
    leftAnswerText: "Den Fix mit Review und Tests begleiten.",
    leftEffects: { energie: -15, noten: 0, betrieb: 15, sozialleben: -10 },
    rightAnswerText: "Auf Montag bestehen und den Wochenendplan einhalten.",
    rightEffects: { energie: 10, noten: 0, betrieb: -10, sozialleben: 10 }
  },
  {
    personName: "Jana Sprintmeier",
    personEmoji: "👩‍💼",
    phase: "praxis",
    situationText: "Du sollst im Kundenmeeting die neue API vorstellen. Die Dokumentation sagt bisher nur: 'TODO: Doku'.",
    leftAnswerText: "Die Schnittstelle dokumentieren und selbst präsentieren.",
    leftEffects: { energie: -10, noten: 5, betrieb: 15, sozialleben: -5 },
    rightAnswerText: "Die Präsentation abgeben und im Hintergrund unterstützen.",
    rightEffects: { energie: 10, noten: 0, betrieb: -5, sozialleben: 5 }
  },
  {
    personName: "Jana Sprintmeier",
    personEmoji: "👩‍💼",
    phase: "praxis",
    situationText: "Für deine Praxisarbeit ist Fokuszeit geplant. Gleichzeitig braucht das Team dringend jemanden für ein Dashboard mit dreißig Filtern.",
    leftAnswerText: "Die Fokuszeit für die wissenschaftliche Arbeit schützen.",
    leftEffects: { energie: 5, noten: 15, betrieb: -10, sozialleben: 0 },
    rightAnswerText: "Das Dashboard bauen und die Praxisarbeit abends schreiben.",
    rightEffects: { energie: -15, noten: -5, betrieb: 15, sozialleben: 0 }
  },
  {
    personName: "Rainer Zufall",
    personEmoji: "🧑‍💻",
    phase: "praxis",
    situationText: "Ein Kollege zeigt dir Legacy-Code von 2009. Der Kommentar 'temporäre Lösung' hat inzwischen Berufserfahrung.",
    leftAnswerText: "Gemeinsam refaktorieren und Tests ergänzen.",
    leftEffects: { energie: -10, noten: 5, betrieb: 15, sozialleben: 0 },
    rightAnswerText: "Nur den nötigen Patch setzen und mit zur Kaffeepause gehen.",
    rightEffects: { energie: 10, noten: 0, betrieb: -5, sozialleben: 10 }
  },
  {
    personName: "Rainer Zufall",
    personEmoji: "🧑‍💻",
    phase: "praxis",
    situationText: "Der Kollege lädt zur Mittagspause ein. Du bist einem Bug auf der Spur, der ausschließlich verschwindet, wenn jemand zuschaut.",
    leftAnswerText: "Den Bug weiter beobachten und das Essen verschieben.",
    leftEffects: { energie: -10, noten: 0, betrieb: 10, sozialleben: -10 },
    rightAnswerText: "Mitgehen und den Debugger einmal allein lassen.",
    rightEffects: { energie: 10, noten: 0, betrieb: -5, sozialleben: 10 }
  },
  {
    personName: "Rainer Zufall",
    personEmoji: "🧑‍💻",
    phase: "praxis",
    situationText: "Beim Pair Programming entdeckt ihr deinen Fehler. Du hattest 'false' als String gespeichert. Der String fühlte sich offenbar wahr.",
    leftAnswerText: "Den Fehler offen erklären und einen Regressionstest schreiben.",
    leftEffects: { energie: -5, noten: 5, betrieb: 10, sozialleben: 5 },
    rightAnswerText: "Still korrigieren und ohne weitere Diskussion Feierabend machen.",
    rightEffects: { energie: 10, noten: 0, betrieb: -10, sozialleben: -5 }
  },
  {
    personName: "Finn Praktikant",
    personEmoji: "🐣",
    phase: "praxis",
    situationText: "Der neue Praktikant fragt, wie Docker funktioniert. Du bist seit sechs Wochen da und damit offenbar Senior Container Person.",
    leftAnswerText: "Eine kleine Einführung vorbereiten.",
    leftEffects: { energie: -10, noten: 5, betrieb: 10, sozialleben: 5 },
    rightAnswerText: "Ein Tutorial schicken und deine eigenen Aufgaben priorisieren.",
    rightEffects: { energie: 5, noten: 0, betrieb: 5, sozialleben: -10 }
  },
  {
    personName: "Finn Praktikant",
    personEmoji: "🐣",
    phase: "praxis",
    situationText: "Der Praktikant möchte beim internen Hackathon mitmachen. Eure Idee: eine App, die erkennt, ob ein Meeting eine Mail hätte sein können.",
    leftAnswerText: "Ein Team bilden und den Prototyp bauen.",
    leftEffects: { energie: -15, noten: 0, betrieb: 10, sozialleben: 15 },
    rightAnswerText: "Aussetzen und den freien Abend genießen.",
    rightEffects: { energie: 15, noten: 0, betrieb: -5, sozialleben: -5 }
  },
  {
    personName: "Finn Praktikant",
    personEmoji: "🐣",
    phase: "praxis",
    situationText: "Der Praktikant hat versehentlich Testdaten gelöscht. Er schaut dich an, als wärst du die menschliche Undo-Taste.",
    leftAnswerText: "Mit ihm das Backup einspielen und den Vorfall dokumentieren.",
    leftEffects: { energie: -10, noten: 0, betrieb: 10, sozialleben: 10 },
    rightAnswerText: "An den zuständigen Kollegen verweisen und deine Pause nehmen.",
    rightEffects: { energie: 10, noten: 0, betrieb: -5, sozialleben: -10 }
  },
  {
    personName: "Reset-Rüdiger",
    personEmoji: "🛠️",
    phase: "praxis",
    situationText: "Dein VPN streikt. Der IT-Support fragt, ob du neu gestartet hast. Du fragst dich, ob das auch für dein Semester gilt.",
    leftAnswerText: "Logs sammeln und das Problem gemeinsam eingrenzen.",
    leftEffects: { energie: -10, noten: 0, betrieb: 10, sozialleben: 0 },
    rightAnswerText: "Den Laptop abgeben und währenddessen eine lange Pause machen.",
    rightEffects: { energie: 15, noten: 0, betrieb: -10, sozialleben: 5 }
  },
  {
    personName: "Reset-Rüdiger",
    personEmoji: "🛠️",
    phase: "praxis",
    situationText: "Ein Sicherheitsupdate braucht einen Neustart. Deine Entwicklungsumgebung hat gerade nach zwei Tagen erstmals funktioniert.",
    leftAnswerText: "Alles sichern, updaten und die Umgebung wieder aufbauen.",
    leftEffects: { energie: -10, noten: 0, betrieb: 10, sozialleben: -5 },
    rightAnswerText: "Den Neustart bis zur erlaubten Frist verschieben.",
    rightEffects: { energie: 10, noten: 0, betrieb: -5, sozialleben: 5 }
  },
  {
    personName: "Reset-Rüdiger",
    personEmoji: "🛠️",
    phase: "praxis",
    situationText: "Für das neue Tool brauchst du einen Zugriffsantrag. Das Formular verlangt mehr Begründung als deine letzte wissenschaftliche Arbeit.",
    leftAnswerText: "Den Antrag sauber ausfüllen und die Freigabe nachhalten.",
    leftEffects: { energie: -10, noten: 0, betrieb: 15, sozialleben: 0 },
    rightAnswerText: "Mit dem alten Tool weiterarbeiten und pünktlich Schluss machen.",
    rightEffects: { energie: 10, noten: 0, betrieb: -10, sozialleben: 5 }
  },
  {
    personName: "Kai Kehrwoche",
    personEmoji: "🏠",
    phase: "beide",
    situationText: "Dein Mitbewohner fordert einen WG-Putzplan. Du schlägst Garbage Collection vor. Er zeigt wortlos auf den Biomüll.",
    leftAnswerText: "Die Küche putzen und einen festen Plan vereinbaren.",
    leftEffects: { energie: -10, noten: 0, betrieb: 0, sozialleben: 15 },
    rightAnswerText: "Heute am Schreibtisch bleiben und den Küchendienst vertagen.",
    rightEffects: { energie: 5, noten: 5, betrieb: 5, sozialleben: -15 }
  },
  {
    personName: "Kai Kehrwoche",
    personEmoji: "🏠",
    phase: "beide",
    situationText: "In der WG steigt eine Party. Morgen wartet entweder eine Klausur oder das Daily; dein Kalender nennt beides 'kritisch'.",
    leftAnswerText: "Eine Stunde mitfeiern, die überraschend vier dauert.",
    leftEffects: { energie: -10, noten: -5, betrieb: -5, sozialleben: 15 },
    rightAnswerText: "Ohrstöpsel einsetzen und früh schlafen.",
    rightEffects: { energie: 15, noten: 5, betrieb: 5, sozialleben: -10 }
  },
  {
    personName: "Kai Kehrwoche",
    personEmoji: "🏠",
    phase: "beide",
    situationText: "Das WG-WLAN bricht ständig ab. Dein Mitbewohner hat den Router hinter einer Zimmerpflanze versteckt: 'wegen der Strahlung'.",
    leftAnswerText: "Den Router umstellen und das Netzwerk ordentlich einrichten.",
    leftEffects: { energie: -10, noten: 5, betrieb: 5, sozialleben: 10 },
    rightAnswerText: "Mit mobilem Hotspot weiterarbeiten und die Diskussion vermeiden.",
    rightEffects: { energie: 5, noten: -5, betrieb: -5, sozialleben: 5 }
  },
  {
    personName: "Ute und Uwe Update",
    personEmoji: "👪",
    phase: "beide",
    situationText: "Deine Eltern fragen, wann du endlich Semesterferien hast. Du öffnest den DHBW-Phasenplan und wartest auf die Reaktion.",
    leftAnswerText: "Das System erklären und einen Familienbesuch einplanen.",
    leftEffects: { energie: -5, noten: -5, betrieb: 0, sozialleben: 15 },
    rightAnswerText: "Nur 'kompliziert' schreiben und den Abend zum Aufholen nutzen.",
    rightEffects: { energie: -5, noten: 10, betrieb: 5, sozialleben: -10 }
  },
  {
    personName: "Ute und Uwe Update",
    personEmoji: "👪",
    phase: "beide",
    situationText: "Beim Familienessen sollst du den Drucker reparieren. 'Du studierst doch Computer' zählt offenbar als Servicevertrag.",
    leftAnswerText: "Treiber installieren und die ganze Familie mitversorgen.",
    leftEffects: { energie: -10, noten: 0, betrieb: 0, sozialleben: 15 },
    rightAnswerText: "Auf deine Abgabe verweisen und nur das Handbuch verlinken.",
    rightEffects: { energie: 5, noten: 10, betrieb: 0, sozialleben: -10 }
  },
  {
    personName: "Anna Log",
    personEmoji: "👩",
    phase: "beide",
    situationText: "Deine beste Freundin möchte spontan auf den Killesberg. Du wolltest heute deinen Rückstand bearbeiten, der inzwischen einen eigenen Rückstand hat.",
    leftAnswerText: "Mitgehen und den Kopf zwischen den Bäumen neu starten.",
    leftEffects: { energie: 15, noten: -5, betrieb: -5, sozialleben: 10 },
    rightAnswerText: "Absagen und endlich die offenen Aufgaben abarbeiten.",
    rightEffects: { energie: -10, noten: 10, betrieb: 10, sozialleben: -10 }
  },
  {
    personName: "Anna Log",
    personEmoji: "👩",
    phase: "beide",
    situationText: "Deine beste Freundin hört dir beim Üben einer Präsentation zu. Nach Folie 27 fragt sie, ob TCP auch Gefühle übertragen kann.",
    leftAnswerText: "Die Präsentation gemeinsam verständlicher machen.",
    leftEffects: { energie: -10, noten: 10, betrieb: 5, sozialleben: 5 },
    rightAnswerText: "Den Laptop zuklappen und einen richtigen Filmabend machen.",
    rightEffects: { energie: 10, noten: -5, betrieb: -5, sozialleben: 15 }
  },
  {
    personName: "Anna Log",
    personEmoji: "👩",
    phase: "beide",
    situationText: "Ihr Geburtstag fällt direkt vor eine wichtige Abgabe. Deine Zusage von vor drei Monaten steht leider nicht unter Vorbehalt erfolgreicher Kompilierung.",
    leftAnswerText: "Zur Feier gehen und die Abgabe morgen mit weniger Schlaf retten.",
    leftEffects: { energie: -15, noten: -5, betrieb: -5, sozialleben: 15 },
    rightAnswerText: "Persönlich absagen und einen Ersatzabend anbieten.",
    rightEffects: { energie: 5, noten: 10, betrieb: 5, sozialleben: -10 }
  },
  {
    personName: "Herr von Kaltmieten",
    personEmoji: "🔑",
    phase: "beide",
    situationText: "Der Vermieter kündigt einen Handwerker für 'zwischen acht und irgendwann' an. Du erkennst das Zeitformat aus Projektplänen.",
    leftAnswerText: "Zu Hause warten und den Termin selbst betreuen.",
    leftEffects: { energie: -5, noten: -5, betrieb: -10, sozialleben: 5 },
    rightAnswerText: "Den Mitbewohner um Hilfe bitten und dafür seinen Putzdienst übernehmen.",
    rightEffects: { energie: -10, noten: 5, betrieb: 10, sozialleben: -5 }
  },
  {
    personName: "Herr von Kaltmieten",
    personEmoji: "🔑",
    phase: "beide",
    situationText: "Der Vermieter bietet dir ein ruhigeres Zimmer zum Innenhof an. Der Umzug müsste mitten im nächsten DHBW-Phasenwechsel stattfinden.",
    leftAnswerText: "Umziehen und ein Wochenende mit Kartons statt Deadlines verbringen.",
    leftEffects: { energie: 10, noten: -10, betrieb: -5, sozialleben: -5 },
    rightAnswerText: "Im alten Zimmer bleiben und den Phasenwechsel ordentlich vorbereiten.",
    rightEffects: { energie: -10, noten: 10, betrieb: 5, sozialleben: 5 }
  }
];
