---
title: "Competence isn't coverage"
date: 2026-05-25
category: recon
description: "A company that was good at security and leaked anyway, through the places no team was looking after."
tags: [osint, attack-surface]
cover:
  src: ../../assets/covers/open-door.png
  alt: "pixel art: an unlocked door stands ajar, a cat sits in the light"
info:
  Target: anonymised
  Method: public sources, no exploitation
---

Most write-ups are about someone who got everything wrong. This one is about a company that got most things right.

The main site had a real Content-Security-Policy and a WAF in front of it. The customer app enforced MFA with TOTP, phone and backup codes. Directory listing was off, user enumeration was blocked, and WordPress' old `xmlrpc.php` answered with a 403. Graded on the front door, they would pass.

They still leaked: a password, internal hostnames, a partial staff list, the outline of their API, and unpublished content. Almost none of it came through the front door. It came from the things around it.

I have removed the name, the numbers that would identify them, and every secret. The pattern works without them.

## The git history

The company publishes a lot of open source: dozens of repositories, some with a real following. Publishing a repository also publishes its history, and three things had come along with it.

**A password in a container build file.** It was hardcoded and committed. Elsewhere, TLS verification had been switched off "for local dev", and that was committed too. Reviewers read the logic and skim the constants, so lines like these get through. Deleting them later does not help, because the old commit is still there.

**Internal names in test files.** The tests contained real internal hostnames, service URLs and the address of an internal source control server. A hostname is not a vulnerability. It does tell an attacker what to look for once they are inside, and what a convincing phishing link should look like.

**A partial staff list.** Every commit carries an author name and an email address. Across the public repositories that added up to about two dozen employees, the company's email format, and a fair guess at who works on what. You can see the same thing in your own repositories:

```bash
git log --all --format='%an <%ae>' | sort -u
```

Author fields are free text, so this is a lead and not proof. Outside contributors show up in the list as well.

If a secret has ever been pushed to a public repository, rotate it first. Rewriting history comes second, because clones and forks keep the old version.

## The JavaScript bundle

The customer app is a single-page application, so its client code is sent to every visitor. Formatted, the bundle contained well over a hundred API routes: authentication, MFA setup, organisation and permission management, reporting, an AI chat endpoint.

That is not a flaw in itself. The browser has to know which routes to call, and these wanted a login. A bundle also shows only what the client uses, not everything the server offers, and it says nothing about whether the server checks permissions properly.

What it does give away is the shape of the API. Someone testing for broken access control no longer has to guess where the admin functions are or how object IDs are passed. So the bundle should be treated as public documentation, and every route in it has to hold up against a user who is logged in but not allowed to be there.

## The leftovers

**Non-production, reachable from outside.** Staging environments and preview deployments, one per pull request, were reachable from the internet. Several used the same configuration as production. They were built to test a branch for a few hours, and nothing took them down afterwards.

**Old protocols.** In the company's network ranges, an unencrypted file transfer service and a network management service were still answering, the latter on network equipment. The first sends logins in clear text. The second is usually SNMP, whose older versions are protected only by a community string. Where that is left at its default, a device will describe its interfaces, routes and neighbours to anyone who asks. I can say that the services were reachable, not that a default was in place.

**The other domain.** The main domain had its email authentication mostly in order. A second domain, used by a real business unit, had neither SPF nor DMARC. Nothing in DNS tells a receiving server to distrust mail that claims to come from it, and employees know the name.

For a domain that sends no mail at all, the fix is two records:

```text
example.org.         TXT  "v=spf1 -all"
_dmarc.example.org.  TXT  "v=DMARC1; p=reject"
```

A domain that does send mail needs more work: listing the real senders in SPF, signing with DKIM, starting DMARC at `p=none` to read the reports, and then moving to `quarantine` and `reject`.

## The CMS

The main site's content management system returned more through its API than its pages showed: internal page structure, document libraries, PDFs at guessable paths, and content that had not been published yet.

The first three are untidy. The last one is an access control bug. If a draft can be read without logging in, the "unpublished" switch only hides it from the menu.

## Why a good team missed this

From the outside I cannot see who owns what, so this part is inference. Every item sits next to something that was clearly looked after, and just outside it:

| Looked after | Next to it |
|---|---|
| the code in the repository | its commit history |
| production | staging and preview deployments |
| the main domain | the second domain |
| the running app | the bundle it ships |
| published pages | the API behind them |

A penetration test scoped to the production app finds none of the left-behind systems, because they are not in scope. A checklist that asks "do you enforce MFA?" gets an honest yes.

## What I would check first

1. Run a secret scanner over the full history of every public repository, not just the current files. Do it before a private one goes public.
2. List everything that answers under your domains and in your network ranges, then write a name next to each entry. The entries without a name are the interesting ones.
3. Give preview deployments a login and an expiry date.
4. Check SPF and DMARC for every domain you own, including the ones you think nobody uses.
5. Request your CMS API without a session and look for anything that is not on the website.

## Method

This was reading and correlating, not breaking in. A first pass produces a lot of confident nonsense, so every claim here had to survive a second look, and what did not was cut.

Good security work had closed the front door here. The useful question for a team like this is no longer "is it locked?", but "what else did we put on the internet, and who looks after it?"
