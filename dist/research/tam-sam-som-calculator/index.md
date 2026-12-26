# TAM SAM SOM Calculator

Source: https://lowob.com/research/tam-sam-som-calculator/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Strategy

> Summary: Free bottom-up TAM SAM SOM calculator: enter segments, account counts, price and sales capacity, see the math, export CSV. Worked example included.

Build your market size from the bottom up, starting with your segments, their accounts and what they pay, then your sales capacity. Every result shows its math.

## The calculator

### 1. Your segments, bottom-up

One row per group of buyers that differ in price or reachability.

| Segment | Accounts | Annual contract value ($) | Serviceable % | Remove |
| --- | --- | --- | --- | --- |

### 2. Your sales capacity

Sellers
Qualified opportunities per seller per year
Win rate (%)

Check it top-down too (optional)

A top-down number is there as a sanity check and isn't the answer. Start from total spend in the market, taken from a named, dated source.

Total market spend a year ($)
Share you can serve (%)
Share you can win (%)

### Your market size

| Segment | TAM | Serviceable accounts | SAM |
| --- | --- | --- | --- |

[Send these results to **lowob** →](https://lowob.com/contact/?offer=read&topic=tool-tam-sam-som&source=tam-sam-som-calculator)

Opens the brief form with these results filled in.

**This TAM SAM SOM calculator builds your market size bottom-up: enter each customer segment's account count, annual price and the share you can serve, then your sales capacity.** It returns TAM (all accounts times price), SAM (accounts you can serve today) and SOM (what your sellers can win this year), with the math shown and CSV export.

**IN SHORT:** Top-down market sizes look big and rarely convince anyone on their own. Bottom-up sizing starts from accounts you can count and a price you've actually charged, so an investor or board can check every number. Run it in the calculator above, then check the result against what your team has the capacity to do.

## Key facts

|  |  |
| --- | --- |
| Method | Bottom-up: accounts × annual contract value, filtered by serviceability and capacity |
| TAM formula | Sum of (accounts × annual contract value) across segments |
| SAM formula | Sum of (accounts × serviceable % × annual contract value) |
| SOM formula | Sellers × qualified opportunities per seller × win rate × blended SAM contract value, capped at SAM |
| Period | One year |
| Rough startup TAM benchmark | $10 million to $300 million (Wing Venture Capital) |
| Export | CSV |
| Last checked | December 23, 2026 |

![Key numbers: Bottom-up: accounts × annual contract value, filtered by serviceability and capacity; Sum of (accounts × annual contract value) across segments; Sum of (accounts × serviceable % × annual contract value); Sellers × qualified opportunities per seller × win rate × blended SAM contract value, capped at SAM](https://lowob.com/assets/research/visuals/tam-sam-som-calculator-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## What do TAM, SAM and SOM mean?

They're three nested slices of the same market.

- **TAM (total addressable market):** the total possible market for your product, in dollars a year.
- **SAM (serviceable available market):** the part of TAM you can reach today. Wing Venture Capital describes it mostly in terms of geography or culture, such as a product offered in only one language, and this calculator also counts product fit and channel.
- **SOM (serviceable obtainable market):** the part of SAM you can realistically win, given your resources and competition.

For the longer explanation, with the Uber sizing debate as a case study, read [what TAM, SAM and SOM are](https://lowob.com/research/what-is-tam-sam-som/).

## How to use the calculator

1. **List your segments.** One row per group of buyers that differ in price or reachability, for example "US mid-market retailers."
2. **Count accounts.** Use a named, dated source: a company database export, a government business register, a membership list. Write the source next to the number.
3. **Enter annual contract value.** Your median closed-won value per account per year. List price overstates it.
4. **Set serviceable %.** The share of those accounts you can sell to and serve today, given language, region, integrations and compliance.
5. **Enter capacity.** Number of sellers, qualified opportunities each can run in a year, and your win rate.
6. **Read the math.** Every result shows its formula. Export the CSV and keep it with your plan.

If the calculator doesn't load, use the spreadsheet version below. It runs the same math.

## The math, written out

```
For each segment:
  segment TAM          = accounts × annual contract value
  serviceable accounts = accounts × serviceable %
  segment SAM          = serviceable accounts × annual contract value

TAM = sum of segment TAM
SAM = sum of segment SAM
blended contract value = SAM ÷ total serviceable accounts

expected wins = sellers × qualified opportunities per seller × win rate
SOM = min(expected wins × blended contract value, SAM)
```

**If you already know this:** the blended contract value weights each segment by its share of serviceable accounts. If your sellers are going to focus on one segment, run the calculator with only that segment's serviceable accounts, or your SOM will mix in prices you won't actually see.

## Worked example

These numbers are illustrative: a payments software company selling to retailers.

| Segment | Accounts | Annual contract value | Segment TAM | Serviceable % | Serviceable accounts | Segment SAM |
| --- | --- | --- | --- | --- | --- | --- |
| US mid-market retailers | 12,000 | $24,000 | $288,000,000 | 40% | 4,800 | $115,200,000 |
| US enterprise retailers | 1,500 | $90,000 | $135,000,000 | 20% | 300 | $27,000,000 |
| UK mid-market retailers | 3,000 | $20,000 | $60,000,000 | 0% | 0 | $0 |
| **Total** | 16,500 |  | **$483,000,000** |  | **5,100** | **$142,200,000** |

The UK row counts toward TAM but adds nothing to SAM, since there's no UK entity or local payment support yet. That's the honest way to show it, because it tells an investor where the next market is without pretending you can sell there today.

**Capacity:** 6 sellers × 45 qualified opportunities each × 22% win rate = **59.4 expected wins** a year.

**Blended contract value:** $142,200,000 ÷ 5,100 = **$27,882**.

**SOM:** 59.4 × $27,882 = **about $1.66 million**, or about **1.16% of SAM**.

A TAM of $483 million and a SOM of $1.66 million can both be right, because the first counts every account and the second counts what six sellers can close in a year. If the board wants a bigger SOM, the inputs that move it are sellers, opportunities per seller, win rate and contract value. A bigger TAM on its own doesn't change it.

## Copy the template: CSV

[Download CSV](https://lowob.com/data/tam-sam-som.csv)

Paste into a file named `tam-sam-som.csv`. Formulas work in Google Sheets and Excel with US settings; columns E, F and G calculate from B to D.

```
segment,accounts,annual_contract_value,serviceable_pct,tam,serviceable_accounts,sam
US mid-market retailers,12000,24000,0.40,=B2*C2,=B2*D2,=F2*C2
US enterprise retailers,1500,90000,0.20,=B3*C3,=B3*D3,=F3*C3
UK mid-market retailers,3000,20000,0,=B4*C4,=B4*D4,=F4*C4
Total,=SUM(B2:B4),,,=SUM(E2:E4),=SUM(F2:F4),=SUM(G2:G4)
,,,,,,
sellers,6,,,,,
opportunities_per_seller,45,,,,,
win_rate,0.22,,,,,
expected_wins,=B7*B8*B9,,,,,
blended_contract_value,=G5/F5,,,,,
som,"=MIN(B10*B11,G5)",,,,,
```

The `som` formula is in quotes so the comma inside it doesn't split the cell.

## Where do the inputs come from?

Every input needs a source and a date, and this is where to look and what to watch for.

| Input | Good source | Watch for |
| --- | --- | --- |
| Accounts per segment | Company database export with filters saved; government business registers; industry association member lists | Counts that include inactive or tiny firms |
| Annual contract value | Median of your closed-won deals in the last 12 months | Using list price, or averages skewed by one big deal |
| Serviceable % | Product and ops: which regions, languages, integrations and compliance you support today | Counting accounts you'd need a roadmap item to serve |
| Sellers | Headcount plan, ramped sellers only | Counting new hires at full productivity |
| Opportunities per seller | CRM: qualified opportunities per ramped seller last year | Counting leads in place of qualified opportunities |
| Win rate | CRM: won ÷ (won + lost) on qualified opportunities | Leaving out deals that went quiet, which should count as lost |

Wing Venture Capital's own bottom-up example makes the same point at a small scale, where a $20 a month app with 2,000 first-year customers is $20 × 12 × 2,000 = $480,000 a year. Wing then warns that app downloads aren't the same as paying customers. Which segments you size is its own decision, so see [segment selection with evidence](https://lowob.com/research/segment-selection-with-evidence/).

## Common mistakes the calculator won't catch

- **Double counting.** The same account in two segments. Make segments mutually exclusive.
- **A TAM from a headline report.** If the report's category doesn't match your product, its number isn't your TAM.
- **SOM as a flat percentage.** "We'll take 2% of SAM" isn't tied to any team, so use capacity.
- **No dates.** An account count from three years ago isn't a count.
- **Pre-revenue guesses presented as facts.** If you have no closed deals, label contract value and win rate as assumptions.

## What lowob would do

1. Write down your three to five segments and make sure no account sits in two.
2. Pull an account count for each from one named source, and note the date.
3. Take your median closed-won contract value from the CRM.
4. Run the calculator, export the CSV, and attach it to your plan or deck appendix.
5. Show the board SOM first, then SAM, then TAM, so the conversation starts with what your team can actually win.

## Common questions

### How do you calculate TAM, SAM and SOM?

Work it out from the bottom up. TAM is the number of accounts in each segment times what one account pays a year, and SAM is the share of those accounts you can actually serve today. SOM is what your sales capacity can win, which is sellers times opportunities per seller times win rate times the blended contract value of your serviceable accounts, capped at SAM.

### What's the difference between TAM, SAM and SOM?

TAM is the total possible market for your product. SAM is the part within reach of your current product, geography and channels. SOM is the part of SAM you can realistically win in a set period, given your resources and competition.

### Should I use top-down or bottom-up market sizing?

Use bottom-up sizing for anything you'll plan or raise against, because every input can be checked. Top-down is fine for a first sense of scale, but Wing Venture Capital warns it can give you an impressive but unrealistic number.

### What price should I use in the calculator?

Use your median closed-won annual contract value. List price overstates it, because of discounts and smaller first deals. If you haven't sold anything yet, use the price your best pilot customers agreed to and say that's what it is.

### What is a good SOM as a percentage of SAM?

There isn't a standard number. A credible SOM matches the deals your team can run and win in the period. If the percentage looks small, that's usually just honest, and if it looks large, check your capacity inputs.

### How big should TAM be for a startup?

Wing Venture Capital suggests a rough benchmark of $10 million to $300 million. Much bigger can mean you've defined the market too broadly, and much smaller can mean it's too narrow, so treat it as a sanity check. The worked example on this page comes out at $483 million, which is above that range, so expect an investor to ask whether enterprise and mid-market retailers really belong in one market.

### Can I export the results?

Yes. The calculator has an Export CSV button that saves your segments, totals, capacity inputs and the SOM formula. You can also copy the CSV template on this page into any spreadsheet.

### Why is my SOM so much smaller than my TAM?

Because SOM is capped by what your sellers can win in a year, however big the market is. In the illustrative example, a $483 million TAM gives a SOM of about $1.66 million, and to grow the SOM you change sellers, opportunities per seller, win rate or contract value.

## Next move

Run your own segments through the calculator this week and compare the expected wins with the qualified opportunities your team actually ran last year. After that, read [what TAM, SAM and SOM are](https://lowob.com/research/what-is-tam-sam-som/) and [segment selection with evidence](https://lowob.com/research/segment-selection-with-evidence/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Wing Venture Capital: Understanding TAM (and SAM and SOM)](https://docs.wing.vc/docs/product/understanding-tam-and-sam-and-som)

Last checked December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). TAM SAM SOM Calculator. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/tam-sam-som-calculator/](https://lowob.com/research/tam-sam-som-calculator/)

BibTeX

```
@online{lowob2026tamsamsomcalculator,
  author  = {{lowob RESEARCH}},
  title   = {TAM SAM SOM Calculator},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-14},
  url     = {https://lowob.com/research/tam-sam-som-calculator/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Matched the SOM definition to the calculator's formula and rechecked the Wing Venture Capital benchmark. The calculator now says when SOM is capped at SAM, asks for sales capacity before showing a SOM, and flags a segment with no serviceable percent.
- Nov 29, 2026: First published.
