# Dual Survival – Projektplan (Vibe-Coding-Workshop)

> Ein Spiel im Stil von Reigns über das duale Studium an der DHBW, umgesetzt mit **Phaser 3**.
> Die KI macht alles: Idee, Beschreibung und Code. Wir führen sie nur.
> Es gibt keinen Code Review. Bei Fehlern wird **neu gepromptet statt debuggt**.

---

## 0. Pflicht-Vorgaben der DHBW (Checkliste)

**Teil 1 (erste Stunde)**
- [ ] Dreiergruppe in Moodle angelegt (falls es nicht aufgeht: Zweiergruppe)
- [ ] Spiel hat **DHBW-Bezug** (MUSS). Bei uns ist das gegeben: duales Studium, Theorie-/Praxisphase, Prof, Praxisbericht.
- [ ] **JavaScript mit Phaser.js** (Phaser 3 via CDN)
- [ ] **Mehr als 1000 Zeilen Code** generiert
- [ ] **Screenshot des Spiels + verwendeter Prompt** in Moodle hochgeladen
- [ ] KI für alle Schritte genutzt, also auch für Ideenfindung und Spielbeschreibung (dieser Plan entstand bereits mit KI)

**Teil 2**
- [ ] Spiel verbessert
- [ ] Spiel in Moodle abgegeben
- [ ] Reflexionsbogen (Umfrage) ausgefüllt
- [ ] Spiel im Kurs vorgestellt

---

## 1. Spielidee in einem Satz

Du bist dual Studierender an der DHBW und musst 6 Semester bis zum Bachelor überleben. Dafür wischst du Entscheidungskarten nach links oder rechts und hältst vier Lebensbereiche im Gleichgewicht.

## 2. Kernmechanik

- Es erscheint eine Karte mit **Person (Emoji + Name)**, **Situation/Frage** und zwei **Antworten** (links und rechts).
- Gewischt wird per Maus oder Touch, alternativ mit den Pfeiltasten ← und →.
- Jede Antwort verändert einen oder mehrere der **4 Balken**.
- Beim Ziehen zeigen Punkte über den Balken, **welche** Balken sich ändern. Die Richtung wird nicht angezeigt (wie bei Reigns).
- Geht ein Balken auf **0 oder 100**, ist das Spiel vorbei und es kommt ein eigener Endtext.

### Die 4 Balken (Startwert jeweils 50)

| Balken | Bei 0 | Bei 100 |
|---|---|---|
| ⚡ Energie | Burnout | So entspannt, dass du die Abgabe verpennst |
| 🎓 Noten | Exmatrikulation | Ein Prof macht dich zum ewigen Doktoranden |
| 🏢 Betrieb (Ansehen beim Praxispartner) | Vertrag gekündigt | „Unersetzbar“ im Projekt, kein Studium mehr |
| 🎉 Sozialleben | Einsamkeit, du redest nur noch mit dem Compiler | Dauerparty, das Studium wird Nebensache |

### Theorie- und Praxisphase

- Nach **10 Karten** wechselt die Phase, mit einer Einblendung („Praxisphase beginnt …“).
- Eine Theoriephase plus eine Praxisphase ergeben **1 Semester**.
- **Punktestand:** die Anzahl überstandener Semester. Der **Highscore** wird in `localStorage` gespeichert.
- Nach **6 Semestern** gibt es den Sieg „Bachelor geschafft!“.

| Phase | Typische Personen |
|---|---|
| Theorie | Prof, Kommilitone, Lerngruppe, Mensa-Kraft, Studiengangsleitung |
| Praxis | Betreuer, Teamleitung, Kollege, Praktikant, IT-Support |
| Beide | Mitbewohner, Eltern, beste Freundin, Vermieter |

## 3. Technik (laut Vorgabe und Template)

- **Phaser 3 via CDN**, **eine einzige `index.html`** (HTML, CSS und JavaScript inline)
- Szenen: `BootScene`, `MenuScene`, `GameScene`, `PhaseTransitionScene`, `GameOverScene`, `WinScene`
- Canvas 800x600, skaliert mit `Phaser.Scale.FIT`
- Keine externen Assets: alles mit Phaser Graphics, Shapes, Text und Emoji
- Sound-Effekte per WebAudio
- Highscore in `localStorage`
- Kommentierter Code mit beschreibenden Variablennamen

### Wie wir sicher über 1000 Zeilen kommen

