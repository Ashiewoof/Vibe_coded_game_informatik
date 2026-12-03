/* =====================================================================
 *  KONFIGURATION & KONSTANTEN
 * ===================================================================== */

const GAME_WIDTH = 800;
const GAME_HEIGHT = 600;

const GAME_RULES = {
    startValue: 50,                     // Startwert jedes Balkens
    minimumValue: 0,                    // Balken auf 0  -> Game Over
    maximumValue: 100,                  // Balken auf 100 -> Game Over
    criticalLowThreshold: 15,           // unter diesem Wert wird der Balken rot
    criticalHighThreshold: 85,          // über diesem Wert wird der Balken rot
    cardsPerPhase: 10,                  // Karten pro Theorie- bzw. Praxisphase
    totalSemesters: 6,                  // so viele Semester bis zum Bachelor
    difficultyIncreasePerSemester: 0.10,// +10 % Effektstärke pro Semester
    specialCardChance: 0.06,            // Chance pro Zug auf eine Sonderkarte
    followUpMinDelay: 2,                // Folgekarte frühestens nach X Karten
    followUpMaxDelay: 5,                // Folgekarte spätestens nach X Karten (falls Phase passt)
    bigChangeThreshold: 15              // ab dieser Änderung wackelt der Bildschirm
};

const SWIPE_SETTINGS = {
    previewDistance: 25,                // ab hier wird die Antwort eingeblendet
    commitDistance: 110,                // ab hier zählt das Loslassen als Entscheidung
    keyboardPreviewOffset: 95,          // so weit kippt die Karte bei Pfeiltasten-Vorschau
    maximumTiltDegrees: 14              // maximale Neigung der Karte beim Ziehen
};

const COLORS = {
    dhbwRed: 0xE2001A,
    dhbwRedHex: "#E2001A",
    dhbwRedLight: 0xFF3347,
    background: 0x2B2B30,
    backgroundHex: "#2B2B30",
    panel: 0x37373D,
    barTrack: 0x1E1E22,
    card: 0xFFFFFF,
    cardSeparator: 0xE4E4E8,
    textDarkHex: "#222226",
    textLightHex: "#F2F2F5",
    textMutedHex: "#A6A6B2",
    successHex: "#7CDB8A",
    specialGold: 0xFFB300,
    specialGoldHex: "#E09B00"
};

const FONT_FAMILY = '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji"';

/** Die vier Lebensbereiche: Schlüssel (wie in den Karten-Effekten), Anzeige und Farbe */
const BAR_DEFINITIONS = [
    { key: "energie",     label: "Energie",     icon: "⚡", color: 0xF5C542 },
    { key: "noten",       label: "Noten",       icon: "📚", color: 0x4A90E2 },
    { key: "betrieb",     label: "Betrieb",     icon: "💼", color: 0x2ECC71 },
    { key: "sozialleben", label: "Sozialleben", icon: "🎉", color: 0xB86BFF }
];

/** Bildschirm-Layout der Spielszene */
const LAYOUT = {
    barColumnCenterXs: [115, 305, 495, 685],
    effectIndicatorY: 12,
    barIconY: 38,
    barTrackY: 60,
    barTrackWidth: 150,
    barTrackHeight: 14,
    barLabelY: 88,
    statusTextY: 128,
    progressY: 152,
    cardCenterX: 400,
    cardCenterY: 385,
    cardWidth: 300,
    cardHeight: 340,
    cardCornerRadius: 18,
    hintTextY: 583
};

/** Dauer der Balken-Animation nach einer Entscheidung (ms) */
const BAR_TWEEN_DURATION = 550;

/** Endtexte pro Balken und Richtung ("low" = 0, "high" = 100) */
const GAME_OVER_ENDINGS = {
    energie: {
        low: {
            emoji: "🪫",
            title: "Burnout",
            text: "Drei Deadlines, zwei Klausuren und ein Praxisbericht – dein Akku steht bei 0 %. Du schläfst 14 Stunden am Stück und wachst erst wieder auf, als das Semester ohne dich weitergezogen ist."
        },
        high: {
            emoji: "😴",
            title: "Tiefenentspannt",
            text: "Du bist so entspannt, dass du die Abgabe deiner Projektarbeit schlicht verpennt hast. Der Wecker hat geklingelt. Du hast ihn meditativ ignoriert. Namaste, Drittversuch."
        }
    },
    noten: {
        low: {
            emoji: "📉",
            title: "Exmatrikuliert",
            text: "Drittversuch vergeigt. Das Prüfungsamt schickt dir einen Brief mit den schönen Worten „endgültig nicht bestanden“. Immerhin: Der Brief ist tadellos formatiert."
        },
        high: {
            emoji: "🧪",
            title: "Ewiger Doktorand",
            text: "Deine Noten sind so gut, dass der Prof dich nicht mehr gehen lässt. Du wirst ewiger Doktorand am Lehrstuhl, schreibst Paper um Paper und siehst nie wieder Tageslicht. Oder ein Gehalt."
        }
    },
    betrieb: {
        low: {
            emoji: "📄",
            title: "Vertrag gekündigt",
            text: "Dein Praxispartner hat genug. Nach dem dritten „Mach ich morgen“ liegt die Kündigung deines Studienvertrags auf dem Tisch. Ohne Praxispartner kein duales Studium."
        },
        high: {
            emoji: "🏭",
            title: "Unersetzbar",
            text: "Du bist im Projekt so „unersetzbar“, dass dein Betrieb dich nicht mehr zur Theoriephase lässt. Das Studium wird „direkt nach dem Go-Live“ fortgesetzt. Es gibt keinen Go-Live."
        }
    },
    sozialleben: {
        low: {
            emoji: "🤖",
            title: "Einsiedler-Modus",
            text: "Du redest nur noch mit dem Compiler. Er antwortet ausschließlich mit Fehlermeldungen, aber immerhin antwortet er. Deine Freunde haben eine Vermisstenanzeige aufgegeben."
        },
        high: {
            emoji: "🪩",
            title: "Dauerparty",
            text: "Jeden Abend Party, jedes Wochenende Festival. Du kennst jede DJane der Stadt, aber nicht mehr den Weg zur DHBW. Das Studium hat dich offiziell als „verschollen“ gemeldet."
        }
    }
};

/** Kurze Stimmungstexte für die Phasenwechsel */
const PHASE_FLAVOR_TEXTS = {
    theorie: [
        "Vorlesungen, Mensa, Klausurenphase – willkommen zurück an der DHBW!",
        "Zeit, die Lerngruppe zu reaktivieren. Und die Kaffeemaschine.",
        "Die Profs haben neue Folien. Es sind nur 400 Stück.",
        "Dein Rucksack riecht noch nach dem letzten Mensa-Eintopf."
    ],
    praxis: [
        "Zurück im Betrieb: Tickets, Meetings und der Praxisbericht warten.",
        "Dein Laptop hat in der Zwischenzeit 47 Updates gesammelt.",
        "Das Team hat dich vermisst. Und den Build kaputt gemacht.",
        "Neues Sprint-Board, alte Bugs. Willkommen zurück!"
    ]
};

const HIGHSCORE_STORAGE_KEY = "dualSurvival.highscoreSemesters";


/* =====================================================================
 *  HILFSFUNKTIONEN
 * ===================================================================== */

/** Liest den Highscore (Anzahl überstandener Semester) aus dem localStorage */
function loadHighscore() {
    try {
        const storedValue = parseInt(window.localStorage.getItem(HIGHSCORE_STORAGE_KEY), 10);
        return Number.isNaN(storedValue) ? 0 : storedValue;
    } catch (storageError) {
        return 0; // z. B. wenn localStorage blockiert ist
    }
}

/** Speichert den Score, falls er besser ist. Gibt true zurück, wenn es ein neuer Highscore ist. */
function saveHighscoreIfBetter(survivedSemesters) {
    const previousHighscore = loadHighscore();
    if (survivedSemesters > previousHighscore) {
        try {
            window.localStorage.setItem(HIGHSCORE_STORAGE_KEY, String(survivedSemesters));
        } catch (storageError) {
            /* Speichern nicht möglich – Spiel läuft trotzdem weiter */
        }
        return true;
    }
    return false;
}

/** Prüft, ob ein Balkenwert im kritischen (roten) Bereich liegt */
function isBarValueCritical(barValue) {
    return barValue < GAME_RULES.criticalLowThreshold || barValue > GAME_RULES.criticalHighThreshold;
}

/** Lesbarer Name einer Phase */
function getPhaseDisplayName(phase) {
    return phase === "theorie" ? "Theoriephase" : "Praxisphase";
}

/** Emoji einer Phase */
function getPhaseIcon(phase) {
    return phase === "theorie" ? "📚" : "💼";
}

/** Text-Stil-Fabrik, damit alle Texte dieselbe Schrift verwenden */
function createTextStyle(fontSizeInPixels, textColor, extraStyleOptions = {}) {
    return Object.assign({
        fontFamily: FONT_FAMILY,
        fontSize: `${fontSizeInPixels}px`,
        color: textColor
    }, extraStyleOptions);
}

