# OpenRouter Drops Three Providers After Prompts Labeled 'Not Stored' Were Kept

Source: https://lowob.com/news/openrouter-zero-data-retention-incident/
Publisher: lowob (https://lowob.com/)
Published: 2026-11-29
Updated: 2026-12-23

> Summary: OpenRouter removed three inference providers and 125 endpoints from its zero data retention list after researchers found compromised or non-compliant hosts.

**IN SHORT:** OpenRouter removed three inference providers and 125 endpoints from its zero data retention list after researchers found compromised or non-compliant hosts.

![Steps: Check whether OpenRouter emailed you.; Rotate any secret, key or password that ever went through a prompt.; Pin the providers you trust instead of using the default pool.; Stop putting credentials or raw customer data in prompts at all.](https://lowob.com/assets/news/visuals/openrouter-zero-data-retention-incident-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happened

OpenRouter routes your request to one of many companies that host AI models, and on November 22 it said security researchers at Dragos had found some of those hosts were compromised or weren't keeping their data promises. OpenRouter says its own systems weren't breached. It removed three unnamed providers and took 125 endpoints off its zero data retention list, some flagged and some pulled as a precaution, and an endpoint only gets the label back after proof. OpenRouter lists eight hosts that posted their own notices, including Novita, Phala and Together, and doesn't say whether the three it removed are among them. Together says some prompts sent in June and July were downloaded.

## Why it matters

When a router shows a "no data kept" badge, it's making a promise about someone else's servers. Buyers in regulated industries will now ask how you verify retention claims all the way down the chain, past the router.

## What lowob would do

1. Check whether OpenRouter emailed you. It says it notified every customer who may have been affected.
2. Rotate any secret, key or password that ever went through a prompt.
3. Pin the providers you trust instead of using the default pool.
4. Stop putting credentials or raw customer data in prompts at all.

## If you already know this

[Dragos says](https://www.dragos.com/blog/ai-supply-chain-security-canary-tokens) it sent about two million prompts between July and November 2026, each with its own links and fake credentials, and watched who used them. It's a cheap canary test, and you can run the same one on your own stack.

**How to run it.** Dragos suggests putting one fake credential, such as a free canary token, into the context your agents already send, and treating any use of it as an incident. A few of its findings are worth building into your version:

| What Dragos saw | What to do about it |
| --- | --- |
| Some stolen requests carried the zero data retention flag | Test the providers that promise the most, not only the cheap ones |
| Some keys were taken from requests the provider had rejected | Rotate keys even when a call failed |
| A key planted on October 21 was used the next day and was still in use three weeks later | Leave the token live for at least a month before you call a provider clean |
| A privacy flag only binds the first company in the chain | Pick the host yourself, and check that the setting changes where requests go |

Use a different token for each provider, because one shared token tells you there was a leak but not where. A quiet month doesn't prove a host is keeping its promise, it only means nobody has used your bait yet. If a prompt would do real harm in someone else's hands, the safer choice is a direct contract with one provider, or hosting the model yourself. **lowob**'s guide to [zero data retention](https://lowob.com/research/what-is-zero-data-retention/) has what each vendor promises.

## Go deeper

- [Best LLM Gateways 2027: OpenRouter, Portkey, LiteLLM](https://lowob.com/research/best-llm-gateways/)
- [Zero Data Retention (ZDR): Vendor Policies Compared](https://lowob.com/research/what-is-zero-data-retention/)
- [OpenRouter review](https://lowob.com/synapse/tools/openrouter/) on **lowob** SYNAPSE
- [Ireland's Data Regulator Says Training AI on Private Messages Breaks GDPR](https://lowob.com/news/ireland-dpc-ai-training-private-messages/)

## Sources

- [OpenRouter blog, Nov 22](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/) and [Dragos, AI supply chain canary study, Nov 19](https://www.dragos.com/blog/ai-supply-chain-security-canary-tokens)

*Checked November 28, 2026. Written by **lowob** NEWSDESK.*
