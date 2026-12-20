# Meta Robyn vs Google Meridian vs paid MMM tools

Source: https://lowob.com/research/meta-robyn-vs-google-meridian-vs-paid-mmm/
Publisher: lowob (https://lowob.com/)
Author: lowob REACH
Published: 2026-12-20
Updated: 2026-12-20
Function: Growth

> Summary: Robyn, Meridian and paid MMM tools compared on cost to run, team needed and calibration. Pick by skills and setup, with dated prices.

<section id="answer">

**Google Meridian and Meta Robyn are free, open-source marketing mix models, but both need someone who can run them, and paid tools such as Recast and Haus publish no price. Meridian is Python and Bayesian, and Google recommends a GPU. Robyn is R and uses ridge regression. **lowob** couldn't read Robyn's current release or maintenance status, so **lowob** doesn't say whether it's still actively maintained.**

</section>

**IN SHORT:** Marketing mix modeling (MMM) estimates how each ad channel contributes to sales using aggregate data, not individual tracking. The free tools cost analyst time and compute. The paid ones cost a quote, and most don't tell you the number.

## Key facts

| Fact | Detail |
|---|---|
| Meridian | Python, Apache-2.0, needs Python 3.11 to 3.13; Bayesian causal inference using the NUTS sampler ([GitHub](https://github.com/google/meridian)) |
| Meridian compute | Google recommends at least one GPU; tested on a T4 with 16 GB RAM ([GitHub](https://github.com/google/meridian)) |
| Meridian calibration | GeoX lets you "convert and adjust your experiment results as priors" ([Google](https://developers.google.com/meridian)) |
| Robyn | R, MIT license, ridge regression; Python API in beta, needs the R package ([GitHub](https://github.com/facebookexperimental/Robyn)) |
| PyMC-Marketing | Version 1.6.0, released December 17, 2026, Apache-2.0 ([PyPI](https://pypi.org/project/pymc-marketing/)) |
| Recast | "Proprietary Bayesian MMM," also GeoLift experiments; no price, "Book a demo" ([Recast](https://www.getrecast.com/)) |
| Haus | Basics, Core, Plus (adds Causal MMM with scenario planning), Enterprise; no prices published ([Haus](https://www.haus.io/pricing)) |
| Cassandra | Starter EUR 500 a month, Self-serve from EUR 3,000, Guided from EUR 3,750, Managed from EUR 5,400, Enterprise custom ([Cassandra](https://cassandra.app/pricing)) |

## What does marketing mix modeling do for a small team?

It tells you which channels move sales, using weekly spend and sales data, without tracking individuals. That makes it useful when cookies and attribution are patchy. For a plain definition see [what is marketing mix modeling](https://lowob.com/research/what-is-marketing-mix-modeling/). It doesn't prove cause by itself, which is why calibration with experiments matters, covered below.

## What is Meta Robyn, and who still uses it?

Robyn is Meta's open-source MMM, written in R and released under the MIT license. It uses ridge regression. A Python API exists but is in beta and requires the R package. The GitHub page shows a first release of November 22, 2023. **lowob** couldn't read the project's recent activity, so **lowob** doesn't say who still uses it or whether it's actively maintained. Check the repository yourself before you commit.

## What is Google Meridian and what changed in 2026?

Meridian is Google's open-source MMM, in Python under Apache-2.0. It's Bayesian, built on causal inference with the No U-Turn Sampler, supports geo-level and national models, reach and frequency, experiment calibration and budget optimization. The citation block on its page shows version 2.1.0 and year 2026, but no release date is published on that page. Google's docs mention search query volume as a control variable and an MMM Data Platform for Google Ads and DV360.

## How do Robyn and Meridian differ on method, language and calibration?

| | Robyn | Meridian |
|---|---|---|
| Owner | Meta | Google |
| Language | R (Python API in beta) | Python 3.11 to 3.13 |
| License | MIT | Apache-2.0 |
| Method | Ridge regression | Bayesian causal inference, NUTS |
| Compute | Not read | At least one GPU recommended; tested on T4, 16 GB RAM |
| Experiment calibration | Not read | GeoX results as priors |


Both are built by ad platforms, and both are free. That's a point to note and neither a reason to avoid them nor a reason to trust them blindly. Run the model on data you control, and test it against an experiment.

## What do the paid tools cost, and what do they hide?

Mostly they hide the price. Recast publishes none and says "Book a demo." Haus lists four plans, Basics (Shopify, US only), Core, Plus and Enterprise, with no prices. Cassandra is the exception: Starter is EUR 500 a month flat, up to EUR 1M of yearly ad spend; Self-serve starts at EUR 3,000, Guided at EUR 3,750 and Managed at EUR 5,400, with Enterprise custom. The page lists a six-month minimum, but doesn't say which tier it applies to.


PyMC-Marketing sits between: free and open source (version 1.6.0 on December 17, 2026), but you run it. **lowob** hasn't verified claims from Prescient AI, Measured or Mutinex.

## How much does it really cost to run an open-source MMM?

Time and compute, not licenses. For Meridian that means a GPU or a rented one, plus someone comfortable with Python and Bayesian output. For Robyn it means R skills. **lowob** hasn't measured analyst hours or compute bills, so **lowob** can't give you a figure. Ask anyone who has run one for their real numbers before you plan a budget.

## Which should you pick at your spend level?

Pick by who will run it, not by headline. **lowob** doesn't give a spend threshold here because no primary source has been confirmed for one. The [MMM tools compared](https://lowob.com/research/marketing-mix-modeling-tools-compared/) page has a section on how much spend is worth modeling.


- **Python analyst and a GPU:** Meridian or PyMC-Marketing.
- **R analyst:** Robyn.
- **No analyst, budget for a vendor:** a paid tool. Expect a demo, not a price list. Cassandra's Starter tier is the only published entry point **lowob** found, and it caps at EUR 1M of yearly ad spend.
- **Want experiment calibration built in:** Meridian's GeoX, Recast's GeoLift or Haus's tests. **lowob** hasn't tested which works best.

## How do you test an MMM before trusting it?

Run a holdout. Hide the last few weeks of data, fit the model without them and see whether it predicts them. Then compare the model's channel estimates with a real incrementality test where you can. **lowob**'s pages on [what is incrementality testing](https://lowob.com/research/what-is-incrementality-testing/) and the [B2B incrementality test guide](https://lowob.com/research/b2b-incrementality-test-guide/) walk through the experiments. A model that disagrees with a clean experiment needs fixing.

## What we'd do

1. Write down who on your team could run R or Python this quarter.
2. Collect two years of weekly spend and sales by channel.
3. Read the Meridian and Robyn pages for current release status.
4. Run one free model on your data.
5. Compare the answer with an incrementality test.
6. Ask two paid vendors for written quotes if the free route stalls.

For a hand with measurement, book a **lowob** REACH conversation at [lowob.com/contact/?offer=reach](https://lowob.com/contact/?offer=reach).

## Common questions

### Is Meta Robyn still maintained?

**lowob** couldn't confirm. Robyn's GitHub page shows a first release of November 22, 2023, but its recent activity couldn't be read.

### Is Meridian free?

Yes. It's open source under Apache-2.0. You pay for compute and the analyst time to run it.

### Do I need a GPU for Meridian?

Google recommends at least one GPU, and its page says it was tested on a T4 with 16 GB of RAM.

### What is the best Robyn alternative?

Not yet tested by **lowob**. The main candidates are Meridian, PyMC-Marketing and paid tools. See the comparison above.

### How much ad spend do I need before MMM is worth it?

**lowob** hasn't confirmed a source for a number, so none is given. See the [MMM tools compared](https://lowob.com/research/marketing-mix-modeling-tools-compared/) page.

## Sources

- [Google Meridian on GitHub](https://github.com/google/meridian)
- [Google Meridian developer docs](https://developers.google.com/meridian)
- [Meta Robyn on GitHub](https://github.com/facebookexperimental/Robyn)
- [PyMC-Marketing on PyPI](https://pypi.org/project/pymc-marketing/)
- [Recast](https://www.getrecast.com/)
- [Haus pricing](https://www.haus.io/pricing)
- [Cassandra pricing](https://cassandra.app/pricing)

*Checked December 20, 2026. By the **lowob** REACH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Marketing Mix Modeling Tools Compared: Meridian vs Robyn vs PyMC-Marketing (and When to Pay a Vendor)](https://lowob.com/research/marketing-mix-modeling-tools-compared/)
- [Marketing Mix Modeling (MMM): How It Works, With a Worked Example](https://lowob.com/research/what-is-marketing-mix-modeling/)
- [The Best Analytics and Attribution Tools for 2027](https://lowob.com/synapse/stack/analytics-and-attribution/)
- [The Best Paid Media and Creative Analytics Tools for 2027](https://lowob.com/synapse/stack/paid-media-and-creative-analytics/)
- [Mobile acquisition measurement](https://lowob.com/reach/guides/mobile-acquisition-measurement/)
- [Beauty and wellness retail media mix](https://lowob.com/reach/guides/beauty-and-wellness-retail-media-mix/)
