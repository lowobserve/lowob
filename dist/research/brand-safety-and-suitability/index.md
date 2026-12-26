# Brand Safety vs Brand Suitability: What They Cost You

Source: https://lowob.com/research/brand-safety-and-suitability/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-07-15
Updated: 2026-12-23
Function: Distribution

> Summary: Brand safety avoids harm; brand suitability judges fit. How verification enforces both, what over-blocking costs, and how to set standards that protect reach.

Brand safety keeps your ads away from content that would harm you by association, and brand suitability keeps them away from content that's harmless but wrong for you. Both can cost you good readers, because the tools that enforce them block too much by default. Integral Ad Science (IAS), a company that sells ad verification, worked with Reuters and found a typical list of banned keywords would flag 54% of the Reuters news URLs that were suitable for brands. There's no shared industry standard to fall back on either, since GARM, the group that wrote one, closed in August 2024. That leaves you to write your own. Use content categories before keyword lists, allow reputable news, and check every month what got blocked.

![Steps: Separate safety from suitability. One is harm, the other is fit, and only the brand can judge fit. Distrust keyword lists. In one vendor's analysis, a typical list would have flagged more than half of brand-suitable Reuters news URLs. There is no industry default now. GARM ended in 2024; write your own standard. Review what was blocked. The report shows blocks and hides lost reach. Expect publishers to judge you too. In restricted categories, low delivery can be a silent rejection.](https://lowob.com/assets/research/visuals/brand-safety-and-suitability-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

In practice, safety is about violence, hate, illegal activity, adult material and misinformation, which no advertiser wants to fund. Suitability is about fit. A children's product beside crime reporting is a poor match, and so is a wealth product beside a story about layoffs, even though both stories are legal and worth reading.

## How enforcement works

| Tool | How it works | Strength | Weakness |
| --- | --- | --- | --- |
| Keyword blocklists | The ad does not serve if listed words appear on the page | Simple and widespread | Crude: "shooting" blocks a photography site, "crash" blocks a market recovery story |
| Category classification | A verification vendor (a company that checks where ads run) sorts pages by topic and risk level; buyers choose which to allow | More precise than keywords | Depends on the vendor's classifier, and vendors disagree |
| Inclusion lists | The buyer names the sites and apps where ads may appear | The most protective approach | Limits reach the most |
| Pre-bid verification | Filters an impression before the buyer bids | Protects | Only as good as the rules set |
| Post-bid verification | Measures what happened after the ad served and, at best, refunds it | Reports | Money is already spent |

Pre-bid is the one that protects you, because by the time a post-bid report comes in, the money is spent. If post-bid reports are all you have, you're paying to learn what went wrong.

The vendors' software disagrees more than you'd expect. In a February 2021 [analysis by Adalytics](https://adalytics.io/blog/tens-of-thousands-of-news-articles-are-labeled-as-unsafe-for-advertisers) of 25,730 WSJ.com articles, two vendors, Oracle Moat and Comscore, agreed only about 58.7% of the time on whether an article was safe. The study has limits. It's old, it looked at labels and not at live campaigns, IAS disputed parts of the wider report, and Oracle has since left advertising. Even so, it's a good reason to treat an "unsafe" label as an opinion you check.

## What over-blocking costs

It costs you attentive readers, and it costs newsrooms money. A lot of news mentions difficult subjects, so a blunt filter can block a lot of it. This page doesn't have a neutral industry study to point to. The evidence below comes from a verification vendor and an independent researcher, and both point the same way.

| Study | Finding | Caveat |
| --- | --- | --- |
| Integral Ad Science and Reuters, reported April 2026 | 54% of brand-suitable URLs in Reuters' news section would be flagged by a typical keyword blocklist; 4.27% in lifestyle | Vendor analysis; counts URLs, with no impressions and no live campaigns. IAS also says only 0.25% of impressions on its platform are blocked by keywords alone |
| Adalytics, updated February 2021 | 21.4% of sampled Economist articles (Oracle Moat) and 30.3% of sampled New York Times articles (Oracle Grapeshot) carried "unsafe" labels; an Economist obituary of Diego Maradona was among them | Independent, observational, and several years old; IAS disputed the findings |

The two IAS figures in the table look like they disagree, but they count different things. The 54% is the share of brand-suitable Reuters news URLs that a typical keyword list would flag, and the 0.25% is the share of impressions on IAS's own platform that get blocked by keywords alone. Neither one tells you what your own setup is doing, since you might run a longer list than the typical one, or do most of your blocking through categories. The place to find that out is your own blocked-inventory report, so pull it before you decide how much of a problem keywords are for you.

The money you don't spend on news gets spent somewhere else, and in 2023 a lot of open-web ad money was going to made-for-advertising sites, which are pages built mainly to show ads. The ANA, the US advertisers' trade group, found they took about 21% of impressions in its sample that year. That leak has mostly closed for the advertisers it tracks, and its Q3 2026 benchmark put them at 0.4% of spend ([MediaPost](https://www.mediapost.com/publications/article/419594/)), but that doesn't bring back the news readers you missed.

> You won't see that cost on a report, because the report shows what was blocked and never the readers you'd have reached.

## After GARM

For five years the industry had a shared reference point. The World Federation of Advertisers launched the Global Alliance for Responsible Media (GARM) in 2019, after footage of the Christchurch mosque shootings was live-streamed on Facebook. GARM published a Brand Safety Floor, which listed content no advertiser should fund, and an adjacency standards framework setting out how close an ad could sit to sensitive content. Between them, buyers, platforms and vendors had a common vocabulary.

GARM was discontinued in August 2024, days after X filed an antitrust lawsuit against it, the WFA and several members, alleging an organized advertiser boycott. GARM said the case had drained its resources. A judge dismissed the suit in 2026. X appealed, then dropped its claims in a [July 29, 2026 settlement](https://engadget.com/2226171/x-and-an-advertising-trade-group-settle-a-legal-dispute-over-an-alleged-boycott) in which the WFA agreed not to bring GARM back. You can still read its documents, but nobody maintains them, so don't treat them as a current standard.

Right now there's no industry default left to point to, and the big agencies can't write a new one together. In April 2026 the FTC [announced orders](https://ftc.gov/news-events/news/press-releases/2026/04/ftc-takes-action-restore-competition-digital-advertising-ecosystem) that bar WPP, Publicis and Dentsu from agreeing common brand-safety standards, and a federal court has since approved them. Omnicom and IPG are under a similar order. You have to set and document your own, which is more work, but suitability was always your call to make. The piece on [positioning for complex markets](https://lowob.com/research/positioning-for-complex-markets/) is a better place to start than a vendor's default list.

## Setting standards that work

Start by listing what would actually harm your brand, then work through these five settings.

1. **Prefer category and risk-level controls over raw keyword lists.** If you do keep a keyword list, go through it for words that are only dangerous in context.
2. **Split the buy.** Use inclusion lists for the core buy and controlled category rules for the reach buy.
3. **Allow reputable news with sensible exclusions** rather than cutting news out wholesale. In the IAS and Reuters analysis a typical list flagged 54% of brand-suitable URLs in news and 4.27% in lifestyle, which shows you where blunt rules do the most damage.
4. **Review the blocked-inventory report monthly** for pages that should have been allowed, and ask the vendor which rule blocked each site you care about.
5. **Write the standard down,** with an owner and a review date, so it's still in use after people leave or you switch vendors.

## The other direction: suitability for restricted categories

If you sell in a reviewed category, you're on the receiving end of these rules too. Publishers and platforms apply their own suitability rules to advertisers, and a financial or crypto product can be excluded from inventory by the publisher's standards regardless of the buyer's. Roku's self-serve ad policies, for example, require prior approval for any crypto ad and limit approvals to the US. Google Ads requires certification for crypto exchanges and wallets and runs them only in approved countries.

Check each channel before you budget for it. Some inventory that looks open on a DSP (the software used to buy ads automatically) is closed by the publisher when the ad arrives, and all you see is low delivery with no message saying why. The piece on [what a restricted category is](https://lowob.com/research/what-is-a-restricted-category/) sorts products by how tightly platforms control them, and [the build order for media and publishing](https://lowob.com/research/the-build-order-for-media-and-publishing/) covers how publishers record and apply those decisions.

## What lowob would do

- **Separate safety from suitability.** Safety is about harm and suitability is about fit, and only the brand can judge fit.
- **Distrust keyword lists.** A typical one would have flagged more than half of the Reuters news URLs that were suitable for brands, in one vendor's analysis.
- **Write your own standard.** GARM ended in 2024, and the FTC's 2026 orders stop several big agency groups from agreeing on a shared replacement.
- **Review what was blocked.** Look for reputable news sites on that list, because those are readers you could have reached.
- **Expect publishers to judge you too.** In restricted categories, low delivery can be a rejection that nobody told you about.

Vendor reviews: [DoubleVerify](https://lowob.com/reach/vendors/doubleverify/) and [Integral Ad Science](https://lowob.com/reach/vendors/integral-ad-science/). Side by side: [Ad verification vendors compared (2027)](https://lowob.com/reach/compare/ad-verification-vendors/).

## Common questions

### What is the difference between brand safety and brand suitability?

Brand safety keeps ads away from content that would harm the brand, such as violence, hate or misinformation. Brand suitability keeps ads away from content that is legal and harmless but wrong for that particular brand.

### Why is my brand safety setup reducing my reach?

Because blunt keyword lists and default settings block far more than they should, including safe news pages. IAS and Reuters found a typical keyword blocklist would flag 54% of brand-suitable Reuters news URLs.

### What happened to GARM?

The Global Alliance for Responsible Media, run by the World Federation of Advertisers, was discontinued in August 2024, days after X filed an antitrust lawsuit against it. A judge dismissed the suit in 2026, X appealed, and the two sides settled on July 29, 2026. The WFA agreed not to bring GARM back.

### Why is my crypto or fintech campaign under-delivering on a DSP?

It may be getting turned away by the publisher. Publishers and platforms apply their own suitability rules to advertisers, so some inventory that looks open on a DSP is closed when the ad arrives, and the rejection shows up as low delivery.

## Sources and notes

- [AdExchanger, Keyword blocking demonetized more than half of Reuters' brand-safe stories](https://www.adexchanger.com/publishers/keyword-blocking-demonetized-more-than-half-of-reuters-brand-safe-stories/), April 6, 2026. Reports an IAS and Reuters analysis; vendor research that counts URLs, with no impressions.
- [Adalytics, Tens of thousands of news articles are labeled as unsafe for advertisers](https://adalytics.io/blog/tens-of-thousands-of-news-articles-are-labeled-as-unsafe-for-advertisers), updated February 2, 2021. Independent observational analysis; IAS disputed parts of it.
- [Marketing Dive, report on GARM's discontinuation after the X antitrust lawsuit](https://www.marketingdive.com/news/garm-wfa-x-advertising-antitrust-lawsuit-elon-musk/723830/), August 2024. Trade press report of the discontinuation and GARM's history.
- [Engadget, X and an advertising trade group settle a legal dispute over an alleged boycott](https://engadget.com/2226171/x-and-an-advertising-trade-group-settle-a-legal-dispute-over-an-alleged-boycott), 2026. Reports the dismissal, appeal and settlement.
- [FTC, press release on orders covering agency groups and brand-safety standards](https://ftc.gov/news-events/news/press-releases/2026/04/ftc-takes-action-restore-competition-digital-advertising-ecosystem), April 2026.
- [MediaPost, commentary on the ANA's Q3 2026 programmatic benchmark](https://www.mediapost.com/publications/article/419594/), November 20, 2026. Source for the 0.4% made-for-advertising share.
- [Katten, ANA Study Finds Over $20 Billion in Efficiency Gains Possible in Programmatic Advertising Spend](https://quickreads.ext.katten.com/post/102iufy/ana-study-finds-over-20-billion-in-efficiency-gains-possible-in-programmatic-a), 2023. Law firm summary of the ANA's study of 21 advertisers.
- [Roku Ads Manager, Ad policies](https://help.ads.roku.com/en/articles/7134032-ad-policies), accessed November 2026. Platform policy for the self-serve product.
- [Google Ads Help, Cryptocurrencies and related products](https://support.google.com/adspolicy/answer/14009787?hl=en), accessed November 2026. Platform policy; varies by country.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Brand Safety vs Brand Suitability: What They Cost You. **lowob**. Published July 15, 2026, updated December 23, 2026. [https://lowob.com/research/brand-safety-and-suitability/](https://lowob.com/research/brand-safety-and-suitability/)

BibTeX

```
@online{lowob2026brandsafetyandsuitabilit,
  author  = {{lowob RESEARCH}},
  title   = {Brand Safety vs Brand Suitability: What They Cost You},
  organization = {lowob},
  date    = {2026-07-15},
  urldate = {2026-07-15},
  url     = {https://lowob.com/research/brand-safety-and-suitability/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added a note on how to read the two IAS keyword-blocking figures together.
- December 23, 2026: Named the agency groups covered by the FTC's 2026 orders and noted that a court approved them, added a second IAS figure on keyword blocking, and narrowed two claims to what the studies show.
- Jul 15, 2026: First published.

## Next move

Pull last month's blocked-inventory report, sort it by the domains that were blocked most often, and check the top twenty by hand. Every reputable publisher on there is reach you gave up for nothing. If you'd like help resetting the rules, [**lowob** REACH](https://lowob.com/reach/) starts with a free one-hour consultation.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