/** Verkleinert einen Text schrittweise, bis er in die vorgegebene Höhe passt */
function shrinkTextToFitHeight(textObject, maximumHeight, startFontSize, minimumFontSize) {
    let currentFontSize = startFontSize;
    textObject.setFontSize(currentFontSize);
    while (textObject.height > maximumHeight && currentFontSize > minimumFontSize) {
        currentFontSize -= 1;
        textObject.setFontSize(currentFontSize);
    }
}

/**
 * Erstellt einen klickbaren Button (abgerundetes Rechteck + Text) mit Hover-Effekt.
 * Gibt den Container zurück.
 */
function createRoundedButton(scene, centerX, centerY, labelText, onClick, buttonOptions = {}) {
    const buttonWidth = buttonOptions.width || 280;
    const buttonHeight = buttonOptions.height || 58;
    const normalColor = buttonOptions.fillColor || COLORS.dhbwRed;
    const hoverColor = buttonOptions.hoverColor || COLORS.dhbwRedLight;

    const buttonContainer = scene.add.container(centerX, centerY);
    const buttonBackground = scene.add.graphics();

    const drawButtonBackground = (fillColor) => {
        buttonBackground.clear();
        // Schatten
        buttonBackground.fillStyle(0x000000, 0.3);
        buttonBackground.fillRoundedRect(-buttonWidth / 2 + 3, -buttonHeight / 2 + 5, buttonWidth, buttonHeight, 14);
        // Fläche
        buttonBackground.fillStyle(fillColor, 1);
        buttonBackground.fillRoundedRect(-buttonWidth / 2, -buttonHeight / 2, buttonWidth, buttonHeight, 14);
    };
    drawButtonBackground(normalColor);

    const buttonLabel = scene.add.text(0, 0, labelText, createTextStyle(22, "#FFFFFF", { fontStyle: "bold" }))
        .setOrigin(0.5);

    buttonContainer.add([buttonBackground, buttonLabel]);
    buttonContainer.setSize(buttonWidth, buttonHeight);
    buttonContainer.setInteractive({ useHandCursor: true });

    buttonContainer.on("pointerover", () => {
        drawButtonBackground(hoverColor);
        scene.tweens.add({ targets: buttonContainer, scale: 1.05, duration: 120 });
    });
    buttonContainer.on("pointerout", () => {
        drawButtonBackground(normalColor);
        scene.tweens.add({ targets: buttonContainer, scale: 1, duration: 120 });
    });
    buttonContainer.on("pointerup", () => {
        soundEffects.playClick();
        onClick();
    });

    return buttonContainer;
}

/** Roter DHBW-Akzentstreifen am oberen Bildschirmrand */
function addTopAccentStripe(scene) {
    scene.add.rectangle(0, 0, GAME_WIDTH, 6, COLORS.dhbwRed).setOrigin(0, 0);
}


/* =====================================================================
 *  SOUND-EFFEKTE & HINTERGRUNDMUSIK
 * ===================================================================== */

class SoundEffects {
    constructor() {
        this.audioContext = null;
        this.isMuted = false;
        this.bgMusic = null;
    }

    /** Registriert das Phaser-Musikobjekt für die Hintergrundmusik */
    setBackgroundMusic(phaserSound) {
        this.bgMusic = phaserSound;
        this.bgMusic.setMute(this.isMuted);
    }

    /** Erzeugt den AudioContext beim ersten Gebrauch (nach einer Nutzerinteraktion) */
    getAudioContext() {
        if (this.isMuted) {
            return null;
        }
        if (!this.audioContext) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) {
                return null;
            }
            this.audioContext = new AudioContextClass();
        }
        if (this.audioContext.state === "suspended") {
            this.audioContext.resume();
        }
        return this.audioContext;
    }

    /** Spielt einen einzelnen Ton mit optionalem Frequenz-Glide */
    playTone({ frequency, endFrequency = frequency, durationInSeconds = 0.15, waveType = "sine", volume = 0.2, delayInSeconds = 0 }) {
        const audioContext = this.getAudioContext();
        if (!audioContext) {
            return;
        }
        const startTime = audioContext.currentTime + delayInSeconds;
        const oscillator = audioContext.createOscillator();
        const volumeEnvelope = audioContext.createGain();

        oscillator.type = waveType;
        oscillator.frequency.setValueAtTime(frequency, startTime);
        oscillator.frequency.exponentialRampToValueAtTime(Math.max(endFrequency, 1), startTime + durationInSeconds);

        volumeEnvelope.gain.setValueAtTime(0.0001, startTime);
        volumeEnvelope.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
        volumeEnvelope.gain.exponentialRampToValueAtTime(0.0001, startTime + durationInSeconds);

        oscillator.connect(volumeEnvelope).connect(audioContext.destination);
        oscillator.start(startTime);
        oscillator.stop(startTime + durationInSeconds + 0.05);
    }

    /** Gefiltertes Rauschen mit Frequenz-Sweep – klingt wie ein "Wusch" */
    playNoiseSweep({ durationInSeconds = 0.25, startFrequency = 500, endFrequency = 3500, volume = 0.3 }) {
        const audioContext = this.getAudioContext();
        if (!audioContext) {
            return;
        }
        const startTime = audioContext.currentTime;
        const sampleCount = Math.floor(audioContext.sampleRate * durationInSeconds);
        const noiseBuffer = audioContext.createBuffer(1, sampleCount, audioContext.sampleRate);
        const noiseSamples = noiseBuffer.getChannelData(0);
        for (let sampleIndex = 0; sampleIndex < sampleCount; sampleIndex++) {
            noiseSamples[sampleIndex] = Math.random() * 2 - 1;
        }

        const noiseSource = audioContext.createBufferSource();
        noiseSource.buffer = noiseBuffer;

        const bandpassFilter = audioContext.createBiquadFilter();
        bandpassFilter.type = "bandpass";
        bandpassFilter.Q.value = 1.4;
        bandpassFilter.frequency.setValueAtTime(startFrequency, startTime);
        bandpassFilter.frequency.exponentialRampToValueAtTime(endFrequency, startTime + durationInSeconds);

        const volumeEnvelope = audioContext.createGain();
        volumeEnvelope.gain.setValueAtTime(0.0001, startTime);
        volumeEnvelope.gain.exponentialRampToValueAtTime(volume, startTime + 0.04);
        volumeEnvelope.gain.exponentialRampToValueAtTime(0.0001, startTime + durationInSeconds);

        noiseSource.connect(bandpassFilter).connect(volumeEnvelope).connect(audioContext.destination);
        noiseSource.start(startTime);
        noiseSource.stop(startTime + durationInSeconds);
    }

    playSwipe() {
        this.playNoiseSweep({ durationInSeconds: 0.28, startFrequency: 400, endFrequency: 4000, volume: 0.35 });
    }

    playCardAppear() {
        this.playTone({ frequency: 520, endFrequency: 760, durationInSeconds: 0.09, waveType: "triangle", volume: 0.07 });
    }

    playCriticalWarning() {
        this.playTone({ frequency: 880, durationInSeconds: 0.12, waveType: "square", volume: 0.08 });
        this.playTone({ frequency: 880, durationInSeconds: 0.12, waveType: "square", volume: 0.08, delayInSeconds: 0.18 });
    }

    playGameOver() {
        this.playTone({ frequency: 440, endFrequency: 110, durationInSeconds: 0.9, waveType: "sawtooth", volume: 0.12 });
        this.playTone({ frequency: 220, endFrequency: 55, durationInSeconds: 1.1, waveType: "triangle", volume: 0.18, delayInSeconds: 0.5 });
    }

    playWin() {
        const fanfareFrequencies = [523.25, 659.25, 783.99, 1046.5];
        fanfareFrequencies.forEach((noteFrequency, noteIndex) => {
            this.playTone({ frequency: noteFrequency, durationInSeconds: 0.22, waveType: "triangle", volume: 0.16, delayInSeconds: noteIndex * 0.13 });
        });
        // Schlussakkord
        [523.25, 659.25, 783.99].forEach((chordFrequency) => {
            this.playTone({ frequency: chordFrequency, durationInSeconds: 0.9, waveType: "sine", volume: 0.1, delayInSeconds: 0.6 });
        });
    }

    playPhaseChange() {
        this.playTone({ frequency: 660, durationInSeconds: 0.18, waveType: "sine", volume: 0.14 });
        this.playTone({ frequency: 990, durationInSeconds: 0.3, waveType: "sine", volume: 0.12, delayInSeconds: 0.14 });
    }

    playClick() {
        this.playTone({ frequency: 900, endFrequency: 700, durationInSeconds: 0.06, waveType: "square", volume: 0.05 });
    }

    /** Schaltet den Ton (Effekte + Hintergrundmusik) an/aus und gibt den neuen Zustand zurück */
    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.bgMusic) {
            this.bgMusic.setMute(this.isMuted);
        }
        return this.isMuted;
    }
}

/** Globale Sound-Instanz, die alle Szenen gemeinsam nutzen */
const soundEffects = new SoundEffects();

// Taste M schaltet den Ton in jeder Szene an/aus
window.addEventListener("keydown", (keyboardEvent) => {
    if (keyboardEvent.key === "m" || keyboardEvent.key === "M") {
        soundEffects.toggleMute();
    }
});


/* =====================================================================
 *  BOOT SCENE – lädt Audio & erzeugt Texturen für Partikel
 * ===================================================================== */

