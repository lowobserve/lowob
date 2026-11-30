# OpenRouter Drops Three Providers After Prompts Labeled 'Not Stored' Were Kept

Source: https://lowob.com/news/openrouter-zero-data-retention-incident/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Event: 2026-11-22
Research checked: 2026-11-28

> Summary: OpenRouter removed three inference providers and 125 endpoints from its zero data retention list after researchers found compromised or non-compliant hosts.

**IN SHORT:** OpenRouter removed three inference providers and 125 endpoints from its zero data retention list after researchers found compromised or non-compliant hosts.

## What happened

OpenRouter routes your request to one of many companies that host AI models. On November 22 it said security researchers at Dragos had found some of those hosts were compromised or weren't keeping their data promises. OpenRouter says its own systems weren't breached. It removed three unnamed providers and took 125 endpoints off its zero data retention list, some flagged and some pulled as a precaution. An endpoint only gets the label back after proof. Novita, Phala and Together posted their own notices; Together says some prompts sent in June and July were downloaded.

## Why it matters

A "no data kept" badge on a router is a promise about someone else's servers. Buyers in regulated industries will now ask how you verify retention claims down the chain, not just at the router.

## What we'd do

1. Check whether OpenRouter emailed you.
2. Rotate any secret, key or password that ever went through a prompt.
3. Pin the providers you trust instead of using the default pool.
4. Stop putting credentials or raw customer data in prompts at all.

## If you already know this

Press reports say the researchers planted unique links and fake credentials in about two million prompts and watched who used them. It's cheap, and you can run the same canary test on your own stack.

## Sources

- [OpenRouter blog, Nov 22](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)

*Checked November 28, 2026. Written by Chris Wells for **lowob** News Desk.*
