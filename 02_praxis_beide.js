
/* ---------------------------------------------------------------------
 *  KARTENDATEN – PRAXISPHASE
 * ------------------------------------------------------------------- */
const PRACTICE_CARDS = [
    {
        personName: "Herr Schmitt (Betreuer)",
        personEmoji: "👨‍💼",
        phase: "praxis",
        situationText: "Dein Betreuer fragt, ob du mit dem Praxisbericht schon angefangen hast. Du hast ein leeres Dokument namens „final_final_v2.docx“.",
        leftAnswerText: "Ehrlich sein: Nein.",
        leftEffects: { energie: 0, noten: 5, betrieb: -5, sozialleben: 0 },
        rightAnswerText: "„Läuft super!“",
        rightEffects: { energie: 0, noten: -10, betrieb: 5, sozialleben: 0 }
    },
    {
        personName: "Frau Klein (Teamleitung)",
        personEmoji: "👩‍💼",
        phase: "praxis",
        situationText: "Die Teamleitung braucht jemanden, der Freitagabend das Release begleitet. „Ist bestimmt in zehn Minuten durch.“",
        leftAnswerText: "Freitagabend ist mein Ruhetag.",
        leftEffects: { energie: 0, noten: 0, betrieb: -10, sozialleben: 10 },
        rightAnswerText: "Klar! Was soll schon schiefgehen?",
        rightEffects: { energie: -10, noten: 0, betrieb: 10, sozialleben: -5 },
        rightFollowUpId: "friday_release_disaster"
    },
    {
        personName: "Jens (Kollege)",
        personEmoji: "🧔",
        phase: "praxis",
        situationText: "Jens hat einen Merge-Konflikt über 400 Zeilen. Er fragt, ob du „mal kurz drüberschauen“ kannst.",
        leftAnswerText: "Kurz? Nein. Sorry.",
        leftEffects: { energie: 5, noten: 0, betrieb: 0, sozialleben: -10 },
        rightAnswerText: "Ich helfe. Zeile für Zeile.",
        rightEffects: { energie: -15, noten: 0, betrieb: 10, sozialleben: 5 }
    },
    {
        personName: "Tim (Praktikant)",
        personEmoji: "🧒",
        phase: "praxis",
        situationText: "Schülerpraktikant Tim fragt, was eigentlich ein „Bug“ ist. Er hat Zeit. Sehr viel Zeit.",
        leftAnswerText: "Ich schicke ihn Kaffee holen.",
        leftEffects: { energie: 5, noten: 0, betrieb: -5, sozialleben: 0 },
        rightAnswerText: "Ich erkläre es ihm ausführlich.",
        rightEffects: { energie: -10, noten: 0, betrieb: 5, sozialleben: 5 }
    },
    {
        personName: "Ralf (IT-Support)",
        personEmoji: "🧑‍🔧",
        phase: "praxis",
        situationText: "Dein Laptop braucht ein Update. Ralf vom IT-Support: „Dauert nur vier Stunden. Mit Glück.“",
        leftAnswerText: "„Später erinnern“. Für immer.",
        leftEffects: { energie: 5, noten: 0, betrieb: -10, sozialleben: 0 },
        rightAnswerText: "Okay, dann schreibe ich am Praxisbericht.",
        rightEffects: { energie: 0, noten: 10, betrieb: -5, sozialleben: 0 }
    },
    {
        personName: "Herr Schmitt (Betreuer)",
        personEmoji: "👨‍💼",
        phase: "praxis",
        situationText: "Dein Betreuer will, dass du im Abteilungsmeeting dein Projekt vorstellst. In 20 Minuten. Auf Englisch.",
        leftAnswerText: "Ich habe leider Halsschmerzen.",
        leftEffects: { energie: 5, noten: 0, betrieb: -10, sozialleben: 0 },
        rightAnswerText: "„Let me share my screen!“",
        rightEffects: { energie: -10, noten: 0, betrieb: 15, sozialleben: 0 }
    },
    {
        personName: "Frau Klein (Teamleitung)",
        personEmoji: "👩‍💼",
        phase: "praxis",
        situationText: "Die Teamleitung führt Scrum ein. Mit einem Daily um 8:00 Uhr. Täglich. Daher der Name.",
        leftAnswerText: "Kann man das Daily async machen?",
        leftEffects: { energie: 10, noten: 0, betrieb: -5, sozialleben: 0 },
        rightAnswerText: "Ich werde Scrum Master!",
        rightEffects: { energie: -10, noten: 0, betrieb: 10, sozialleben: 0 }
    },
    {
        personName: "Jens (Kollege)",
        personEmoji: "🧔",
        phase: "praxis",
        situationText: "Jens lädt das Team zum Feierabendbier ein. Morgen um 9 Uhr ist das Code-Review deines Pull Requests.",
        leftAnswerText: "Ich bereite lieber den PR vor.",
        leftEffects: { energie: 0, noten: 0, betrieb: 5, sozialleben: -10 },
        rightAnswerText: "Ein Bier. Höchstens zwei.",
        rightEffects: { energie: -10, noten: 0, betrieb: 0, sozialleben: 10 }
    },
    {
        personName: "Tim (Praktikant)",
        personEmoji: "🧒",
        phase: "praxis",
        situationText: "Tim hat versehentlich „rm -rf /“ auf dem Testserver ausgeführt. Er schaut dich mit großen, feuchten Augen an.",
        leftAnswerText: "Ich melde es der Teamleitung.",
        leftEffects: { energie: 0, noten: 0, betrieb: 5, sozialleben: -10 },
        rightAnswerText: "Wir fixen das heimlich zusammen.",
        rightEffects: { energie: -10, noten: 0, betrieb: -5, sozialleben: 10 },
        rightFollowUpId: "tim_production_optimizer"
    },
    {
        personName: "Ralf (IT-Support)",
        personEmoji: "🧑‍🔧",
        phase: "praxis",
        situationText: "Ralf plant eine Phishing-Simulation. Du sollst deinen Kolleg*innen täuschend echte Fake-Mails schicken.",
        leftAnswerText: "Nein, ich will Freunde behalten.",
        leftEffects: { energie: 0, noten: 0, betrieb: -5, sozialleben: 5 },
        rightAnswerText: "Muahaha. Ja!",
        rightEffects: { energie: 0, noten: 0, betrieb: 10, sozialleben: -10 }
    },
    {
        personName: "Herr Schmitt (Betreuer)",
        personEmoji: "👨‍💼",
        phase: "praxis",
        situationText: "Du sollst eine 15 Jahre alte Java-Anwendung dokumentieren. Der einzige Kommentar im Code lautet: „// hier passiert Magie“.",
        leftAnswerText: "Ich frage nach einem anderen Thema.",
        leftEffects: { energie: 5, noten: 0, betrieb: -10, sozialleben: 0 },
        rightAnswerText: "Ich tauche ins Legacy ein.",
        rightEffects: { energie: -10, noten: 5, betrieb: 10, sozialleben: 0 }
    },
    {
        personName: "Frau Klein (Teamleitung)",
        personEmoji: "👩‍💼",
        phase: "praxis",
        situationText: "Die Teamleitung lobt deinen Code vor allen. Jetzt sollst du das komplette Login-System neu bauen. Bis nächste Woche.",
        leftAnswerText: "Realistisch: in drei Wochen.",
        leftEffects: { energie: 10, noten: 0, betrieb: -5, sozialleben: 0 },
        rightAnswerText: "Challenge accepted.",
        rightEffects: { energie: -15, noten: 0, betrieb: 15, sozialleben: -5 }
    },
    {
        personName: "Jens (Kollege)",
        personEmoji: "🧔",
        phase: "praxis",
        situationText: "Jens fragt, ob du seine Rufbereitschaft am Wochenende übernimmst. Dafür schuldet er dir was. Diesmal wirklich.",
        leftAnswerText: "Nein, ich brauche Schlaf.",
        leftEffects: { energie: 5, noten: 0, betrieb: 0, sozialleben: -5 },
        rightAnswerText: "Klar, Kollege!",
        rightEffects: { energie: -10, noten: 0, betrieb: 5, sozialleben: 10 }
    },
    {
        personName: "Tim (Praktikant)",
        personEmoji: "🧒",
        phase: "praxis",
        situationText: "Tim hat ein Skript geschrieben, das deine Excel-Arbeit automatisiert. Ohne Tests. Alle Variablen heißen a, b, c und d.",
        leftAnswerText: "Ich bleibe bei Excel.",
        leftEffects: { energie: -10, noten: 0, betrieb: 5, sozialleben: 0 },
        rightAnswerText: "Ab in Produktion damit!",
        rightEffects: { energie: 10, noten: 0, betrieb: -10, sozialleben: 0 }
    },
    {
        personName: "Ralf (IT-Support)",
        personEmoji: "🧑‍🔧",
        phase: "praxis",
        situationText: "Das WLAN im Büro ist ausgefallen. Ralf fragt: „Habt ihr's schon mal mit Aus- und Einschalten probiert?“",
        leftAnswerText: "Ich geh ins Homeoffice.",
        leftEffects: { energie: 10, noten: 0, betrieb: -5, sozialleben: -5 },
        rightAnswerText: "Networking an der Kaffeemaschine!",
        rightEffects: { energie: -5, noten: 0, betrieb: 5, sozialleben: 10 }
    },
    {
        personName: "Herr Schmitt (Betreuer)",
        personEmoji: "👨‍💼",
        phase: "praxis",
        situationText: "Dein Betreuer findet dein Projektarbeits-Thema „etwas ambitioniert“. Dein Plan: ein eigenes Betriebssystem in Rust.",
        leftAnswerText: "Rust OS or bust!",
        leftEffects: { energie: -15, noten: 10, betrieb: -5, sozialleben: 0 },
        rightAnswerText: "Okay, dann eben eine To-do-App.",
        rightEffects: { energie: 10, noten: -5, betrieb: 5, sozialleben: 0 }
    },
    {
        personName: "Frau Klein (Teamleitung)",
        personEmoji: "👩‍💼",
        phase: "praxis",
        situationText: "Teamevent: Escape Room. Am Samstag. Freiwillig. Also so richtig freiwillig, sagt die Teamleitung und lächelt starr.",
        leftAnswerText: "Ich habe Samstag „Familie“.",
        leftEffects: { energie: 10, noten: 0, betrieb: -10, sozialleben: 0 },
        rightAnswerText: "Ich knacke jedes Rätsel!",
        rightEffects: { energie: -10, noten: 0, betrieb: 5, sozialleben: 10 }
    },
    {
        personName: "Jens (Kollege)",
        personEmoji: "🧔",
        phase: "praxis",
        situationText: "Jens fragt in jedem Code-Review, warum deine Variable nur „d“ heißt. Seit drei Wochen. Er hat jetzt eine Vorlage dafür.",
        leftAnswerText: "„d“ steht für „Daten“. Reicht.",
        leftEffects: { energie: 5, noten: 0, betrieb: -10, sozialleben: 0 },
        rightAnswerText: "Ich refaktoriere: durchschnittsLatenzInMs.",
        rightEffects: { energie: -10, noten: 0, betrieb: 10, sozialleben: 0 }
    },
    {
        personName: "Tim (Praktikant)",
        personEmoji: "🧒",
        phase: "praxis",
        situationText: "Tim will mit in die Mittagspause. Er redet ausschließlich über Redstone-Schaltungen in Minecraft.",
        leftAnswerText: "Heute esse ich am Schreibtisch.",
        leftEffects: { energie: -5, noten: 0, betrieb: 5, sozialleben: 0 },
        rightAnswerText: "Erzähl mir von deinem Redstone-PC!",
        rightEffects: { energie: 0, noten: 0, betrieb: -5, sozialleben: 10 }
    },
    {
        personName: "Ralf (IT-Support)",
        personEmoji: "🧑‍🔧",
        phase: "praxis",
        situationText: "Ralf hat bemerkt, dass du dir selbst Admin-Rechte gegeben hast. „Wir müssen reden“, sagt er und schließt die Tür.",
        leftAnswerText: "Ich gestehe alles.",
        leftEffects: { energie: 0, noten: 0, betrieb: -5, sozialleben: 5 },
        rightAnswerText: "Ich zeige ihm die 3 Bugs, die ich so gefixt hab.",
        rightEffects: { energie: -10, noten: 0, betrieb: 10, sozialleben: 0 }
    },
    {
        personName: "Herr Schmitt (Betreuer)",
        personEmoji: "👨‍💼",
        phase: "praxis",
        situationText: "Dein Betreuer muss den Praxisbericht unterschreiben. Er ist ab morgen drei Wochen auf Mallorca.",
        leftAnswerText: "Ich schick's ihm per Mail hinterher.",
        leftEffects: { energie: 5, noten: -10, betrieb: 0, sozialleben: 0 },
        rightAnswerText: "Ich renne sofort mit dem Ausdruck hin!",
        rightEffects: { energie: -10, noten: 10, betrieb: 0, sozialleben: 0 }
    },
    {
        personName: "Frau Klein (Teamleitung)",
        personEmoji: "👩‍💼",
        phase: "praxis",
        situationText: "Die Teamleitung fragt, ob du nach dem Studium übernommen werden willst. Du hast noch nicht mal deinen Bachelor.",
        leftAnswerText: "Ich halte mir alles offen.",
        leftEffects: { energie: 5, noten: 0, betrieb: -10, sozialleben: 0 },
        rightAnswerText: "Ja! Wo unterschreibe ich?",
        rightEffects: { energie: -5, noten: 0, betrieb: 15, sozialleben: -5 }
    },
    {
        personName: "Jens (Kollege)",
        personEmoji: "🧔",
        phase: "praxis",
        situationText: "Jens hat Kuchen mitgebracht – für „den, der heute den Build repariert“. Die Pipeline ist seit Montag rot.",
        leftAnswerText: "Der Kuchen ist eine Lüge.",
        leftEffects: { energie: 5, noten: 0, betrieb: -5, sozialleben: 0 },
        rightAnswerText: "Für Kuchen fixe ich alles!",
        rightEffects: { energie: -10, noten: 0, betrieb: 10, sozialleben: 5 }
    },
    {
        personName: "Tim (Praktikant)",
        personEmoji: "🧒",
        phase: "praxis",
        situationText: "Tim hat gehört, dass du „dual“ studierst. Er fragt, ob du dann auch doppelt so viel verdienst.",
        leftAnswerText: "Ich erkläre ihm geduldig das System.",
        leftEffects: { energie: -10, noten: 0, betrieb: 0, sozialleben: 10 },
        rightAnswerText: "Ich lache hysterisch und gehe.",
        rightEffects: { energie: 5, noten: 0, betrieb: 0, sozialleben: -10 }
    },
    {
        personName: "Ralf (IT-Support)",
        personEmoji: "🧑‍🔧",
        phase: "praxis",
        situationText: "Ralf braucht Hilfe beim Umzug der Server in den neuen Raum. 200 Kilo Eisen, kein Aufzug, drei Stockwerke.",
        leftAnswerText: "Ich hab Rücken. Seit gerade eben.",
        leftEffects: { energie: 5, noten: 0, betrieb: 0, sozialleben: -5 },
        rightAnswerText: "Ich trage mit!",
        rightEffects: { energie: -15, noten: 0, betrieb: 5, sozialleben: 10 }
    },
    {
        personName: "Herr Schmitt (Betreuer)",
        personEmoji: "👨‍💼",
        phase: "praxis",
        situationText: "Feedbackgespräch. Dein Betreuer: „Du bist sehr fleißig. Aber du solltest auch mal Pausen machen.“",
        leftAnswerText: "Pausen sind für Leute ohne Deadline.",
        leftEffects: { energie: -10, noten: 0, betrieb: 5, sozialleben: 0 },
        rightAnswerText: "Okay, ich nehme mir Freitag frei.",
        rightEffects: { energie: 10, noten: 0, betrieb: -5, sozialleben: 5 }
    },
    {
        personName: "Frau Klein (Teamleitung)",
        personEmoji: "👩‍💼",
        phase: "praxis",
        situationText: "Du sollst einen Workshop mit einem Kunden moderieren. Der Kunde möchte „irgendwas mit KI. Und Blockchain. Bis Q2.“",
        leftAnswerText: "Ich sitze hinten und protokolliere.",
        leftEffects: { energie: 5, noten: 0, betrieb: -5, sozialleben: 0 },
        rightAnswerText: "Ich moderiere! Post-its für alle!",
        rightEffects: { energie: -10, noten: 0, betrieb: 10, sozialleben: 5 }
    }
];