class BootScene extends Phaser.Scene {
    constructor() {
        super("BootScene");
    }

    preload() {
        this.load.audio("bgm", "bgm.mp3");
    }

    create() {
        // Hintergrundmusik registrieren und nach Browser-Interaktion sicher starten
        if (!this.sound.get("bgm")) {
            const music = this.sound.add("bgm", {
                loop: true,
                volume: 0.35
            });
            soundEffects.setBackgroundMusic(music);

            if (this.sound.locked) {
                this.sound.once(Phaser.Sound.Events.UNLOCKED, () => {
                    music.play();
                });
            } else {
                music.play();
            }
        }

        const textureGraphics = this.make.graphics({ x: 0, y: 0 }, false);

        // Runder Partikel (Phasenwechsel, Explosionen)
        textureGraphics.fillStyle(0xFFFFFF, 1);
        textureGraphics.fillCircle(8, 8, 8);
        textureGraphics.generateTexture("particleDot", 16, 16);
        textureGraphics.clear();

        // Rechteckiges Konfetti (Sieg-Bildschirm)
        textureGraphics.fillStyle(0xFFFFFF, 1);
        textureGraphics.fillRect(0, 0, 10, 16);
        textureGraphics.generateTexture("confettiPiece", 10, 16);
        textureGraphics.destroy();

        this.scene.start("MenuScene");
    }
}


/* =====================================================================
 *  MENU SCENE – Titel, kurze Erklärung, Highscore, Start
 * ===================================================================== */

class MenuScene extends Phaser.Scene {
    constructor() {
        super("MenuScene");
    }

    create() {
        this.isStartingGame = false;
        this.cameras.main.fadeIn(350, 20, 20, 22);
        addTopAccentStripe(this);
        this.createFloatingBackgroundEmojis();

        // Titel
        const titleText = this.add.text(GAME_WIDTH / 2, 92, "DUAL SURVIVAL", createTextStyle(64, COLORS.textLightHex, {
            fontStyle: "bold"
        })).setOrigin(0.5);
        this.add.rectangle(GAME_WIDTH / 2, 136, 220, 6, COLORS.dhbwRed);
        this.tweens.add({
            targets: titleText,
            scale: 1.03,
            duration: 1400,
            yoyo: true,
            repeat: -1,
            ease: "Sine.easeInOut"
        });

        this.add.text(GAME_WIDTH / 2, 170, "Überlebe 6 Semester duales Informatikstudium an der DHBW", createTextStyle(20, COLORS.textMutedHex))
            .setOrigin(0.5);

        // Erklärungs-Panel
        const panelGraphics = this.add.graphics();
        panelGraphics.fillStyle(COLORS.panel, 1);
        panelGraphics.fillRoundedRect(110, 205, 580, 220, 18);

        const explanationLines = [
            "👆  Ziehe die Karte nach links oder rechts",
            "⌨️  Oder: ← / → zum Ansehen, nochmal zum Entscheiden",
            "⚖️  Halte ⚡ Energie, 📚 Noten, 💼 Betrieb und 🎉 Sozialleben im Gleichgewicht",
            "💀  Ein Balken auf 0 oder 100? Dann ist Schluss!",
            "🔁  10 Karten Theorie + 10 Karten Praxis = 1 Semester",
            "🎓  Überstehe 6 Semester und hol dir den Bachelor!"
        ];
        explanationLines.forEach((lineText, lineIndex) => {
            this.add.text(140, 228 + lineIndex * 32, lineText, createTextStyle(17, COLORS.textLightHex));
        });

        // Highscore
        const highscoreInSemesters = loadHighscore();
        this.add.text(GAME_WIDTH / 2, 452, `🏆 Highscore: ${highscoreInSemesters} Semester überstanden`, createTextStyle(18, COLORS.textLightHex))
            .setOrigin(0.5);

        // Start-Button
        createRoundedButton(this, GAME_WIDTH / 2, 510, "Studium beginnen", () => this.startGame());

        this.add.text(GAME_WIDTH / 2, 568, "Leertaste/Enter zum Starten  ·  M = Ton an/aus", createTextStyle(14, COLORS.textMutedHex))
            .setOrigin(0.5);

        this.input.keyboard.once("keydown-SPACE", () => this.startGame());
        this.input.keyboard.once("keydown-ENTER", () => this.startGame());
    }

    /** Dekorative Emojis, die langsam im Hintergrund schweben */
    createFloatingBackgroundEmojis() {
        const decorativeEmojis = ["📚", "⚡", "💼", "🎉", "☕", "💻", "🎓", "🐛", "📝", "🍝"];
        decorativeEmojis.forEach((emoji, emojiIndex) => {
            const startX = 60 + (emojiIndex * 79) % (GAME_WIDTH - 80);
            const startY = Phaser.Math.Between(60, GAME_HEIGHT - 40);
            const emojiText = this.add.text(startX, startY, emoji, createTextStyle(Phaser.Math.Between(30, 46), "#FFFFFF"))
                .setOrigin(0.5)
                .setAlpha(0.1)
                .setAngle(Phaser.Math.Between(-20, 20));
            this.tweens.add({
                targets: emojiText,
                y: startY - Phaser.Math.Between(20, 45),
                angle: emojiText.angle + Phaser.Math.Between(-15, 15),
                duration: Phaser.Math.Between(2600, 4200),
                yoyo: true,
                repeat: -1,
                ease: "Sine.easeInOut"
            });
        });
    }

    startGame() {
        if (this.isStartingGame) {
            return;
        }
        this.isStartingGame = true;
        soundEffects.playClick();
        this.cameras.main.fadeOut(250, 20, 20, 22);
        this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start("GameScene"));
    }
}


/* =====================================================================
 *  GAME SCENE – das eigentliche Spiel
 * ===================================================================== */

class GameScene extends Phaser.Scene {
    constructor() {
        super("GameScene");
    }

    /** Setzt den kompletten Spielzustand zurück (wird bei jedem Start aufgerufen) */
    init() {
        // Logische Balkenwerte (sofort aktualisiert) und angezeigte Werte (animiert)
        this.barValues = {};
        this.displayedBarValues = {};
        BAR_DEFINITIONS.forEach((barDefinition) => {
            this.barValues[barDefinition.key] = GAME_RULES.startValue;
            this.displayedBarValues[barDefinition.key] = GAME_RULES.startValue;
        });

        this.currentSemester = 1;
        this.currentPhase = "theorie";
        this.cardsPlayedInCurrentPhase = 0;
        this.completedSemesters = 0;
        this.totalDecisionsMade = 0;

        // Kartenstapel je Phase (werden bei Bedarf neu gemischt)
        this.drawPilesByPhase = { theorie: [], praxis: [] };
        this.pendingFollowUps = [];             // { cardData, cardsUntilDue }
        this.alreadyTriggeredFollowUpIds = new Set();
        this.alreadyUsedSpecialCardIds = new Set();
        this.lastShownCardData = null;

        this.activeCard = null;                 // aktuell sichtbare Karte (siehe spawnNextCard)
        this.isInputLocked = true;              // während Animationen/Übergängen keine Eingabe
        this.cardOffsetTween = null;            // Tween für Tastatur-Vorschau / Zurückschnappen
    }

    create() {
        this.cameras.main.fadeIn(300, 20, 20, 22);
        addTopAccentStripe(this);

        this.createBarsUserInterface();
        this.createStatusUserInterface();
        this.createHintText();
        this.registerDragInput();
        this.registerKeyboardInput();

        this.updateStatusUserInterface();

        // Start mit Einblendung "Semester 1 – Theoriephase"
        this.time.delayedCall(350, () => this.showPhaseTransition(null));
    }

    /* ---------------------------------------------------------------
     *  UI-AUFBAU
     * ------------------------------------------------------------- */

    /** Erstellt die vier Balken inklusive Icons, Labels und Effekt-Punkten */
    createBarsUserInterface() {
        // Hintergrund-Panel der Kopfzeile
        const headerPanel = this.add.graphics();
        headerPanel.fillStyle(COLORS.panel, 1);
        headerPanel.fillRoundedRect(16, 2, GAME_WIDTH - 32, 102, { tl: 0, tr: 0, bl: 16, br: 16 });

        this.barUserInterfaceElements = BAR_DEFINITIONS.map((barDefinition, barIndex) => {
            const columnCenterX = LAYOUT.barColumnCenterXs[barIndex];

            // Punkt, der beim Ziehen anzeigt, DASS sich dieser Balken ändert
            const effectIndicatorDot = this.add.graphics({ x: columnCenterX, y: LAYOUT.effectIndicatorY });
            effectIndicatorDot.fillStyle(0xFFFFFF, 1);
            effectIndicatorDot.fillCircle(0, 0, 6);
            effectIndicatorDot.setScale(0);

            const iconText = this.add.text(columnCenterX, LAYOUT.barIconY, barDefinition.icon, createTextStyle(26, "#FFFFFF"))
                .setOrigin(0.5);

            const barGraphics = this.add.graphics();

            const labelText = this.add.text(columnCenterX, LAYOUT.barLabelY, barDefinition.label, createTextStyle(13, COLORS.textMutedHex))
                .setOrigin(0.5);

            return { barDefinition, columnCenterX, effectIndicatorDot, iconText, barGraphics, labelText, wasCritical: false };
        });

        this.redrawAllBars(0);
    }

