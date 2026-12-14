# Ad Network vs Ad Exchange vs DSP: Who Does What, and Who Takes What

Source: https://lowob.com/research/ad-network-vs-exchange-vs-dsp/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-07-09
Updated: 2026-12-08
Function: Distribution

> Summary: Ad network vs ad exchange vs DSP: what each middleman does, how it gets paid, and a sourced fee table showing how much reaches publishers.

<section id="answer">

**An ad network packages inventory from many publishers and resells it at a margin. An ad exchange runs a real-time auction for each impression and takes a fee. A DSP (demand-side platform) is the buyer's software for bidding across many exchanges.** Each layer takes a cut, and studies find publishers receive roughly 51% to 76% of spend.

</section>

**IN SHORT:** Networks sell bundles, exchanges sell single impressions by auction, and DSPs are the tool you use to buy from exchanges. The label a partner uses matters little. What matters is what each layer keeps and whether you can see where the ads ran. Ask for the fee per layer and log-level data before the next invoice.

## Key facts

| | |
|---|---|
| UK publisher share of advertiser spend, 2020 | 51% (ISBA/PwC, 15 advertisers, 12 publishers) |
| Untraceable "unknown delta," 2020 | 15% of spend |
| UK publisher share, 2022 follow-up | 65%; unknown delta 3% (ISBA/PwC, data Sep to Oct 2022) |
| US transaction costs, 2023 | About 29% of each programmatic dollar (ANA, 21 advertisers) |
| Median DSP platform fee, Q3 2025 | 6.1% of spend (ANA benchmark) |
| Median SSP fee, Q3 2025 | 13.0% of spend (ANA benchmark) |
| Seller revenue, Q3 2025 average | 73.2% (web and mobile), 76.2% (CTV) |
| Transaction costs, Q2 2026 | 27.2% of spend; 45.1% reached qualified impressions (ANA benchmark, published August 6, 2026) |
| Google-reported publisher share via Ad Manager, 2019 | Over 69% |
| Transparency standards | sellers.json and SupplyChain object, released for public comment April 2019 |

## What is the difference between an ad network and an ad exchange?

An ad network is a reseller; an ad exchange is a marketplace. That's the whole distinction, and it decides how much you can see.

**An ad network** gathers ad space from many publishers, packages it ("tech sites," "finance readers," "US mobile"), and sells it to advertisers. It earns the margin between what it pays the publisher and what it charges you. You usually see a bundle, often without a site-by-site list. Networks were the first way to buy across many sites at once, and they still exist, especially in niches and in categories mainstream platforms restrict.

**An ad exchange** is the auction house. When a page loads, the exchange receives a bid request for that one impression, collects bids from buyers, and picks a winner, all in a fraction of a second. It charges a fee on the winning bid. You rarely deal with an exchange directly; you reach it through a DSP (buy side) and publishers reach it through an SSP (sell side).

**A DSP** is the buyer's control panel. It connects to many exchanges, lets you set targeting, budgets and bids, applies brand-safety and fraud checks, and reports results. It charges a percentage of media spend, plus fees for data and extra features.

**An SSP** (supply-side platform) is the publisher's version: software that offers the publisher's impressions to many exchanges and DSPs and tries to get the best price. Many SSPs run their own exchange, so in practice "SSP" and "exchange" often mean the same company.

| Layer | What it does | Who operates it | How it's paid | What the buyer sees | Where control sits |
|---|---|---|---|---|---|
| Ad network | Bundles and resells publisher inventory | The network | Margin between buy and sell price | Usually a bundle, often without site-level detail | With the network |
| Ad exchange | Runs a real-time auction per impression | Exchange (often part of an SSP) | Fee on the winning bid | Little, directly | With the auction rules |
| DSP | Lets a buyer bid, target, verify and report | Advertiser or agency | Percentage of media, plus data and feature fees | Placements, bids and costs, if the contract allows log-level data | With whoever sets the DSP's settings |
| SSP | Sells a publisher's impressions to many buyers | Publisher | Percentage of the clearing price | Nothing directly | With the publisher's floor prices and rules |

## How does the programmatic supply chain fit together?

