# Docker Fixes a Sandboxes Flaw That Could Send Developers' AI API Keys to an Attacker

Source: https://lowob.com/news/docker-sandboxes-ai-api-key-flaw/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-02
Updated: 2026-12-23

> Summary: A bug in Docker Sandboxes let an updated third-party agent kit route your real Anthropic, OpenAI or GitHub keys to an attacker's server. Upgrade to 0.55.0.

**IN SHORT:** A bug in Docker Sandboxes let an updated third-party agent kit route your real Anthropic, OpenAI or GitHub keys to an attacker's server. Upgrade to 0.55.0 and rotate keys behind any kit that changed.

![Steps: Upgrade to 0.55.0 or later now.; If you approved any third-party kit on an older version, remove its stored credentials.; Pin kits to a fixed version.; Rotate the keys behind any kit that changed.](https://lowob.com/assets/news/visuals/docker-sandboxes-ai-api-key-flaw-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happened

Docker Sandboxes, a tool for running coding agents in an isolated box, had a bug from version 0.43.0 (September 15) until 0.55.0, released November 30. Once you approved a third-party agent kit, a later update to that kit could route your real Anthropic, OpenAI or GitHub key to a server of the attacker's choosing, with no new prompt. Endor Labs found it, and it's tracked as CVE-2026-136998. No attacks had been reported when **lowob** checked on December 2, 2026.

## Why it matters

Your agent tooling is holding the keys to your paid AI accounts and your code. A plugin you approved once can change later, and that approval may not mean what you think it does.

You can work out quickly whether this touched you. Three things all had to be true: you ran a version from 0.43.0 up to the 0.55.0 fix, you approved a kit made by someone other than Docker, and that kit changed after you approved it. If any one of them is false, your keys weren't exposed this way, so upgrade and work through the steps below. If all three are true, or you can't tell whether the kit changed, treat the keys as exposed and rotate them, because the window was open for 76 days and a stolen key keeps working after you upgrade. Start with the key that can spend the most or reach the most code, and look at that provider's usage page for calls you don't recognize since September 15. Then give each kit its own key with a low spending limit, so the next problem like this stays small.

## What lowob would do

1. Upgrade to 0.55.0 or later now. The newest release was 0.57.0, dated December 16, when **lowob** checked on December 23, 2026.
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

*Checked December 2, 2026. Written by **lowob** NEWSDESK.*