    /** Statuszeile (Semester/Phase/Karte) und Fortschrittsanzeige */
    createStatusUserInterface() {
        this.statusText = this.add.text(GAME_WIDTH / 2, LAYOUT.statusTextY, "", createTextStyle(17, COLORS.textLightHex, { fontStyle: "bold" }))
            .setOrigin(0.5);
        this.progressGraphics = this.add.graphics();
    }

    createHintText() {
        this.add.text(GAME_WIDTH / 2, LAYOUT.hintTextY, "◀ Karte ziehen ▶   ·   Pfeiltasten: 1× ansehen, 2× entscheiden   ·   ↓ zurück", createTextStyle(13, COLORS.textMutedHex))
            .setOrigin(0.5);
    }

    /** Aktualisiert Semester-/Phasen-Anzeige und die 12 Fortschritts-Segmente */
    updateStatusUserInterface() {
        const cardNumberInPhase = Math.min(this.cardsPlayedInCurrentPhase + 1, GAME_RULES.cardsPerPhase);
        this.statusText.setText(
            `Semester ${this.currentSemester}/${GAME_RULES.totalSemesters}   ·   ${getPhaseIcon(this.currentPhase)} ${getPhaseDisplayName(this.currentPhase)}   ·   Karte ${cardNumberInPhase}/${GAME_RULES.cardsPerPhase}`
        );

        // Fortschritt: pro Semester zwei Segmente (Theorie + Praxis)
        const totalSegments = GAME_RULES.totalSemesters * 2;
        const segmentWidth = 26;
        const segmentGap = 4;
        const semesterGap = 10;
        const totalWidth = totalSegments * segmentWidth + (totalSegments - 1) * segmentGap + (GAME_RULES.totalSemesters - 1) * (semesterGap - segmentGap);
        let segmentX = GAME_WIDTH / 2 - totalWidth / 2;

        const currentSegmentIndex = (this.currentSemester - 1) * 2 + (this.currentPhase === "theorie" ? 0 : 1);

        this.progressGraphics.clear();
        for (let segmentIndex = 0; segmentIndex < totalSegments; segmentIndex++) {
            if (segmentIndex < currentSegmentIndex) {
                // abgeschlossene Phase
                this.progressGraphics.fillStyle(COLORS.dhbwRed, 1);
                this.progressGraphics.fillRoundedRect(segmentX, LAYOUT.progressY - 4, segmentWidth, 8, 4);
            } else if (segmentIndex === currentSegmentIndex) {
                // aktuelle Phase: anteilig gefüllt
                this.progressGraphics.fillStyle(COLORS.barTrack, 1);
                this.progressGraphics.fillRoundedRect(segmentX, LAYOUT.progressY - 4, segmentWidth, 8, 4);
                const filledWidth = segmentWidth * (this.cardsPlayedInCurrentPhase / GAME_RULES.cardsPerPhase);
                if (filledWidth >= 2) {
                    this.progressGraphics.fillStyle(COLORS.dhbwRedLight, 1);
                    this.progressGraphics.fillRoundedRect(segmentX, LAYOUT.progressY - 4, filledWidth, 8, Math.min(4, filledWidth / 2));
                }
                this.progressGraphics.lineStyle(1, 0xFFFFFF, 0.8);
                this.progressGraphics.strokeRoundedRect(segmentX, LAYOUT.progressY - 4, segmentWidth, 8, 4);
            } else {
                // zukünftige Phase
                this.progressGraphics.fillStyle(COLORS.barTrack, 1);
                this.progressGraphics.fillRoundedRect(segmentX, LAYOUT.progressY - 4, segmentWidth, 8, 4);
            }
            const isLastSegmentOfSemester = segmentIndex % 2 === 1;
            segmentX += segmentWidth + (isLastSegmentOfSemester ? semesterGap : segmentGap);
        }
    }

    /** Zeichnet alle Balken neu; kritische Balken pulsieren rot */
    redrawAllBars(currentTimeInMs) {
        this.barUserInterfaceElements.forEach((barElements) => {
            const displayedValue = this.displayedBarValues[barElements.barDefinition.key];
            const isCritical = isBarValueCritical(displayedValue);
            const pulseAlpha = isCritical ? 0.6 + 0.4 * Math.sin(currentTimeInMs / 110) : 1;
            this.drawSingleBar(barElements, displayedValue, isCritical, pulseAlpha);
        });
    }

    drawSingleBar(barElements, displayedValue, isCritical, fillAlpha) {
        const barGraphics = barElements.barGraphics;
        const trackLeftX = barElements.columnCenterX - LAYOUT.barTrackWidth / 2;
        const trackTopY = LAYOUT.barTrackY;
        const trackHeight = LAYOUT.barTrackHeight;

        barGraphics.clear();

        // Hintergrund-Schiene
        barGraphics.fillStyle(COLORS.barTrack, 1);
        barGraphics.fillRoundedRect(trackLeftX, trackTopY, LAYOUT.barTrackWidth, trackHeight, trackHeight / 2);

        // Füllung
        const filledWidth = LAYOUT.barTrackWidth * Phaser.Math.Clamp(displayedValue, 0, 100) / 100;
        if (filledWidth > 0.5) {
            const fillColor = isCritical ? COLORS.dhbwRed : barElements.barDefinition.color;
            const cornerRadius = Math.min(trackHeight / 2, filledWidth / 2);
            barGraphics.fillStyle(fillColor, fillAlpha);
            barGraphics.fillRoundedRect(trackLeftX, trackTopY, filledWidth, trackHeight, cornerRadius);
        }

        // Markierungen der Gefahrenzonen (15 und 85)
        barGraphics.fillStyle(0xFFFFFF, 0.35);
        [GAME_RULES.criticalLowThreshold, GAME_RULES.criticalHighThreshold].forEach((thresholdValue) => {
            const markerX = trackLeftX + LAYOUT.barTrackWidth * thresholdValue / 100;
            barGraphics.fillRect(markerX - 1, trackTopY - 3, 2, trackHeight + 6);
        });

        // Label rot färben, wenn kritisch
        if (isCritical !== barElements.wasCritical) {
            barElements.labelText.setColor(isCritical ? COLORS.dhbwRedHex : COLORS.textMutedHex);
            barElements.wasCritical = isCritical;
        }
    }

    update(currentTimeInMs) {
        // Balken jedes Frame neu zeichnen (günstig) – damit Tweens und Puls-Effekt sichtbar sind
        this.redrawAllBars(currentTimeInMs);
    }

    /* ---------------------------------------------------------------
     *  KARTEN ERZEUGEN
     * ------------------------------------------------------------- */

    /** Baut den Container einer Karte (Schatten, Fläche, Emoji, Name, Text, Antwort-Banner) */
    createCardContainer(cardData, cardKind) {
        const cardWidth = LAYOUT.cardWidth;
        const cardHeight = LAYOUT.cardHeight;
        const halfWidth = cardWidth / 2;
        const halfHeight = cardHeight / 2;
        const cornerRadius = LAYOUT.cardCornerRadius;

        const cardContainer = this.add.container(LAYOUT.cardCenterX, LAYOUT.cardCenterY);

        // Schatten + Kartenfläche
        const cardGraphics = this.add.graphics();
        cardGraphics.fillStyle(0x000000, 0.35);
        cardGraphics.fillRoundedRect(-halfWidth + 6, -halfHeight + 10, cardWidth, cardHeight, cornerRadius);
        cardGraphics.fillStyle(COLORS.card, 1);
        cardGraphics.fillRoundedRect(-halfWidth, -halfHeight, cardWidth, cardHeight, cornerRadius);

        // Farbiger Streifen oben (rot = normal, gold = Sonderkarte)
        const stripeColor = cardKind === "special" ? COLORS.specialGold : COLORS.dhbwRed;
        cardGraphics.fillStyle(stripeColor, 1);
        cardGraphics.fillRoundedRect(-halfWidth, -halfHeight, cardWidth, 14, { tl: cornerRadius, tr: cornerRadius, bl: 0, br: 0 });
        if (cardKind === "special") {
            cardGraphics.lineStyle(4, COLORS.specialGold, 1);
            cardGraphics.strokeRoundedRect(-halfWidth, -halfHeight, cardWidth, cardHeight, cornerRadius);
        }

        // Kennzeichnung von Sonder- und Folgekarten
        let cardKindLabelText = "";
        let cardKindLabelColor = COLORS.textMutedHex;
        if (cardKind === "special") {
            cardKindLabelText = "⚠️ SONDERKARTE";
            cardKindLabelColor = COLORS.specialGoldHex;
        } else if (cardKind === "followUp") {
            cardKindLabelText = "↪️ FOLGEKARTE";
            cardKindLabelColor = COLORS.dhbwRedHex;
        }
        const cardKindLabel = this.add.text(0, -halfHeight + 28, cardKindLabelText, createTextStyle(12, cardKindLabelColor, { fontStyle: "bold" }))
            .setOrigin(0.5);

        // Person
        const personEmojiText = this.add.text(0, -102, cardData.personEmoji, createTextStyle(58, "#000000"))
            .setOrigin(0.5);
        const personNameText = this.add.text(0, -50, cardData.personName, createTextStyle(20, COLORS.textDarkHex, { fontStyle: "bold" }))
            .setOrigin(0.5);

        const separatorGraphics = this.add.graphics();
        separatorGraphics.fillStyle(COLORS.cardSeparator, 1);
        separatorGraphics.fillRect(-110, -32, 220, 2);

        // Situationstext
        const situationText = this.add.text(0, -18, cardData.situationText, createTextStyle(17, COLORS.textDarkHex, {
            align: "center",
            wordWrap: { width: cardWidth - 40, useAdvancedWrap: true },
            lineSpacing: 3
        })).setOrigin(0.5, 0);
        shrinkTextToFitHeight(situationText, halfHeight - 18 - 14, 17, 13);

        // Antwort-Banner (wird beim Ziehen eingeblendet)
        const answerBannerContainer = this.add.container(0, -halfHeight + 62);
        const answerBannerBackground = this.add.graphics();
        answerBannerBackground.fillStyle(COLORS.dhbwRed, 0.96);
        answerBannerBackground.fillRoundedRect(-halfWidth + 10, -50, cardWidth - 20, 100, 12);
        const answerBannerText = this.add.text(0, 0, "", createTextStyle(19, "#FFFFFF", {
            fontStyle: "bold",
            align: "center",
            wordWrap: { width: cardWidth - 50, useAdvancedWrap: true }
        })).setOrigin(0.5);
        answerBannerContainer.add([answerBannerBackground, answerBannerText]);
        answerBannerContainer.setAlpha(0);

        cardContainer.add([
            cardGraphics,
            cardKindLabel,
            personEmojiText,
            personNameText,
            separatorGraphics,
            situationText,
            answerBannerContainer
        ]);

        // Interaktiv & ziehbar machen
        cardContainer.setSize(cardWidth, cardHeight);
        cardContainer.setInteractive({ draggable: true, useHandCursor: true });

        return { cardContainer, answerBannerContainer, answerBannerText };
    }

