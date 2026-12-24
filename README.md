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
| `cover` | nein | Pixel-Bild über dem Beitrag und in Link-Vorschauen: `src` (z. B. `../../assets/covers/redirect.png`) und `alt` |
| `draft` | nein | `true` = erscheint nirgends auf der Seite |

Das gilt nur für die Seite: In einem öffentlichen Repo kann jeder auch Entwürfe lesen.

Bilder neben die Markdown-Datei legen und mit `![Beschreibung](./bild.png)` einbinden.

## Anpassen

- **Name, Text, Links, Projekte:** `src/config.ts`
- **Farben und Schriften:** oben in `src/styles/global.css`
- **Banner:** `src/assets/banner.png`, Icon: `public/favicon.png`

## Veröffentlichen

Jeder Push auf `main` baut, prüft und veröffentlicht den Blog über GitHub Pages.

1. Einmalig: **Settings → Pages → Source: GitHub Actions**. Bei einem privaten Repo braucht
   GitHub Pages einen bezahlten Plan (z. B. Pro), sonst muss das Repo öffentlich sein.
2. Eigene Domain: **Settings → Pages → Custom domain** eintragen und beim Domain-Anbieter setzen:
   - Subdomain (`blog.example.com`): `CNAME` auf `<github-name>.github.io`
   - Hauptdomain (`example.com`): `A` auf `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153` und `185.199.111.153`
3. Danach unter **Actions → Blog veröffentlichen → Run workflow** einmal neu bauen und
   **Enforce HTTPS** einschalten.

Die Adresse wird automatisch aus den Einstellungen übernommen, am Code ändert sich nichts.
Anderer Hoster: beim Bauen `SITE_URL` setzen, bei einem Unterordner zusätzlich `BASE_PATH=/blog`.

Die Schriften (Geist Pixel, Space Mono, JetBrains Mono, Lora) liegen mit ihren Lizenzen in `src/assets/fonts/`.
