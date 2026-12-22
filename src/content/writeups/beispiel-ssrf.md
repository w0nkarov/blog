---
title: "Beispiel: SSRF, ein Redirect zu viel"
date: 2026-12-14
category: web
description: "Beispiel-Writeup, das alle Formatierungen zeigt."
tags: [ssrf, python]
info:
  Ziel: Beispiel-Lab
  Typ: SSRF
  Schwere: hoch
  Status: behoben
---

*Erfundenes Beispiel, das die Formatierung zeigt. Lösch es, sobald dein erstes eigenes Writeup steht.*

Die Link-Vorschau im Lab blockt interne Adressen. Sie prüft aber nur die URL, die ich eingebe, und nicht die, bei der sie am Ende landet.

## Der Filter

Der Check sieht erst einmal vernünftig aus:

```python
# prüft nur die erste URL ...
def fetch_preview(url):
    host = urlparse(url).hostname
    if host in BLOCKED:
        raise Forbidden("interner host")
    # ... folgt danach aber jedem Redirect
    return requests.get(url, allow_redirects=True)
```

Ein eigener Server, der mit `302` auf eine interne Adresse antwortet, reicht damit aus.

> Geprüft wird, was reinkommt. Angefragt wird, was rauskommt.

## Was der Filter sieht

| Schritt | Adresse | Geprüft |
| --- | --- | --- |
| 1 | `https://extern.example/` | ja |
| 2 | `http://127.0.0.1/` | nein |

## Der Fix

- Redirects abschalten
- oder jedes Sprungziel neu prüfen, und zwar auf der aufgelösten IP-Adresse

## Timeline

- 2026-11-20: Lücke gefunden und gemeldet
- 2026-12-08: Fix ausgerollt
- 2026-12-14: Writeup veröffentlicht