    /** Wählt die nächste Karte: fällige Folgekarte > seltene Sonderkarte > normaler Stapel */
    drawNextCard() {
        const phaseMatches = (cardData) => cardData.phase === this.currentPhase || cardData.phase === "beide";

        // 1) Fällige Folgekarte?
        const dueFollowUpIndex = this.pendingFollowUps.findIndex(
            (pendingFollowUp) => pendingFollowUp.cardsUntilDue <= 0 && phaseMatches(pendingFollowUp.cardData)
        );
        if (dueFollowUpIndex !== -1) {
            const [dueFollowUp] = this.pendingFollowUps.splice(dueFollowUpIndex, 1);
            return { cardData: dueFollowUp.cardData, cardKind: "followUp" };
        }

        // 2) Seltene Sonderkarte?
        if (Math.random() < GAME_RULES.specialCardChance) {
            const availableSpecialCards = SPECIAL_CARDS.filter(
                (specialCard) => !this.alreadyUsedSpecialCardIds.has(specialCard.id) && phaseMatches(specialCard)
            );
            if (availableSpecialCards.length > 0) {
                const chosenSpecialCard = Phaser.Utils.Array.GetRandom(availableSpecialCards);
                this.alreadyUsedSpecialCardIds.add(chosenSpecialCard.id);
                return { cardData: chosenSpecialCard, cardKind: "special" };
            }
        }

        // 3) Normale Karte vom Stapel der aktuellen Phase
        let drawPile = this.drawPilesByPhase[this.currentPhase];
        if (drawPile.length === 0) {
            drawPile = this.buildShuffledDrawPile(this.currentPhase);
            this.drawPilesByPhase[this.currentPhase] = drawPile;
        }
        let nextCardData = drawPile.pop();

        // Dieselbe Karte nicht zweimal direkt hintereinander (z. B. "beide"-Karten nach Phasenwechsel)
        if (nextCardData === this.lastShownCardData && drawPile.length > 0) {
            const alternativeCardData = drawPile.pop();
            drawPile.unshift(nextCardData);
            nextCardData = alternativeCardData;
        }
        return { cardData: nextCardData, cardKind: "standard" };
    }

    /** Alle Karten der Phase (+ "beide") gemischt als neuer Stapel */
    buildShuffledDrawPile(phase) {
        const eligibleCards = STANDARD_CARDS.filter((cardData) => cardData.phase === phase || cardData.phase === "beide");
        return Phaser.Utils.Array.Shuffle([...eligibleCards]);
    }

    /** Erzeugt die nächste Karte und lässt sie einfliegen */
    spawnNextCard() {
        const { cardData, cardKind } = this.drawNextCard();
        this.lastShownCardData = cardData;

        const { cardContainer, answerBannerContainer, answerBannerText } = this.createCardContainer(cardData, cardKind);
        cardContainer.y = LAYOUT.cardCenterY + 50;
        cardContainer.setAlpha(0);
        cardContainer.setScale(0.88);

        this.activeCard = {
            cardData,
            cardKind,
            cardContainer,
            answerBannerContainer,
            answerBannerText,
            previewSide: null,          // aktuell angezeigte Seite ("left" / "right" / null)
            keyboardTargetSide: null    // per Pfeiltaste ausgewählte Seite
        };

        this.tweens.add({
            targets: cardContainer,
            y: LAYOUT.cardCenterY,
            alpha: 1,
            scale: 1,
            duration: 280,
            ease: "Back.easeOut",
            onComplete: () => {
                this.isInputLocked = false;
            }
        });

        if (cardKind === "special") {
            this.cameras.main.flash(250, 255, 179, 0);
        }
        soundEffects.playCardAppear();
        this.updateStatusUserInterface();
    }

    /* ---------------------------------------------------------------
     *  EINGABE: ZIEHEN (Maus / Touch)
     * ------------------------------------------------------------- */

    registerDragInput() {
        this.input.on("dragstart", (pointer, draggedObject) => {
            if (!this.canInteractWithCard(draggedObject)) {
                return;
            }
            this.stopCardOffsetTween();
            this.activeCard.keyboardTargetSide = null;
            // Einflug-Animation abbrechen und Karte in Endzustand bringen
            this.tweens.killTweensOf(draggedObject);
            draggedObject.setAlpha(1).setScale(1);
        });

        this.input.on("drag", (pointer, draggedObject, dragX) => {
            if (!this.canInteractWithCard(draggedObject)) {
                return;
            }
            this.setCardHorizontalOffset(dragX - LAYOUT.cardCenterX);
        });

        this.input.on("dragend", (pointer, draggedObject) => {
            if (!this.canInteractWithCard(draggedObject)) {
                return;
            }
            const horizontalOffset = draggedObject.x - LAYOUT.cardCenterX;
            if (Math.abs(horizontalOffset) >= SWIPE_SETTINGS.commitDistance) {
                this.commitDecision(horizontalOffset < 0 ? "left" : "right");
            } else {
                this.animateCardToOffset(0);
            }
        });
    }

    canInteractWithCard(gameObject) {
        return Boolean(this.activeCard) && gameObject === this.activeCard.cardContainer && !this.isInputLocked;
    }

    /* ---------------------------------------------------------------
     *  EINGABE: TASTATUR
     * ------------------------------------------------------------- */

    registerKeyboardInput() {
        this.input.keyboard.on("keydown-LEFT", () => this.handleArrowKey("left"));
        this.input.keyboard.on("keydown-RIGHT", () => this.handleArrowKey("right"));
        this.input.keyboard.on("keydown-DOWN", () => this.cancelKeyboardPreview());
        this.input.keyboard.on("keydown-ESC", () => this.cancelKeyboardPreview());
        this.input.keyboard.on("keydown-ENTER", () => this.confirmKeyboardPreview());
        this.input.keyboard.on("keydown-SPACE", () => this.confirmKeyboardPreview());
    }

    /** Erster Druck: Vorschau der Seite. Zweiter Druck derselben Seite: Entscheidung. */
    handleArrowKey(side) {
        if (!this.activeCard || this.isInputLocked) {
            return;
        }
        if (this.activeCard.keyboardTargetSide === side) {
            this.commitDecision(side);
            return;
        }
        this.activeCard.keyboardTargetSide = side;
        const targetOffset = (side === "left" ? -1 : 1) * SWIPE_SETTINGS.keyboardPreviewOffset;
        this.animateCardToOffset(targetOffset);
    }

    cancelKeyboardPreview() {
        if (!this.activeCard || this.isInputLocked) {
            return;
        }
        this.activeCard.keyboardTargetSide = null;
        this.animateCardToOffset(0);
    }

    confirmKeyboardPreview() {
        if (!this.activeCard || this.isInputLocked || !this.activeCard.keyboardTargetSide) {
            return;
        }
        this.commitDecision(this.activeCard.keyboardTargetSide);
    }

    /* ---------------------------------------------------------------
     *  KARTEN-BEWEGUNG & VORSCHAU
     * ------------------------------------------------------------- */

