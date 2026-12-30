---
title: "One critical, and two that only look like it"
date: 2026-03-21
category: recon
description: "What a listed manufacturer gives away in DNS and response headers, and how to tell a real critical from one that only looks the part."
tags: [osint, email-security, exchange, wordpress]
cover:
  src: ../../assets/covers/server-room.png
  alt: "pixel art: a server room, one rack glows red, a cat on top"
info:
  Target: listed manufacturer, anonymised
  Method: public records and plain requests
  Status: reported
---

A listed manufacturer, large enough that you would expect its external security to be in order. I looked at what it shows to anyone who asks: DNS, certificate logs, response headers.

Three things stood out as possible criticals. One of them is: a mail server that no longer gets public fixes. The other two look just as alarming in a scanner report, and are not. The difference is the interesting part.

The findings were reported through a proper channel. I have left out the details that would identify the company.

## Method

Most of the material came from third parties: DNS, historical DNS data, certificate transparency logs. Asking those sources never reaches the target.

The rest came from its own servers: response headers, the WordPress REST API, Exchange's autodiscover endpoint. Those were ordinary requests, without an exploit or a login, but they do show up in the company's logs. One of them carried an `Origin` header I had made up. Strictly speaking that is light active recon, not passive.

## The surface

Certificate logs and DNS gave a clear picture within an hour:

- a **corporate website** on WordPress, self-hosted, with no CDN in front of it
- an **online shop** on a hosted commerce platform
- a **mail system** on an on-premises Exchange Server 2019, reachable from the internet, with a cloud email gateway in front for incoming mail

## Critical: the Exchange server

Exchange tells you which version it runs before you log in. Outlook on the web typically sends it in `X-OWA-Version`, and `X-FEServer` often adds the internal name of the front-end server. This one gave away both.

The build dated from the summer of 2025. Support for Exchange 2019 ended on 14 October 2025. After that, security updates went only to customers who paid for Microsoft's Extended Security Update programme, a stopgap with an end date of its own. A server still on a summer 2025 build had missed even the last public round of fixes.

Most of its services were reachable from the internet: the admin center, EWS, MAPI, ActiveSync, autodiscover, the RPC proxy. At least one of them still accepted Basic authentication. TLS protects those credentials in transit, but Basic is the convenient target for password spraying, and it usually knows nothing about MFA.

I did not match the build to a specific vulnerability and did not try one. The rating rests on the combination: a mail server that no longer gets public fixes, was already behind when they stopped, and is open to the whole internet.

What to do, in this order:

1. Take the admin center off the internet, and put the other services behind a VPN or pre-authentication where possible.
2. Turn off Basic authentication.
3. Move to Exchange Server Subscription Edition or to Exchange Online. Patching alone is not enough, because the public fixes have stopped.
4. Look for signs of an earlier compromise before migrating. Moving a compromised server only moves the problem.

The leaked hostname is a minor point. Hiding it does not fix anything above.

## Looks critical: CORS on the WordPress REST API

The API under `/wp-json/` returned whatever origin I sent, including the literal `null`, and allowed credentials:

```http
Origin: https://attacker.example

Access-Control-Allow-Origin: https://attacker.example
Access-Control-Allow-Credentials: true
```

On most applications that is a serious bug. Any website could read responses with the visitor's cookies attached. The obvious story writes itself: an admin opens the wrong tab, and the attacker ends up writing to the server.

On WordPress the story does not work, because every WordPress does this. Core reflects the origin on purpose. [Its FAQ](https://developer.wordpress.org/rest-api/frequently-asked-questions/) explains why, and [a request to change it](https://core.trac.wordpress.org/ticket/45477) was closed as wontfix. The protection sits elsewhere: login cookies only count together with a valid nonce. Without one, core treats the request as anonymous, whatever cookies came with it. The malicious page gets the same public data as everyone else, and the REST API does not hand it a nonce either.

You can check this on your own site. Use the cookie of a logged-in user and leave out the nonce:

```bash
curl -s https://your-site.example/wp-json/wp/v2/users/me \
  -H 'Origin: https://attacker.example' \
  -H 'Cookie: wordpress_logged_in_...=...'
```

A `401` with `rest_not_logged_in` means the protection works. If you get the account back, you have a real finding.

What can still go wrong is a plugin that registers its own routes and checks the cookie itself, or does not check anything. That has to be shown route by route. A header on its own does not show it.

The WordPress core and the bundled jQuery were old, and that does deserve attention. It is a patching problem, though, not a CORS problem.

## Real, but not critical: email spoofing

**DMARC was set to `p=none`.** The domain collects reports but does not ask receivers to reject or quarantine anything. This is the actual finding.

**SPF ended in `~all`.** Checklists like to flag this. For a domain that sends mail it is a common and sensible choice, because DMARC treats softfail and hardfail the same, and `-all` can break forwarded mail. The missing part is the DMARC policy.

**SPF listed private IP addresses.** They do nothing, since no receiver on the internet will ever see mail arrive from them. They reveal a piece of internal addressing and should be removed.

**There was no MTA-STS.** An attacker already sitting between two mail servers could keep the connection from being encrypted. Worth fixing, low priority.

DNS shows that the domain does not ask anyone to reject forged mail. It does not show that a forged mail reaches the inbox, because receivers filter on their own as well. For a listed company, a fake message from the CFO is still a realistic risk, so I would call this medium: read the DMARC reports, make sure every legitimate sender passes, then move to `quarantine` and on to `reject`.

## The small stuff

- **Leftover DNS records.** Two subdomains still pointed to Skype for Business Online, which Microsoft retired on 31 July 2021. That looks like a subdomain takeover, but a takeover needs a target name an attacker can register, and these belong to Microsoft. It is a cleanup job, after checking that Teams does not still need the records.
- **Missing security headers.** The corporate site sent no CSP, no HSTS and no `X-Frame-Options`. That is hardening. It limits the damage of another bug and is not one itself.
- **A plugin endpoint that answered `OK`** to anyone. That is not a finding.

## The ratings

| Finding | Looks like | Is |
|---|---|---|
| Exchange without public fixes | critical | critical |
| WordPress CORS | critical | default behaviour |
| DMARC at `p=none` | critical | medium |
| Skype DNS records | takeover | cleanup |

It is tempting to link all of this into one path, from a forged email to the internal network. Each step is possible in theory, and I have not shown any of them. A chain of assumptions does not raise the severity of its parts.

## Same company, two standards

The shop, on a hosted platform, had its security headers in place. The corporate site and the mail server, which the company runs itself, did not get the same care. The same company looked very different depending on who did the maintenance.

For my own work the lesson is a simple one: before calling something a vulnerability, check what the software does by default.