/* ---------------------------------------------------------------------
 *  KARTENDATEN – BEIDE PHASEN (Privatleben)
 * ------------------------------------------------------------------- */
const BOTH_PHASES_CARDS = [
    {
        personName: "Ben (Mitbewohner)",
        personEmoji: "🛋️",
        phase: "beide",
        situationText: "Ben hat seit drei Wochen nicht gespült. Der Geschirrturm in der Spüle hat inzwischen ein eigenes Ökosystem.",
        leftAnswerText: "Ich spüle. Mal wieder.",
        leftEffects: { energie: -10, noten: 0, betrieb: 0, sozialleben: 5 },
        rightAnswerText: "WG-Krisensitzung einberufen!",
        rightEffects: { energie: 5, noten: 0, betrieb: 0, sozialleben: -10 }
    },
    {
        personName: "Mama",
        personEmoji: "👩",
        phase: "beide",
        situationText: "Mama ruft an. Zum dritten Mal heute. Sie will wissen, ob du genug Gemüse isst und was „Informatik“ eigentlich genau ist.",
        leftAnswerText: "Ich drücke sie weg.",
        leftEffects: { energie: 5, noten: 0, betrieb: 0, sozialleben: -10 },
        rightAnswerText: "Ich erkläre ihr das Internet. Von vorn.",
        rightEffects: { energie: -10, noten: 0, betrieb: 0, sozialleben: 10 }
    },
    {
        personName: "Mia (beste Freundin)",
        personEmoji: "👩‍🦰",
        phase: "beide",
        situationText: "Mia hat Konzertkarten für heute Abend. Morgen früh musst du um 8 Uhr fit sein – egal ob Hörsaal oder Büro.",
        leftAnswerText: "Sorry, Pflichtbewusstsein.",
        leftEffects: { energie: 5, noten: 0, betrieb: 0, sozialleben: -10 },
        rightAnswerText: "Schlafen ist überbewertet!",
        rightEffects: { energie: -15, noten: 0, betrieb: 0, sozialleben: 15 }
    },
    {
        personName: "Herr Gruber (Vermieter)",
        personEmoji: "🧓",
        phase: "beide",
        situationText: "Herr Gruber will morgen „kurz die Wohnung besichtigen“. Du hast seit der letzten Klausurenphase nicht aufgeräumt.",
        leftAnswerText: "Nachtschicht: Putzen!",
        leftEffects: { energie: -10, noten: -5, betrieb: 0, sozialleben: 0 },
        rightAnswerText: "Ich vertröste ihn mit Ausreden.",
        rightEffects: { energie: 5, noten: 0, betrieb: 0, sozialleben: -10 },
        rightFollowUpId: "gruber_surprise_visit"
    },
    {
        personName: "Ben (Mitbewohner)",
        personEmoji: "🛋️",
        phase: "beide",
        situationText: "Ben schmeißt heute eine WG-Party. In eurer Küche. Er hat schon 60 Leute eingeladen. Und einen DJ.",
        leftAnswerText: "Ich übernachte bei meinen Eltern.",
        leftEffects: { energie: 5, noten: 5, betrieb: 0, sozialleben: -10 },
        rightAnswerText: "Ich mache die Playlist!",
        rightEffects: { energie: -10, noten: -5, betrieb: 0, sozialleben: 15 }
    },
    {
        personName: "Papa",
        personEmoji: "👨",
        phase: "beide",
        situationText: "Papa will, dass du ihm „nur kurz“ den Drucker einrichtest. Am Telefon. Er weiß nicht, welchen Drucker er hat.",
        leftAnswerText: "„Drucker sind nicht mein Fachgebiet.“",
        leftEffects: { energie: 5, noten: 0, betrieb: 0, sozialleben: -5 },
        rightAnswerText: "Okay. Was steht auf dem Gerät?",
        rightEffects: { energie: -10, noten: 0, betrieb: 0, sozialleben: 10 }
    },
    {
        personName: "Mia (beste Freundin)",
        personEmoji: "👩‍🦰",
        phase: "beide",
        situationText: "Mia hat Liebeskummer und will reden. Jetzt sofort. Du sitzt gerade an einer Deadline, die in drei Stunden endet.",
        leftAnswerText: "Ich rufe sie morgen an.",
        leftEffects: { energie: 0, noten: 10, betrieb: 0, sozialleben: -15 },
        rightAnswerText: "Ich komme sofort – mit Eis.",
        rightEffects: { energie: -5, noten: -10, betrieb: 0, sozialleben: 15 }
    },
    {
        personName: "Herr Gruber (Vermieter)",
        personEmoji: "🧓",
        phase: "beide",
        situationText: "Herr Gruber kündigt an, dass die Heizung diesen Winter „eher symbolisch“ laufen wird. Aus Kostengründen.",
        leftAnswerText: "Ich lerne nur noch in der warmen Bib.",
        leftEffects: { energie: -5, noten: 10, betrieb: 0, sozialleben: -5 },
        rightAnswerText: "Ich gehe zum Mieterverein.",
        rightEffects: { energie: -10, noten: 0, betrieb: 0, sozialleben: 5 }
    },
    {
        personName: "Mama",
        personEmoji: "👩",
        phase: "beide",
        situationText: "Mama schickt ein Carepaket: Nudeln, Socken und einen Zeitungsartikel mit dem Titel „Junge Menschen und Burnout“.",
        leftAnswerText: "Ich esse alles in einer Nacht.",
        leftEffects: { energie: 10, noten: -5, betrieb: 0, sozialleben: 0 },
        rightAnswerText: "Ich rufe sie an und bedanke mich.",
        rightEffects: { energie: -5, noten: 0, betrieb: 0, sozialleben: 10 }
    },
    {
        personName: "Ben (Mitbewohner)",
        personEmoji: "🛋️",
        phase: "beide",
        situationText: "Ben hat das WLAN-Passwort geändert, weil du „zu viel Bandbreite mit deinen Git-Pushes“ verbrauchst.",
        leftAnswerText: "Ich hacke das WLAN. Ethisch.",
        leftEffects: { energie: 0, noten: 5, betrieb: 0, sozialleben: -10 },
        rightAnswerText: "Ich backe ihm einen Kuchen.",
        rightEffects: { energie: -10, noten: 0, betrieb: 0, sozialleben: 10 }
    },
    {
        personName: "Mia (beste Freundin)",
        personEmoji: "👩‍🦰",
        phase: "beide",
        situationText: "Mia plant einen Wochenendtrip nach Amsterdam. Es ist ausgerechnet das Wochenende vor deiner großen Abgabe.",
        leftAnswerText: "Nächstes Mal bestimmt.",
        leftEffects: { energie: 0, noten: 5, betrieb: 0, sozialleben: -10 },
        rightAnswerText: "Ich nehme den Laptop mit!",
        rightEffects: { energie: -5, noten: -10, betrieb: 0, sozialleben: 15 }
    },
    {
        personName: "Herr Gruber (Vermieter)",
        personEmoji: "🧓",
        phase: "beide",
        situationText: "Herr Gruber bietet dir 50 € Mietminderung, wenn du für seinen Kegelclub eine „Homepage im Internet“ baust.",
        leftAnswerText: "Mit WordPress? Niemals.",
        leftEffects: { energie: 5, noten: 0, betrieb: 0, sozialleben: -5 },
        rightAnswerText: "Deal! Ich baue sie in React.",
        rightEffects: { energie: -10, noten: 0, betrieb: 5, sozialleben: 5 }
    }
];