    /** Setzt die Karte auf einen horizontalen Versatz (inkl. Neigung und Antwort-Vorschau) */
    setCardHorizontalOffset(horizontalOffset) {
        const cardContainer = this.activeCard.cardContainer;
        cardContainer.x = LAYOUT.cardCenterX + horizontalOffset;
        cardContainer.y = LAYOUT.cardCenterY + Math.min(Math.abs(horizontalOffset) * 0.12, 24);
        cardContainer.angle = Phaser.Math.Clamp(horizontalOffset / 10, -SWIPE_SETTINGS.maximumTiltDegrees, SWIPE_SETTINGS.maximumTiltDegrees);
        this.updateDecisionPreview(horizontalOffset);
    }

    /** Weicher Übergang der Karte zu einem Versatz (Tastatur-Vorschau oder Zurückschnappen) */
    animateCardToOffset(targetOffset) {
        if (!this.activeCard) {
            return;
        }
        this.stopCardOffsetTween();
        this.tweens.killTweensOf(this.activeCard.cardContainer);
        this.activeCard.cardContainer.setAlpha(1).setScale(1);

        const offsetProxy = { horizontalOffset: this.activeCard.cardContainer.x - LAYOUT.cardCenterX };
        this.cardOffsetTween = this.tweens.add({
            targets: offsetProxy,
            horizontalOffset: targetOffset,
            duration: 220,
            ease: targetOffset === 0 ? "Back.easeOut" : "Cubic.easeOut",
            onUpdate: () => {
                if (this.activeCard) {
                    this.setCardHorizontalOffset(offsetProxy.horizontalOffset);
                }
            }
        });
    }

    stopCardOffsetTween() {
        if (this.cardOffsetTween) {
            this.cardOffsetTween.stop();
            this.cardOffsetTween = null;
        }
    }

    /** Blendet Antworttext und Effekt-Punkte passend zur Zieh-Richtung ein */
    updateDecisionPreview(horizontalOffset) {
        const activeCard = this.activeCard;
        let previewSide = null;
        if (horizontalOffset <= -SWIPE_SETTINGS.previewDistance) {
            previewSide = "left";
        } else if (horizontalOffset >= SWIPE_SETTINGS.previewDistance) {
            previewSide = "right";
        }

        const previewStrength = Phaser.Math.Clamp((Math.abs(horizontalOffset) - SWIPE_SETTINGS.previewDistance) / 55, 0, 1);
        activeCard.answerBannerContainer.setAlpha(previewSide ? previewStrength : 0);

        if (previewSide !== activeCard.previewSide) {
            activeCard.previewSide = previewSide;
            if (previewSide) {
                const answerText = previewSide === "left" ? activeCard.cardData.leftAnswerText : activeCard.cardData.rightAnswerText;
                const answerEffects = previewSide === "left" ? activeCard.cardData.leftEffects : activeCard.cardData.rightEffects;
                activeCard.answerBannerText.setText(answerText);
                shrinkTextToFitHeight(activeCard.answerBannerText, 88, 19, 14);
                this.showEffectIndicators(this.getScaledEffects(answerEffects));
            } else {
                this.hideEffectIndicators();
            }
        }
    }

    /** Punkte über den Balken zeigen an, WELCHE Balken sich ändern (groß = starke Änderung) */
    showEffectIndicators(scaledEffects) {
        this.barUserInterfaceElements.forEach((barElements) => {
            const effectValue = scaledEffects[barElements.barDefinition.key];
            let targetScale = 0;
            if (effectValue !== 0) {
                targetScale = Math.abs(effectValue) >= 10 ? 1.25 : 0.7;
            }
            this.tweens.killTweensOf(barElements.effectIndicatorDot);
            this.tweens.add({
                targets: barElements.effectIndicatorDot,
                scale: targetScale,
                duration: 150,
                ease: "Back.easeOut"
            });
        });
    }

    hideEffectIndicators() {
        this.barUserInterfaceElements.forEach((barElements) => {
            this.tweens.killTweensOf(barElements.effectIndicatorDot);
            this.tweens.add({ targets: barElements.effectIndicatorDot, scale: 0, duration: 120 });
        });
    }

    /* ---------------------------------------------------------------
     *  ENTSCHEIDUNG & EFFEKTE
     * ------------------------------------------------------------- */

    /** Effektstärke steigt pro Semester um 10 % */
    getDifficultyMultiplier() {
        return 1 + (this.currentSemester - 1) * GAME_RULES.difficultyIncreasePerSemester;
    }

    /** Skaliert alle Effekte einer Antwort mit dem Schwierigkeitsfaktor */
    getScaledEffects(rawEffects) {
        const difficultyMultiplier = this.getDifficultyMultiplier();
        const scaledEffects = {};
        BAR_DEFINITIONS.forEach((barDefinition) => {
            const rawValue = rawEffects[barDefinition.key] || 0;
            scaledEffects[barDefinition.key] = Math.round(rawValue * difficultyMultiplier);
        });
        return scaledEffects;
    }

    /** Wird ausgeführt, sobald der Spieler sich für eine Seite entschieden hat */
    commitDecision(side) {
        if (!this.activeCard || this.isInputLocked) {
            return;
        }
        this.isInputLocked = true;
        this.stopCardOffsetTween();

        const { cardData, cardContainer } = this.activeCard;
        this.activeCard = null;
        cardContainer.disableInteractive();
        this.tweens.killTweensOf(cardContainer);
        this.hideEffectIndicators();
        soundEffects.playSwipe();

        // Karte wegfliegen lassen
        const flyDirection = side === "left" ? -1 : 1;
        this.tweens.add({
            targets: cardContainer,
            x: LAYOUT.cardCenterX + flyDirection * 650,
            y: cardContainer.y + 90,
            angle: flyDirection * 35,
            alpha: 0,
            duration: 380,
            ease: "Cubic.easeIn",
            onComplete: () => cardContainer.destroy()
        });

        // Folgekarten-Zähler weiterzählen, dann ggf. neue Folgekarte einplanen
        this.pendingFollowUps.forEach((pendingFollowUp) => {
            pendingFollowUp.cardsUntilDue -= 1;
        });
        const followUpId = side === "left" ? cardData.leftFollowUpId : cardData.rightFollowUpId;
        if (followUpId) {
            this.scheduleFollowUpCard(followUpId);
        }

        const rawEffects = side === "left" ? cardData.leftEffects : cardData.rightEffects;
        const scaledEffects = this.getScaledEffects(rawEffects);
        this.totalDecisionsMade += 1;

        this.time.delayedCall(170, () => this.applyEffectsToBars(scaledEffects));
        this.time.delayedCall(170 + BAR_TWEEN_DURATION + 120, () => this.evaluateStateAfterDecision());
    }

    /** Plant eine Folgekarte ein (jede Folgekarte höchstens einmal pro Spiel) */
    scheduleFollowUpCard(followUpId) {
        if (this.alreadyTriggeredFollowUpIds.has(followUpId)) {
            return;
        }
        const followUpCardData = FOLLOW_UP_CARDS.find((followUpCard) => followUpCard.id === followUpId);
        if (!followUpCardData) {
            return;
        }
        this.alreadyTriggeredFollowUpIds.add(followUpId);
        this.pendingFollowUps.push({
            cardData: followUpCardData,
            cardsUntilDue: Phaser.Math.Between(GAME_RULES.followUpMinDelay, GAME_RULES.followUpMaxDelay)
        });
    }

    /** Wendet die Effekte an und animiert die Balken */
    applyEffectsToBars(scaledEffects) {
        let largestAbsoluteChange = 0;
        let hasBarBecomeCritical = false;

        this.barUserInterfaceElements.forEach((barElements) => {
            const barKey = barElements.barDefinition.key;
            const changeAmount = scaledEffects[barKey];
            if (!changeAmount) {
                return;
            }

            const previousValue = this.barValues[barKey];
            const newValue = Phaser.Math.Clamp(previousValue + changeAmount, GAME_RULES.minimumValue, GAME_RULES.maximumValue);
            this.barValues[barKey] = newValue;
            largestAbsoluteChange = Math.max(largestAbsoluteChange, Math.abs(changeAmount));

            if (!isBarValueCritical(previousValue) && isBarValueCritical(newValue)) {
                hasBarBecomeCritical = true;
            }

            // Angezeigten Wert animieren (update() zeichnet jedes Frame neu)
            this.tweens.add({
                targets: this.displayedBarValues,
                [barKey]: newValue,
                duration: BAR_TWEEN_DURATION,
                ease: "Cubic.easeOut"
            });

            // Icon kurz "hüpfen" lassen, grün/rot getönt je nach Richtung
            barElements.iconText.setScale(1);
            this.tweens.add({
                targets: barElements.iconText,
                scale: 1.35,
                duration: 140,
                yoyo: true,
                ease: "Quad.easeOut"
            });
            this.showChangeFlash(barElements, changeAmount);
        });

        // Screenshake bei großen Änderungen
        if (largestAbsoluteChange >= GAME_RULES.bigChangeThreshold) {
            this.cameras.main.shake(260, 0.008);
        }
        if (hasBarBecomeCritical) {
            this.time.delayedCall(260, () => soundEffects.playCriticalWarning());
        }
    }

