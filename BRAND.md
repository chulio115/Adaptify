# Adaptify Labs – CI im Code

> Kurzfassung für Entwicklung. Die ausführliche CI (Begründungen, Logo-Regeln, Varianten) steht im CI-Canvas und im Confluence-Designkonzept („07 Website adaptify-labs.de“ → Designkonzept). Bei Änderungen dieses Dokument zusammen mit dem Code committen.

**Stand**: 10. Dezember 2026 (ersetzt die alte CI von Juni 2026)

**Markencharakter**: modern, anmutig, selbstbewusst.

---

## 1. Farben (Option A: Cyan + Violett, ruhig)

Alle Farben sind CSS-Variablen in `src/index.css` (`:root/.dark` und `.light`) und als Tailwind-Farben in `tailwind.config.js` verfügbar. Bitte nur diese Tokens verwenden, keine Hex-Werte im JSX.

| Token (Tailwind) | Dunkel | Hell | Verwendung |
|---|---|---|---|
| `ink` (Hintergrund) | `#0A0D12` | `#F7F8FA` | Seitenhintergrund |
| `surface` | `#121821` | `#FFFFFF` | Karten, Dialoge, Banner |
| `line` | `#222B36` | `#E3E7EC` | 1-px-Linien, Kartenränder |
| `fg` | `#F2F5F8` | `#10141A` | Text |
| `fg-2` | `#C9D1DB` | `#2E3642` | Text, zweite Ebene |
| `muted` | `#98A3B3` | `#5A6472` | Nebentext, Labels |
| `brand` (Cyan) | `#1FB8CD` | `#0A7889` | Primär-Button, Icons, Links, Kicker |
| `brand-hover` | `#5CCFDD` | `#086270` | Hover des Primär-Buttons |
| `brand-on` | `#0A0D12` | `#FFFFFF` | Text auf `brand` |
| `brand-2` (Violett) | `#9B87F5` | `#5B44C2` | sparsamer Zweitakzent, Leitzeichen im Logo |
| `danger` | `#F28B82` | `#B3261E` | Fehlermeldungen |

Alte Tailwind-Farbnamen (`cyan-*`, `violet-*`, `gray-*` …) sind auf diese Tokens umgebogen, damit älterer Code automatisch passt. Neuer Code nutzt die Token-Namen.

**Verlauf**: höchstens einer pro Ansicht, nur als Text (`.text-gradient`, Cyan → Violett, 135°). Nie in Buttons, nie als Fläche, kein Glow.

## 2. Schrift

**Manrope** (OFL), selbst gehostet über `@fontsource-variable/manrope`, eine Familie für alles. Stufen: 64/48/36/24/18/16/14 px, auf dem Handy 40/34/28/20/17. Lange Wörter: `hyphens: auto` auf Überschriften, `<html lang>` wird mit der Sprache umgestellt.

## 3. Formen und Bausteine

- Ecken rund: Buttons als Pille, Karten 24 px (`rounded-3xl`).
- `.btn-primary`: Cyan-Fläche, `brand-on`-Text. `.btn-secondary`: 1-px-Linie, Hover in Cyan.
- Karten: `bg-surface border border-line rounded-3xl`, keine Schatten, kein Glow, kein Skalieren.
- `.kicker`: kleine Überschrift in Versalien, Laufweite 0,3 em, Cyan.
- Icons: Lucide, Strich 1,5 (global in `index.css`), in `brand`, ohne Kacheln.
- Fokus: 2-px-Ring in `brand`.

## 4. Logo „Strom“

Drei Zeichenströme wie Matrix-Regen, violettes Leitzeichen, Wortmarke „adaptify labs“ (Manrope 600/400). Im Code: `src/components/Logo.jsx` (färbt sich über die Tokens selbst um). Beim ersten Laden regnet das Zeichen einmal herab; bei „Bewegung reduzieren“ steht es still. Dateien für Druck, Mail und Social Media liegen im Ordner `brand/logo` (Übersicht in `brand/README.md`).

## 5. Bewegung

- Theme-Wechsel: kurzer Matrix-Regen (~1,1 s) in den Farben des neuen Themes, blockiert nichts (`src/components/MatrixTransition.jsx`).
- „Bewegung reduzieren“: schlichter Wechsel ohne Regen, Logo ohne Animation.
- Keine weiteren Easter Eggs (Leuchtturm, Katamaran, Wellen und Konfetti sind entfernt).

## 6. Sprache

Ausführlich im Confluence-Sprachleitfaden („01 Vision & Positionierung“ → „Sprachleitfaden: So klingt Adaptify“). Kurzfassung:

- Ich-Form (Adaptify = Julius), nie „wir“ als Firma. „Wir“ nur für du und ich gemeinsam.
- Website: „du“ (eine Person, klein geschrieben), nicht „ihr/euer“. Erster persönlicher Kontakt per Mail oder Telefon: „Sie“.
- Kurze Sätze, Alltagssprache, konkrete Ergebnisse statt Schlagworte. Lieber Punkt als Gedankenstrich.
- Keine Zahl ohne Beleg, keine Angstmache, keine Superlative.
- Rechtstexte (Impressum, Datenschutz, AGB, Einwilligungstexte) nicht nach diesem Leitfaden umschreiben.
