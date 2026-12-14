# OpenRouter Drops Three Providers After Prompts Labeled 'Not Stored' Were Kept

Source: https://lowob.com/news/openrouter-zero-data-retention-incident/
Publisher: lowob (https://lowob.com)
Published: 2026-11-29 · Updated: 2026-12-08

> Summary: OpenRouter removed three inference providers and 125 endpoints from its zero data retention list after researchers found compromised or non-compliant hosts.

**IN SHORT:** OpenRouter removed three inference providers and 125 endpoints from its zero data retention list after researchers found compromised or non-compliant hosts.

![Steps: Check whether OpenRouter emailed you.; Rotate any secret, key or password that ever went through a prompt.; Pin the providers you trust instead of using the default pool.; Stop putting credentials or raw customer data in prompts at all.](https://lowob.com/assets/news/visuals/openrouter-zero-data-retention-incident-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the steps in this piece.* [Link to this chart](#figure-1)

## What happened

OpenRouter routes your request to one of many companies that host AI models. On November 22 it said security researchers at Dragos had found some of those hosts were compromised or weren't keeping their data promises. OpenRouter says its own systems weren't breached. It removed three unnamed providers and took 125 endpoints off its zero data retention list, some flagged and some pulled as a precaution. An endpoint only gets the label back after proof. Novita, Phala and Together posted their own notices; Together says some prompts sent in June and July were downloaded.

## Why it matters

A "no data kept" badge on a router is a promise about someone else's servers. Buyers in regulated industries will now ask how you verify retention claims all the way down the chain, past the router.

## What **lowob** would do

1. Check whether OpenRouter emailed you.
2. Rotate any secret, key or password that ever went through a prompt.
3. Pin the providers you trust instead of using the default pool.
4. Stop putting credentials or raw customer data in prompts at all.

## If you already know this

Press reports say the researchers planted unique links and fake credentials in about two million prompts and watched who used them. It's cheap, and you can run the same canary test on your own stack.

## Go deeper

- [Best LLM Gateways 2027: OpenRouter, Portkey, LiteLLM](https://lowob.com/research/best-llm-gateways/)
- [Zero Data Retention (ZDR): Vendor Policies Compared](https://lowob.com/research/what-is-zero-data-retention/)
- [OpenRouter review](https://lowob.com/synapse/tools/openrouter/) on **lowob** SYNAPSE

## Sources

- [OpenRouter blog, Nov 22](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)

*Checked November 28, 2026. Written by Chris Wells for **lowob** NEWSDESK.*

[All News](https://lowob.com/news/)

## Content List

1. [What happened](#what-happened)
2. [Why it matters](#why-it-matters)
3. [What **lowob** would do](#what-wed-do)
4. [If you already know this](#if-you-already-know-this)
5. [Sources](#sources)
