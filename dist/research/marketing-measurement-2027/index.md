# Measuring Marketing in 2027: MMM, Experiments and the AI Answer Blind Spot

Source: https://lowob.com/research/marketing-measurement-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Growth

> Summary: 60% of marketers trust incrementality tests most and 40% trust MMM. How measurement changes in 2027 with AI answers, ChatGPT ads and privacy laws.

*Updated December 23, 2026 · Next review: March 2027*

**IN SHORT:** In 2027 the serious marketing teams will run on two tools, a marketing mix model (MMM) for the big budget split and controlled experiments to check it. Marketers already trust experiments most (60%) and MMM second (40%), ahead of ad platforms' own reports (37%). The new problem is AI, since Google doesn't report AI Mode ads separately, ChatGPT ads measurement is young, and most AI-answer influence never shows up as a click.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| 60% of US marketing decision-makers trust incrementality testing most, 40% MMM and 37% in-platform reporting | Mar 2026 | [EMARKETER on Haus](https://www.emarketer.com/content/incrementality-testing-earns-marketers--top-trust) |
| Up to 75% of US buy-side leaders say attribution, incrementality tests and MMM underperform | 2026 | [EMARKETER on IAB](https://www.emarketer.com/content/75--of-marketers-say-measurement-broken-ai-becomes-rebuild-strategy) |
| Google's open-source Meridian MMM passed one million downloads in its first 18 months | Sep 2026 | [Google](https://business.google.com/us/accelerate/announcements/meridian-updates/) |
| 71% of US marketing executives use MMM and 52% use incrementality testing; 93% use platform-native reporting | Sep 2026 | [PPC Land on Winterberry](https://ppc.land/only-9-of-brands-say-they-excel-at-unified-measurement-winterberry-finds/) |
| Google Ads does not report AI Mode performance separately from other placements | Nov 2026 | [Search Engine Journal](https://www.searchenginejournal.com/google-expands-ai-mode-multiturn-ads/596540/) |
| ChatGPT Ads added conversion data integrations and 10 attribution partners; ChatGPT reaches 1.2 billion people weekly | Oct 2026 | [OpenAI](https://openai.com/index/new-chatgpt-ads-format-and-measurement/) |
| Chrome kept third-party cookies under user choice and retired the Attribution Reporting, Topics and Protected Audience APIs | Oct 2025 | [Google Privacy Sandbox](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies) |
| California, Delaware, Oklahoma and Louisiana privacy changes take effect January 1, 2027 | Nov 2026 | [ArentFox Schiff](https://www.afslaw.com/perspectives/privacy-counsel/new-year-new-rules-state-privacy-changes-taking-effect-2027) |

## The short version, in numbers

| Number | What it tells you | Source |
| --- | --- | --- |
| 60% vs 40% | Trust in experiments versus trust in MMM | [EMARKETER on Haus](https://www.emarketer.com/content/incrementality-testing-earns-marketers--top-trust) |
| 46.9% | US marketers planning to invest more in MMM over the next year | [EMARKETER](https://www.emarketer.com/content/mmm--incrementality--other-measurement-trends-that-will-define-2026) |
| 9% | Executives who say they do unified measurement "extremely well" | [PPC Land on Winterberry](https://ppc.land/only-9-of-brands-say-they-excel-at-unified-measurement-winterberry-finds/) |
| 78% | Marketers who think at least 10% of their spend is wasted by weak measurement | [EMARKETER on Haus](https://www.emarketer.com/content/confidence-marketing-measurement-falters-budgets-climb) |
| $10M vs under $100k | What one executive's clients spend each month on Google versus ChatGPT | [Digiday](https://digiday.com/marketing/openais-measurement-gaps-are-keeping-chatgpt-ads-budgets-at-test-level/) |
| 0.17% | Average share of site visitors arriving from AI chatbots in an Ahrefs sample | [Ahrefs](https://ahrefs.com/blog/ai-traffic-study) |

A few terms first. **Marketing mix modeling (MMM)** is a statistical model that estimates how much each channel contributed to sales, using weekly spend and sales data rather than tracking individual people. **Incrementality testing** is an experiment: you turn ads on for one group (often a set of regions) and off for another, and measure the difference. **Attribution** gives credit for a sale to the touchpoints a tracked person clicked or saw. The explainer on [attribution vs incrementality](https://lowob.com/research/attribution-vs-incrementality/) goes further.

## 1. MMM is going mainstream

Mix modeling used to be a once-a-year consultancy project for big consumer brands, and that's changed. Winterberry Group's 2026 survey of 121 US marketing executives (sponsored by measurement vendor Lifesight) found 71% use MMM, close behind multi-touch attribution at 69% ([PPC Land on Winterberry](https://ppc.land/only-9-of-brands-say-they-excel-at-unified-measurement-winterberry-finds/)). In an EMARKETER and TransUnion survey, 46.9% of US marketers said they would invest more in MMM over the next year, and 27.6% named it the most reliable method ([EMARKETER](https://www.emarketer.com/content/mmm--incrementality--other-measurement-trends-that-will-define-2026)).

*Chart: **lowob** RESEARCH. Source: Winterberry Group for Lifesight, Sep 2026, via PPC Land.*

![Horizontal bar chart: 93% of US marketing executives use platform-native reporting, 71% marketing mix modeling, 69% multi-touch attribution, 62% data-driven attribution, 52% incrementality testing and 32% last-click attribution.](https://lowob.com/assets/research/2027/marketing-measurement-2027-2.svg)

Chart: **lowob** RESEARCH.

Look at the top bar, though. 93% still use the ad platforms' own reporting, so for most of these companies MMM sits alongside it. The survey is a single snapshot, so it can't tell you whether anyone is dropping a method. Only 9% said they do unified measurement "extremely well" ([PPC Land on Winterberry](https://ppc.land/only-9-of-brands-say-they-excel-at-unified-measurement-winterberry-finds/)). It's a small sample with a sponsor that sells the answer, so take the exact numbers loosely, but the direction matches every other survey reviewed for this piece.

If you already know this, the hard part of MMM in 2027 is the weekly data pipeline (spend, impressions, sales, prices, promotions) and the discipline to recalibrate with experiments. The math is the easy bit, and teams that stall on MMM usually stall on data.

## 2. Free, open-source MMM changed the price of entry

Google's Meridian, an open-source MMM library, passed one million downloads in the 18 months after its launch. In September 2026 Google added Meridian GeoX (a cross-platform geo-experiment tool with automatic calibration of the model), "full-funnel" MMM using brand signals such as branded search volume, a faster engine and a repository of AI agent skills built on MCP for guided modeling ([Google](https://business.google.com/us/accelerate/announcements/meridian-updates/)). Google also put Meridian inside Google Analytics 360 in May 2026 ([PPC Land](https://ppc.land/meridian-lands-inside-analytics-360-as-google-links-ad-spend-to-future-sales/)).

Free software doesn't make MMM free, since you still need clean data and someone who can tell when the model is wrong. But it moves the cost from licenses to people, which suits mid-sized companies that couldn't justify a six-figure vendor.

It's fair to worry about a model that's built and promoted by the largest ad seller. Meridian is open source, though, so you can inspect it, and the calibration step lets your own experiments overrule its defaults, so use that step. The comparison of [MMM tools](https://lowob.com/research/marketing-mix-modeling-tools-compared/) covers Meridian alongside Meta's Robyn and paid options.

## 3. Experiments become the referee

Marketers trust controlled tests more than anything else. Haus's 2026 Marketing Decision Confidence Index, a survey of 500 US senior marketing, finance and executive decision-makers with at least $11 million in paid media budgets, found 60% trust incrementality testing most, 40% MMM and 37% in-platform reporting ([EMARKETER on Haus](https://www.emarketer.com/content/incrementality-testing-earns-marketers--top-trust)). Haus sells incrementality testing, which is worth knowing.

*Chart: **lowob** RESEARCH. Source: Haus 2026 Marketing Decision Confidence Index, via EMARKETER.*

![Bar chart: 60% of US marketing decision-makers trust incrementality testing most, 40% media mix modeling and 37% in-platform reporting.](https://lowob.com/assets/research/2027/marketing-measurement-2027-1.svg)

Chart: **lowob** RESEARCH.

Fewer marketers seem to run these tests than trust them, though the figures come from different surveys. About 52% of US brand and agency marketers already run incrementality tests or experiments, and 36.2% plan to invest more in them ([EMARKETER](https://www.emarketer.com/content/mmm--incrementality--other-measurement-trends-that-will-define-2026)). In retail media, Skai and the Path to Purchase Institute found a third of CPG marketers and agency professionals measure incrementality only at a basic level, with doubts about accuracy (44%) the top barrier ([EMARKETER, November 2025](https://www.emarketer.com/content/incrementality-takes-center-stage--there-s-still-work-done-)).

In 2027 the two fit together like this. MMM tells you how to split the budget across channels, and experiments tell you whether the model's estimate for a given channel is right. When they disagree, the experiment wins and the model gets recalibrated. A [geo-lift test](https://lowob.com/research/what-is-a-geo-lift-test/) on your biggest channel is a good place to start.

## 4. Most marketers think their measurement is broken

The IAB's State of Data 2026 found up to 75% of US buy-side leaders say their attribution, incrementality tests and MMM underperform. Channels are missing from the models: 77% say gaming is underrepresented in MMM, about half say commerce media and the creator economy are overlooked, and 41% say connected TV is missed ([EMARKETER on IAB](https://www.emarketer.com/content/75--of-marketers-say-measurement-broken-ai-becomes-rebuild-strategy)). About half are scaling AI in measurement, and 37% now put AI governance clauses in vendor contracts.

Haus asked why trust is low. The top answers were reliability (34%), conflicting data (33%) and inconsistency across channels (30%). 78% believe at least 10% of their spend is wasted because measurement isn't good enough, and 7% put it at 30% or more ([EMARKETER on Haus](https://www.emarketer.com/content/confidence-marketing-measurement-falters-budgets-climb)).

*Chart: **lowob** RESEARCH. Source: Haus 2026 Marketing Decision Confidence Index, via EMARKETER.*

![Horizontal bar chart: marketers' top reasons to distrust measurement are reliability 34%, conflicting data 33%, inconsistency across channels 30%, lack of transparency 26%, too many metrics 25% and lack of data access 24%.](https://lowob.com/assets/research/2027/marketing-measurement-2027-3.svg)

Chart: **lowob** RESEARCH.

"Conflicting data" is the one to fix first. When Meta, Google and your analytics tool each claim the same sale, the total comes to more than 100% and finance stops believing any of it. Agreeing on one source of truth for revenue, and one for spend, solves more than any new model.

## 5. Where are the clicks from AI answers?

Mostly, they aren't there, and that's the blind spot for 2027.

People increasingly ask ChatGPT, Gemini, Perplexity or Google's AI Mode before they visit a website. If the answer mentions your brand, they may search for you directly, type your URL or ask a colleague, and none of that looks like "AI" in your analytics. Ahrefs found AI chatbots sent about 0.17% of visitors across 3,000 sites, with the best sites around 6%, and said the true number is likely higher because AI visits often show up as "Direct" traffic. ChatGPT sent about half of that AI traffic ([Ahrefs](https://ahrefs.com/blog/ai-traffic-study)).

So clicks undercount how much influence AI has, and in 2027 you'll need three proxies together:

| Proxy | What it catches | How |
| --- | --- | --- |
| Branded search volume | People who heard of you in an AI answer and then searched | Search Console, Google Ads keyword data; Meridian can now model brand query volume ([Google](https://business.google.com/us/accelerate/announcements/meridian-updates/)) |
| "How did you hear about us?" | Self-reported AI discovery | A free-text field on signup or checkout; Ahrefs counted 14,000+ self-attributed signups from ChatGPT this way ([Ahrefs](https://ahrefs.com/blog/ai-traffic-study)) |
| AI visibility tracking | How often AI answers mention or cite you | Prompt tracking tools; see [how to measure AI search visibility](https://lowob.com/research/how-to-measure-ai-search-visibility/) |

Then use MMM to connect them. If AI visibility rises and branded search follows a few weeks later, the model can pick that up even though nobody clicked an AI link. The citation side is covered in [AI search citations in 2027](https://lowob.com/research/ai-search-citations-2027/).

## 6. What measurement do ChatGPT ads and Google AI Mode ads offer?

Both offer less than you're used to from search and social ads. Google doesn't break AI Mode out in its reports, and agencies say ChatGPT ads conversions arrive late and without prompt-level data, which is keeping budgets small.

**Google AI Mode.** On November 9, 2026 Google expanded AI Mode ads to 10 more English-language countries and launched "multiturn" ads in the US that can appear in follow-up questions. But AI Mode results are folded into standard campaign reporting. You can't segment AI Mode from other placements and search terms are mixed with other traffic, so AI Mode cost per acquisition or return on ad spend can't be calculated ([Search Engine Journal](https://www.searchenginejournal.com/google-expands-ai-mode-multiturn-ads/596540/)).

**ChatGPT ads.** OpenAI has moved fast. In July 2026 it added a conversions objective with conversion-optimized cost-per-click bidding, hashed-data matching and app measurement through AppsFlyer and Adjust ([MarTech](https://martech.org/chatgpt-ads-adds-conversion-bidding-and-stronger-measurement/)). On October 5, 2026 it added conversion data feeds through Hightouch, Tealium and LiveRamp; ten attribution partners including Northbeam, DV Rockerbox and Triple Whale; early geo-experiment work with Haus, Measured and WorkMagic; and brand-safety pilots with DoubleVerify and Integral Ad Science ([OpenAI](https://openai.com/index/new-chatgpt-ads-format-and-measurement/)). OpenAI's examples include WeightWatchers seeing attributed cost per acquisition 15.3% below its blended paid-search benchmark.

Agencies are less impressed. Digiday reported on October 1, 2026 that advertisers saw conversions arrive 24 to 36 hours late, no demographic or prompt-level data, and in one case 100 reported clicks against 20 tracked. Legal teams at many advertisers refuse OpenAI's tracking terms. One executive has clients spending $10 million a month on Google that put less than $100,000 a month into ChatGPT ([Digiday](https://digiday.com/marketing/openais-measurement-gaps-are-keeping-chatgpt-ads-budgets-at-test-level/)).

The **lowob** read is that you should buy AI ad placements in 2027 as tests, measure them with your own geo-experiments or holdouts, and not grade them on platform-reported conversions. That's sensible for any new channel, but it matters more here because the platform reports leave out so much. The [advertising in 2027](https://lowob.com/research/advertising-2027-ai-answers/) report covers the buying side.

## 7. Privacy rules: cookies stay, opt-outs spread

The cookie deadline that shaped five years of planning is gone. In October 2025 Google said Chrome would keep its current approach of giving users a choice on third-party cookies, and it retired most Privacy Sandbox technologies, including the Attribution Reporting API (citing low adoption), Topics and Protected Audience. Google said it will pursue an interoperable attribution standard through the W3C instead ([Google Privacy Sandbox](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies)).

The pressure now comes from state law. Changes taking effect in 2027 ([ArentFox Schiff](https://www.afslaw.com/perspectives/privacy-counsel/new-year-new-rules-state-privacy-changes-taking-effect-2027)):

| State | Effective | What matters for measurement |
| --- | --- | --- |
| California (AB 566) | Jan 1, 2027 | Browsers must offer an opt-out signal such as Global Privacy Control; the signal is off until the user turns it on. Separately, California regulators expect opt-outs to apply across linked identifiers (email, cookie ID, IP address) |
| Delaware (HB 380) | Jan 1, 2027 | Threshold drops to 10,000 consumers; opt-in consent for sensitive data, including sensitive inferences |
| Oklahoma (SB 546) | Jan 1, 2027 | New law; does not require universal opt-out signals; permanent 30-day cure period |
| Louisiana (SB 386) | Jan 1, 2027 | Can apply on $25 million revenue alone; browser or device opt-outs must be honored |
| Alabama (HB 351) | May 1, 2027 | Exempts certain businesses under 500 employees and nonprofits under 100; opt-out signals must be recognized |

California's browser requirement matters most. As more people switch on opt-out signals in their browser, the share of users you can track person by person drops and attribution gets thinner, while MMM and geo-experiments use aggregate data, so they're far less affected. That's one more reason the measurement mix is shifting toward them. This is not legal advice; check the rules with counsel.

## 8. AI is starting to run the measurement itself

About half of buy-side marketers are scaling AI in measurement, per the IAB ([EMARKETER on IAB](https://www.emarketer.com/content/75--of-marketers-say-measurement-broken-ai-becomes-rebuild-strategy)). Google's agent-skills repository for Meridian is an early sign of what that looks like: an AI assistant that sets up and runs the model with an analyst checking its work ([Google](https://business.google.com/us/accelerate/announcements/meridian-updates/)).

This helps with the slow parts, like data cleaning, rerunning scenarios and writing up results. It doesn't fix bad inputs, and it makes wrong answers arrive faster and look more polished. Half of marketers already expect legal or accuracy problems from AI in measurement, per the same IAB data, so keep a human who understands the model in the loop, and keep running experiments to check it.

## Three scenarios for 2027

| Scenario | What happens | Signs it's happening |
| --- | --- | --- |
| **Base case (lowob view)** | MMM plus experiments becomes standard for companies spending a few million dollars a year or more on media. Platform reporting stays in use but loses budget authority. AI ad placements stay at test budgets because reporting is thin. | More MMM vendors and agencies offering calibrated models; Google and OpenAI adding more AI placement reporting; CFOs asking for experiment results in budget reviews. |
| **Upside** | Google adds AI Mode segmentation and OpenAI closes its reporting gaps, so AI placements get real budgets. Open-source MMM plus automated experiments brings decent measurement to smaller companies. | AI Mode appears as a reporting segment; ChatGPT ads budgets move from test to always-on at major advertisers. |
| **Downside** | Privacy opt-outs and AI answers erode tracked data faster than teams adapt. Measurement confidence falls further and budgets drift to whatever platforms claim. | Attribution coverage drops after January 1, 2027; IAB's next survey shows even more marketers saying measurement underperforms. |

## Key dates to watch

| When | What | Why it matters |
| --- | --- | --- |
| Jan 1, 2027 | California AB 566, Delaware, Oklahoma and Louisiana privacy changes take effect | Opt-out signals and lower thresholds thin out person-level tracking ([ArentFox Schiff](https://www.afslaw.com/perspectives/privacy-counsel/new-year-new-rules-state-privacy-changes-taking-effect-2027)) |
| Q4 2026 into 2027 | AI Mode ads planned for Brazil, Mexico and the UK | More AI spend that can't be broken out in reports ([Search Engine Journal](https://www.searchenginejournal.com/google-expands-ai-mode-multiturn-ads/596540/)) |
| 2027, no date given | Meridian time-varying media effects | Lets the model show channel effects changing through the year ([Google](https://business.google.com/us/accelerate/announcements/meridian-updates/)) |
| May 1, 2027 | Alabama privacy law takes effect | Another state requiring opt-out signal recognition ([ArentFox Schiff](https://www.afslaw.com/perspectives/privacy-counsel/new-year-new-rules-state-privacy-changes-taking-effect-2027)) |
| Spring 2027 | Next IAB State of Data and Haus confidence surveys, if timing repeats | Shows whether trust in measurement is recovering (**lowob** RESEARCH) |

## The case against this view

The strongest argument against "MMM plus experiments wins" is that it's too slow and too expensive for most companies. An MMM typically wants two or more years of weekly data (**lowob** RESEARCH rule of thumb), or [closer to three for a national Meridian model](https://lowob.com/research/marketing-mix-modeling-tools-compared/), and a clean geo-test needs enough regions and budget to show a difference. If you're spending $50,000 a month across three channels, you may get noisy answers from both, and platform reporting plus simple holdouts may be good enough.

A second argument is that Google and Meta are building their own MMM and experiment tools, so "independent" measurement may end up graded by the sellers anyway.

The mix probably still shifts in 2027, because trust in platform reporting is already lowest of the three (37%) and privacy rules push in the same direction. But the first companies to benefit will be the ones spending at least a few million a year on media.

## Glossary

- **MMM (marketing or media mix modeling):** a statistical model estimating each channel's contribution to sales from aggregate weekly data.
- **Incrementality:** the sales that happened only because of the ad, measured against a control group.
- **Geo-lift test:** an experiment that turns ads on in some regions and off in others to measure incrementality.
- **Attribution:** assigning credit for a sale to tracked touchpoints.
- **Multi-touch attribution (MTA):** spreading credit across several tracked touchpoints.
- **Calibration:** adjusting a model so its estimates match experiment results.
- **Global Privacy Control (GPC):** a browser setting that tells websites not to sell or share your data.
- **AI Mode:** Google's conversational AI search experience, which now carries ads.
- **Branded search:** searches that include your company or product name.

## The 2027 call

**Forecast:** by the end of 2027, a clear majority of US marketers surveyed will report using both MMM and incrementality testing, and trust in in-platform reporting will stay below both. Neither Google nor OpenAI will offer prompt-level reporting for AI answer ads.

**What would prove this wrong:** Google adding an AI Mode reporting segment with search-term detail; OpenAI shipping prompt-level reporting; or a major survey showing MMM use falling.

## What lowob would do

1. **Agree one revenue number and one spend number** with finance, and stop reporting platform-claimed conversions as totals.
2. **Run one geo-lift test** on your largest paid channel in the first quarter of 2027.
3. **Start an MMM data pipeline:** aim for two years of weekly spend, impressions, sales, prices and promotions. Meridian is free to try.
4. **Add "How did you hear about us?"** as a free-text field and tag AI mentions.
5. **Treat AI ad placements as tests** with a holdout or geo design, and small fixed budgets until reporting improves.

## Common questions

**What is the best way to measure marketing in 2027?**
Use a marketing mix model to split budget across channels and controlled experiments to check it. In a 2026 Haus survey, 60% of marketers trusted incrementality testing most, 40% MMM and 37% in-platform reporting.

**Is marketing mix modeling worth it for smaller companies?** Usually not below about $1 million a year in paid media, where **lowob** suggests [running lift tests and skipping MMM](https://lowob.com/research/marketing-mix-modeling-tools-compared/). Above that it depends on your data, since as a rule of thumb MMM needs about two years of weekly history and enough variation in spend to learn from. Free tools like Google's Meridian lower software costs, but you still need clean data and an analyst.

**What is Google Meridian?**
Meridian is Google's open-source MMM library. It passed one million downloads in its first 18 months, and in September 2026 Google added GeoX geo-experiments with automatic calibration, brand-signal modeling and an AI agent skills toolkit.

**Can I see AI Mode ad performance in Google Ads?**
No. As of November 2026, AI Mode impressions, clicks, conversions and costs are included in standard campaign reporting, but Google doesn't break them out, so you can't calculate AI Mode-specific cost per acquisition.

**How do you measure ChatGPT ads?**
OpenAI offers a conversions objective, conversion data feeds through Hightouch, Tealium and LiveRamp, and ten attribution partners. Agencies report delayed conversions and no prompt-level data, so run your own holdout or geo-test as well.

**Are third-party cookies going away in Chrome?**
No. In October 2025 Google said Chrome would keep giving users a choice on third-party cookies and retired most Privacy Sandbox APIs, including Topics and Attribution Reporting.

**Which privacy laws affect marketing measurement in 2027?**
On January 1, 2027, California's AB 566 requires browsers to offer an opt-out signal, and new or amended laws take effect in Delaware, Oklahoma and Louisiana. Alabama's law follows on May 1, 2027. This is not legal advice.

**How do you measure traffic from AI chatbots?**
Clicks undercount it, since many AI-influenced visits show up as direct traffic. Track branded search volume, ask customers how they heard of you, and track how often AI answers mention your brand.

## Next move

Pick your largest paid channel and design a geo-lift test for the first quarter of 2027. Choose matched regions, pause or cut spend in some of them, and compare sales after four to six weeks. Whatever it shows, you'll know more than the platform dashboard tells you.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Method and limits

The sources are surveys from Haus, the IAB (via EMARKETER), EMARKETER and TransUnion, and Winterberry Group (sponsored by Lifesight); vendor announcements from Google and OpenAI; trade press reporting from Digiday, Search Engine Journal and MarTech; Ahrefs traffic data; Google's Privacy Sandbox update; and a law firm summary of 2027 state privacy changes. Several surveys come from companies that sell measurement, and samples range from 121 to 500 respondents. The Ahrefs traffic study was first published in 2025 and updated since. Where the piece uses its own estimates they are labeled **lowob** RESEARCH. This is not legal advice.

## References

1. EMARKETER, "Incrementality testing earns marketers' top trust" (Haus), 2026. https://www.emarketer.com/content/incrementality-testing-earns-marketers--top-trust
2. EMARKETER, "Confidence in marketing measurement falters as budgets climb" (Haus), 2026. https://www.emarketer.com/content/confidence-marketing-measurement-falters-budgets-climb
3. EMARKETER, "75% of marketers say measurement is broken" (IAB State of Data 2026). https://www.emarketer.com/content/75--of-marketers-say-measurement-broken-ai-becomes-rebuild-strategy
4. EMARKETER, "MMM, incrementality, and other measurement trends that will define 2026." https://www.emarketer.com/content/mmm--incrementality--other-measurement-trends-that-will-define-2026
5. PPC Land, "Only 9% of brands say they excel at unified measurement, Winterberry finds," Sep 2026. https://ppc.land/only-9-of-brands-say-they-excel-at-unified-measurement-winterberry-finds/
6. Google, "Meridian updates," Sep 2026. https://business.google.com/us/accelerate/announcements/meridian-updates/
7. OpenAI, "Building advertising for the way people use AI," Oct 2026. https://openai.com/index/new-chatgpt-ads-format-and-measurement/
8. MarTech, "ChatGPT Ads adds conversion bidding and stronger measurement," Jul 2026. https://martech.org/chatgpt-ads-adds-conversion-bidding-and-stronger-measurement/
9. Digiday, "OpenAI's measurement gaps are keeping ChatGPT ads budgets at test level," Oct 2026. https://digiday.com/marketing/openais-measurement-gaps-are-keeping-chatgpt-ads-budgets-at-test-level/
10. Search Engine Journal, "Google expands ads in AI Mode, multiturn ads," Nov 2026. https://www.searchenginejournal.com/google-expands-ai-mode-multiturn-ads/596540/
11. Google, "Update on plans for Privacy Sandbox technologies," Oct 2025. https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies
12. ArentFox Schiff, "New Year, New Rules: State Privacy Changes Taking Effect in 2027." https://www.afslaw.com/perspectives/privacy-counsel/new-year-new-rules-state-privacy-changes-taking-effect-2027
13. Ahrefs, "AI traffic study." https://ahrefs.com/blog/ai-traffic-study
14. EMARKETER, on Skai and the Path to Purchase Institute's retail media incrementality survey, Nov 2025. https://www.emarketer.com/content/incrementality-takes-center-stage--there-s-still-work-done-
15. PPC Land, on Meridian inside Google Analytics 360, May 2026. https://ppc.land/meridian-lands-inside-analytics-360-as-google-links-ad-spend-to-future-sales/

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Measuring Marketing in 2027: MMM, Experiments and the AI Answer Blind Spot. **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/marketing-measurement-2027/](https://lowob.com/research/marketing-measurement-2027/)

BibTeX

```
@online{lowob2026marketingmeasurement2027,
  author  = {{lowob RESEARCH}},
  title   = {Measuring Marketing in 2027: MMM, Experiments and the AI Answer Blind Spot},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-12-14},
  url     = {https://lowob.com/research/marketing-measurement-2027/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/marketing-measurement-2027/#figure-1](https://lowob.com/research/marketing-measurement-2027/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a spend level below which marketing mix modeling usually isn't worth it, and listed two sources that were missing from the references.
- December 23, 2026: Corrected who Alabama's 2027 privacy law exempts and whose ChatGPT ad spend Digiday described, and added two missing sources.
- Nov 30, 2026: First published.
- **Next review, Mar 2027:** re-check AI Mode reporting, ChatGPT ads measurement features, Meridian releases and new IAB and Haus survey data.