/* ---------------------------------------------------------------------
 *  FOLGEKARTEN
 *  Werden nur durch bestimmte Entscheidungen in den Stapel eingefügt
 *  (siehe leftFollowUpId / rightFollowUpId).
 * ------------------------------------------------------------------- */
const FOLLOW_UP_CARDS = [
    {
        id: "lea_force_push",
        personName: "Lea (Kommilitonin)",
        personEmoji: "👩‍💻",
        phase: "theorie",
        situationText: "Lea hat im Gruppenprojekt mit „git push --force“ deinen kompletten Code überschrieben. „Ups 🙈“, schreibt sie.",
        leftAnswerText: "Ich schreibe alles neu. Allein.",
        leftEffects: { energie: -15, noten: 10, betrieb: 0, sozialleben: -10 },
        rightAnswerText: "Wir retten es zusammen per Reflog.",
        rightEffects: { energie: -5, noten: -5, betrieb: 0, sozialleben: 10 }
    },
    {
        id: "kevin_lan_protokoll",
        personName: "Kevin (Kommilitone)",
        personEmoji: "🧑‍💻",
        phase: "theorie",
        situationText: "Kevin erinnert dich an die LAN-Party-Regel: Wer verliert, schreibt alle Laborprotokolle für den Kurs. Du hast verloren.",
        leftAnswerText: "Ich fordere eine Revanche!",
        leftEffects: { energie: 0, noten: -10, betrieb: 0, sozialleben: 10 },
        rightAnswerText: "Ich schreibe die Protokolle. Seufz.",
        rightEffects: { energie: -15, noten: 10, betrieb: 0, sozialleben: 5 }
    },
    {
        id: "lambda_promotion",
        personName: "Prof. Dr. Lambda",
        personEmoji: "👨‍🏫",
        phase: "theorie",
        situationText: "Prof. Lambda ist begeistert von deiner Hilfskraft-Arbeit: „Wollen Sie nach dem Bachelor bei mir promovieren? Dauert nur neun Jahre.“",
        leftAnswerText: "Ich bleibe lieber dual.",
        leftEffects: { energie: 0, noten: -5, betrieb: 10, sozialleben: 0 },
        rightAnswerText: "Ich denke ernsthaft darüber nach …",
        rightEffects: { energie: 0, noten: 15, betrieb: -10, sozialleben: 0 }
    },
    {
        id: "friday_release_disaster",
        personName: "Frau Klein (Teamleitung)",
        personEmoji: "👩‍💼",
        phase: "praxis",
        situationText: "Montag, 7:58 Uhr. Das Freitags-Release hat die Testdatenbank gelöscht. Und die Produktionsdatenbank. Alle schauen dich an.",
        leftAnswerText: "Das war der Cronjob, nicht ich!",
        leftEffects: { energie: 5, noten: 0, betrieb: -10, sozialleben: 0 },
        rightAnswerText: "Ich spiele das Backup ein. Es gibt doch eins … oder?",
        rightEffects: { energie: -15, noten: 0, betrieb: 15, sozialleben: 0 }
    },
    {
        id: "tim_production_optimizer",
        personName: "Tim (Praktikant)",
        personEmoji: "🧒",
        phase: "praxis",
        situationText: "Ihr habt den Testserver heimlich gerettet. Jetzt will Tim gemeinsam mit dir die Produktionsserver „optimieren“.",
        leftAnswerText: "Tim. Nein. Finger weg.",
        leftEffects: { energie: 0, noten: 0, betrieb: 10, sozialleben: -10 },
        rightAnswerText: "Zusammen sind wir unaufhaltsam!",
        rightEffects: { energie: 0, noten: 0, betrieb: -15, sozialleben: 10 }
    },
    {
        id: "gruber_surprise_visit",
        personName: "Herr Gruber (Vermieter)",
        personEmoji: "🧓",
        phase: "beide",
        situationText: "Herr Gruber steht unangekündigt vor der Tür: „Sie haben mich jetzt dreimal vertröstet.“ Er sieht den Pizzakarton-Turm.",
        leftAnswerText: "Ich tue so, als wäre ich nicht da.",
        leftEffects: { energie: 5, noten: 0, betrieb: 0, sozialleben: -10 },
        rightAnswerText: "Ich räume auf, während er zuschaut.",
        rightEffects: { energie: -15, noten: -5, betrieb: 0, sozialleben: 5 }
    }
];