Die Zeilen sollen aus echtem Inhalt kommen, nicht aus Fülltext:
- **Viele Karten (60+)**, jede als mehrzeiliges Objekt (ca. 12 Zeilen pro Karte, also ca. 700 Zeilen)
- **6 Szenen** mit Animationen und eigenem Bildschirm
- **Juice:** Partikel, Screenshake, Tweens, Sounds
- **Folgekarten und Sonderkarten**
- Ausführliche Kommentare

Zeilenzahl prüfen: Datei im Editor öffnen und die letzte Zeilennummer ansehen, oder im Terminal `wc -l index.html` ausführen.

## 4. Kartenformat

```js
{
  personName: "Betreuer",
  personEmoji: "👔",
  phase: "praxis",            // "theorie", "praxis" oder "beide"
  situationText: "Kannst du am Wochenende noch den Bugfix machen?",
  leftAnswerText: "Nein, Wochenende ist heilig.",
  leftEffects: { energie: 5, noten: 0, betrieb: -10, sozialleben: 5 },
  rightAnswerText: "Klar, mach ich.",
  rightEffects: { energie: -10, noten: 0, betrieb: 15, sozialleben: -10 }
}
```

**Faustregeln fürs Balancing:**
- Effekte liegen meist zwischen 5 und 15.
- Jede Antwort hat Vor- **und** Nachteile.
- Jede Antwort verändert mindestens 2 Balken.

## 5. Aufgabenverteilung (3er-Gruppe)

| Person | Rolle | Aufgabe |
|---|---|---|
| 1 | **Prompter** | Führt die KI, pflegt die eine maßgebliche `index.html`, macht Screenshot und Moodle-Upload |
| 2 | **Kartenautor** | Lässt parallel in einem zweiten KI-Chat Karten generieren (Prompt 3), um die 1000 Zeilen sicher zu erreichen |
| 3 | **Tester** | Spielt jede neue Version, meldet Fehler als Prompt (Vorlage in Abschnitt 7) und legt die Moodle-Gruppe an |

Wichtig: Es gibt **nur eine maßgebliche Datei**. Alle Änderungen laufen über den Prompter.

## 6. Zeitplan

### Teil 1 (ca. 60 Minuten)

| Zeit | Schritt | Wer |
|---|---|---|
| 0:00–0:05 | Moodle-Gruppe anlegen, Rollen verteilen | alle |
| 0:05–0:25 | **Hauptprompt** (Prompt 1) → erste spielbare Version | Prompter, Tester testet |
| 0:05–0:25 | Parallel 40+ zusätzliche Karten generieren (Prompt 3) | Kartenautor |
| 0:25–0:40 | Karten einbauen und Juice ergänzen (Prompt 2) | Prompter |
| 0:40–0:50 | Fehler per Neu-Prompt beheben, Zeilenzahl prüfen | alle |
| 0:50–0:60 | **Screenshot + Prompt in Moodle hochladen** | Prompter |

### Teil 2

| Schritt | Prompt |
|---|---|
| Spiel verbessern (Folgekarten, Sonderkarten, Balancing) | Prompt 4 |
| Abgabe in Moodle | – |
| Reflexionsbogen ausfüllen | – (jeder einzeln) |
| Vorstellung im Kurs vorbereiten | Prompt 5 |

## 7. Prompts zum Kopieren

### Prompt 1: Hauptprompt (ausgefülltes Moodle-Template)

Diesen Prompt laden wir auch in Moodle hoch.

