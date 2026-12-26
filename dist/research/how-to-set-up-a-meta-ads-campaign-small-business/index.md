# How to Set Up a Meta Ads Campaign for a Small Business (2027)

Source: https://lowob.com/research/how-to-set-up-a-meta-ads-campaign-small-business/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23
Function: Growth

> Summary: Set up a first Meta ads campaign in seven steps from Meta's own pages. Meta can spend up to 75% over your daily budget in a day, but not over 7x in a week.

**A first Meta ads campaign is built in Ads Manager in the seven steps Meta lists on its own advertising page: choose the objective, select the audience, decide where the ad runs, set the budget, pick a format, publish, then measure and manage. Before step one, a small business installs the Meta Pixel so there is a result to measure.**

**IN SHORT:** Meta's structure has three levels, where the campaign holds the objective, the ad set holds the budget, schedule and audience, and the ad holds the creative. The budget method is Meta's own. A daily budget can be exceeded by up to 75% on a single day, and it's held to seven times the daily figure across a week. Meta advises running a campaign for at least seven days before judging it. In week one, check that events fire, spend is inside those limits and nothing has been edited without need.

This is the Meta companion to [How to Set Up a First Google Ads Campaign](https://lowob.com/research/how-to-set-up-a-google-ads-campaign-2027/). The test size comes from [How much should a small business spend on ads in 2027?](https://lowob.com/research/how-much-should-a-small-business-spend-on-ads/), and the decisions around the campaign are taught in the free [paid media course](https://lowob.com/research/learn/paid-media/).

## What was verified, and what was not

Some Ads Manager details sit in help articles that weren't available for this guide. The steps below therefore come from Meta's public business pages and developer documentation, which could be read in full. Where a detail lives only in a help article, the table says "Not covered" instead of repeating a label from memory.

| Item | Status | Meta page |
| --- | --- | --- |
| The seven steps to create an ad | Read in full | Meta Ads (facebook.com/business/ads) |
| Campaign, ad set and ad levels | Read in full | Marketing API overview |
| Daily and lifetime budget rules | Read in full | Ads pricing page |
| Pixel setup route | Read in full | Meta Pixel page |
| Names of the six objectives | From Meta's December 21, 2021 developer post | Meta for Developers blog |
| Current objective screen in Ads Manager | Not covered; help article read by title only | "How to choose an ad objective in Meta Ads Manager" |
| Button-by-button labels inside Ads Manager | Not covered | Help Center |
| Learning phase threshold; platform minimum budget | Not covered | Help Center |

## Before step one: the account and the pixel

Meta describes Ads Manager as "your starting point for running ads on Facebook, Instagram, Messenger or Audience Network," and it's where you create, schedule and track your ads.

The Meta Pixel is a piece of JavaScript on the business's website that records actions such as page views, add-to-cart events, leads and purchases and sends them to Meta. Meta's page gives the setup in six moves:

1. In Events Manager, click **Connect Data**, then **Web**, then **Meta Pixel**.
2. Choose manual installation, a partner integration or Google Tag Manager.
3. Add the base code to the site header, or connect through the partner.
4. Configure events, by hand or with the event setup tool, which the page recommends.
5. Test with the Meta Pixel Helper extension for Chrome.
6. Turn on Advanced Matching. Meta presents the Conversions API as the next step after the pixel.

One event that means revenue is enough to begin, such as a lead form sent, a booking made or a purchase. If you launch without it, you'll have nothing to read in week one except clicks.

## The seven steps, in Meta's words

| Step | Meta's name for it | Level in Ads Manager | What the small business decides |
| --- | --- | --- | --- |
| 1 | "Choose your objective." | Campaign | What result the campaign is for |
| 2 | "Select your audience." | Ad set | Location, age, gender, interests |
| 3 | "Decide where to run your ad." | Ad set | Facebook, Instagram, Messenger, Audience Network |
| 4 | "Set your budget." | Ad set | Daily or lifetime budget, and the schedule |
| 5 | "Pick a format." | Ad | Image, video or another format |
| 6 | "Publish your ad." | Ad | Final check, then publish |
| 7 | "Measure and manage your ad." | All | What to read, and when |

*Step names: Meta for Business, Meta Ads page, read December 14, 2026. Levels: Meta Marketing API overview, read December 14, 2026.*

### Step 1: objective

Meta's objectives page says the objective tells its auction what you want to accomplish, and gives the goals as more sales, more website traffic or new contacts. The six objective names Meta announced when it simplified the list on December 21, 2021 are Awareness, Traffic, Engagement, Leads, App Promotion and Sales. If you run a service business that wants enquiries, the match is Leads, and if you have a store with the pixel recording purchases, it's Sales. Traffic buys clicks, and a click is not a customer.

Meta's developer overview adds a rule worth keeping, that a campaign "should represent a single objective." So give each campaign one result to go after.

### Step 2: audience

Meta's targeting page starts with the location, age and gender of the customers you want, then interests. It carries one number: Meta recommends interest targeting only if the audience is at least 2 million people, and its pricing page says ad sets with audiences of that size often perform better. If you're a local business with a small area, you can be below that on location alone, and then interests are best left broad.

### Step 3: placements

The ad can run across Facebook, Instagram, Messenger and Audience Network. For a first campaign, the practical question is whether your creative fits a phone screen.

### Step 4: budget

Covered in the next section.

### Steps 5 and 6: format and publish

The ad level holds the creative. Meta's developer overview notes that creatives hold only the visual elements and cannot be changed once created, so an edit makes a new one. For a first test, two different ideas are better than five versions of one, and [how to budget for creative testing](https://lowob.com/research/the-creative-budget-nobody-wants-to-fund/) covers the cost.

## The budget method, from Meta's pricing page

| Rule | What Meta's page says |
| --- | --- |
| Daily budget | The average the advertiser is willing to spend a day |
| Daily flexibility | Meta may spend up to 75% over the daily budget on a given day |
| Weekly limit | Spend averages out, so a week does not exceed seven times the daily budget |
| Lifetime budget | A total for the whole run; the cost stays within it while daily spend varies |
| Advantage+ campaign budget | One budget spread across the ad sets in a campaign |
| Starting point | A budget of at least $5 and a run of more than six days |
| How long to run | At least seven days, so the system can learn from performance |

*Source: Meta for Business, Facebook and Instagram Ads Pricing & Cost, read December 14, 2026.*

### Worked example

The companion guide prices 30 leads on Meta at WordStream's 2026 median of $27.39 a lead: 30 × $27.39 = $821.70 for a month.

- Daily budget: $821.70 ÷ 30 days = $27.39, set at **$27** a day.
- Thirty days at $27: 30 × $27 = **$810**.
- Most Meta may spend on one day: $27 × 1.75 = **$47.25**.
- Most in any week: 7 × $27 = **$189**.

A lifetime budget of $810 over 30 days fixes the total instead and lets the daily figure move. Either works for a first test, as long as you've seen the $47.25 before it appears on a statement. A pricier category moves all of this up. The same guide has home improvement leads at $42.95, so 30 of them take about $1,289, or about $43 a day.

## What to check in week one

- **Day 1: did the ad pass review and start delivering?** Status at the ad level.
- **Day 1: is the pixel event firing?** One test lead or purchase by the owner, visible in Events Manager.
- **Days 2 to 7: is daily spend inside Meta's limits?** No day above 1.75 times the daily budget; the week at or under seven times.
- **Days 2 to 7: are results coming from the placements and audience intended?** The breakdown by placement and by age.
- **Days 2 to 7: has anything been edited?** Meta advises at least seven days of running so its system can learn; a creative change makes a new creative.
- **Day 7: what not to do.** No verdict on cost per lead yet. Thirty leads a month is about one a day, which is too few to judge in a week.
- **Any day: does the business sit in a restricted or special category?** Housing, employment and financial products and services (including credit) carry their own declarations in the US.

That last line is short here, but there's a lot behind it. Meta's developer documentation describes a "Financial products and services" special ad category for US campaigns, and says ads may be rejected if an appropriate category is not chosen. The detail is in [Meta's crypto and financial services ad rules](https://lowob.com/research/meta-crypto-and-financial-services-ad-rules/) and in [What Is a Restricted Category in Advertising?](https://lowob.com/research/what-is-a-restricted-category/), with the cross-platform view in the [restricted-category matrix](https://lowob.com/research/restricted-category-ad-rules-by-platform-2027/).

## Common questions

### What is the minimum budget for Meta ads?

Meta's pricing page recommends a budget of at least $5 and a run of more than six days, and advises running a campaign for at least seven days so its system can learn. A platform minimum by currency or by bid type was not confirmed on a readable Meta page on December 14, 2026.

### Can Meta spend more than the daily budget?

Yes. Meta's pricing page says it may spend up to 75% over the daily budget on a given day, and that spend averages out so a week does not exceed seven times the daily budget. At $27 a day that is up to $47.25 on one day and at most $189 in a week.

### Where are budget and audience set in Ads Manager?

You set both at the ad set level, unless you use an Advantage+ campaign budget, which is one budget spread across the ad sets in a campaign. Meta's Marketing API overview says the campaign holds the objective, the ad set holds budget, schedule, bidding and audience, and the ad holds the creative.

### How is the Meta Pixel installed?

Meta's page gives the route as Events Manager, then Connect Data, then Web, then Meta Pixel. You add the base code to the site header or connect it through a partner integration, configure your events, and test the setup with the Meta Pixel Helper browser extension.

### Do financial businesses set up Meta ads the same way?

The steps are the same, with extra gates first. Meta's developer documentation describes a financial products and services special ad category for US campaigns, and its ad standards require written permission for most crypto products. Those are covered on the Meta rules page.

## Next move

Write down the one event that counts, the monthly amount, and the day you'll read the result. Install the pixel and test it before you build the campaign. The [**lowob** REACH planner](https://lowob.com/reach/planner/) turns what a lead is worth to you into the most a click can cost.

**lowob** REACH: quoted after a **lowob** READ of your ads. The first hour is free.

[Book **lowob** REACH →](https://lowob.com/contact/?offer=reach&source=research-how-to-set-up-a-meta-ads-campaign-small-business)

## Sources

- [Meta Ads: Start Advertising on Facebook, Instagram, Messenger & WhatsApp](https://www.facebook.com/business/ads), Meta for Business. Read December 14, 2026. Source of the seven step names.
- [Facebook and Instagram Ads Pricing & Cost: An Overview](https://www.facebook.com/business/ads/pricing), Meta for Business. Read December 14, 2026. Source of every budget rule.
- [Meta Ads Manager](https://www.facebook.com/business/tools/ads-manager), Meta for Business. Read December 14, 2026.
- [Facebook Ad Campaign Objectives & Goals](https://www.facebook.com/business/ads/ad-objectives), Meta for Business. Read December 14, 2026.
- [Ad Targeting](https://www.facebook.com/business/ads/ad-targeting), Meta for Business. Read December 14, 2026.
- [Meta Pixel](https://www.facebook.com/business/tools/meta-pixel), Meta for Business. Read December 14, 2026.
- [Marketing API overview](https://developers.facebook.com/docs/marketing-api/campaign-structure), Meta for Developers. Read December 14, 2026.
- [Simplifying campaign objectives](https://developers.facebook.com/blog/post/2021/12/21/simplifying-campaign-objectives-outcome-driven-ad-experiences/), Meta for Developers, December 21, 2021. Read December 14, 2026 (copy stored October 26, 2026). Source of the six objective names; not confirmed against the current Ads Manager screen.
- [Special Ad Category](https://developers.facebook.com/docs/marketing-api/audiences/special-ad-category), Meta Marketing API documentation. Read December 14, 2026 (stored copy, no retrieval date shown).
- [How to choose an ad objective in Meta Ads Manager](https://www.facebook.com/business/help/1438417719786914), Meta Business Help Center. Title and description read December 14, 2026; the article body was not read and no step on this page comes from it.
- [How much should a small business spend on ads in 2027?](https://lowob.com/research/how-much-should-a-small-business-spend-on-ads/), **lowob** RESEARCH, December 14, 2026. Source of the $27.39 median cost per lead, from WordStream's 2026 benchmarks, which were not re-read for this page.

The advice on which objective to pick, how many ideas to test and when to judge results is **lowob**'s view; the step names, levels and budget rules are Meta's. Nothing on this page is legal advice.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Set Up a Meta Ads Campaign for a Small Business (2027). **lowob**. Published December 14, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-set-up-a-meta-ads-campaign-small-business/](https://lowob.com/research/how-to-set-up-a-meta-ads-campaign-small-business/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.
