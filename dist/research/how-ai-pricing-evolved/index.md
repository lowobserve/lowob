# How AI pricing evolved: from per-seat to tokens to credits

Source: https://lowob.com/research/how-ai-pricing-evolved/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: A dated history of AI pricing: the $20 seat, per-token APIs, $30 Copilot seats, credits and per-outcome fees, with primary sources and live price data.

**AI pricing is the set of units vendors use to charge for AI: seats (per user), tokens (per unit of text processed), credits (a vendor's own prepaid currency), and outcomes (per finished result).** Tokens came first. OpenAI's API opened in June 2020 as a free beta, with [token plans from that October](https://thenextweb.com/news/openai-reveals-the-pricing-plans-for-its-api-and-it-aint-cheap). Assistant apps then anchored on a $20 monthly seat from February 2023, and since 2024 business software has added credits and per-outcome fees on top of seats.

**IN SHORT:** AI started with paying per word processed, then added paying per person, and then paying in a vendor's own credits or per job done. Each new unit got added on top of the old ones, so a 2026 bill often has a seat, a meter and an overage rule, and the seat price often tells you the least about what you'll pay.

## Key facts

| Fact | Detail |
| --- | --- |
| Units | Seat, token, credit, action, outcome (resolution) |
| Early token-priced model API | OpenAI's API, opened June 11, 2020 as a free beta, with token plans from October 1, 2020 ([OpenAI](https://openai.com/index/openai-api/), [The Next Web](https://thenextweb.com/news/openai-reveals-the-pricing-plans-for-its-api-and-it-aint-cheap)) |
| Assistant seat anchor | $20 a month, ChatGPT Plus, February 1, 2023 ([OpenAI](https://openai.com/index/chatgpt-plus/)) |
| Business seat anchor | $30 per user per month, Microsoft 365 Copilot, announced July 18, 2023 ([Microsoft](https://blogs.microsoft.com/blog/2023/07/18/furthering-our-ai-ambitions-announcing-bing-chat-enterprise-and-microsoft-365-copilot-pricing/)) |
| API price spread, December 2026 | $0.10 to $8.00 per million input tokens ([**lowob** prices page](https://lowob.com/research/ground-control/prices/)) |
| Credit prices, December 2026 | $0.005 at Salesforce, about $0.008 at Microsoft, $0.010 at HubSpot ([AI credits explained](https://lowob.com/research/ai-credits-explained/)) |
| Hybrid is common | 37% of software companies per **lowob**'s [pricing statistics](https://lowob.com/research/ai-pricing-statistics-2026/); 11 of 26 products in the [AI Pricing Index](https://lowob.com/research/ai-pricing-index/) pair a seat with a meter |

![AI pricing began with per-token APIs in 2020, added the $20 and $30 seats in 2023, and by 2026 layered credits, usage and per-outcome meters on top of seats.](https://lowob.com/assets/research/visuals/how-ai-pricing-evolved-1.svg)

AI pricing added a new unit every couple of years, and kept the old ones

Text version of this visual

1. Jun 11, 2020 (origin): OpenAI API opens, token plans from October. Source: openai.com and thenextweb.com.
2. Feb 1, 2023 (release): $20 assistant seat. Source: openai.com.
3. Jul 18, 2023 (release): $30 business seat. Source: blogs.microsoft.com.
4. Nov 6, 2023 (shift): GPT-4 Turbo 2-3x cheaper. Source: openai.com.
5. Aug 14, 2024 (shift): Prompt caching discount. Source: anthropic-sdk changelog.
6. Jun 1, 2026 (shift): Copilot plans move to usage billing. Source: **lowob** usage-pricing page.
7. Dec 13, 2026 (adoption): Credits $0.005-$0.010. Source: **lowob** credit benchmarks.
8. Jan 5, 2027 (shift): MCP tool calls metered (Zapier). Source: **lowob** prices page.
9. Now, Dec 2026: Where it stands: seat + meter; prices change monthly

## How it came about

AI pricing evolved from per-token API fees (OpenAI, 2020) and the $20-a-month assistant seat (ChatGPT Plus, February 1, 2023) to $30 business seats (Microsoft 365 Copilot, announced July 18, 2023), and then to credits and per-outcome fees layered on seats by 2025 and 2026. "Read" means the primary record was read on December 20, 2026. Rows marked "per **lowob** page" rest on its own pages, which carry their own sources.

| Date | Milestone | Unit | Source | Evidence |
| --- | --- | --- | --- | --- |
| June 11, 2020 | OpenAI's API opens: GPT-3 models through a "text in, text out" interface, free in beta. Token plans follow on October 1, including $100 a month for 2 million tokens and 8 cents per extra 1,000. | Tokens | [OpenAI](https://openai.com/index/openai-api/), [The Next Web](https://thenextweb.com/news/openai-reveals-the-pricing-plans-for-its-api-and-it-aint-cheap) | Page read. Plans are from a September 3, 2020 press report |
| February 1, 2023 | ChatGPT Plus at $20 a month, the consumer AI seat price many assistants still match. | Seat | [OpenAI](https://openai.com/index/chatgpt-plus/) | Read |
| March 2023 | `gpt-3.5-turbo` in the API at $0.002 per 1,000 tokens, "10x cheaper" than earlier GPT-3.5 models. | Tokens | [OpenAI](https://openai.com/index/introducing-chatgpt-and-whisper-apis/) | Price read. Exact date not confirmed; the page shows only an update date |
| June 13, 2023 | `gpt-3.5-turbo` input cut 25% to $0.0015 per 1,000 tokens; embeddings cut 75%. | Tokens | [OpenAI](https://openai.com/index/function-calling-and-other-api-updates/) | Read |
| July 18, 2023 | Microsoft 365 Copilot priced at $30 per user per month for E3, E5, Business Standard and Business Premium. | Seat | [Microsoft](https://blogs.microsoft.com/blog/2023/07/18/furthering-our-ai-ambitions-announcing-bing-chat-enterprise-and-microsoft-365-copilot-pricing/) | Read |
| November 6, 2023 | GPT-4 Turbo at $0.01 input and $0.03 output per 1,000 tokens, about 3 times and 2 times cheaper than GPT-4. | Tokens | [OpenAI](https://openai.com/index/new-models-and-developer-products-announced-at-devday/) | Read |
| April 15, 2024 | OpenAI's SDK adds the Batch API, a discounted, asynchronous option. | Tokens (discount) | [openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md) | SDK date read. Discount size not confirmed here |
| August 14, 2024 | Anthropic adds prompt caching in beta: repeated input is billed at a lower rate. | Tokens (discount) | [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) | SDK date read |
| October 8, 2024 | Anthropic adds the Message Batches API. | Tokens (discount) | [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) | Read |
| May 18, 2026 | Zendesk counts only LLM-verified resolutions against its resolution meter. | Outcome | [outcome-based pricing](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/) | Per **lowob** page. Zendesk's own page not re-read |
| June 1, 2026 | GitHub moves every Copilot plan to usage-based billing. | Usage on seats | [usage-based pricing](https://lowob.com/research/what-is-usage-based-pricing-for-ai/) | Per **lowob** page |
| December 13, 2026 | Published credit prices: $0.005 (Salesforce), about $0.008 (Microsoft), $0.010 (HubSpot). A resolved conversation runs $0.50 to $2.00. | Credits, outcomes | [credit benchmarks](https://lowob.com/research/ai-credit-cost-benchmarks-2027/) | Per **lowob** page |
| December 15, 2026 | On **lowob**'s prices page, input runs from $0.10 (Claude Haiku 5.5, GPT-6 Luna, Ministral 3 3B) to $8 (Claude Fable 5.2, GPT-6.3 Astra) per million tokens, and output from $0.10 (Ministral 3 3B) to $40. | Tokens | [prices page](https://lowob.com/research/ground-control/prices/) | Read |
| January 1, 2027 (scheduled) | Gemini 3.8 Flash and 3.6 Flash double to $1.50 / $7.50. Microsoft 365 Copilot Business's promotional $18 ends after December 31, 2026, against a $21 list price. | Tokens, seat | [prices page](https://lowob.com/research/ground-control/prices/) | Read |

![How AI pricing connects to the terms around it. The term AI pricing sits in the middle, linked to seat, token, credit, overage, burn rate, hybrid pricing, outcome pricing, prompt caching.](https://lowob.com/assets/research/visuals/how-ai-pricing-evolved-2.svg)

How AI pricing connects to the terms around it

Text version of this visual

- The term: AI pricing
- Related: seat
- Related: token
- Related: credit
- Related: overage
- Related: burn rate
- Related: hybrid pricing
- Related: outcome pricing
- Related: prompt caching
- Related: batch discount

## Why did the units keep changing?

1. **APIs inherited cloud pricing.** Model APIs ran on metered GPUs, so they charged the way cloud services do, by the unit of compute, which here is the token.
2. **Apps inherited SaaS pricing.** Assistants were sold to people, so they used the seat. $20 in February 2023 became the anchor, and Microsoft's $30 business seat in July 2023 did the same for enterprise.
3. **Costs fell fast, so units got finer.** Token prices dropped again and again, with a 25% cut in June 2023 and then GPT-4 Turbo at two to three times cheaper in November 2023. Batch and caching discounts in 2024 meant your bill depended on how you call the model, and not only on how much.
4. **Agents broke the seat.** One agent can do many people's work, and heavy users cost far more to serve than light ones, so vendors added meters on top of seats.
5. **Credits solved a seller's problem.** With one prepaid currency, a vendor can price a cheap answer and an expensive agent run differently without adding invoice lines, though it also makes comparing harder for you. See [AI credits explained](https://lowob.com/research/ai-credits-explained/).
6. **Outcomes need a countable result.** Per-resolution pricing took hold first in customer service, where a resolved ticket is easy to count.

## Where does AI pricing stand in December 2026?

Among software companies, hybrid is the most common setup right now, meaning a seat or platform fee plus a meter. It's at 37% in one 2026 survey, and at 11 of the 26 products in **lowob**'s index. AI builders lean more on usage, which 42% of them charge by in a separate survey ([pricing statistics](https://lowob.com/research/ai-pricing-statistics-2026/)). Prices can also change from one month to the next instead of waiting for renewal. **lowob** logged 12 AI pricing changes between November 9 and December 15, 2026, including Gemini 4 Carbon doubling to $4 / $20 on December 1 ([December 2026 changes](https://lowob.com/research/ai-pricing-changes-december-2026/)).

Model choice has become the biggest lever on cost. Within one vendor, the cheapest and most expensive tiers sit about 80 times apart: Claude Haiku 5.5 is $0.10 per million input tokens against $8.00 for Claude Fable 5.2, and OpenAI's GPT-6 Luna is $0.10 against $8.00 for GPT-6.3 Astra. New meters keep appearing, too. Zapier will count each successful MCP tool call as one task from January 5, 2027 ([prices page](https://lowob.com/research/ground-control/prices/)). For where this is heading, see [AI pricing in 2027](https://lowob.com/research/ai-pricing-2027/).

## What does one support task cost under each unit?

Here's a **lowob** worked example that prices one finished support task four ways. The figures are list prices as of December 2026, and you should treat the seat line as illustrative.

| Unit | How **lowob** priced it | Cost per task |
| --- | --- | --- |
| Seat share | A $20 seat that handles 333 tasks a month (the illustrative figure from **lowob**'s [seat-pricing page](https://lowob.com/research/what-is-seat-based-pricing-for-ai/)) | About $0.06 |
| Tokens | 3,000 input and 500 output tokens: Claude Haiku 5.5 at $0.10 / $0.50 per million is $0.00055; Claude Fable 5.2 at $8 / $40 per million is $0.044 | $0.0006 to $0.044, model cost only |
| Credits | HubSpot: 50 credits per resolved conversation at $0.010 ([AI credits explained](https://lowob.com/research/ai-credits-explained/)) | $0.50 |
| Per resolution | Fin: $0.99 per outcome ([AI credits explained](https://lowob.com/research/ai-credits-explained/)) | $0.99 |

The token line is only the cost of the model call, with no vendor tooling or margin on top, and that gap is the point. A support task costs from under a tenth of a cent to about 4 cents in model fees, but the price you pay depends on which unit the vendor chose to sell. See [per-resolution vs per-outcome pricing](https://lowob.com/research/per-resolution-vs-per-outcome-pricing/).

## What did it look like for a team?

Say it's 2023 and your team pays $20 per person for an assistant. That's the whole bill. By 2026 the same team pays a seat fee plus credits, and in a month where an agent resolves 5,000 support conversations, the credits decide the invoice. At HubSpot's $0.50 each that's $2,500, as much as 125 seats at $20.

## What gets mixed up?

- **Credits vs tokens.** Tokens measure text a model processes. Credits are a vendor's currency that may bundle many tokens, tool calls or actions.
- **Usage-based vs outcome-based.** Usage charges for work attempted. Outcome charges only for a defined result.
- **List price vs effective price.** Caching, batch discounts and long-prompt surcharges can move the effective price far from the list.

## What we'd do

1. **Ask every vendor three questions.** For your task, what is (1) the price of one unit of the meter, (2) how many units one finished task uses on average, and (3) what happens when your balance runs out: blocked, overage at what rate, or auto top-up?
2. **Budget per finished task, not per seat or per credit.** Use the [AI credit cost calculator](https://lowob.com/research/ai-credit-cost-calculator/) and the [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/).
3. **Put a price-change clause in your contracts.** Vendors now change prices between renewals.
4. **Choose the unit that fits the work.** [Seats, usage or outcomes](https://lowob.com/research/seats-usage-or-outcomes/) gives the decision rule.

## Common questions

### Why is AI priced per token?

Model APIs run on metered compute, and tokens are the unit of work. OpenAI's API has sold token plans [since October 2020](https://thenextweb.com/news/openai-reveals-the-pricing-plans-for-its-api-and-it-aint-cheap), a few months after it opened.

### Why do most AI assistants cost $20 a month?

ChatGPT Plus set that price on February 1, 2023, and several competitors landed on the same number. See [Claude vs ChatGPT vs Grok vs Muse plans](https://lowob.com/research/claude-vs-chatgpt-vs-grok-vs-muse-plans/).

### What replaced per-seat pricing?

Nothing has fully replaced it. Seats now usually come with a meter such as credits, actions or resolutions.

### Are AI prices going down?

Per-token prices for a given capability have fallen a long way. In 2020, extra tokens on OpenAI's $100 plan cost 8 cents per 1,000, which is $80 per million, and by December 2026 the most expensive input on **lowob**'s prices page is $8. But vendors also raise prices on new tiers, and Gemini 4 Carbon doubled on December 1, 2026. So check the date on any number.

### What is an AI credit?

A vendor's own prepaid currency, where each AI action deducts a set number. In December 2026 one credit costs $0.005 at Salesforce and $0.010 at HubSpot.

### When did Microsoft 365 Copilot cost $30?

Microsoft announced the $30 per user per month price on July 18, 2023, for E3, E5, Business Standard and Business Premium customers.

### How much did the first ChatGPT API cost?

`gpt-3.5-turbo` launched at $0.002 per 1,000 tokens, which OpenAI said was 10 times cheaper than its earlier GPT-3.5 models.

### What is outcome-based AI pricing?

Paying per defined result, such as a resolved support conversation. Fin charges $0.99 per outcome as of December 13, 2026. See [outcome-based pricing for AI](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/).

## Next move

Take your largest AI invoice and divide it by the number of tasks it finished last month. If the vendor can't give you that count, sort it out before you renew, because the price per finished task is what you'd compare with anyone else's.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-how-ai-pricing-evolved) Starts with a free one-hour consultation.

## Sources

- OpenAI: [GPT-3 API](https://openai.com/index/openai-api/), [ChatGPT Plus](https://openai.com/index/chatgpt-plus/), [ChatGPT and Whisper APIs](https://openai.com/index/introducing-chatgpt-and-whisper-apis/), [function calling and API updates](https://openai.com/index/function-calling-and-other-api-updates/), [DevDay](https://openai.com/index/new-models-and-developer-products-announced-at-devday/), [openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md)
- [Microsoft, Copilot pricing announcement](https://blogs.microsoft.com/blog/2023/07/18/furthering-our-ai-ambitions-announcing-bing-chat-enterprise-and-microsoft-365-copilot-pricing/)
- [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md)
- **lowob** pages: [prices](https://lowob.com/research/ground-control/prices/), [AI credits explained](https://lowob.com/research/ai-credits-explained/), [credit benchmarks](https://lowob.com/research/ai-credit-cost-benchmarks-2027/), [pricing statistics](https://lowob.com/research/ai-pricing-statistics-2026/), [AI Pricing Index](https://lowob.com/research/ai-pricing-index/), [December 2026 changes](https://lowob.com/research/ai-pricing-changes-december-2026/), [seat-based pricing](https://lowob.com/research/what-is-seat-based-pricing-for-ai/), [usage-based pricing](https://lowob.com/research/what-is-usage-based-pricing-for-ai/), [outcome-based pricing](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/)
- Related reading: [credit-based pricing](https://lowob.com/research/credit-based-pricing/), [what are AI credit overages](https://lowob.com/research/what-are-ai-credit-overages/), [do AI credits roll over](https://lowob.com/research/do-ai-credits-roll-over/), [can you negotiate AI credits](https://lowob.com/research/can-you-negotiate-ai-credits/), [what is hybrid pricing for AI](https://lowob.com/research/what-is-hybrid-pricing-for-ai/)

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How AI pricing evolved: from per-seat to tokens to credits. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/how-ai-pricing-evolved/](https://lowob.com/research/how-ai-pricing-evolved/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Narrowed the hybrid pricing claim to software companies, and added that 42% of surveyed AI builders charge by usage.
- December 23, 2026: Corrected the start of token pricing at OpenAI from June to October 2020, and the order in which seats and tokens arrived.
- December 20, 2026: First published.
