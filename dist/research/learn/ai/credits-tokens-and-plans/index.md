# Module 6: Credits, tokens and plans: what you're actually paying for

Source: https://lowob.com/research/learn/ai/credits-tokens-and-plans/
Publisher: lowob (https://lowob.com)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14

> Summary: A $20 AI plan buys a usage allowance that resets, not a fixed number of messages. One task priced step by step (about 9 cents) and when upgrading pays.

AI pricing pages say "expanded," "5x" and "credits," and rarely how much work the money buys. This module translates them, with one worked cost example.

**IN SHORT:** A $20 AI plan buys access to stronger models inside a usage allowance that resets, often every five hours and every week. None of the big four prints it as a fixed number. The API is metered per token instead. Credits are a vendor's own currency, and per-outcome pricing charges per finished result. Start at $20 and upgrade only when real work hits the limit.

## What are you paying for when you buy an AI plan?

Computing time on someone else's servers. Longer, harder requests cost more to run, and each way of buying passes that cost on differently:

| How you buy | Who it's for | How you pay | What you get |
|---|---|---|---|
| **Consumer plan** (Free, Plus, Pro) | One person | Flat monthly fee | The chat app, with an allowance that resets |
| **Team or business plan** (ChatGPT Business, Claude Team) | Teams and companies | Per seat (per person) per month | The same apps, plus admin controls and business data terms |
| **API** (application programming interface) | Developers | Per token used | The models from your own code; no chat app |

The model behind each can be the same. What changes is who owns the account, how usage is counted and which data terms apply ([Module 5](https://lowob.com/research/learn/ai/what-never-to-paste-into-ai/) covers the data side).

## What do usage limits mean on a $20 plan?

The plan has a ceiling, the vendor decides how high it is, and none of them will give you a fixed number. All three labs meter the same way: an allowance that refills about every five hours, inside a weekly cap, measured in computing effort instead of messages. Anthropic says Claude Pro has "no fixed message count." OpenAI publishes estimated messages per five hours for ChatGPT Plus and adds that they "are not fixed message limits." Google calls Gemini's limits compute-based.

Two things burn an allowance fastest: **long conversations**, because the model re-reads more before each reply, and **heavy features** such as deep research, agents, images and the top model. Vendor by vendor detail is in [How much AI usage do you actually get?](https://lowob.com/research/how-much-ai-usage-do-you-get/) and [What is hiding inside an AI subscription?](https://lowob.com/research/what-is-hiding-inside-an-ai-subscription/)

## Credits, tokens and per-outcome pricing, in plain words

Four units show up on pricing pages:

- **Tokens.** The raw unit a model reads and writes, a piece of a word. In English, 100 tokens is about 75 words. API prices are quoted per million tokens, with reading (input) cheaper than writing (output). More in [What is a token in AI?](https://lowob.com/research/what-is-a-token-in-ai/) and [Module 4](https://lowob.com/research/learn/ai/tokens-and-context-windows/).
- **Credits.** A currency the vendor invents to meter its own features; each action deducts some from a pool. Google says Gemini app users can buy AI credits to extend their limits; OpenAI's pricing page says "Enterprise and Business can purchase credits for more access." The price per credit means little until you know how many each action burns. See [AI credits explained](https://lowob.com/research/ai-credits-explained/).
- **Per-outcome pricing.** You pay per finished result. Fin, a customer-support AI agent, charges "$0.99 per outcome," counted when a customer confirms the issue is resolved, does not ask for more help, or Fin completes a set workflow. See [What is outcome-based pricing for AI?](https://lowob.com/research/what-is-outcome-based-pricing-for-ai/)
- **Seats.** One paid user on a team plan, priced per month.

Test any pricing page with three questions: what is one unit, how many does a typical task use, and what happens when they run out?

## What do ChatGPT, Claude, Gemini and Copilot cost in December 2026?

The useful fact is how similar they are. Every one of the big four has a free tier, a tier at about $20 a month where most people should start, and a team plan at $20 to $30 a user. US list prices per month before tax, checked on vendor pages December 14, 2026:

| | Free | The $20 tier | Team or business, per user |
|---|---|---|---|
| **ChatGPT** (OpenAI) | $0 | Plus, $20 | Business, $25 monthly or $20 billed annually |
| **Claude** (Anthropic) | $0 | Pro, $20 monthly or $17 a month billed annually | Team, $25 monthly or $20 billed annually |
| **Gemini** (Google) | $0 | Google AI Pro, $19.99 | Sold through Google Workspace |
| **Microsoft Copilot** | Free Copilot app | Microsoft 365 Premium, $19.99 | Microsoft 365 Copilot, $30, paid yearly |

Below $20 there are cheaper entry tiers (ChatGPT Go at $8, Google AI Plus at $4.99, Microsoft 365 Personal at $9.99). Above it, the heavy-use tiers run about $100 to $200 a month at all three AI labs, and ChatGPT Pro goes to $500. The chart shows the full ladder. Prices move, so the plan-by-plan pages carry the current detail: [ChatGPT plans explained](https://lowob.com/research/chatgpt-plans-explained/), [Claude plans explained](https://lowob.com/research/claude-plans-explained/) and, for xAI, [Grok plans explained](https://lowob.com/research/grok-plans-explained/).

![Chart: horizontal price ladder, one row per vendor (ChatGPT, Claude, Gemini, Microsoft Copilot), x-axis US dollars per month from $0 to $500, with the scale compressed above $25. Dots mark each individual tier: ChatGPT $0, $8, $20, $100, $200, $500; Claude $0, $20, $100, $200; Gemini $0, $4.99, $19.99, $99.99, $199.99; Microsoft 365 $0, $9.99, $12.99, $19.99. A vertical band at $20 is labeled "where most people start."](https://lowob.com/assets/research/learn-ai/credits-tokens-and-plans-1.svg)

## Worked example: what does one task cost?

*Illustrative.* You want a 450-word brief from a 6,000-word client call transcript, then ask three short follow-ups. API prices per million tokens, from Anthropic in December 2026: Sonnet 5.5 at $2 input and $10 output.

**Step 1: turn words into tokens.** At 100 tokens per 75 words, 6,000 words is about 8,000 tokens. Add 200 tokens of instructions: about **8,200 input tokens**. The 450-word brief is about **600 output tokens**.

**Step 2: price the first reply.** 8,200 × $2 ÷ 1,000,000 = $0.0164. 600 × $10 ÷ 1,000,000 = $0.0060. Total: about **2 cents**.

**Step 3: add the follow-ups.** Each one re-reads the whole conversation so far. Three follow-ups read about 8,850, 9,200 and 9,550 tokens (27,600 in all) and write about 300 each (900 in all): $0.0552 + $0.0090 = about **6 cents**.

**Total: about 9 cents** ($0.0866). The same job costs about 17 cents on Opus 5.5 ($4 and $20) and under half a cent on Haiku 5.5 ($0.10 and $0.50).

**What it means.** Twenty a week is about 87 a month (20 × 52 ÷ 12), roughly $7.50 on Sonnet 5.5. The follow-ups cost about three times the first answer, so long chats are where money and limits go. The API wins on cost for a steady, repeatable job built into a tool; a $20 plan wins for everything else, with the app, search and files included and no surprise bills. Run your own numbers in the [AI credit cost calculator](https://lowob.com/research/ai-credit-cost-calculator/).

## When does an upgrade pay?

When the limit costs more than the upgrade. Going from $20 to $100 costs $80 more a month. At $100 an hour, that pays once waiting for resets costs more than 48 minutes a month ($80 ÷ $100 = 0.8 hours).

**It pays when** ordinary work hits the limit several times a week, even in short chats; when a tool you need sits only on the higher tier; or when two or more people share work data, where a team plan adds admin controls and business data terms for about the same per-seat price.

**It doesn't when** limits hit only in one long, file-heavy chat (start a new chat with a short summary), when answers are poor (usually a prompt problem; see [Module 2](https://lowob.com/research/learn/ai/good-prompts-vs-bad-prompts/)), or when use is occasional.

> **Good vs bad**
>
> **Bad:** You hit the Claude Pro limit on day three, in a 200-message chat with eight PDFs attached, and upgrade straight to the $200 tier. A month later, the same habit hits the weekly cap again.
>
> **Good:** You start a fresh chat per task, paste only the pages that matter and watch the usage meter for a normal week. The limit is hit twice, both in monthly reporting. Moving reporting to the everyday model fixes it for $0.

## Hand over, check, keep

- **Hand over:** the cheap, frequent work. At about 9 cents a run, a transcript brief is not where your money goes; your checking time is.
- **Check yourself:** the usage meter after a normal week, and the three questions on any pricing page: what is one unit, how many does a task use, what happens when they run out.
- **Keep by hand:** the upgrade decision. Do the break-even math before you move up a tier, and never upgrade to fix a habit a fresh chat would fix.

**Practice: add to your list.** In 10 minutes: find your AI app's usage meter in settings and note the percentage used after a normal day. Then take one task from your Hand over list, estimate words in and out, convert at 100 tokens per 75 words, and price it at $2 and $10 per million tokens. Write the cost per run beside the task, and compare it with your plan's cost per working day.

## Common questions

### What do you actually get on a $20 AI plan?
Stronger models and tools inside a usage allowance that resets, often every five hours and every week. Anthropic says Claude has no fixed message count; OpenAI calls its per-five-hour figures estimates. How far it stretches depends on how long and heavy your chats are.

### Is ChatGPT Plus or Claude Pro unlimited?
No. OpenAI's pricing page says "Limits apply" on Plus. Anthropic describes Pro as "more usage than Free," reset every five hours and every week. Both sell higher tiers, from $100 a month, mainly to raise those limits.

### What is the difference between credits and tokens?
A token is the raw unit a model reads and writes, about three quarters of an English word; API prices are quoted per million tokens. A credit is a currency a vendor invents to meter its own features, so always check how many credits an action burns.

### Is the API cheaper than a ChatGPT or Claude subscription?
For a light, repeatable job, often yes: summarizing a long transcript on Claude Sonnet 5.5 costs about 9 cents at December 2026 prices. But the API has no chat app and costs scale with every token. Most individuals get better value from a $20 plan.

### When should I upgrade from a $20 plan?
When ordinary work hits the limit several times a week, or a tool you need sits only on a higher tier. First rule out long chats and oversized files. Then compare the extra cost with the time lost waiting for resets.

### Should a small team buy individual plans or a team plan?
A team plan for work data. ChatGPT Business and Claude Team cost $20 to $25 a seat, close to individual prices, and add admin controls plus a default of not training on your content.

## Sources
- [Claude pricing (Anthropic)](https://claude.com/pricing), accessed December 14, 2026
- [ChatGPT pricing (OpenAI)](https://chatgpt.com/pricing), accessed December 14, 2026
- [Pricing: ChatGPT plans and usage estimates (OpenAI docs)](https://learn.chatgpt.com/docs/pricing), accessed December 14, 2026
- [Google AI subscriptions (Gemini)](https://gemini.google/us/subscriptions/), accessed December 14, 2026
- [Google AI plans (Google One)](https://one.google.com/about/google-ai-plans/), accessed December 14, 2026
- [Compare all Microsoft 365 plans (Microsoft)](https://www.microsoft.com/en-us/microsoft-365/buy/compare-all-microsoft-365-products), accessed December 14, 2026
- [Microsoft 365 Copilot for enterprise (Microsoft)](https://www.microsoft.com/en-us/microsoft-365/copilot/enterprise), accessed December 14, 2026
- [Microsoft 365 Copilot for business (Microsoft)](https://www.microsoft.com/en-us/microsoft-365/business/copilot-for-microsoft-365), accessed December 14, 2026
- [What are tokens and how to count them? (OpenAI Help Center)](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), accessed December 14, 2026
- [Fin pricing (Fin)](https://fin.ai/pricing), accessed December 14, 2026

## Next move
Course home: [AI Without the Pitch](https://lowob.com/research/learn/ai/) · Previous: [Module 5: What to never paste into an AI](https://lowob.com/research/learn/ai/what-never-to-paste-into-ai/) · Next: [Module 7: Your first week with AI: five jobs to hand over](https://lowob.com/research/learn/ai/your-first-week-with-ai/)

Going deeper: [AI credits explained](https://lowob.com/research/ai-credits-explained/) · [ChatGPT plans explained](https://lowob.com/research/chatgpt-plans-explained/) · [Claude plans explained](https://lowob.com/research/claude-plans-explained/) · [How much AI usage do you get?](https://lowob.com/research/how-much-ai-usage-do-you-get/) · [What is hiding inside an AI subscription?](https://lowob.com/research/what-is-hiding-inside-an-ai-subscription/)

Free first step: run your own numbers in the [AI credit cost calculator](https://lowob.com/research/ai-credit-cost-calculator/).

Working out where AI fits in the business and what it should cost? **lowob** READ, starting from $2,000, set by scope on a free one-hour consultation. [Book **lowob** READ →](https://lowob.com/the-read/)
