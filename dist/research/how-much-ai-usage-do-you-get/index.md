# How much AI do you actually get for $20, $100 and $200 a month? (December 2026)

Source: https://lowob.com/research/how-much-ai-usage-do-you-get/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-12
Updated: 2026-12-23
Function: Strategy

> Summary: Claude and Grok sell usage as multiples of an unpublished base. ChatGPT prints no multiple for Pro. Meta prints 500M and 3B tokens a week. What it all means.

**Nobody outside the vendors can say exactly, because three of the four don't publish it. Anthropic and xAI sell usage as multiples of a base plan (5x and 10x at Claude; 4x, 15x and 50x at Grok) and keep the size of the base to themselves. OpenAI prints neither a multiple nor a weekly size for its three Pro tiers. Meta alone prints a weekly number: 500 million Muse tokens a week on the $20 plan and 3 billion on the $100 plan, in a unit it doesn't define. Prices and limits were checked December 12, 2026.**

**IN SHORT:** At three of the four vendors, a paid AI plan is like a glass of water with no volume printed on the side, and the higher tiers are more glasses of that same unlabeled size. Anthropic publishes multiples of Pro but no absolute figure, and xAI publishes multiples of its Plus pool. OpenAI publishes wide per-five-hour message ranges for Plus, with neither a multiple nor a size for its three Pro tiers, while Meta publishes weekly token counts without saying what a Muse token is. The only measurement you can rely on is your own, which means taking one normal week on the cheaper tier and keeping the usage meter open.

## Key facts

