# What Is Retargeting, and Why It Overclaims Credit

Source: https://lowob.com/research/what-is-retargeting/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-06-25
Updated: 2026-12-23
Function: Distribution

> Summary: Retargeting shows ads to people who already visited. How it works, why its reported results are almost always inflated, and how to run it without paying twice.

Retargeting, also called remarketing, is advertising shown to people who have already visited a website, used an app or otherwise identified themselves to a company. It's cheap, it reports extraordinary results, and it's the channel most likely to be taking credit for customers who were coming anyway. Controlled experiments find its real effect is positive but modest. In one retailer's campaign, retargeting lifted purchases by about 11%, while an attribution report would have credited it with every purchase among the people it reached. So exclude converters, cap frequency, shorten windows, test with a holdout, and remember that email is retargeting you own.

![Steps: Retargeting stands closest to the checkout. That is why its dashboard looks best.; Its real effect is positive and modest.; Match the message to the stage. Product-specific ads work better once preferences have narrowed.; Exclude, cap and shorten. Converters, frequency and windows are where the waste sits.; Test with a holdout. It is the cheapest honest measure available.](https://lowob.com/assets/research/visuals/what-is-retargeting-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## How it works

When a visitor arrives, a pixel or server-side event records the visit and adds them to an audience, and ad platforms then show that audience the company's ads as they move around the web and social platforms. You can segment those audiences into everyone who visited, people who viewed pricing, people who started an application and stopped, and existing customers to be excluded or upsold.

The identity layer underneath has been shifting. Other browsers had already moved away from third-party cookies, and Google spent years planning to remove them from Chrome. Then in April 2025 Google announced it would keep its current approach to third-party cookies in Chrome and wouldn't introduce a standalone prompt, and on October 17, 2025 it [said it was retiring](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies) a set of Privacy Sandbox technologies, including Topics and Protected Audience, citing low adoption. Retargeting has moved toward audiences built from first-party data anyway, like email lists matched to platforms, logged-in users and platform-internal signals, and toward the walled gardens where the platform can recognize its own users without cookies. The explainer on [intent data versus first-party data](https://lowob.com/research/intent-data-vs-first-party-data/) covers why the first-party route is more reliable regardless of what browsers do.

## What it is good for

Retargeting is good for bringing back people who were interrupted, say someone who abandoned an application at the identity step, left a cart or stalled during a trial. You can also remind people who compared options and left, reach existing customers with something new, or sequence a message so a visitor who read an explainer sees proof next, then an offer.

For considered purchases, which describes most financial and business products, some of that is valuable. People do return, and a well-timed reminder with the right message does move some of them. The evidence supports timing the message to the person's stage. Lambrecht and Tucker's field experiment with an online travel firm, published in the Journal of Marketing Research in 2013, found dynamic retargeted ads showing the exact products a person had viewed were, on average, less effective than generic brand ads. The exception was people whose preferences had narrowed, for example those who had visited review sites: for them, specific ads stopped underperforming.

## Why the reported results are inflated

Retargeting reaches people who already know the company and were already likely to convert. Under any attribution model that counts a view or a click before conversion, it gets credit for a large share of conversions that would have happened without it. The channel looks like the best performer in the account because it stands closest to the checkout.

The experiments point the same way. Retargeting does add something, but it's a fraction of what the reports credit it with.

| Study | Setting | Finding |
| --- | --- | --- |
| Johnson, Lewis and Nubbemeyer, Journal of Marketing Research, 2017 | Randomized test of an online retailer's display retargeting | Site visits up about 17%, purchases up about 11% |
| Lambrecht and Tucker, Journal of Marketing Research, 2013 | Field experiment at an online travel firm | Product-specific retargeting less effective on average than generic ads |
| Blake, Nosko and Tadelis, Econometrica, 2015 | Large-scale paid search experiments at eBay | Returns a fraction of non-experimental estimates; frequent buyers largely unaffected yet received most spend |

The eBay study is about search and not retargeting, but the mechanism is the same, in that ads aimed at people who were already going to buy get credit for the purchase. A simple calculation shows the scale. If retargeting lifts purchases by 11% among the people it reaches, then of every 111 purchases in that group, about 11 were caused by the ads. So an attribution report that credits retargeting with all 111 overstates its contribution roughly tenfold.

> Retargeting can still be worth running, as long as you don't set its budget from its own dashboard.

The pieces on [attribution versus incrementality](https://lowob.com/research/attribution-vs-incrementality/) and [lead source attribution](https://lowob.com/research/what-is-lead-source-attribution/) cover why click-based credit and causal effect diverge, and how to record sources so the gap can be seen.

## How to run it without paying twice

| Setting | What to do | Why |
| --- | --- | --- |
| Exclusions | Exclude people who already converted, unless the message is specifically for them | Paying to show an ad to someone who already bought is one of the easiest kinds of waste to avoid |
| Frequency | Cap it, start low, and test a higher cap rather than assuming more is better | Following a person around the internet with the same ad for a month annoys them |
| Segments | Segment by intent and message accordingly | An abandoned application needs a different message from a first visit, as Lambrecht and Tucker's results suggest |
| Window | Set a short window and extend it only if a test shows the later days add anything | Audiences that stretch to ninety days can end up paying for people who have moved on or will return anyway |
| Holdout | Hold out a random share of the audience and compare conversion rates | If the held-out group converts nearly as well, the budget belongs elsewhere |

The holdout matters most of all, and it's cheap. Many ad platforms offer lift or holdout tools, and you can also create one yourself by randomly excluding a share of your own audience list. The piece on [campaign testing that reaches a decision](https://lowob.com/research/campaign-testing-that-reaches-a-decision/) sets out how large the holdout needs to be at the volumes a mid-size company sees, and how to write the decision rule before the test starts.

## For restricted categories

Retargeting depends on the platforms that carry the category. Where the large platforms won't run the ads, you can't retarget through them, so the company relies on programmatic retargeting against its own audiences and on email, which is retargeting the company owns. That's a reasonable place to be, since email usually costs much less to send than ads cost to show, and no ad platform has to approve it. You can only email people who gave you an address, though, and consent and unsubscribe rules still apply. The pieces on [owned channels](https://lowob.com/research/owned-channels-email-content/) and [email deliverability](https://lowob.com/research/email-deliverability-explained/) cover how to make that channel carry the job.

Illustrative example: the holdout that moved the budget

- **Decision:** Hold out a random 20% of the retargeting audience for six weeks and compare application completion rates.
- **Reason and owner:** Retargeting was reported as the account's best channel by cost per application, and the growth lead was asked to double it. Owned by the growth lead, with finance agreeing the decision rule in advance.
- **What changed:** The held-out group completed applications at a rate close to the exposed group. The retargeting window was cut from 60 days to 7, converters were excluded, and the freed budget moved to a prospecting test.

Illustrative: a made-up mid-size consumer lending company, and not a client.

## What lowob would do

- **Retargeting stands closest to the checkout.** That is why its dashboard looks best.
- **Its real effect is positive and modest.** One randomized study found about 11% more purchases, a small share of the total it claims.
- **Match the message to the stage.** Product-specific ads work better once preferences have narrowed.
- **Exclude, cap and shorten.** Converters, frequency and windows are where the waste sits.
- **Test with a holdout.** It's the cheapest honest measure you have.

## Common questions

### What is retargeting?

Retargeting is advertising shown to people who have already visited a website, used an app or otherwise identified themselves to a company. It's also called remarketing.

### Why does retargeting look so effective in reports?

Retargeting looks so effective because it reaches people who were already likely to convert, so attribution models credit it with conversions that would have happened anyway. A randomized study of one retailer's retargeting found purchases rose about 11%, far less than attribution would claim.

### How do I test whether retargeting actually works?

Hold out a random share of the audience and compare conversion rates. If the held-out group converts nearly as well, you're mostly paying for sales that would have happened anyway.

### Does retargeting still work without third-party cookies?

Yes, it still works through first-party data such as email lists matched to platforms and logged-in users. Google decided in April 2025 to keep third-party cookies in Chrome, but other browsers restrict them, so first-party audiences are the more durable route.

## Sources and notes

- [London Business School, When does retargeting work? Information specificity in online advertising](https://www.london.edu/faculty-and-research/academic-research/w/when-does-retargeting-work-information-specificity-in-online-adver), Journal of Marketing Research, 2013. Peer-reviewed field experiment at one travel firm; older data.
- [NBER conference paper, Ghost Ads: Improving the Economics of Measuring Ad Effectiveness](https://conference.nber.org/conf_papers/f84173.pdf), February 2016 version; published in the Journal of Marketing Research, 2017. One retailer's campaign; working paper version opened.
- [NBER, Consumer Heterogeneity and Paid Search Effectiveness: A Large Scale Field Experiment](https://www.nber.org/papers/w20171), 2014; published in Econometrica, 2015. The study looked at paid search at eBay; the mechanism is analogous to retargeting.
- [Google Privacy Sandbox, Next steps for Privacy Sandbox and tracking protections in Chrome](https://privacysandbox.google.com/blog/privacy-sandbox-next-steps), April 22, 2025. Company announcement.
- [Center for Democracy and Technology, Google's Privacy Sandbox is dead](https://cdt.org/insights/googles-privacy-sandbox-is-dead-the-fight-for-real-online-privacy-continues/), June 9, 2025. Advocacy group commentary on the decision.
- The calculation and the example are **lowob**'s illustration.

[Google Privacy Sandbox, Update on Plans for Privacy Sandbox Technologies](https://privacysandbox.google.com/blog/update-on-plans-for-privacy-sandbox-technologies), October 17, 2025. Company announcement.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Retargeting, and Why It Overclaims Credit. **lowob**. Published June 25, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-retargeting/](https://lowob.com/research/what-is-retargeting/)

BibTeX

```
@online{lowob2026whatisretargeting,
  author  = {{lowob RESEARCH}},
  title   = {What Is Retargeting, and Why It Overclaims Credit},
  organization = {lowob},
  date    = {2026-06-25},
  urldate = {2026-06-25},
  url     = {https://lowob.com/research/what-is-retargeting/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the October 2025 date Google gave for retiring a set of Privacy Sandbox tools, and noted that email retargeting still needs consent.
- Jun 25, 2026: First published.

## Next move

This week, set up a random holdout of 10 to 20% of your retargeting audience, and agree with finance in writing what conversion gap would justify keeping the budget. Run it for a full purchase cycle before you decide.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
