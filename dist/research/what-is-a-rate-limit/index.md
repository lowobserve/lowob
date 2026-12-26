# What Is a Rate Limit?

Source: https://lowob.com/research/what-is-a-rate-limit/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: A rate limit caps how often you can call an API. What a 429 error means, how to retry, the IETF header draft, and why AI agents hit limits.

**A rate limit is a cap on how many requests a caller may send to an API in a set period, enforced by the service and signaled with an HTTP 429 "Too Many Requests" status.** Limits protect a service from overload and keep use fair, and they're usually counted per key, per user or per IP address, over a window such as a minute or a day. A well-behaved client reads the reply, waits and retries. The IETF is also drafting standard RateLimit headers that tell a client how much allowance is left.

**IN SHORT:** A rate limit is a cap on how often you may call a service, and if you go over it the service tells you to wait. AI agents hit limits more often than scripts do, because one task can trigger many calls.

## Key facts

| Field | Value |
| --- | --- |
| Term | Rate limit |
| Also called | Request cap, usage limit and, loosely, throttling. A quota is usually a longer-term allowance, such as a monthly total |
| Created by | No creator. The 429 status code was defined by Mark Nottingham and Roy Fielding in [RFC 6585](https://www.rfc-editor.org/info/rfc6585) |
| First released | HTTP 429: April 2012 (RFC 6585) |
| Current version | RateLimit header fields for HTTP: Internet-Draft draft-ietf-httpapi-ratelimit-headers-12, dated Nov 20, 2026, expires May 24, 2027. Not an RFC ([IETF Datatracker](https://datatracker.ietf.org/doc/draft-ietf-httpapi-ratelimit-headers/)) |
| Standard body | IETF (HTTPAPI Working Group for the header draft) |
| Header names in the draft | RateLimit-Policy, RateLimit, RateLimit-Partition |
| Related terms | Quota, throttle, 429, Retry-After, backoff, API key, API gateway, token budget |
| Checked | December 20, 2026 |

## What is a rate limit?

It's a speed limit for API calls. Say you ask an AI assistant to update 500 CRM records and it sends the updates in a tight loop. After 100 calls the CRM replies 429, "too many requests, try again in 60 seconds". A well-built tool pauses, spreads the rest out and finishes, but a poorly built one retries instantly, fails again and may get its key blocked.

![Requests exceed the limit; the service counts them and replies 429; the app waits with growing delays, retries the same safe request, and either succeeds or gives up and logs it.](https://lowob.com/assets/research/visuals/what-is-a-rate-limit-2.svg)

Hit the limit, get a 429, wait, retry

Text version of this visual

1. Trigger: Your app sends requests: Faster than the limit allows.
2. Tool call: The service counts them: Per key, per window.
3. Stop: It replies 429: Too Many Requests; may say when to retry.
4. Agent step: Your app waits: Backoff: wait longer after each failure.
5. Agent step: It retries: Same request, safe to repeat.
6. Output: The request succeeds: Or your app gives up and logs it.

Notice the wait. Everything useful happens between the 429 and the retry.

## What does a 429 error mean?

HTTP status 429 means "Too Many Requests", so you've sent more calls than the service allows in a period. RFC 6585 defined it in April 2012. The thing to do is wait and then retry. If the reply includes a Retry-After value (a reply header that says how long to wait), wait at least that long. Retry-After is defined in RFC 9110.

## Rate limit vs quota vs throttling: what is the difference?

The words overlap, so here's how this page splits them up.

- **Rate limit:** a cap per time window, such as per minute or per second. If you hit it, it clears after the window.
- **Quota:** a total allowance over a longer period, such as per month. If you hit it, you're usually waiting for the next period or paying for more. You can hit one without the other.
- **Throttling:** this is the act of slowing callers down, sometimes without rejecting them, whereas a limit rejects what's over.
- **Token limit:** many AI APIs limit tokens per minute as well as requests. Tokens measure how much text there is, not calls. Go and read each vendor's definition.

In a gateway, "rate limit" can also mean a spending cap. For money limits, see [what are AI credit overages?](https://lowob.com/research/what-are-ai-credit-overages/)

## How do you handle a rate limit?

Back off and retry, but only when it's safe. These are the rules to copy into your build notes:

```
on 429 or 503:
  wait = server's Retry-After if present, else 1s, 2s, 4s, 8s (plus a little random jitter)
  retry up to 5 times, then stop and log
only retry requests that are safe to repeat (reads, or writes with an idempotency key)
```

It also helps to batch work, cache replies, and set a spend and call cap on every agent run. The jitter (that bit of random delay) matters, because without it many clients that were told to wait the same time all come back at once.

It's worth doing the sums on those waits before you copy them. Without a Retry-After value, five retries that start at 1 second and double each time wait 1, 2, 4, 8 and 16 seconds, which is 31 seconds in total. If the limit is counted per minute, your app can give up before the window has even cleared, so start at a longer wait or allow more retries. The size of the job matters too. In the example above, 500 updates at 100 a minute need five windows, so the job takes at least four minutes however well the retries are written. If the service lets you send 50 records in one call, the same job is 10 calls and never gets near the limit. That's why it's better to look for a batch option first and tune the retries second.

## How it came about

HTTP status 429 was defined in RFC 6585 (April 2012) by Mark Nottingham and Roy Fielding. Rate limits themselves have no single inventor, and **lowob** found no source for the earliest ones on web APIs. The point of a limit is that one noisy caller can overwhelm a popular API, so it protects the service and keeps shared capacity fair. Callers need a standard signal to know they were limited and when to try again.

| Date | Milestone | Source |
| --- | --- | --- |
| Apr 2012 | RFC 6585 defines HTTP status 429, Too Many Requests | [RFC 6585](https://www.rfc-editor.org/info/rfc6585) |
| Jul 28, 2026 | MCP 2026-07-28 adds ttlMs and cacheScope to list results so clients can cache and reduce polling | [MCP repository](https://github.com/modelcontextprotocol/modelcontextprotocol), 2026-07-28 changelog |
| Oct 1, 2026 | Zapier Agents help article states a daily rate limit of 500 messages per day | [Zapier help](https://help.zapier.com/hc/en-us/articles/24393442652557) |
| Nov 20, 2026 | IETF Internet-Draft "RateLimit header fields for HTTP" reaches version 12. It defines RateLimit-Policy, RateLimit and RateLimit-Partition, and is still a draft | [IETF Datatracker](https://datatracker.ietf.org/doc/draft-ietf-httpapi-ratelimit-headers/) |
| Dec 20, 2026 | Cloudflare Workers Free plan: 100,000 requests a day. The Claude Agent SDK offers max_turns and max_budget_usd as per-run caps | Cloudflare Workers pricing docs; Claude Agent SDK types, as read |

Where it stands today, most commercial APIs enforce limits and reply with 429 when you exceed them. There's no standard for the headers yet, so until the draft becomes an RFC you'll need to go by each API's own docs for its headers, windows and numbers, and that includes the AI model providers.

## Why do AI agents hit rate limits, and how do you cap them?

One task can trigger many calls, and agents loop, so a single request to "update all records" can become hundreds of API calls. Set a cap on turns and spend, batch where you can, and let a gateway enforce limits across all your agents. For more on that last part, see [what is an LLM gateway?](https://lowob.com/research/what-is-an-llm-gateway/), [best LLM gateways](https://lowob.com/research/best-llm-gateways/) and [what is an agent loop?](https://lowob.com/research/what-is-an-agent-loop/)

Limits get enforced in three places: at the service, at a gateway in front of it, and in the SDK on your side (the per-run caps above). Do rate limits apply to MCP servers? They apply to the APIs behind them, and servers may add their own. The [MCP specification](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) says servers must rate limit tool calls but doesn't say how.

## What lowob would do

Ask each vendor your agents call what the rate limit is per key. Then set a cap on your own side that's lower than theirs, so your agents slow down before the vendor has to tell them to. Log every 429 for a month and you'll see which key hits the wall first.

## Common questions

### What does a 429 error mean?

It means "Too Many Requests", so you've sent more calls than the service allows in a period. Wait, then retry.

### What is the difference between a rate limit and a quota?

A rate limit caps speed, such as 100 requests a minute, while a quota caps a total, such as 10,000 requests a month. Services often have both.

### Is there a standard for rate limit headers?

Not yet. The IETF has a draft at version 12 as of November 20, 2026. Until it becomes an RFC, each API's headers differ.

### Why do AI agents hit rate limits?

It's because one task can trigger many calls, and agents loop.

### Is a rate limit the same as a paywall?

No. A rate limit protects capacity, and a paywall controls who can use the service.

### Can I raise a rate limit?

Often, on a higher plan or by asking the vendor.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Ask each vendor your agents call what the limit is per key, and set your own cap below it. If 429s are already showing up in your logs, bring a week of them to a call with a note on which job set them off.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-what-is-a-rate-limit) Starts with a free one-hour consultation.

## Sources

- [RFC 6585, Additional HTTP Status Codes, rfc-editor.org](https://www.rfc-editor.org/info/rfc6585)
- [RateLimit header fields for HTTP, IETF Datatracker](https://datatracker.ietf.org/doc/draft-ietf-httpapi-ratelimit-headers/)
- [Model Context Protocol specification repository, 2026-07-28 changelog](https://github.com/modelcontextprotocol/modelcontextprotocol)
- [Zapier Agents help article](https://help.zapier.com/hc/en-us/articles/24393442652557)
- Related on **lowob**: [What is an LLM gateway?](https://lowob.com/research/what-is-an-llm-gateway/), [Best LLM gateways](https://lowob.com/research/best-llm-gateways/), [What is an agent loop?](https://lowob.com/research/what-is-an-agent-loop/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is a Rate Limit?. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-a-rate-limit/](https://lowob.com/research/what-is-a-rate-limit/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Linked the MCP rule on rate limiting tool calls and added how long the retry waits add up to.
- December 20, 2026: First published.
