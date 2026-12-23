# Security-Writeup-Blog: Design

## Ziel
Eigener Blog für Security-Writeups. Der Style ist das Wichtigste: eine Mischung aus
s1r1us.ninja (Inhalt, Pink, Datum-Titel-Liste, gepunktete Codeblöcke) und
skshadan.com (Rahmen, kursive Navigation links, Pixel-Schrift, Pixel-Art, hell/dunkel).
Gewählt: Mockup-Variante A, Akzent später von Pink auf sanftes Rot geändert.

## Ansätze
- **Astro (gewählt):** Markdown rein, statische Seite raus, Layout völlig frei.
- Hugo: ebenfalls schnell, aber Templates sind für ein eigenes Design umständlicher.
- Reines HTML: kein Build, aber jedes Writeup wäre Handarbeit.

## Seiten
- `/` Begrüßung, Banner, Einzeiler, Liste der Writeups (Datum, Titel, Kategorie), Links
- `/writeups/` alle Writeups; `/writeups/<slug>/` einzelnes Writeup
- `/projects/`, `/tags/`, `/tags/<tag>/`, `/404`, `/rss.xml`

## Writeup-Format
Pflicht: `title`, `date`, `category`. Optional: `description`, `tags`, `draft`, und die
Infozeile `info` (frei benannte Felder, z. B. Ziel, Schwere, CVE, Event). Damit passt das
Format für CTF, Bug Bounty und Research. Inhaltsverzeichnis aus den H2/H3, Lesezeit
automatisch, Code-Highlighting mit Kopierknopf. `draft: true` erscheint nie im Build.

## Look
Dunkel `#0a0a0b`, Text `#b4b9c1`, Akzent `#e5484d`; hell `#f7f6f4`, Akzent `#c0262c`.
Geist Pixel für Überschriften, Space Mono für Text, JetBrains Mono für Code, Lora kursiv für
Navigation und Zitate. Schriften liegen lokal, keine Anfragen an Dritte.
Startet nach Systemeinstellung, der Schalter merkt sich die Wahl.
Unter 800 px wird die Navigation eine Zeile oben, das Inhaltsverzeichnis steht vor dem Text.

## Noch offen, daher Platzhalter
Handle, Einzeiler, Profil-Links und Domain stehen zentral in `src/config.ts`.
Oberfläche auf Englisch wie bei den Vorlagen, Sprache der Writeups frei.

## Nicht enthalten
Kommentare, Suche, Analytics, CMS, Deployment (erst nach Entscheidung über das Hosting).
