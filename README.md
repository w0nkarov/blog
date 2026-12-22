# blog

Security-Writeups, gebaut mit [Astro](https://astro.build). Braucht Node 22.23.4 oder neuer.

```bash
npm install
npm run dev      # Vorschau auf http://localhost:4321
npm test         # baut die Seite nach dist/ und prüft sie
```

## Neues Writeup

`src/content/writeups/vorlage.md` kopieren und umbenennen. Der Dateiname wird zur Adresse:
`mein-bug.md` liegt dann unter `/writeups/mein-bug/`.

| Feld | Pflicht | Bedeutung |
| --- | --- | --- |
| `title`, `date`, `category` | ja | Titel, Datum (`2026-12-22`), Kategorie wie `web`, `pwn`, `hardware` |
| `description` | nein | Satz für Link-Vorschauen und RSS |
| `tags` | nein | Liste, z. B. `[ssrf, python]` |
| `info` | nein | Infozeile mit frei benannten Feldern, z. B. `Schwere: hoch`, `CVE: ...`, `Event: ...` |
| `draft` | nein | `true` = erscheint nirgends auf der Seite |

Das gilt nur für die Seite: In einem öffentlichen Repo kann jeder auch Entwürfe lesen.

Bilder neben die Markdown-Datei legen und mit `![Beschreibung](./bild.png)` einbinden.
Die beiden `beispiel-*.md` sind erfunden und können gelöscht werden.

## Anpassen

- **Name, Text, Links, Projekte:** `src/config.ts`
- **Farben und Schriften:** oben in `src/styles/global.css`
- **Banner:** `src/assets/banner.png`, Icon: `public/favicon.png`
- **Adresse der Seite:** `site` in `astro.config.mjs` oder die Variable `SITE_URL`.
  Liegt der Blog in einem Unterordner, zusätzlich `BASE_PATH=/blog` setzen.

Die Schriften (Geist Pixel, JetBrains Mono, Lora) liegen mit ihren Lizenzen in `src/assets/fonts/`.
