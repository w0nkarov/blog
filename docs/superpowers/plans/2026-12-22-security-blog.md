# Security-Blog Implementation Plan

**Goal:** Mockup-Variante A als statischer Astro-Blog.
**Architecture:** Markdown-Collection `writeups`, zentrale `src/config.ts`, eine CSS-Datei mit `light-dark()`-Variablen. Kleine Skripte nur für Theme-Schalter und Kopierknopf.
**Tech Stack:** Astro 7, @astrojs/rss, `node --test` gegen den fertigen Build.
**Spec:** docs/superpowers/specs/2026-12-22-security-blog-design.md
**Execution:** nativ in dieser Session.

## Global Constraints
- Keine Anfragen an Drittserver, Schriften lokal mit Lizenztexten.
- Alle internen Links laufen über `url()`, damit ein Unterpfad (GitHub Pages) funktioniert.
- Tests hängen nicht an den Beispiel-Posts, die der Autor löschen wird.

## Review Focus
- Entwurf taucht in Liste, Tags oder RSS auf → darf nie passieren.
- Seite liegt unter `/blog/` → alle Links und Assets müssen weiter stimmen.
- Tags wie `C++`, `C#`, `Übung` → eindeutige, gültige Adressen.
- Keine Writeups vorhanden → freundlicher Leertext, kein Build-Fehler.
- Lange Codezeilen, Tabellen und Wörter auf dem Handy → kein seitliches Scrollen der Seite.

## Tasks
- [x] **1. Hilfsfunktionen** `src/lib/format.ts`: `slugify(s)`, `formatDate(d)`, `readingTime(md)`. Test: `tests/format.test.ts`.
- [x] **2. Inhalte** `src/config.ts`, `src/content.config.ts`, `src/lib/writeups.ts` (`getWriteups()`, `getTags()`), `src/lib/url.ts` (`url(path)`), Vorlage und zwei Beispiele.
- [x] **3. Seiten und Look** Layout, Komponenten, Seiten, `global.css`, RSS, 404. Test: `tests/site.test.ts` prüft `dist/` (Seiten, Entwürfe, Links, Fremdanfragen).
- [x] **4. Prüfung** Build normal, mit Unterpfad und ohne Inhalte; Browser bei 1280 und 390 px, hell und dunkel, Kopierknopf und Schalter.
- [x] **5. README** mit Anleitung zum Schreiben und Anpassen.