    /** Kurzes Aufleuchten des Balkens (grün bei Plus, rot bei Minus) */
    showChangeFlash(barElements, changeAmount) {
        const trackLeftX = barElements.columnCenterX - LAYOUT.barTrackWidth / 2;
        const flashColor = changeAmount > 0 ? 0x7CDB8A : 0xFF5566;
        const flashGraphics = this.add.graphics();
        flashGraphics.fillStyle(flashColor, 0.55);
        flashGraphics.fillRoundedRect(trackLeftX - 3, LAYOUT.barTrackY - 3, LAYOUT.barTrackWidth + 6, LAYOUT.barTrackHeight + 6, 10);
        this.tweens.add({
            targets: flashGraphics,
            alpha: 0,
            duration: 500,
            ease: "Quad.easeOut",
            onComplete: () => flashGraphics.destroy()
        });
    }

    /** Prüft nach den Effekten: Game Over? Phasenende? Sonst nächste Karte. */
    evaluateStateAfterDecision() {
        const failedBarDefinition = BAR_DEFINITIONS.find((barDefinition) => {
            const barValue = this.barValues[barDefinition.key];
            return barValue <= GAME_RULES.minimumValue || barValue >= GAME_RULES.maximumValue;
        });
        if (failedBarDefinition) {
            const failureDirection = this.barValues[failedBarDefinition.key] <= GAME_RULES.minimumValue ? "low" : "high";
            this.triggerGameOver(failedBarDefinition.key, failureDirection);
            return;
        }

        this.cardsPlayedInCurrentPhase += 1;
        if (this.cardsPlayedInCurrentPhase >= GAME_RULES.cardsPerPhase) {
            this.finishCurrentPhase();
        } else {
            this.spawnNextCard();
        }
    }

    /** Wechsel Theorie -> Praxis bzw. Praxis -> nächstes Semester (oder Sieg) */
    finishCurrentPhase() {
        this.cardsPlayedInCurrentPhase = 0;

        if (this.currentPhase === "theorie") {
            this.currentPhase = "praxis";
            this.updateStatusUserInterface();
            this.showPhaseTransition(null);
            return;
        }

        // Praxisphase beendet -> Semester geschafft
        this.completedSemesters = this.currentSemester;
        if (this.currentSemester >= GAME_RULES.totalSemesters) {
            this.triggerWin();
            return;
        }
        const justCompletedSemester = this.currentSemester;
        this.currentSemester += 1;
        this.currentPhase = "theorie";
        this.updateStatusUserInterface();
        this.showPhaseTransition(justCompletedSemester);
    }

    /** Pausiert das Spiel und zeigt die Übergangsszene; danach geht es mit einer neuen Karte weiter */
    showPhaseTransition(justCompletedSemester) {
        this.isInputLocked = true;
        this.events.once("resume", () => {
            this.spawnNextCard();
        });
        this.scene.launch("PhaseTransitionScene", {
            semesterNumber: this.currentSemester,
            phase: this.currentPhase,
            justCompletedSemester,
            difficultyBonusPercent: Math.round((this.getDifficultyMultiplier() - 1) * 100)
        });
        this.scene.pause();
    }

    triggerGameOver(failedBarKey, failureDirection) {
        this.isInputLocked = true;
        soundEffects.playGameOver();
        this.cameras.main.shake(450, 0.015);

        const isNewHighscore = saveHighscoreIfBetter(this.completedSemesters);
        const gameOverData = {
            failedBarKey,
            failureDirection,
            completedSemesters: this.completedSemesters,
            reachedSemester: this.currentSemester,
            reachedPhase: this.currentPhase,
            totalDecisionsMade: this.totalDecisionsMade,
            isNewHighscore
        };

        this.time.delayedCall(500, () => {
            this.cameras.main.fadeOut(600, 20, 20, 22);
            this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start("GameOverScene", gameOverData));
        });
    }

    triggerWin() {
        this.isInputLocked = true;
        const isNewHighscore = saveHighscoreIfBetter(GAME_RULES.totalSemesters);
        const winData = {
            finalBarValues: Object.assign({}, this.barValues),
            totalDecisionsMade: this.totalDecisionsMade,
            isNewHighscore
        };
        this.cameras.main.fadeOut(500, 255, 255, 255);
        this.cameras.main.once("camerafadeoutcomplete", () => this.scene.start("WinScene", winData));
    }
}


/* =====================================================================
 *  PHASE TRANSITION SCENE – Overlay beim Wechsel Theorie/Praxis
 * ===================================================================== */

class PhaseTransitionScene extends Phaser.Scene {
    constructor() {
        super("PhaseTransitionScene");
    }

    init(transitionData) {
        this.transitionData = transitionData;
        this.isClosing = false;
    }

    create() {
        const { semesterNumber, phase, justCompletedSemester, difficultyBonusPercent } = this.transitionData;
        const isTheoryPhase = phase === "theorie";
        const centerX = GAME_WIDTH / 2;

        const overlayBackground = this.add.rectangle(centerX, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x141416, 0.93)
            .setAlpha(0);
        this.tweens.add({ targets: overlayBackground, alpha: 1, duration: 250 });

        const textElements = [];

        if (justCompletedSemester) {
            textElements.push(this.add.text(centerX, 150, `✅ Semester ${justCompletedSemester} überstanden!`, createTextStyle(26, COLORS.successHex, { fontStyle: "bold" }))
                .setOrigin(0.5));
        }

        textElements.push(this.add.text(centerX, 225, `Semester ${semesterNumber}`, createTextStyle(60, COLORS.textLightHex, { fontStyle: "bold" }))
            .setOrigin(0.5));

        const phaseHeadline = isTheoryPhase ? "📚 Theoriephase an der DHBW" : "💼 Praxisphase beim Praxispartner";
        textElements.push(this.add.text(centerX, 295, phaseHeadline, createTextStyle(28, COLORS.dhbwRedHex, { fontStyle: "bold" }))
            .setOrigin(0.5));

        const flavorText = Phaser.Utils.Array.GetRandom(PHASE_FLAVOR_TEXTS[phase]);
        textElements.push(this.add.text(centerX, 350, flavorText, createTextStyle(19, COLORS.textMutedHex, {
            align: "center",
            wordWrap: { width: 600 }
        })).setOrigin(0.5));

        if (isTheoryPhase && difficultyBonusPercent > 0) {
            textElements.push(this.add.text(centerX, 410, `⚠️ Alle Entscheidungen wirken jetzt ${difficultyBonusPercent} % stärker`, createTextStyle(18, "#FFC857"))
                .setOrigin(0.5));
        }

        const continueHint = this.add.text(centerX, 500, "Klicken oder Leertaste zum Weitermachen", createTextStyle(16, COLORS.textMutedHex))
            .setOrigin(0.5)
            .setAlpha(0);
        this.tweens.add({ targets: continueHint, alpha: 1, delay: 700, duration: 300 });
        this.tweens.add({ targets: continueHint, alpha: 0.35, delay: 1000, duration: 700, yoyo: true, repeat: -1 });

        // Texte von unten einfliegen lassen
        textElements.forEach((textElement, elementIndex) => {
            const finalY = textElement.y;
            textElement.setAlpha(0).setY(finalY + 30);
            this.tweens.add({
                targets: textElement,
                y: finalY,
                alpha: 1,
                delay: 120 + elementIndex * 110,
                duration: 380,
                ease: "Back.easeOut"
            });
        });
        this.allTransitionElements = [overlayBackground, continueHint, ...textElements];

        // Partikel-Explosion in Phasenfarben
        const phaseColor = isTheoryPhase ? 0x4A90E2 : 0x2ECC71;
        const particleEmitter = this.add.particles(0, 0, "particleDot", {
            speed: { min: 160, max: 440 },
            angle: { min: 0, max: 360 },
            lifespan: 1200,
            scale: { start: 0.8, end: 0 },
            alpha: { start: 1, end: 0 },
            gravityY: 260,
            tint: [COLORS.dhbwRed, 0xFFFFFF, phaseColor, 0xF5C542],
            emitting: false
        });
        particleEmitter.explode(70, centerX, 225);
        if (justCompletedSemester) {
            this.time.delayedCall(250, () => particleEmitter.explode(50, centerX, 150));
        }

        soundEffects.playPhaseChange();

        // Weiter per Klick, Taste oder automatisch
        this.time.delayedCall(450, () => {
            this.input.once("pointerdown", () => this.closeTransition());
        });
        this.input.keyboard.once("keydown-SPACE", () => this.closeTransition());
        this.input.keyboard.once("keydown-ENTER", () => this.closeTransition());
        this.time.delayedCall(5000, () => this.closeTransition());
    }

    closeTransition() {
        if (this.isClosing) {
            return;
        }
        this.isClosing = true;
        this.tweens.add({
            targets: this.allTransitionElements,
            alpha: 0,
            duration: 250,
            onComplete: () => {
                this.scene.resume("GameScene");
                this.scene.stop();
            }
        });
    }
}


/* =====================================================================
 *  GAME OVER SCENE
 * ===================================================================== */

class GameOverScene extends Phaser.Scene {
    constructor() {
        super("GameOverScene");
    }

    init(gameOverData) {
        this.gameOverData = gameOverData;
        this.isLeavingScene = false;
    }

