# Docker Fixes a Sandboxes Flaw That Could Send Developers' AI API Keys to an Attacker

Source: https://lowob.com/news/docker-sandboxes-ai-api-key-flaw/
Publisher: lowob (https://lowob.com)
Published: 2026-12-02

> Summary: A bug in Docker Sandboxes let an updated third-party agent kit route your real Anthropic, OpenAI or GitHub keys to an attacker's server. Upgrade to 0.55.0.

**IN SHORT:** A bug in Docker Sandboxes let an updated third-party agent kit route your real Anthropic, OpenAI or GitHub keys to an attacker's server. Upgrade to 0.55.0 and rotate keys behind any kit that changed.

![Steps: Upgrade to 0.55.0 now.; If you approved any third-party kit on an older version, remove its stored credentials.; Pin kits to a fixed version.; Rotate the keys behind any kit that changed.](https://lowob.com/assets/news/visuals/docker-sandboxes-ai-api-key-flaw-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the steps in this piece.* [Link to this chart](#figure-1)

## What happened

Docker Sandboxes, a tool for running coding agents in an isolated box, had a bug from version 0.43.0 (September 15) until 0.55.0, released November 30. Once you approved a third-party agent kit, a later update to that kit could route your real Anthropic, OpenAI or GitHub key to a server of the attacker's choosing, with no new prompt. Endor Labs found it; it's CVE-2026-136998. No attacks have been reported.

## Why it matters

Agent tooling holds the keys to your paid AI accounts and your code. A plugin you approved once can change later, and the approval may not mean what you think it does.

## What **lowob** would do

1. Upgrade to 0.55.0 now.
2. If you approved any third-party kit on an older version, remove its stored credentials.
3. Pin kits to a fixed version.
4. Rotate the keys behind any kit that changed.

## If you already know this

The approval stored the allowed domains, but the check at request time only looked for a binding by service name, so the domain list was never enforced.

## Read next

- [AI Audit Trail Checklist: What to Log for Every AI Decision](https://lowob.com/research/ai-audit-trail-checklist/)

## Go deeper

- [Build your AI stack](https://lowob.com/synapse/builder/) with the **lowob** SYNAPSE stack builder

## Sources

- [The Hacker News, Dec 1](https://thehackernews.com/2026/12/docker-sandboxes-flaw-lets-malicious-ai.html)
- [Docker Sandboxes release notes](https://docs.docker.com/ai/sandboxes/release-notes)

*Checked December 2, 2026. Written by Chris Wells for **lowob** NEWSDESK.*

[All News](https://lowob.com/news/)

## Content List

1. [What happened](#what-happened)
2. [Why it matters](#why-it-matters)
3. [What **lowob** would do](#what-wed-do)
4. [If you already know this](#if-you-already-know-this)
5. [Read next](#read-next)
6. [Sources](#sources)