```
# Phaser.js Mini-Game (Vibecoding)

## Rolle
Du bist ein erfahrener Phaser-3-Entwickler. Baue ein kleines, spielbares Browser-Game und erkläre nur kurz, was du tust.

## Game-Idee
- Titel / Arbeitstitel: "Dual Survival"
- Genre: Karten-Entscheidungsspiel im Stil von "Reigns"
- Kernidee in 1 Satz: Ein dual Studierender an der DHBW muss 6 Semester bis zum Bachelor überleben, indem er Entscheidungskarten nach links oder rechts wischt und dabei vier Lebensbereiche im Gleichgewicht hält.

## Spielmechanik
- Steuerung: Karte mit Maus/Touch nach links oder rechts ziehen; alternativ Pfeiltasten links/rechts.
- Ziel: 6 Semester überstehen (Bachelor). Highscore = Anzahl überstandener Semester.
- Kernmechanik:
  - 4 Balken: Energie, Noten, Betrieb (Ansehen beim Praxispartner), Sozialleben. Start je 50, Bereich 0–100.
  - Jede Karte zeigt Emoji + Name einer Person und einen Situationstext. Beim Ziehen erscheint der Antworttext der jeweiligen Seite.
  - Beim Ziehen zeigen kleine Punkte über den Balken an, WELCHE Balken sich ändern (nicht die Richtung).
  - Nach der Entscheidung werden die Effekte angewendet (animiert), dann kommt die nächste Karte.
  - Theorie- und Praxisphase wechseln sich nach je 10 Karten ab. In jeder Phase kommen nur Karten mit passender phase oder phase "beide". Theorie + Praxis = 1 Semester.
- Schwierigkeit: steigt mit jedem Semester (Effekte werden um 10 % pro Semester stärker).
- Game Over / Win: Erreicht ein Balken 0 oder 100 → Game Over mit eigenem Endtext pro Balken und Richtung:
  Energie 0: Burnout. Energie 100: so entspannt, dass die Abgabe verpennt wird.
  Noten 0: Exmatrikulation. Noten 100: Prof macht dich zum ewigen Doktoranden.
  Betrieb 0: Vertrag gekündigt. Betrieb 100: "unersetzbar" im Projekt, kein Studium mehr.
  Sozialleben 0: redet nur noch mit dem Compiler. Sozialleben 100: Dauerparty.
  Nach 6 Semestern: Sieg-Bildschirm "Bachelor geschafft!". Neustart per Button oder Leertaste.
- Extras: Folgekarten (eine Entscheidung fügt später eine bestimmte Karte in den Stapel ein), seltene Sonderkarten (z. B. "Server down am Abgabetag").

## Karten
Karten als Array von Objekten, jedes Objekt mehrzeilig formatiert, mit den Feldern:
personName, personEmoji, phase ("theorie" | "praxis" | "beide"), situationText,
leftAnswerText, leftEffects, rightAnswerText, rightEffects.
Effekte als Objekt { energie, noten, betrieb, sozialleben }.
Lege mindestens 60 Karten an: ca. 25 Theorie (Prof, Kommilitone, Lerngruppe, Mensa-Kraft, Studiengangsleitung),
25 Praxis (Betreuer, Teamleitung, Kollege, Praktikant, IT-Support), 10 beide (Mitbewohner, Eltern, beste Freundin, Vermieter).
Humorvoll, mit DHBW- und Informatik-Insider-Witzen (Klausurenphase, Praxisbericht, Mensa, Deadline, Merge-Konflikt ...).
Jede Antwort hat Vor- und Nachteile, Effekte meist zwischen 5 und 15, mindestens 2 Balken pro Antwort.

## Style & Look
- Art-Style: Minimalistisch-flach, Karten mit abgerundeten Ecken und leichtem Schatten
- Farbpalette: DHBW-Rot (#E2001A) als Akzent, Dunkelgrau-Hintergrund, Weiß für Karten, je eine Farbe pro Balken
- Assets: Keine externen Assets, alles per Phaser Graphics/Shapes/Text und Emoji generieren
- Juice: Karte kippt beim Ziehen leicht, fliegt beim Loslassen weg; Balken animieren per Tween; Screenshake bei großen Änderungen; Partikel beim Phasenwechsel und beim Sieg; Sound-Effekte per WebAudio (Wischen, Balken kritisch, Game Over, Sieg)
- UI: 4 Balken mit Icons oben, Semester- und Phasenanzeige, Startscreen mit Titel und kurzer Erklärung, Game-Over-Screen, Sieg-Screen. Balken werden rot, wenn sie unter 15 oder über 85 liegen.

## Technische Vorgaben
- Phaser 3 via CDN, eine einzige index.html (HTML, CSS, JS inline)
- Saubere Szenen-Struktur: BootScene, MenuScene, GameScene, PhaseTransitionScene, GameOverScene, WinScene
- Responsive Canvas 800x600, skaliert mit Phaser.Scale.FIT
- Kommentierter, gut lesbarer Code mit beschreibenden Variablennamen
- Highscore in localStorage

## Ablauf
1. Fasse die Idee in 2-3 Sätzen zusammen.
2. Liefere direkt den vollständigen, lauffähigen Code. Kürze NICHTS ab, keine Platzhalter wie "// weitere Karten hier".
3. Nenne am Ende 3 Ideen, wie man das Game als Nächstes erweitern könnte.
```

> Bricht die Antwort mitten im Code ab: „Mach genau an der Stelle weiter, an der du aufgehört hast.“

