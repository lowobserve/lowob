# Monday Morning Brief: December 21, 2026

Source: https://lowob.com/news/monday-brief/2026-12-21/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-20
Updated: 2026-12-23

> Summary: The EU bans KuCoin Global, US stablecoin issuers need approval from January 18, and OpenAI and Shopify cutoffs land January 6 to 20.

The rules that got written in December start to bite in January, while your team is on holiday. The dates to plan around are January 6 to 20 for OpenAI and Shopify cutoffs, January 7 for KuCoin Global withdrawals and January 18 for US stablecoin approval.

Most of what happened last week wasn't new policy, it was policy getting a date, an owner and a penalty. A sanctions ban reportedly took effect the day after it was adopted, a proposed billion-dollar order spelled out how AI products must treat children, and US staff set a test for decentralized lending. Four weeks from today, US stablecoin issuers generally need approval, or an OCC waiver. Here's what **lowob** would do about each one before the office empties.

## The 5 things that matter this week

### The EU cut off KuCoin Global, and a whole country's crypto sector with it

- **What happened:** On December 17 the EU adopted its 22nd Russia sanctions package. It puts a list of crypto and payment platforms under a transaction ban, KuCoin Global among them. For the first time, it also uses the EU's crypto anti-circumvention tool to cut every crypto platform in Kyrgyzstan off from the EU market. TRM Labs reports that the KuCoin ban took effect on December 18. KuCoin says it will challenge the ban in the EU courts, and it has urged affected EU users to withdraw before January 7, 2027. It says its Austrian company, KuCoin EU, is not covered. That doesn't make KuCoin EU a safe place to move funds, though, because Austria's regulator [ordered it to stop doing business](https://lowob.com/news/austria-fma-bars-kucoin-eu/) on December 7 over its sanctions controls, and it's contesting that order.
- **Why it matters:** This isn't an asset freeze. It's a ban on dealing with the platform, so EU banks and payment firms may simply block transfers, and the Kyrgyzstan step tells you the EU will now act against a country as well as against named firms.
- **What lowob would do:** This week, list every wallet, treasury account and user deposit route that touches KuCoin Global or a Kyrgyz platform. Add the new names to your screening now. Don't wait for the January 7 date. → [Full analysis](https://lowob.com/news/eu-sanctions-kucoin-global-transaction-ban/) · [The Commission's release (IP/26/2867)](https://ec.europa.eu/commission/presscorner/detail/en/IP_26_2867)

### Four weeks until the US stablecoin license line

- **What happened:** The OCC, the federal regulator for national banks, is now taking GENIUS Act applications from would-be payment stablecoin issuers. The GENIUS Act is the 2025 US stablecoin law. From January 18, 2027, issuing a payment stablecoin in the US generally needs approval first, and issuing without it can be a crime. The OCC can grant a waiver of up to 12 months. To get one, your application must be pending and substantially complete on January 18, and you should already be running a live US issuance business.
- **Why it matters:** If your plan was "We'll file in January", that now means filing over the holidays, and a thin application doesn't count because the test is "substantially complete".
- **What lowob would do:** If you issue, or plan to, put a named owner on the application today. If you only distribute someone else's stablecoin, ask your issuer for written confirmation that it has filed. → [The OCC bulletin](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-65.html) · [Stablecoins in 2027 under the GENIUS Act](https://lowob.com/research/stablecoins-2027-genius-act/)

### Google's proposed $1 billion order shows how AI must treat children

- **What happened:** On December 16 the FTC filed a proposed order against Google over claims that children under 13 could use Gemini without parental consent. Google agreed to a $1 billion civil penalty. Once a judge signs, Google has 120 days to comply. A parent or school must actively switch Gemini on through a supervisory control. Parents and schools must be able to choose a Search mode without AI. Children's data already collected must be deleted.
- **Why it matters:** This sets the pattern, which is AI off by default for children, on only when an adult chooses it, and a product that still works without AI. You don't need a children's app to be covered, since family plans and school seats count.
- **What lowob would do:** Trace every route a child can take into your AI features. Make AI opt-in on those accounts and log who turned it on. Write down where under-13 data sits, including in prompts and logs. → [Full analysis](https://lowob.com/news/google-ftc-coppa-gemini-1-billion-settlement/) · [The proposed order (ftc.gov)](https://www.ftc.gov/system/files/ftc_gov/pdf/2423011-Alphabet-StipulatedOrder.pdf)

### SEC staff drew a line for DeFi lending, and it runs through your admin keys

- **What happened:** On December 16 the SEC's Division of Corporation Finance said that supplying assets to some permissionless lending pools is not a securities offering. The pools must lend crypto assets that are not securities, and no one can hold post-launch controls that change returns. Upgrades, bug fixes and oracle choice are allowed. Changing rates, adding assets or changing loan-to-value ratios is not. It is a staff view with no legal force.
- **Why it matters:** US staff have now tied a DeFi lending product's status to one design question, which is who can change the pool after launch. Expect exchanges and institutional partners to start asking it in diligence.
- **What lowob would do:** Write a one-page key map: every admin key, multisig and governance power, and what each one can change. Mark which items are maintenance and which move returns. Then stop any marketing that calls your pool "managed". → [Full analysis](https://lowob.com/news/sec-staff-onchain-lending-pools-admin-control/) · [The staff statement (full text)](https://www.sec.gov/newsroom/speeches-statements/corpfin-statement-onchain-lending-pools-121626)

### January's platform cliff: models, apps and tools switch off while you're away

- **What happened:** Several platform deadlines fall in the first three weeks of January, and two come sooner, since Inception's Mercury API stops after December 28 and Mistral retires Codestral 25.08 on December 31. OpenAI's API retires tts-1 and related voice models on January 6, gpt-4o and gpt-4.1, including the mini versions, on January 14, and the older realtime and audio models on January 20. Shopify uninstalls public apps without an IP allowlist on January 15. The last chance to turn it on is 11:59 PM ET on January 14. Cline's credits, ClinePass and sign-in end on January 15, after its move to Replit. The open-source extension keeps working with your own API keys.
- **Why it matters:** Each of these breaks something quietly, so a support bot goes silent, a store app disappears or a coding agent stops mid-task, and most teams will be on reduced staff when it happens.
- **What lowob would do:** Before you leave, search your code and configs for the retiring model names and swap them. If you have a public Shopify app, filter for "IP allowlist required" in the Dev Dashboard and turn enforcement on now, because the last chance is while you're away. Move any Cline usage to your own keys. Put one person on call for January 6 to 20. → [OpenAI's deprecations page](https://developers.openai.com/api/docs/deprecations) · [Shopify's notice](https://shopify.dev/changelog/posts/public-apps-without-an-ip-allowlist-will-be-uninstalled) · [AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)

## Dates in the next 14 days (December 21, 2026 to January 4, 2027)

From groundcontrol's [regulation](https://lowob.com/research/ground-control/regulation/) and [deadlines](https://lowob.com/research/ground-control/deadlines/) pages.

### Rules and regulators

| Date | What | Who it's for |
| --- | --- | --- |
| Dec 21 | Meta's deadline to change its WhatsApp Business terms under the UK CMA order (**lowob**'s count of five working days; the CMA gives no calendar date) | Anyone building AI agents on WhatsApp |
| Jan 1 | Colorado's automated decision-making law takes effect | Firms using AI for significant decisions about Colorado residents |
| Jan 1 | California's automated decision rules apply under the CCPA | CCPA-covered businesses using automated decisions |
| Jan 1 | California's Opt Me Out Act: browsers must offer an opt-out signal | Browsers, and every site that must honor the signal |
| Jan 1 | New York's RAISE Act takes effect | Frontier AI model developers operating in New York |
| Jan 1 | Hong Kong and Singapore start collecting crypto tax data under CARF, with the first exchange between tax authorities planned for 2028 | Crypto service providers with users there |
| Jan 1 | Shopify: custom apps installed outside their own organization need an IP allowlist | Shopify app developers and agencies |

### Applications, prices and calls

| Date | What |
| --- | --- |
| Dec 21 | Digiday Media Buying Summit (March 2027): early price ends |
| Dec 21 | FIBE Berlin 2027: Pitch Perfect startup competition closes |
| Dec 22 | Forrester B2B Summit North America 2027: early price ends |
| Dec 28 | Deep Learning Indaba 2027: call for papers closes |
| Dec 29 | Prezenti (Celo) Season 3 grants round closes |
| Dec 30 | NRF 2027: last day to book a free Retailer Expo Pass |
| Dec 31 | Early prices end at events including Adobe Summit, PRSA ICON, Fintech México Festival, MERGE Buenos Aires and Future Product Days |
| Dec 31 | AI Engineer Europe 2027: speaker submissions close |
| Jan 1 | Strategy World 2027: Winter Special price ends |
| Jan 3 | World AI Cannes Festival 2027: early price ends |
| Jan 4 | Entrepreneur First Bangalore Winter 2027: applications close |
| Jan 4 | Early price ends: Digital Assets Week Dubai |
| Jan 4 | Calls close: ACL 2027 (ARR submission), WAICF Future AI Leaders, OpenSearchCon Europe 2027 |

### Events starting in the window

- **Jan 4 to 8:** [WACV 2027](https://lowob.com/research/ground-control/events/wacv-2027/), Orlando, the IEEE/CVF computer vision conference.

### Just past the window

- Jan 6 (OpenAI voice models retire)
- Jan 7 (KuCoin's suggested withdrawal date)
- Jan 14 to 15 (OpenAI GPT-4o and GPT-4.1 retire; Shopify app removals; Cline credits end; Qualtrics X4 early price ends)
- Jan 18 (GENIUS Act takes effect)
- Jan 20 (OpenAI realtime and audio models retire)
- Jan 27 (Alliance early admission closes)
- Feb 8 (the CFTC's event-contract rule takes effect, unless a court stops it).

## One number

**$1,000,000,000.** That's the civil penalty in the FTC's proposed order against Google over Gemini and children, but the headline figure matters less than the 120 days that follow the judge's signature. In that time, Google has to rebuild how a child's account reaches its AI, so if your product has family or school accounts, treat that as your design brief.

## What to watch

- **Whether small AI deals get called in.** The EU General Court voided the Commission's review of Nvidia's Run:ai deal because Italy asked too late, but it backed the route itself. Watch for an appeal, and for national regulators moving faster. → [Full analysis](https://lowob.com/news/eu-general-court-nvidia-runai-referral-annulled/)
- **Who gets to be the agent on WhatsApp.** Meta launched Muse in India on December 16, two days after a rival assistant went dark on WhatsApp there. The UK has ordered Meta to keep WhatsApp open to rival agents. India has not. India's IT minister said on December 18 that the government will call Meta in to discuss it. → [Full analysis](https://lowob.com/news/meta-muse-india-whatsapp-rival-ai-assistants/)
- **AppLovin and Criteo.** AppLovin has a binding $27.50-a-share offer on the table, but no definitive deal yet. Retail media buyers should read their change-of-control clauses now. → [Full analysis](https://lowob.com/news/applovin-criteo-offer-retail-media/)
- **The CFTC's event-contract rule.** It takes effect on February 8 unless a court stops it, and a group of states is challenging it. → [Earlier coverage](https://lowob.com/news/cftc-prediction-market-marketing-incentive-rules/)

## Sources

The primary source behind each of the five items. **lowob**'s own analysis is linked in each item above.

1. The EU cut off KuCoin Global, and a whole country's crypto sector with it: [The Commission's release (IP/26/2867)](https://ec.europa.eu/commission/presscorner/detail/en/IP_26_2867)
2. Four weeks until the US stablecoin license line: [The OCC bulletin](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-65.html)
3. Google's proposed $1 billion order shows how AI must treat children: [The proposed order (ftc.gov)](https://www.ftc.gov/system/files/ftc_gov/pdf/2423011-Alphabet-StipulatedOrder.pdf)
4. SEC staff drew a line for DeFi lending, and it runs through your admin keys: [The staff statement (full text)](https://www.sec.gov/newsroom/speeches-statements/corpfin-statement-onchain-lending-pools-121626)
5. January's platform cliff: models, apps and tools switch off while you're away: [OpenAI's deprecations page](https://developers.openai.com/api/docs/deprecations); [Shopify's notice](https://shopify.dev/changelog/posts/public-apps-without-an-ip-allowlist-will-be-uninstalled)

Dates in the 14-day table come from groundcontrol's [regulation](https://lowob.com/research/ground-control/regulation/) and [deadlines](https://lowob.com/research/ground-control/deadlines/) pages.

**Got a tip, or a deadline that's missing?** [Send it to the **lowob** NEWSDESK](https://lowob.com/contact/?source=monday-brief) and tell **lowob** which January deadline worries you most. The best questions shape next week's brief.

This brief is general information, not legal, tax or investment advice.

*Checked December 20, 2026. By* ***lowob*** *NEWSDESK.*