| Fact | Detail |
| --- | --- |
| Claude | Pro $20; Max $100 at 5x Pro; Ultra $200 at 10x Pro per week. Pro's allowance is not published ([Anthropic](https://claude.com/pricing)) |
| ChatGPT | Plus $20; Pro 100, Pro 200 and Pro 500 at $100, $200 and $500. No weekly size and no Pro multiple is published ([OpenAI](https://learn.chatgpt.com/docs/pricing)) |
| Grok | Plus $8; Premium $30 at 4x; Super $100 at 15x; Ultra $200 at 50x. The Plus pool's size is not published ([xAI](https://docs.grok.com/x-subscription/pricing)) |
| Muse | Power $20 with 500 million Muse tokens a week; Maximum $100 with 3 billion ([Meta](https://www.meta.com/help/subscriptions/1021145227643680/)) |

## What are you buying when you pay for a plan?

You're buying a capped amount of computing that resets on a schedule. Five terms cover most of what the pricing pages don't explain.

A **token** is the unit a model reads and writes in, and it's a piece of a word. This page uses a rule of thumb of about 750 English words per 1,000 tokens for typical model tokens, and reading and writing both count.

The **context window** is how much text a model can hold in view at once. Anthropic lists up to 1 million tokens on all Claude plans, depending on the model, which works out to about 555,000 words on the current Claude tokenizer (Anthropic). OpenAI lists 256K total on ChatGPT Plus and 400K on Pro.

A **usage window** is the period a limit gets counted over before it resets, so a five-hour window caps one sitting and a weekly window caps the total. Claude Pro and Max, ChatGPT Plus and Muse Code have both. Grok's paid plans only have a weekly one, and no shorter window was found for the Muse agent.

A **shared pool** means several features drain the same allowance. On Grok, one weekly pool covers chat, voice, image and video generation, the Grok Build coding agent and Grok Bot.

**Overage**, or a **top-up**, is usage you pay for after the included amount runs out. Vendors call it usage credits, credits or extra tokens, and it is priced separately from the plan.

## How big is one glass?

For three of the four, nobody outside the vendor knows, but you can still compare how many glasses each plan gives you.

Claude Pro is one glass, Max is five and Ultra is ten. Grok Plus is one glass, Premium four, Super fifteen and Ultra fifty, which is more of a bucket. Each vendor pours into a different glass, though, so Anthropic's 5x and xAI's 4x are multiples of two different unknowns, and you can't compare them with each other or turn them into messages, hours or finished tasks.

There's one test that works the same way on all four vendors. You divide a plan's monthly fee by the vendor's own pay-as-you-go price for its top model's output, which gives you the amount of text the fee would buy with no subscription. The chart draws that amount for every plan on one scale, counted in 90,000-word books at 750 words per 1,000 tokens.

![Every Claude, ChatGPT, Grok and Muse plan drawn as a glass on one scale: the monthly fee divided by the vendor's own API price for top-model output, in 90,000-word books. Claude Pro about 4 books, Max 21, Ultra 42. ChatGPT Plus about 4, Pro 100 21, Pro 200 42, Pro 500 104. Grok Plus about 11, Premium 42, Super 139, Ultra 278. Muse Power about 8, Maximum 42.](https://lowob.com/assets/research/batch-a/how-much-ai-usage-do-you-get-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: [Anthropic](https://claude.com/pricing), [OpenAI](https://developers.openai.com/api/docs/pricing), [xAI](https://docs.grok.com/developers/pricing.md) and [Meta](https://dev.meta.ai/docs/pricing-rate-limits) plan and API price pages, checked Dec 12, 2026;* ***lowob*** *arithmetic (illustrative)*

Treat each glass as a break-even floor, because a plan that gives you less than its glass costs more than paying as you go. Output is the most expensive kind of token, so real work that mixes in cheaper input buys more. The test only compares cost. Grok's glasses are the largest since grok-4.7 is the cheapest top model per token, and that says nothing about how the models compare in quality or how generous any allowance is.

| Plan | Monthly fee | Top model, output price per 1M tokens | Fee buys | In books |
| --- | --- | --- | --- | --- |
| Claude Pro | $20 | Fable 5.2, $40 | 0.5M tokens | about 4 |
| Claude Max | $100 | Fable 5.2, $40 | 2.5M tokens | about 21 |
| Claude Ultra | $200 | Fable 5.2, $40 | 5M tokens | about 42 |
| ChatGPT Plus | $20 | GPT-6.3 Astra, $40 | 0.5M tokens | about 4 |
| ChatGPT Pro 100 | $100 | GPT-6.3 Astra, $40 | 2.5M tokens | about 21 |
| ChatGPT Pro 200 | $200 | GPT-6.3 Astra, $40 | 5M tokens | about 42 |
| ChatGPT Pro 500 | $500 | GPT-6.3 Astra, $40 | 12.5M tokens | about 104 |
| Grok Plus | $8 | grok-4.7, $6 | 1.33M tokens | about 11 |
| Grok Premium | $30 | grok-4.7, $6 | 5M tokens | about 42 |
| Grok Super | $100 | grok-4.7, $6 | 16.7M tokens | about 139 |
| Grok Ultra | $200 | grok-4.7, $6 | 33.3M tokens | about 278 |
| Muse Power | $20 | Muse Wonder, $20 | 1M tokens | about 8 |
| Muse Maximum | $100 | Muse Wonder, $20 | 5M tokens | about 42 |

Table: **lowob** RESEARCH. Source: [Anthropic](https://claude.com/pricing), [OpenAI](https://developers.openai.com/api/docs/pricing), [xAI](https://docs.grok.com/developers/pricing.md) and [Meta](https://dev.meta.ai/docs/pricing-rate-limits) plan and API price pages, checked Dec 12, 2026; **lowob** arithmetic (illustrative). Books = tokens × 0.75 words ÷ 90,000. The grok-4.7 price is for prompts under 200,000 tokens. Claude Pro doesn't include Fable, which [runs on paid usage credits there](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan), so the Pro row shows what $20 buys at API prices and not what the plan gives you.

No vendor says whether a plan gives you more or less than its glass. The outside tests further down put heavy coding weeks on the $100 and $200 plans well above it, and here's what the vendors themselves say.

**Claude.** [Anthropic's pricing page](https://claude.com/pricing) sets Pro as the baseline, Max at 5x Pro per five hours and per week, and Ultra at 10x Pro per week with no five-hour limit for verified accounts. No absolute figure in tokens, messages or hours is published for any plan. Ultra is the former Max 20x plan, [renamed on October 30, 2026](https://claude.com/changelog/ultra-plan), which is where the "20x" in older articles comes from.

**ChatGPT.** OpenAI's current pages print no multiple for Pro. The [Pro tiers article](https://help.openai.com/articles/9793128) says Pro 100, Pro 200 and Pro 500 have no five-hour limit and gives no allowance size. Press reports at each launch put them at 5x, 20x and 25x of Plus (TechCrunch in April 2026, The New Stack in September). OpenAI confirms it doubled the Work and Codex allowance on Pro 100 and Pro 500 on October 29, without saying from what to what.

**Grok.** xAI's [pricing docs](https://docs.grok.com/x-subscription/pricing) give Plus as the base pool, Premium as 4x, Super as 15x and Ultra as 50x. No message, token or credit count is published, and the in-app meter is a percentage.

**Muse.** Meta's [help page](https://www.meta.com/help/subscriptions/1021145227643680/) prints 500 million Muse tokens a week for Power and 3 billion for Maximum, six times as much for five times the price. That is a volume printed on the side of the glass, in a unit Meta has not defined or converted to messages, tasks or hours.

The multiples do tell you one thing, which is the price per glass. You just divide the plan price by the stated multiple, so you don't need to know how big the glass is.

| Vendor | Price per 1x of the base, by tier | What it shows |
| --- | --- | --- |
| Claude (weekly) | $20 ÷ 1 = $20; $100 ÷ 5 = $20; $200 ÷ 10 = $20 | No volume discount |
| Grok | $8 ÷ 1 = $8.00; $30 ÷ 4 = $7.50; $100 ÷ 15 = $6.67; $200 ÷ 50 = $4.00 | A glass on Ultra costs half what it does on Plus |
| Muse (per 500M tokens a week) | $20 ÷ 1 = $20; $100 ÷ 6 = $16.67 | A small discount on Maximum |
| ChatGPT | Cannot be calculated | No multiple is published |

So on Claude, the case for $200 over $100 rests on getting rid of the five-hour limit and on a larger monthly API credit ($200 against $100). The weekly water costs $20 a glass on every tier.

## What does each vendor actually publish?

Each one publishes less than a buyer needs, and each publishes a different kind of number.

| Product | Tokens per week | Messages per 5 hours | Multiple of the base plan | Size of the base plan's week |
| --- | --- | --- | --- | --- |
| Claude | Not published | About 45 short, Pro (a help article's example) | 5x and 10x of Pro | Not published |
| ChatGPT | Not published | Plus: 18 to 150 on GPT-6.3 Astra | None for the three Pro tiers | Not published |
| Grok | Not published | No such window (weekly pool only) | 4x, 15x and 50x of Plus | Not published |
| Muse agent | 500M and 3B Muse tokens | No such window found | 6x, implied by the token figures | 500M Muse tokens (unit not defined) |
| Muse Code | Not published | 10 to 50 prompts on Everyday | 5x, 20x and 80x of Everyday | Not published |

*Table:* ***lowob*** *RESEARCH. Source: Anthropic, OpenAI, xAI and Meta plan and help pages (Dec 12, 2026)*

Prices below are US monthly prices before tax, checked December 12, 2026.

| Plan | Price | Published about usage (vendor's unit) | Not published | At the limit |
| --- | --- | --- | --- | --- |
| Claude Pro | $20 | "1x" baseline with five-hour and weekly limits | Any absolute amount | Wait for the reset, upgrade, or turn on usage credits at standard API rates |
| Claude Max | $100 | 5x Pro per five hours and per week | What 5x is five times of | Same |
| Claude Ultra | $200 | 10x Pro per week; no five-hour limit for verified accounts | Weekly amount; the temporary limit on unverified accounts | Same |
| ChatGPT Plus | $20 | Work and Codex: estimated local messages per five hours by model, such as 18 to 150 on GPT-6.3 Astra, "not fixed message limits" | Weekly size; everyday chat limits | Wait, continue on another available model, or buy credits |
| ChatGPT Pro 100, Pro 200, Pro 500 | $100, $200, $500 | "Unlimited" everyday Instant chat, voice and image creation within guardrails, though images count toward the shared allowance; no five-hour limit in Work and Codex; $500 is "highest included usage" | Allowance size; any multiple of Plus; Pro-model message counts | Wait or buy credits |
| Grok Plus | $8 | "Base pool", weekly | Size of the pool in any unit | Paid features pause until the weekly reset unless you top up or upgrade |
| Grok Premium, Super, Ultra | $30, $100, $200 | 4x, 15x, 50x Plus | Everything else, including the 720p video cap | Same |
| Muse Power | $20 | 500M "Muse tokens" per week | What a Muse token is; extra-token prices | Wait, upgrade, or buy extra tokens |
| Muse Maximum | $100 | 3B "Muse tokens" per week | Same | Same |
| Muse Code Everyday | $5 | 10 to 50 prompts every five hours, plus a weekly allowance | Weekly amount | Wait or upgrade |
| Muse Code High, Power, Maximum | $15, $50, $200 | 5x, 20x, 80x Everyday | Weekly amounts | Wait or upgrade; Maximum can only wait |

There are three caveats. An [Anthropic help article](https://support.claude.com/en/articles/8324991-about-claude-s-pro-plan-usage), still undated when it was re-read on December 13, gives an example of about 45 short messages per five hours on Pro with a lighter model. Meta hasn't put the free Muse allowance on a help page, and while press reports attribute 100 million tokens a week to Mark Zuckerberg at launch, they disagree about where he said it. Vendor pages also conflict with each other. Anthropic's Max usage article still describes a $200 tier at 20x per session, but its pricing page, which is the current position, says Ultra at 10x per week.

## What do the published numbers look like in real terms?

Wherever there is a number, it's large. Each conversion below is illustrative, which means it's plain arithmetic on a published figure with the assumptions stated.

**Muse as books.** Take 750 words per 1,000 tokens and call a book 90,000 words, a common length for a novel. Power's 500 million tokens × 0.75 is 375 million words, or about 4,200 books a week. Maximum's 3 billion × 0.75 is 2.25 billion words, or 25,000 books. Applying the rule to Muse is an assumption, because Meta has not said a Muse token equals a model token.

![Illustrative chart of Muse weekly allowances as stacks of books. Power, 500 million Muse tokens, is about 4,200 books of 90,000 words. Maximum, 3 billion Muse tokens, is about 25,000. The reported free allowance of 100 million is about 830.](https://lowob.com/assets/research/batch-a/how-much-ai-usage-do-you-get-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Meta Help Center (Power, Maximum), press reports (Free);* ***lowob*** *illustrative arithmetic*

Nobody needs 4,200 books a week read for them, and a token total doesn't tell you much about fresh work. In the outside coding tests of Claude and ChatGPT described further down, most of the tokens counted were cached input, meaning text the model had already been sent, and Meta hasn't said whether Muse tokens count the same way. There's one data point for Muse from Gizmodo, whose reporter built two small games, a website, 50 music variations and 50 animations, among other things, and saw Muse's own meter at about 6% of the free weekly allowance. If that allowance is the reported 100 million tokens, the session used about 6 million (100,000,000 × 0.06).

**ChatGPT Plus as a pace.** A five-hour window is 300 minutes. OpenAI's estimate of 18 to 150 messages on GPT-6.3 Astra works out to one message every 2 minutes at best (300 ÷ 150) and one every 16 to 17 minutes at worst (300 ÷ 18). The top of the range is about eight times the bottom, which shows how much the size of each request matters. Claude's 45-message example is one every 6 to 7 minutes (300 ÷ 45).

Every vendor except Meta also puts a price on usage past the plan.

| Vendor | Published rate | Illustrative: what a top-up buys |
| --- | --- | --- |
| Claude | Usage credits at standard API rates. Sonnet output is $10 per million tokens (same for 5.5 and 5.6); Fable 5.2 output is $40 | $20 ÷ $10 = 2 million Sonnet output tokens, about 1.5 million words. On Fable, $20 ÷ $40 = 0.5 million, about 375,000 words |
| ChatGPT | An August 2026 OpenAI post equates $100 with 2,500 credits, so $0.04 each. A typical Codex task on GPT-6.2 Sol uses about 2 to 15 credits | $20 ÷ $0.04 = 500 credits, or about 33 to 250 typical tasks (500 ÷ 15 and 500 ÷ 2) |
| Grok | Top-ups from $5 at API list rates. Grok 4.7 output is $6 per million tokens on prompts under 200K | $5 ÷ $6 = about 833,000 output tokens, about 625,000 words |
| Muse | Extra tokens are sold in the app; prices are not on Meta's page | Cannot be calculated |

The Claude and Grok rows only count output, and input gets billed too, so real work buys less. The $0.04 figure comes from a post about Business plans. [OpenAI's pricing doc](https://learn.chatgpt.com/docs/pricing) doesn't print a dollar value per credit, but its two rate lists point to the same number, since a million GPT-6.3 Astra output tokens cost 1,000 credits or $40. It also says credit prices depend on your plan, so check yours before you count on $0.04.

## What drains the glass faster?

The same plan can last you a week or an afternoon. Five things decide which, and each one is documented by at least one of the vendors.

**Long conversations and big inputs.** Anthropic says how fast a limit is reached depends on model, message length, attachments, conversation length and features. OpenAI says bigger inputs, higher reasoning effort and cloud tasks burn more of the Work and Codex allowance.

**Heavier models, and caps on them.** OpenAI gives [a separate estimate for each model](https://learn.chatgpt.com/docs/pricing). On Plus that runs from 5 to 45 messages per five hours on GPT-6 Astra, through 18 to 150 on the newer GPT-6.3 Astra, up to 350 to 3,000 on GPT-6 Luna. On Claude Max and Ultra, at most 50% of the weekly limit can go to Fable, the top model. Claude Pro leaves Fable out entirely, so each Fable message there is billed as usage credits at $8 input and $40 output per million tokens. ChatGPT meters its Pro models apart from everything else: a Business Standard seat gets 15 Pro-model messages a month and a Premium seat 50 a week.

**Speed modes.** OpenAI's Fast mode draws at 2 to 2.5 times the Standard rate depending on model, and Ultrafast at 8 times on GPT-6 Astra and GPT-6.1 Sol.

**Agents and coding tools.** Claude Code and Cowork draw on the same limits as Claude chat. ChatGPT Work and Codex share one allowance, and on Plus, Pro and Business ChatGPT conversations now draw on it too, apart from text replies on Instant ([OpenAI](https://learn.chatgpt.com/docs/pricing), read December 23, 2026). Grok Build and Grok Bot come out of the Grok pool.

**Image, video and shared pools.** Since June 2026 Grok has put chat, voice, image, video and coding into one weekly pool, and xAI says products burn it at different rates that it does not publish. A few video clips on Monday can leave less for code on Friday. User reports collected by the third-party site Roborhythms put one 10-second 720p video anywhere from about 2% to about 10% of a weekly pool.

## What have outside testers measured?

A handful of people have measured their own accounts. None of these are vendor figures, and each one only covers one person's workload.

- **Claude, Atlas ADE via Tech Bytes (November 14, 2026).** [One Ultra account](https://techbytes.app/posts/what-a-week-of-claude-code-holds-the-usage-meter/) doing long agentic coding ran through roughly 17 billion Opus cache-read tokens in a week, valued by the testers at about $1,200 to $3,700 at Opus 5.5 API list prices. The testers put that at about twice a Max week, a figure they derived from ratios and did not measure.
- **Claude, Alex Dobrushskiy (February 22 to March 1, 2026).** [Polling the usage meter](https://dev.to/alexdobrushskiy/claude-max-100-vs-200-what-you-actually-get-measured-not-guessed-3kjd) under coding agents, mostly on Opus, one full five-hour window on the $100 plan was about 8 to 9% of the week, or 11 to 12 full windows. That is 55 to 60 hours of flat-out agent work (11 × 5 and 12 × 5, illustrative).
- **ChatGPT, InventiveHQ (October 4, 2026).** [One author](https://inventivehq.com/blog/codex-subscription-usage-measured) priced their own Codex logs at API list rates: about $330 to $380 of work a week on Pro 100 and about $650 on Pro 200. The Pro 200 week was about 92 million counted tokens, or about 2.1 billion with cached tokens included.
- **Grok, Roborhythms (r/grok user reports).** [One Premium subscriber](https://www.roborhythms.com/grok-weekly-usage-limits/) reported 73 ten-second 720p videos before reaching 100%. A December 9 report said a 10-second 480p video took almost 3% of the week, about double the week before.
- **Muse, Gizmodo (September 8, 2026).** The 6% reading above went to about 11% after the reporter also built a 3D adventure game and a fake desktop in the browser.

These go out of date quickly because the limits keep moving. InventiveHQ measured 25 days before OpenAI doubled the Pro 100 and Pro 500 allowances, and Dobrushskiy's data is from before Anthropic renamed its $200 plan. How you count matters too, since the same ChatGPT week is 92 million tokens or 2.1 billion depending on whether cached input is included, which is a factor of about 23 (2,100 ÷ 92).

## What could make this out of date?

Most of it could, and soon. The tags show how solid each item is.

- **Claude.** Max 20x became Ultra at 10x Pro per week on October 30 (confirmed); Anthropic has not said whether the real weekly allowance changed. Usage credits bought since December 7 expire after 12 months (confirmed). The Decoder reported that regular Max and Team Premium limits fell 33% on July 20 (press report).
- **ChatGPT.** ChatGPT and Codex now share one allowance on Plus, Pro and Business, and text replies on Instant don't count toward it, according to OpenAI's [Codex pricing doc](https://learn.chatgpt.com/docs/pricing), read December 23, 2026 (confirmed). The New Stack (November 2) and TechRepublic (November 27) had reported the move, and said the pool is measured in tokens and Enterprise is unaffected (press report). Business promotions, including doubled weekly usage for new workspaces, end December 31 (confirmed).
- **Grok.** The X Subscription replaced the SuperGrok names for new customers on October 12 (confirmed). The New Stack reported a support engineer saying legacy subscribers will be migrated later, with notice and no timeline (press report).
- **Muse.** Muse Code left beta around September 1 with higher tiers at 3x and 10x, according to The New Stack (press report) and now lists 5x, 20x and 80x on Meta's pages (confirmed). Meta describes the Muse agent as in limited testing (confirmed).

## What lowob would do

**lowob**'s view is that you should buy an unpublished allowance the way you'd buy any unlabeled quantity, which means starting small, measuring it and knowing the refill price in advance.

1. **Start one tier lower than you think you need.** Claude Max and Ultra, the three ChatGPT Pro tiers and Muse are only billed monthly, and Grok lists a monthly price on every tier, so moving up later doesn't cost much. If you buy too high, you're out a month's fee.
2. **Measure a normal week.** For seven days, open the usage meter at the same time each day and write down the percentage and what you did.
3. **Know the limit behavior before you rely on it.** Claude and ChatGPT can continue on paid credits. Grok pauses paid features unless a top-up is in place. The Muse agent offers extra tokens, and Muse Code Maximum can only wait.
4. **Check how extra usage is billed, and cap it.** Claude and Grok bill it at API list rates, and [xAI's FAQ](https://docs.grok.com/grok/faq) says that costs more per action than included usage. The Claude and ChatGPT tests above priced a heavy coding week at several hundred dollars or more at those rates. Grok's Auto Top-up is off by default and its monthly cap is unset by default.
5. **Don't size a team on a promotion.** OpenAI's doubled Business usage ends December 31, 2026.

The $100 to $200 tiers make sense for people who run coding agents or long agent tasks most working days and whose measured week on the $20 plan hits the weekly limit. They also suit you if you lose real time to the five-hour window, which Claude Ultra (once the account is verified) and all three ChatGPT Pro tiers remove. Grok's paid plans don't have a five-hour window at any price, and none was found for the Muse agent.

Who is overpaying? Anyone on a $200 plan who mostly chats, and any subscriber whose meter has never passed 50% by reset day. On Claude, Ultra doesn't buy you any cheaper usage than Max. On Grok, Ultra gives more than triple Super's pool for double the price (15x to 50x), but that discount is only worth something to a person who would use 50 glasses. On Muse, Maximum is six times Power's tokens for five times the price. On ChatGPT you can't make the comparison, because no multiple is published. For plan-by-plan fit, see [Claude vs ChatGPT vs Grok vs Muse: what each plan is and who it's for (December 2026)](https://lowob.com/research/claude-vs-chatgpt-vs-grok-vs-muse-plans/).

## Common questions

### How many messages do you get with Claude Pro?

Anthropic doesn't publish a number and says there's no fixed count. A help article gives an example of about 45 short messages per five hours on a lighter model, but only as an illustration.

### What does 5x or 10x usage mean on Claude?

It means five or ten times the Pro allowance. Max is 5x Pro per five hours and per week, and Ultra is 10x Pro per week, but Pro's allowance isn't published.

### How many messages do you get with ChatGPT Plus?

OpenAI doesn't number the limits on everyday text chat. For Work and Codex it estimates 18 to 150 messages per five hours on GPT-6.3 Astra and 350 to 3,000 on GPT-6 Luna, and says these aren't fixed limits. Most ChatGPT use beyond text replies on Instant now comes out of that same allowance.

### Is ChatGPT Pro unlimited?

Not entirely. Everyday text chat on Instant, voice and image creation are listed as unlimited on Pro, within abuse guardrails and reasonable use, but generating an image counts toward the allowance shared with Work and Codex, and so does most other ChatGPT use. That allowance is weekly and its size isn't published, and Pro models are capped separately.

### What is the difference between ChatGPT Pro at $100, $200 and $500?

It's mainly the size of an allowance that OpenAI doesn't publish. Speed differs too, with no Ultrafast on Pro 100, Ultrafast limited to GPT-6.2 Sol in Codex on Pro 200, and Ultrafast available for GPT-6 Astra and GPT-6.1 Sol on Pro 500. The press reported 5x, 20x and 25x of Plus at launch (TechCrunch and The New Stack), and OpenAI later doubled the Pro 100 and Pro 500 allowances.

### How much usage does Grok Premium include?

Premium gets four times the Plus pool, Super gets 15x and Ultra gets 50x. The size of the Plus pool isn't published, so the percentage meter is the only way to see it.

### How many tokens do you get with Muse Power?

Muse Power gets 500 million Muse tokens a week for $20 a month, and Maximum gets 3 billion for $100. Meta doesn't define what a Muse token is.

### What happens when you hit the limit?

You wait for the reset, upgrade, or pay for extra usage. Claude and Grok bill extra usage at API list rates, OpenAI sells credits, and Meta sells extra Muse tokens at prices not shown on its help page.

### Is the $200 plan worth it?

It's only worth it if a measured week on the cheaper tier keeps hitting the limit, or if the five-hour window keeps costing you working time. On Claude, $200 buys twice the weekly usage of $100, and on Grok it buys 50x the base against 15x at $100. OpenAI publishes no multiple for Pro 200 against Pro 100, and the Muse agent doesn't have a $200 plan.

## Next move

Open the usage meter today on the plan you pay for now and note the percentage, then check it again in seven days. If the number is under 50%, have a look at the tier below.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=batcha-ba-n14) · [Or book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n14)

[Book **lowob** READ](https://lowob.com/contact/?offer=read&source=batcha-ba-n14) for an audit that covers your AI spend and plan mix, or [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batcha-ba-n14) to connect your tools. It starts with a free one-hour consultation. Mapping the rest of your stack? Try the free [stack builder](https://lowob.com/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review).

## Sources

- [Anthropic: Claude pricing](https://claude.com/pricing)
- [Anthropic Help: Ultra plan](https://support.claude.com/en/articles/17728952)
- [Anthropic changelog: Ultra plan (Oct 30, 2026)](https://claude.com/changelog/ultra-plan)
- [Anthropic Help: Claude Fable models on your plan](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan)
- [Anthropic Help: usage credits](https://support.claude.com/en/articles/12429409)
- [Anthropic Help: monthly API credits for Max, Ultra and Team plans](https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-ultra-and-team-plans)
- [Anthropic Help: about Claude's Pro plan usage](https://support.claude.com/en/articles/8324991-about-claude-s-pro-plan-usage)
- [OpenAI: Codex pricing](https://learn.chatgpt.com/docs/pricing)
- [OpenAI: ChatGPT pricing](https://chatgpt.com/pricing)
- [OpenAI Help: about ChatGPT Pro tiers](https://help.openai.com/articles/9793128)
- [OpenAI Help: ChatGPT Business models and limits](https://help.openai.com/en/articles/12003714-chatgpt-business-models-and-limits)
- [OpenAI: Premium seats in ChatGPT Business (Aug 10, 2026)](https://openai.com/index/premium-seats-chatgpt-business/)
- [OpenAI Help: managing usage with GPT-6 Astra in Work and Codex](https://help.openai.com/en/articles/20001516-managing-usage-with-gpt-6-astra-in-work-and-codex)
- [OpenAI Help: GPT-5.6 and GPT-6 Pro in ChatGPT](https://help.openai.com/en/articles/20001354-gpt-56-and-gpt-6-pro-in-chatgpt)
- [xAI: Grok pricing (copy dated Dec 2, 2026)](https://grok.com/pricing)
- [xAI docs: X Subscription pricing (updated Dec 8, 2026)](https://docs.grok.com/x-subscription/pricing)
- [xAI docs: usage limits](https://docs.grok.com/x-subscription/usage-limits)
- [xAI docs: Grok FAQ](https://docs.grok.com/grok/faq)
- [xAI docs: API pricing](https://docs.grok.com/developers/pricing.md)
- [xAI: The X Subscription launch post (Oct 12, 2026)](https://grok.com/news/x-subscription)
- [Meta Help Center: about Muse subscriptions](https://www.meta.com/help/subscriptions/1021145227643680/)
- [Meta Help Center: extra Muse tokens](https://www.meta.com/help/subscriptions/28153473374286914)
- [Meta: Muse Code plans](https://dev.meta.ai/products/muse-code)
- [Meta docs: Muse Code subscriptions](https://dev.meta.ai/docs/muse-code/subscriptions)
- [TechCrunch: ChatGPT Pro $100 plan (Apr 9, 2026, press)](https://techcrunch.com/2026/04/09/chatgpt-pro-plan-100-month-codex/)
- [The New Stack: OpenAI $200 plan (Sep 29, 2026, press)](https://thenewstack.io/openai-halves-200-plan/)
- [The New Stack: X Subscription and Cursor pricing (Oct 13, 2026, press)](https://thenewstack.io/x-subscription-cursor-pricing/)
- [The New Stack: Muse Code pricing (Sep 1, 2026, press)](https://thenewstack.io/muse-code-sdk-pricing/)
- [The Decoder: Claude limit changes (Jul 18, 2026, press)](https://the-decoder.com/anthropic-slashes-claude-fable-5-limits-in-max-and-team-premium-and-pushes-pro-users-toward-api-pricing/)
- [The New Stack: shared ChatGPT and Codex limits (Nov 2, 2026, press)](https://thenewstack.io/openai-chatgpt-codex-shared-limits/)
- [TechRepublic: ChatGPT and Codex shared usage limits (Nov 27, 2026, press)](https://www.techrepublic.com/article/chatgpt-codex-shared-usage-limits/)
- [Tech Bytes: Atlas ADE measurements of Claude Code (Nov 14, 2026, third-party)](https://techbytes.app/posts/what-a-week-of-claude-code-holds-the-usage-meter/)
- [Alex Dobrushskiy: Claude Max $100 vs $200 measured (Mar 23, 2026, third-party)](https://dev.to/alexdobrushskiy/claude-max-100-vs-200-what-you-actually-get-measured-not-guessed-3kjd)
- [InventiveHQ: Codex subscription usage measured (Oct 4, 2026, third-party)](https://inventivehq.com/blog/codex-subscription-usage-measured)
- [Roborhythms: Grok weekly usage limits (third-party)](https://www.roborhythms.com/grok-weekly-usage-limits/)
- Gizmodo: Mike Pearl's Muse test (Sep 8, 2026, press)

*Last checked December 12, 2026, and the shared ChatGPT and Codex allowance on December 23, 2026. Written by* ***lowob** RESEARCH**.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How much AI do you actually get for $20, $100 and $200 a month? (December 2026). **lowob**. Published December 12, 2026, updated December 23, 2026. [https://lowob.com/research/how-much-ai-usage-do-you-get/](https://lowob.com/research/how-much-ai-usage-do-you-get/)

BibTeX

```
@online{lowob2026howmuchaiusagedoyouget,
  author  = {{lowob RESEARCH}},
  title   = {How much AI do you actually get for $20, $100 and $200 a month? (December 2026)},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/how-much-ai-usage-do-you-get/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added voice and image creation to what ChatGPT Pro lists as unlimited, and corrected the Ultrafast rate to 8 times.
- December 23, 2026: Corrected which ChatGPT chats are unlimited on Pro: only text replies on Instant.
- December 23, 2026: Updated for the allowance that ChatGPT and Codex now share on Plus, Pro and Business.
- December 23, 2026: Added the GPT-6.3 Astra estimate beside GPT-6 Astra, noted that Claude Pro does not include Fable, and explained the value of an OpenAI credit.
- December 12, 2026: First published. Prices and limits checked December 12, 2026.