### Prompt 2: Karten einbauen und Juice

```
Hier ist unser aktueller Code: [index.html einfügen]
Und hier sind zusätzliche Karten: [Karten aus Prompt 3 einfügen]

- Füge die Karten in das bestehende Karten-Array ein.
- Ergänze alles aus dem Bereich "Juice", was noch fehlt (Partikel, Screenshake, Tweens, WebAudio-Sounds).
- Gib die komplette, vollständige index.html aus, ohne Abkürzungen.
```

### Prompt 3: Zusätzliche Karten (parallel, zweiter Chat)

```
Schreibe 40 Karten für ein Reigns-artiges Spiel über das duale Studium an der DHBW.
Format, jedes Objekt mehrzeilig:
{
  personName: "...",
  personEmoji: "...",
  phase: "theorie" | "praxis" | "beide",
  situationText: "...",
  leftAnswerText: "...",
  leftEffects: { energie: 0, noten: 0, betrieb: 0, sozialleben: 0 },
  rightAnswerText: "...",
  rightEffects: { energie: 0, noten: 0, betrieb: 0, sozialleben: 0 }
}
Verteilung: 15 Theorie, 15 Praxis, 10 beide.
Personen Theorie: Prof, Kommilitone, Lerngruppe, Mensa-Kraft, Studiengangsleitung.
Personen Praxis: Betreuer, Teamleitung, Kollege, Praktikant, IT-Support.
Personen beide: Mitbewohner, Eltern, beste Freundin, Vermieter.
Regeln: humorvoll, DHBW- und Informatik-Insider-Witze, jede Antwort hat Vor- und Nachteile,
Effekte meist 5 bis 15, jede Antwort beeinflusst mindestens 2 Balken.
Gib nur die Objekte aus, durch Kommas getrennt, zum direkten Einfügen.
```

### Prompt 4: Verbesserungen für Teil 2

```
Hier ist unser aktueller Code: [index.html einfügen]
Verbessere das Spiel, ohne bestehende Features zu entfernen:
- Mehr Folgekarten: Entscheidungen haben spätere Konsequenzen (z. B. abgelehnter Bugfix eskaliert).
- Jedes Semester eine besondere Karte (z. B. Klausurenphase, Praxisbericht-Abgabe, Bachelorarbeit im 6. Semester).
- Kurze Statistik auf dem Game-Over-Screen (überstandene Semester, häufigste Todesursache in dieser Sitzung).
- Balancing: [hier eintragen, was beim Testen zu leicht oder zu schwer war]
Gib die komplette, vollständige index.html aus.
```

### Prompt 5: Vorstellung im Kurs

```
Wir stellen unser Spiel "Dual Survival" in 3 Minuten im Kurs vor.
[Kurzbeschreibung + Liste der Features einfügen]
Schreib uns einen kurzen, unterhaltsamen Pitch mit Aufteilung auf 3 Sprecher.
```

### Fehler-Prompt (statt debuggen)

```
Beim Spielen passiert Folgendes: [genau beschreiben, was man getan hat und was passiert,
ggf. Fehlermeldung aus der Browser-Konsole (F12) einfügen].
Erwartet war: [was hätte passieren sollen].
Behebe diesen Fehler und gib die komplette, aktualisierte index.html aus.
```

## 8. Test-Checkliste (statt Code Review)

- [ ] `index.html` öffnet sich im Browser, Startscreen erscheint
- [ ] Wischen funktioniert mit Maus **und** Pfeiltasten
- [ ] Die Punkte über den Balken stimmen mit den tatsächlichen Änderungen überein
- [ ] Jeder Balken löst bei 0 und bei 100 das richtige Ende aus
- [ ] Der Phasenwechsel kommt nach 10 Karten, der Semesterzähler stimmt
- [ ] In der Praxisphase tauchen keine Theorie-Karten auf (und umgekehrt)
- [ ] Der Highscore bleibt nach einem Neuladen erhalten
- [ ] Sounds und Animationen laufen
- [ ] **Datei hat über 1000 Zeilen**
- [ ] Eine Runde dauert gefühlt 3–10 Minuten

## 9. Moodle-Abgabe Teil 1

1. Spiel im Browser öffnen, mitten im Spiel einen **Screenshot** machen (am besten mit gut sichtbarer Karte und Balken).
2. Den **Hauptprompt (Prompt 1)** als Text oder Datei beilegen, dazu weitere genutzte Prompts.
3. Beides im Moodle-Kurs hochladen.