/* ---------------------------------------------------------------------
 *  SELTENE SONDERKARTEN
 *  Erscheinen zufällig (geringe Chance) und höchstens einmal pro Spiel.
 * ------------------------------------------------------------------- */
const SPECIAL_CARDS = [
    {
        id: "server_down_deadline",
        personName: "Moodle-Server",
        personEmoji: "🔥",
        phase: "beide",
        situationText: "Abgabetag, 23:55 Uhr. Der Moodle-Server ist abgestürzt. Dein Upload hängt bei 99 %.",
        leftAnswerText: "Screenshot an die Studiengangsleitung!",
        leftEffects: { energie: -15, noten: 5, betrieb: 0, sozialleben: 0 },
        rightAnswerText: "Ich akzeptiere mein Schicksal.",
        rightEffects: { energie: 10, noten: -15, betrieb: 0, sozialleben: 0 }
    },
    {
        id: "fire_alarm_exam",
        personName: "Feueralarm",
        personEmoji: "🚨",
        phase: "theorie",
        situationText: "Feueralarm mitten in der Mathe-Klausur! Alle müssen raus. Dein Blatt ist erst halb voll.",
        leftAnswerText: "Nur noch diese eine Aufgabe …",
        leftEffects: { energie: -10, noten: 10, betrieb: 0, sozialleben: -5 },
        rightAnswerText: "Raus! Draußen gibt's Eis.",
        rightEffects: { energie: 5, noten: -10, betrieb: 0, sozialleben: 10 }
    },
    {
        id: "board_member_kitchen",
        personName: "Ein Vorstandsmitglied",
        personEmoji: "🕴️",
        phase: "praxis",
        situationText: "Ein Vorstandsmitglied hat sich in eure Teeküche verirrt und fragt dich, was du hier eigentlich so machst.",
        leftAnswerText: "Elevator-Pitch meines Projekts!",
        leftEffects: { energie: -10, noten: 0, betrieb: 15, sozialleben: 0 },
        rightAnswerText: "Ich zeige ihm, wo der Kaffee ist.",
        rightEffects: { energie: 0, noten: 0, betrieb: -5, sozialleben: 10 }
    },
    {
        id: "power_outage",
        personName: "Stromausfall",
        personEmoji: "🌩️",
        phase: "beide",
        situationText: "Stromausfall im ganzen Viertel. Dein letzter Commit ist sechs Stunden her. Dein Laptop-Akku zeigt 4 %.",
        leftAnswerText: "Ich gehe zu Mia, sie hat Kerzen.",
        leftEffects: { energie: 0, noten: -10, betrieb: 0, sozialleben: 10 },
        rightAnswerText: "Ich programmiere auf Papier wie 1970.",
        rightEffects: { energie: -10, noten: 5, betrieb: 0, sozialleben: 0 }
    },
    {
        id: "keyboard_cat",
        personName: "Eine fremde Katze",
        personEmoji: "🐈",
        phase: "beide",
        situationText: "Eine fremde Katze kam durchs Fenster und schläft auf deiner Tastatur. Sie hat 400 Zeilen „jjjjjjj“ committet.",
        leftAnswerText: "Katze adoptieren!",
        leftEffects: { energie: 5, noten: -10, betrieb: 0, sozialleben: 10 },
        rightAnswerText: "Sanft nach draußen tragen.",
        rightEffects: { energie: -5, noten: 5, betrieb: 0, sozialleben: 0 }
    }
];

/** Alle "normalen" Karten, aus denen der Stapel jeder Phase gebaut wird */
const STANDARD_CARDS = [...THEORY_CARDS, ...PRACTICE_CARDS, ...BOTH_PHASES_CARDS];