![The programmatic chain runs advertiser, DSP, ad exchange and SSP, publisher. Of $100 entering a DSP, $26.90 goes to transaction costs, $73.20 reaches the publisher and $47.10 lands on impressions that pass ANA's quality bar (ANA Q3 2025, web and mobile)." Keep the ad network line as a caption under the figure: "An ad network replaces the middle of this chain.](https://lowob.com/research/ad-network-vs-exchange-vs-dsp/lowob-programmatic-dollar.svg)

Money flows from left to right, and every box can take a cut. Here's the chain for a typical open-auction buy:

```
ADVERTISER  ($100 of budget)
    |
    v
AGENCY (optional; may charge its own fee)
    |
    v
DSP  ---- data and verification vendors (fees billed through the DSP)
    |
    v
AD EXCHANGE  (real-time auction, one impression at a time)
    |
    v
SSP  (often the same company as the exchange)
    |
    v
PUBLISHER  (the site or app that shows the ad)

An AD NETWORK replaces the middle of this chain:
ADVERTISER -> AD NETWORK (buys and bundles inventory) -> PUBLISHERS
```

Two things make the chain hard to audit. First, a single impression can pass through more than one reseller before it reaches you. Second, each layer reports its own numbers, so matching what you paid to what the publisher received means stitching together logs that weren't designed to match. That's why the ISBA/PwC 2020 study could match only 290 end-to-end supply chains out of more than 1,000 it identified.

## How much does each layer take?

Studies put publishers' share between about half and three quarters of spend, depending on the market, the year and how the study counted. The fee table below uses the ANA's Q3 2025 benchmark, the most recent per-layer breakdown that could be opened publicly. The ANA has since published quarterly findings for 2026; the public releases give headline numbers but not fees by layer. The Q3 2025 report shows both a cost waterfall (sequential averages) and medians calculated metric by metric. The ANA says the two shouldn't be compared directly, so they appear side by side here and are kept separate.

| Fee or share | Waterfall average, web and mobile | Waterfall average, CTV | Median, all |
|---|---|---|---|
| DSP platform fee | Not stated separately | 6.0% | 6.1% |
| DSP data fees | 3.6% | 2.7% | 0.4% |
| SSP platform fee | 13.2% | 12.8% | 13.0% |
| Total transaction costs | 26.9% | 23.8% (CTV-inclusive) | 26.0% |
| Seller (publisher) revenue | 73.2% | 76.2% | 74.0% |

Source: ANA Q3 2025 Programmatic Transparency Benchmark, July to September 2025, 21 active marketers, 17.5 billion impressions, $142 million in spend.

The newer headline is close. In the ANA's Q2 2026 benchmark, published August 6, 2026, transaction costs were 27.2% of spend and 45.1% of spend reached qualified impressions, up from 43.3% in Q1 2026. So the pipes still take about a quarter.

**How the big studies compare:**

| Study | Market and data period | Publisher share | Untraced or lost | Sample |
|---|---|---|---|---|
| ISBA/PwC, published May 2020 | UK | 51% | 15% "unknown delta" | 15 advertisers, 12 publishers |
| ISBA/PwC study II, January 2023 | UK, Sep to Oct 2022 | 65% (2020 restated: 57%) | 3% (2020 restated: 17%) | 40+ participants, including 11 advertisers and 10 publishers |
| ANA, December 2023 | US, 2023 | About 36 cents of each DSP dollar reaches the consumer, per ANA | About 29% transaction costs | 21 advertisers |
| ANA benchmark, Q3 2025 | US, Jul to Sep 2025 | 73.2% web and mobile; 76.2% CTV | 26.9% and 23.8% transaction costs | 21 active marketers |
| ANA benchmark, Q2 2026 | US, Apr to Jun 2026 | Not published in the release | 27.2% transaction costs | Not stated in the release |

**Google's own numbers.** Google said publishers kept over 69% of revenue in 2019 when Google Ads or Display & Video 360 bought through Google Ad Manager. Its AdSense help page says AdSense for Content publishers get 80% of revenue after the buying platform's fee, which works out to about 68% when advertisers buy through Google Ads. These are self-reported, so treat them as Google's claim.

> **If you already know this:** the fee is rarely the biggest leak. The ANA's 2023 study found the average campaign ran on more than 40,000 websites, and made-for-advertising sites (low-quality pages built to sell ad space) took 21% of impressions and 15% of spend. Cutting the site list does more than haggling a point off the DSP fee.

## Worked example: where $100,000 goes

This is an illustration using the ANA Q3 2025 waterfall averages for web and mobile. Your contract will differ.

| Step | Share | Dollars (illustrative) |
|---|---|---|
| Budget entering the DSP | 100% | $100,000 |
| Total transaction costs (DSP, data, SSP) | 26.9% | $26,900 |
| Reaches the seller (publisher) | 73.2% | $73,200 |
| Reaches benchmark-qualified impressions (the ANA's TrueAdSpend index) | 47.1% | $47,100 |

Read it this way: about a quarter of the money pays the pipes, and roughly half ends up on impressions that pass the benchmark's quality bar. The gap between $73,200 and $47,100 is money spent on impressions that didn't qualify. Fees are a separate line. That's where your controls matter most.

## How do you check who is selling your impressions?

Use the three transparency standards IAB Tech Lab built for this. Together they tell you whether each seller in the chain was authorized.

- **ads.txt:** a file the publisher posts listing the companies authorized to sell its inventory.
- **sellers.json:** a file each ad system posts listing the sellers it represents, with IDs that match ads.txt. Released for public comment in April 2019.
- **SupplyChain object:** a field in the bid request that lists every party that touched the sale, one node per company.

**Checklist before you renew a programmatic partner:**

- [ ] Get a fee schedule for every layer: DSP, data, verification, SSP, and any agency fee.
- [ ] Ask for log-level data (impression-by-impression records) in the contract.
- [ ] Get a site and app list. A category alone hides where the ads ran.
- [ ] Check that sellers in your logs appear in the publisher's ads.txt and the SSP's sellers.json.
- [ ] Prefer private marketplace (PMP) deals for important spend. In the ANA's Q4 2025 benchmark, PMPs carried over 92% of median spend and 100% of CTV transactions.

## Which one are you dealing with?

Most confusion comes from partners who use the language of one layer while operating as another. Use what you can see for yourself. The deck is the seller's view.

| What you see | What it probably is | Question to ask |
|---|---|---|
| A salesperson sells a bundle of sites and the auction is hidden | Network | Which sites ran the ads, and what did the network pay them? |
| Software you log into bids on impressions across many sources | DSP, with exchanges behind it | What are the fees per layer, and do we get log-level data? |
| A "managed service" runs a DSP on your behalf | DSP plus a service margin | What's the margin on top of the DSP fee? |
| A partner claims premium inventory but can't show placements, fees or rejections | Unknown | Resolve this before the next invoice |

**The lowob view:** for most mid-sized buyers, a self-serve DSP with private deals and a short site list beats a network, because you can see and change what you're paying for. A network is worth it when it reaches a niche audience you can't assemble yourself, or when your category is restricted on the big platforms and the network has publishers willing to run you. Test both against the same goal.

## What **lowob** would do

1. Pull last quarter's invoices and write down every layer you paid, with its fee.
2. Ask each partner whether they're a network, a DSP or a managed service, and get it in writing.
3. Request log-level data and a site list for your biggest campaign.
4. Cut the site list to the domains that drove results, and move key spend into private deals.
5. Recheck fees quarterly against the latest ANA benchmark.

## Common questions

### What is the difference between an ad network and an ad exchange?

An ad network buys or aggregates inventory from many publishers and resells it to advertisers as packages, earning a margin. An ad exchange is a marketplace that runs a real-time auction for each impression and charges a fee on the winning bid. A network sells you a bundle; an exchange sells you one impression at a time.

### Where does a DSP fit?

A demand-side platform (DSP) is the software an advertiser or agency uses to bid on impressions across many exchanges at once, with targeting, budgets, verification and reporting. It sits on the buyer's side. The supply-side platform (SSP) sits on the publisher's side and connects to the same auctions.

### How much of programmatic ad spend reaches the publisher?

It depends on the study. ISBA and PwC found UK publishers received 51% of advertiser spend in their 2020 study and 65% in their 2022 follow-up. The ANA's Q3 2025 benchmark, the latest per-layer breakdown that could be opened, put average seller revenue at 73.2% of spend for web and mobile and 76.2% for CTV.

### How much do DSPs and SSPs charge?

In the ANA's Q3 2025 benchmark, the median DSP platform fee was 6.1% of spend and the median SSP fee was 13.0%, with total median transaction costs of 26.0%. Your contract can differ, so ask for your own numbers.

### How do I tell if my ad partner is a network or a DSP?

If someone sells you a bundle of sites and you never see the auction, it's a network. If you operate software that bids across many sources and shows you placements and bids, it's a DSP with exchanges behind it.

### What is sellers.json?

A file that ad systems publish listing the sellers they represent. IAB Tech Lab released it for public comment in April 2019. Combined with ads.txt and the SupplyChain object, it lets a buyer check whether each seller of an impression was authorized.

### Are ad networks still worth using?

Sometimes. A specialist network can reach an audience you can't easily assemble yourself, or accept a category that big platforms reject. The trade-off is less visibility into where ads ran and what the network kept, so ask for a site list and test against a DSP buy.

### What's the difference between a DSP and an SSP?

A DSP works for the buyer: it bids on impressions to get the advertiser the best result for the money. An SSP works for the publisher: it offers impressions to many buyers to get the highest price. Both connect to the same exchanges, and each takes a percentage.

## Next move

Ask your current programmatic partner for a per-layer fee schedule and last month's site list this week. Then compare platforms in [self-serve DSPs compared](https://lowob.com/research/self-serve-dsps-compared/) and sanity-check your reports with [programmatic media numbers you can trust](https://lowob.com/research/programmatic-media-numbers-you-can-trust/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [News Media Association: ISBA programmatic study, May 7, 2020](https://newsmediauk.org/blog/2020/05/07/isba-programmatic-study-publishers-receive-half-of-advertiser-spend/)
- [ISBA and PwC: Programmatic supply chain study II, summary, January 2023](https://www.isba.org.uk/system/files/media/documents/2023-01/ISBA%20%20PwC%20programmatic%20supply%20chain%20study%20II%20%28summary%29-%2018%20January%202023.pdf)
- [ANA: Programmatic Media Supply Chain Transparency Study, December 2023](https://ana.net/programmatic)
- [Katten: ANA study finds over $20 billion in efficiency gains possible, 2023](https://quickreads.ext.katten.com/post/102iufy/ana-study-finds-over-20-billion-in-efficiency-gains-possible-in-programmatic-a)
- [ANA: Q3 2025 Programmatic Transparency Benchmark (PDF hosted by MediaPost)](https://s3.amazonaws.com/media.mediapost.com/uploads/Q32025ProgrammaticTransparencyBenchmark.pdf)
- [ANA: Q4 2025 Programmatic Transparency Benchmark, February 25, 2026](https://www.ana.net/content/show/id/pr-2026-02-programatic)
- [ANA: Q1 2026 Programmatic Transparency Benchmark release, May 27, 2026](https://www.ana.net/content/show/id/pr-2026-05-programmatic)
- [ANA Q2 2026 Programmatic Transparency Benchmark release, August 6, 2026 (hosted by Fiducia)](https://www.fiducia.eco/post/ana-programmatic-transparency-benchmark-q2-2026-working-media-efficiency-reaches-a-record-45)
- [Google: How our display buying platforms share revenue with publishers, June 23, 2020](https://blog.google/products/admanager/display-buying-share-revenue-publishers/)
- [Google AdSense Help: AdSense revenue share](https://support.google.com/adsense/answer/180195?hl=en)
- [MarTech: IAB Tech Lab releases sellers.json and SupplyChain object for comment, April 12, 2019](https://martech.org/iab-tech-lab-releases-new-specs-for-ad-seller-transparency-sellers-json-and-supplychain-object)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 28, 2026: Edited and fact-checked before launch: rechecked ISBA/PwC, ANA, Google and IAB Tech Lab figures; added the ANA Q2 2026 benchmark headline (27.2% transaction costs) and noted that Q3 2025 is the latest per-layer fee breakdown that could be opened; corrected sellers.json to "released for public comment" in April 2019; removed an unsupported "18-month study" detail; added an eighth common question (DSP vs SSP); replaced the ASCII chain with a diagram.
- Nov 28, 2026: Merged the duplicate version of this page into this URL. Added a supply-chain diagram, a per-layer fee table from the ANA Q3 2025 benchmark, a study comparison table, Google's reported revenue shares, a worked example, a partner checklist and an expanded FAQ.
- Nov 17, 2026: Previous update.