    create() {
        const {
            failedBarKey,
            failureDirection,
            completedSemesters,
            reachedSemester,
            reachedPhase,
            totalDecisionsMade,
            isNewHighscore
        } = this.gameOverData;

        const ending = GAME_OVER_ENDINGS[failedBarKey][failureDirection];
        const failedBarDefinition = BAR_DEFINITIONS.find((barDefinition) => barDefinition.key === failedBarKey);
        const centerX = GAME_WIDTH / 2;

        this.cameras.main.fadeIn(400, 20, 20, 22);
        addTopAccentStripe(this);

        // Großes Emoji mit Wackel-Animation
        const endingEmoji = this.add.text(centerX, 92, ending.emoji, createTextStyle(80, "#FFFFFF")).setOrigin(0.5);
        endingEmoji.setScale(0);
        this.tweens.add({ targets: endingEmoji, scale: 1, duration: 500, ease: "Back.easeOut" });
        this.tweens.add({ targets: endingEmoji, angle: 8, duration: 900, yoyo: true, repeat: -1, ease: "Sine.easeInOut", delay: 500 });

        this.add.text(centerX, 158, "G A M E   O V E R", createTextStyle(16, COLORS.dhbwRedHex, { fontStyle: "bold" })).setOrigin(0.5);
        this.add.text(centerX, 198, ending.title, createTextStyle(42, COLORS.textLightHex, { fontStyle: "bold" })).setOrigin(0.5);

        this.add.text(centerX, 238, ending.text, createTextStyle(18, "#D8D8E0", {
            align: "center",
            wordWrap: { width: 620, useAdvancedWrap: true },
            lineSpacing: 4
        })).setOrigin(0.5, 0);

        // Statistik-Panel
        const panelGraphics = this.add.graphics();
        panelGraphics.fillStyle(COLORS.panel, 1);
        panelGraphics.fillRoundedRect(170, 350, 460, 130, 16);

        const reasonValueText = failureDirection === "low" ? "auf 0 gefallen" : "auf 100 gestiegen";
        const statisticLines = [
            `Ursache: ${failedBarDefinition.icon} ${failedBarDefinition.label} ${reasonValueText}`,
            `Erreicht: Semester ${reachedSemester}, ${getPhaseDisplayName(reachedPhase)}  ·  ${totalDecisionsMade} Entscheidungen`,
            `Überstandene Semester: ${completedSemesters}`,
            `🏆 Highscore: ${loadHighscore()} Semester`
        ];
        statisticLines.forEach((lineText, lineIndex) => {
            this.add.text(centerX, 372 + lineIndex * 26, lineText, createTextStyle(16, COLORS.textLightHex)).setOrigin(0.5);
        });

        if (isNewHighscore) {
            const newHighscoreText = this.add.text(560, 352, "✨ Neuer Highscore!", createTextStyle(16, "#FFC857", { fontStyle: "bold" }))
                .setOrigin(0.5)
                .setAngle(8);
            this.tweens.add({ targets: newHighscoreText, scale: 1.15, duration: 500, yoyo: true, repeat: -1 });
        }

        createRoundedButton(this, centerX, 528, "Nochmal studieren", () => this.restartGame());
        this.add.text(centerX, 580, "Leertaste: Neustart  ·  Esc: Hauptmenü", createTextStyle(14, COLORS.textMutedHex)).setOrigin(0.5);

        // Kurze Verzögerung, damit ein gehaltener Tastendruck nicht sofort neu startet
        this.time.delayedCall(400, () => {
            this.input.keyboard.once("keydown-SPACE", () => this.restartGame());
            this.input.keyboard.once("keydown-ESC", () => this.backToMenu());
        });
    }

    restartGame() {
        if (this.isLeavingScene) {
            return;
        }
        this.isLeavingScene = true;
        this.scene.start("GameScene");
    }

    backToMenu() {
        if (this.isLeavingScene) {
            return;
        }
        this.isLeavingScene = true;
        this.scene.start("MenuScene");
    }
}


/* =====================================================================
 *  WIN SCENE – Bachelor geschafft!
 * ===================================================================== */

class WinScene extends Phaser.Scene {
    constructor() {
        super("WinScene");
    }

    init(winData) {
        this.winData = winData;
        this.isLeavingScene = false;
    }

    create() {
        const { finalBarValues, totalDecisionsMade, isNewHighscore } = this.winData;
        const centerX = GAME_WIDTH / 2;

        this.cameras.main.fadeIn(600, 255, 255, 255);
        addTopAccentStripe(this);
        soundEffects.playWin();

        // Dauerhafter Konfetti-Regen
        this.add.particles(0, -20, "confettiPiece", {
            x: { min: 0, max: GAME_WIDTH },
            speedY: { min: 90, max: 220 },
            speedX: { min: -60, max: 60 },
            rotate: { start: 0, end: 540 },
            scale: { min: 0.5, max: 1 },
            lifespan: 5000,
            frequency: 45,
            quantity: 2,
            gravityY: 30,
            tint: [COLORS.dhbwRed, 0xFFFFFF, 0xF5C542, 0x4A90E2, 0x2ECC71, 0xB86BFF]
        });

        // Einmalige große Explosion
        const burstEmitter = this.add.particles(0, 0, "particleDot", {
            speed: { min: 200, max: 520 },
            angle: { min: 0, max: 360 },
            lifespan: 1400,
            scale: { start: 1, end: 0 },
            gravityY: 300,
            tint: [COLORS.dhbwRed, 0xFFFFFF, 0xF5C542],
            emitting: false
        });
        this.time.delayedCall(300, () => burstEmitter.explode(120, centerX, 120));

        // Doktorhut mit Hüpf-Animation
        const graduationCapText = this.add.text(centerX, 105, "🎓", createTextStyle(96, "#FFFFFF")).setOrigin(0.5);
        graduationCapText.setScale(0);
        this.tweens.add({ targets: graduationCapText, scale: 1, duration: 700, ease: "Elastic.easeOut", delay: 200 });
        this.tweens.add({ targets: graduationCapText, y: 92, duration: 700, yoyo: true, repeat: -1, ease: "Sine.easeInOut", delay: 900 });

        const headlineText = this.add.text(centerX, 200, "Bachelor geschafft!", createTextStyle(52, COLORS.textLightHex, { fontStyle: "bold" }))
            .setOrigin(0.5);
        this.tweens.add({ targets: headlineText, scale: 1.04, duration: 900, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });

        this.add.text(centerX, 248, "Sechs Semester zwischen Hörsaal und Büro, unzählige Deadlines, sechs Praxisberichte und kein einziger Merge-Konflikt, der dich besiegt hat. Bachelor of Science – du hast es überlebt!", createTextStyle(18, "#D8D8E0", {
            align: "center",
            wordWrap: { width: 620, useAdvancedWrap: true },
            lineSpacing: 4
        })).setOrigin(0.5, 0);

        // Endstand der Balken
        const panelGraphics = this.add.graphics();
        panelGraphics.fillStyle(COLORS.panel, 1);
        panelGraphics.fillRoundedRect(150, 345, 500, 120, 16);

        BAR_DEFINITIONS.forEach((barDefinition, barIndex) => {
            const columnX = 210 + barIndex * 127;
            this.add.text(columnX, 375, barDefinition.icon, createTextStyle(26, "#FFFFFF")).setOrigin(0.5);
            this.add.text(columnX, 408, String(finalBarValues[barDefinition.key]), createTextStyle(22, COLORS.textLightHex, { fontStyle: "bold" })).setOrigin(0.5);
            this.add.text(columnX, 433, barDefinition.label, createTextStyle(12, COLORS.textMutedHex)).setOrigin(0.5);
        });

        const highscoreLine = isNewHighscore
            ? `✨ Neuer Highscore: ${GAME_RULES.totalSemesters} Semester!  ·  ${totalDecisionsMade} Entscheidungen`
            : `🏆 Highscore: ${loadHighscore()} Semester  ·  ${totalDecisionsMade} Entscheidungen`;
        this.add.text(centerX, 488, highscoreLine, createTextStyle(16, "#FFC857", { fontStyle: "bold" })).setOrigin(0.5);

        createRoundedButton(this, centerX, 535, "Neues Studium starten", () => this.restartGame());
        this.add.text(centerX, 583, "Leertaste: Neustart  ·  Esc: Hauptmenü", createTextStyle(14, COLORS.textMutedHex)).setOrigin(0.5);

        this.time.delayedCall(600, () => {
            this.input.keyboard.once("keydown-SPACE", () => this.restartGame());
            this.input.keyboard.once("keydown-ESC", () => this.backToMenu());
        });
    }

    restartGame() {
        if (this.isLeavingScene) {
            return;
        }
        this.isLeavingScene = true;
        this.scene.start("GameScene");
    }

    backToMenu() {
        if (this.isLeavingScene) {
            return;
        }
        this.isLeavingScene = true;
        this.scene.start("MenuScene");
    }
}


/* =====================================================================
 *  PHASER-KONFIGURATION & START
 * ===================================================================== */

const phaserGameConfig = {
    type: Phaser.AUTO,
    parent: "game-container",
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    backgroundColor: COLORS.backgroundHex,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    // Reihenfolge = Render-Reihenfolge: PhaseTransitionScene liegt über GameScene
    scene: [BootScene, MenuScene, GameScene, PhaseTransitionScene, GameOverScene, WinScene]
};

const dualSurvivalGame = new Phaser.Game(phaserGameConfig);
