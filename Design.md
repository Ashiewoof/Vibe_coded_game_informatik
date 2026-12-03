## Visuelles Redesign: Handgemachter "Indie-Zine / DHBW-Schreibtisch"-Look (Anti-KI-Style)

Ersetze den generischen Flat-UI-Look und die Standard-Emojis durch einen charaktervollen, haptischen Indie-Game-Stil (inspiriert von *Reigns*, *Papers, Please* und einem chaotischen Studenten-Schreibtisch). Alles bleibt 100 % prozedural in Phaser 3 (keine externen Bilddateien).

### 1. Farbpalette (Warmes Papier & Tusche statt sterilem Digital-Grau)
Ersetze das bisherige `COLORS`-Objekt durch diese kontrastreiche, leicht entsättigte Palette:
- `deskBg`: `0x1C1917` (Warmes Anthrazit / Schreibtischmatte)
- `deskGrid`: `0x292524` (Dezentes Karo-Muster im Hintergrund)
- `paperCream`: `0xF4EFE6` (Karten-Vorderseite: warmes Recycling-/Karteikartenpapier statt Reinweiß)
- `paperShadow`: `0x0C0A09` (Harter, leicht versetzter Comic-Schatten statt weichem Drop-Shadow)
- `inkBlack`: `0x18181B` (Tiefschwarz für Outlines, Texte und Tusche-Zeichnungen)
- `dhbwRed`: `0xD91E2A` (Etwas raueres Stempel-Rot statt Neon-Rot)
- `stampGreen`: `0x15803D` (Stempel-Grün für positive Richtung / Genehmigt)
- `stampRed`: `0xB91C1C` (Stempel-Rot für Ablehnung)
- Balkenfarben (gedeckter, weniger "Material-Design"):
  - Energie: `0xEAB308` (Textmarker-Gelb)
  - Noten: `0x2563EB` (Kugelschreiber-Blau)
  - Betrieb: `0x16A34A` (Platinen-Grün)
  - Sozialleben: `0x9333EA` (Festivalbändchen-Lila)

### 2. Prozedurale Texturen in `BootScene` erzeugen
Generiere in `BootScene` per `make.graphics().generateTexture()` echte Oberflächentexturen, damit nichts "glatt" aussieht:
1. **`paperGrain` (300x340):** Leichtes Papierkorn aus hunderten winzigen, halbtransparenten Punkten (`alpha: 0.03` bis `0.06` in Braun und Weiß) + zwei dünne horizontale Karteikarten-Linien. Wird als Overlay auf jede Spielkarte gelegt.
2. **`deskMat` (800x600):** Schreibtischunterlage mit feinem 25px-Karoraster, leichten Kaffeefleck-Ringen (dünne Kreise mit `alpha: 0.04`) und einer subtilen Vignette an den Rändern.
3. **`halftoneDot` (8x8):** Kleines Rastermuster für Schatten und Stempel-Effekte.

### 3. Charakter-Porträts statt Standard-Emojis
Ersetze das große `personEmoji` auf der Karte durch eine Funktion `drawCharacterPortrait(scene, personName)`, die ein **stilisierte Vektor-Porträt im geometrischen Indie-Stil** (wie bei *Reigns* oder *Guacamelee*) aus Phaser-Shapes zeichnet – mit dicker `3px`-Tusche-Outline (`inkBlack`):
- **Prof. Dr. Lambda / Prof. Dr. Byte:** Eckige Brille, grauer Haarkranz oder Dutt, Rollkragenpullover, Kreide/Formel-Symbol im Hintergrund.
- **Kevin / Lea (Kommilitonen):** Hoodie, Kopfhörer um den Hals, Augenringe (kleine Halbkreise unter den Augen), Energy-Drink-Dose daneben.
- **Gerda (Mensa):** Haarnetz/Kochmütze, Schürze, Suppenkelle.
- **Studiengangsleitung:** Blazer, Klemmbrett, strenge Augenbrauen.
- **Herr Schmitt / Frau Klein (Betrieb):** Hemd/Blazer, Lanyard mit Firmenausweis, Kaffeetasse.
- **Jens (Kollege):** Vollbart, Flanellhemd, leicht zerzauste Haare.
- **Tim (Praktikant):** Große runde Augen, Basecap oder Wuschelhaare, leicht schiefes Lächeln.
- **Ralf (IT-Support):** Headset, Zopf oder Bart, schwarzes T-Shirt mit kleinem `>_`-Prompt.
- **Ben (Mitbewohner) / Mia / Eltern / Vermieter:** Jeweils eigene Silhouette (z. B. Lesebrille bei Mama/Papa, Schiebermütze bei Vermieter Gruber, Beanie bei Mitbewohner Ben).
*(Hinweis: Behalte `personEmoji` nur als winziges 16px-Icon neben dem Namen oder als Fallback).*

### 4. Haptische Karten-Details & "Reigns"-Stempel
- **Kartenstapel-Illusion:** Zeichne unter der aktiven Karte 2 leicht verdrehte (`-2°` und `+1.5°`) leere Rückseiten-Karten, damit ein echter Stapel auf dem Tisch liegt.
- **Dicke Tusche-Konturen:** Jede Karte, jeder Balken und jeder Button bekommt eine `2.5px` bis `3px` dunkle Outline (`inkBlack`) und einen harten, nicht-weichgezeichneten Versatzschatten (`+6px, +6px`, `alpha: 1`).
- **Stempel-Optik beim Wischen:** Statt eines weichen roten Banners oben auf der Karte erscheint beim Ziehen ein **leicht schräg gestellter Stempel-Rahmen** (`-8°` links, `+8°` rechts) mit doppelter Umrandung, rauer Schrift und der jeweiligen Antwort.
- **Mikro-Unperfektion:** Die Fortschritts-Segmente oben und die Balken-Marker sind nicht pixelperfekt symmetrisch, sondern haben handgezeichnet wirkende Rahmen.

### 5. Typografie-Hierarchie
Nutze statt einer einzigen generischen Sans-Serif-Schrift zwei unterschiedliche System-Stacks für Kontrast:
- **Überschriften, Karten-Namen, Stempel & Zähler:** `'Courier New', Courier, monospace` (fett) – erzeugt Schreibmaschinen-/Code-/Akten-Ästhetik.
- **Fließtext (Situationen & Erklärungen):** `'Georgia', 'Times New Roman', serif` oder cleanes Sans-Serif für gute Lesbarkeit.
