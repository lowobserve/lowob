# How to Check if a Crypto Firm Has a MiCA License: A Step-by-Step Guide to the ESMA Register

Source: https://lowob.com/research/how-to-check-a-mica-license/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Distribution

> Summary: About 437 crypto firms hold a MiCA license as of Dec 22, 2026. How to check any provider on ESMA's register in five steps, and what to do if it isn't there.

*Updated December 23, 2026 · Next review: February 2027*

**IN SHORT:** Since July 1, 2026, a firm offering crypto services to people in the EU needs a MiCA authorization, with only narrow exceptions, and the place to check for one is ESMA's register. Download the CASP file from ESMA's MiCA page, search for the provider's exact legal entity name, and confirm it's the same entity named in your contract. About 437 firms were authorized as of December 22, 2026. If yours isn't one of them, check the home regulator's own list in case the approval is very recent, and if it isn't there either, move your assets to an authorized provider or your own wallet.

This is not legal or investment advice.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| The MiCA transitional period ended EU-wide on July 1, 2026; unlicensed firms serving EU clients after that breach EU law | Apr 2026 | [ESMA](https://www.esma.europa.eu/sites/default/files/2026-04/ESMA75-113276571-1679_Statement_on_the_end_of_transitional_periods_under_MiCA.pdf) |
| ESMA publishes the interim MiCA register as five CSV files, updated weekly | Nov 2026 | [ESMA](https://esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica) |
| 437 authorized crypto-asset service providers, per CASP Tracker's sync of the ESMA register | Dec 2026 | [CASP Tracker](https://www.casptracker.eu/) |
| Germany has the most authorized providers, with 144 | Dec 2026 | [CASP Tracker](https://www.casptracker.eu/) |
| The register listed 394 providers on Nov 7, 2026, as reported | Nov 2026 | [edgeX News](https://pro.edgex.exchange/en-US/news/article/germany-leads-eu-mica-crypto-firms) |
| The non-compliant entities list had 167 entries at the end of July 2026 | Aug 2026 | [Cointelegraph](https://cointelegraph.com/news/mica-register-casps-fourth-post-deadline-update) |
| Binance began halting services across EU countries from July 1, 2026 after failing to secure MiCA approval | Jun 2026 | [Euronews](https://www.euronews.com/business/2026/06/25/binance-to-halt-crypto-services-across-eu-countries-after-failing-to-secure-mica-approval) |

## What does a MiCA license actually mean?

MiCA, the EU's Markets in Crypto-Assets Regulation, sets one rulebook for crypto across the bloc. Three kinds of entry matter to most people:

| Term | Plain meaning | Who it applies to |
| --- | --- | --- |
| **CASP** (crypto-asset service provider) | A firm authorized to run an exchange, broker, custody service, or similar | Exchanges, brokers, wallet custodians |
| **EMT** (e-money token) issuer | A firm authorized to issue a stablecoin pegged to one official currency | Euro or dollar stablecoin issuers |
| **ART** (asset-referenced token) issuer | A firm authorized to issue a token backed by a basket of assets | Rare in practice |

A CASP license from one EU country can be "passported" to serve clients in other EU countries, which is why a firm licensed in Malta or Luxembourg can serve you in Spain.

One detail trips people up: MiCA protections apply only to the specific authorized EU legal entity. Other companies in the same group get none of it, even if they share a brand ([ESMA](https://www.esma.europa.eu/sites/default/files/2026-04/ESMA75-113276571-1679_Statement_on_the_end_of_transitional_periods_under_MiCA.pdf)). "Coinbase" is the brand, and "Coinbase Luxembourg S.A." is the name you'll find on the register ([CASP Tracker](https://www.casptracker.eu/)).

## How do you check the ESMA register, step by step?

### 1. Find the legal entity name

Look at your terms of service or account agreement, because the name in the website header can belong to a different company. You want the full company name and country, such as "Bybit EU GmbH" (Austria) or "Bitstamp Europe S.A." (Luxembourg) ([CASP Tracker](https://www.casptracker.eu/)).

### 2. Open ESMA's MiCA page

Go to esma.europa.eu and find the Markets in Crypto-Assets Regulation page under digital finance and innovation ([ESMA](https://esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica)).

### 3. Download the right file

The interim register comes as five CSV files ([ESMA](https://esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica)). ESMA had planned to move it into its own IT systems by mid-2026, but its page, last updated December 10, 2026, still offers the CSV files:

| File | What's in it |
| --- | --- |
| `CASPS.csv` | Authorized crypto-asset service providers (this is the one you want for exchanges and brokers) |
| `EMTWP.csv` | E-money token issuers (stablecoins) |
| `ARTZZ.csv` | Asset-referenced token issuers |
| `OTHER.csv` | White papers for other crypto-assets |
| `NCASP.csv` | Non-compliant entities, firms flagged as operating without authorization |

You'll also find a field description file that explains each column.

### 4. Search for the exact entity

Open `CASPS.csv` in a spreadsheet and search for the legal name. Check three things: the home country, the services it's authorized for, and whether a withdrawal date appears. Withdrawn authorizations stay in the register with the date the withdrawal took effect ([ESMA](https://esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica)).

### 5. Check the non-compliant list too

Open `NCASP.csv` and search for the brand name and any website domain. National regulators add firms there. In July 2026, for example, Italy's CONSOB flagged three entities ([Cointelegraph](https://cointelegraph.com/news/mica-register-casps-fourth-post-deadline-update)).

Optional: cross-check the national regulator's own register in the firm's home country (BaFin in Germany, the AMF in France, the AFM in the Netherlands). National lists can be more current, because ESMA publishes weekly and authority reports may not appear right away ([ESMA](https://esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica)).

Third-party trackers that parse the ESMA files, such as CASP Tracker, are faster for browsing, but cite the ESMA file itself for anything you put in a compliance record. Trackers also count differently, and on November 6 one that counts only authorizations already in force showed 387, while the register was reported at 394 ([edgeX News](https://pro.edgex.exchange/en-US/news/article/germany-leads-eu-mica-crypto-firms)).

## How many firms have a MiCA license?

About 437 CASPs as of December 22, 2026, per CASP Tracker's sync of the ESMA register ([CASP Tracker](https://www.casptracker.eu/)). The count has climbed fast, from 321 at the end of July ([Cointelegraph](https://cointelegraph.com/news/mica-register-casps-fourth-post-deadline-update)) to 394 reported on November 7 ([edgeX News](https://pro.edgex.exchange/en-US/news/article/germany-leads-eu-mica-crypto-firms)) and 412 on November 28.

*Chart: **lowob** RESEARCH. Source: [CASP Tracker](https://www.casptracker.eu/), ESMA register data synced Dec 22, 2026. Ireland and Liechtenstein have 12 each, the same as Czechia.*

![Authorized MiCA crypto-asset service providers by country on December 22, 2026. Germany leads with 144 of the 437, ahead of France with 39, the Netherlands with 31, Cyprus with 27 and Malta with 24.](https://lowob.com/assets/research/charts/how-to-check-a-mica-license-1.svg)

Chart: **lowob** RESEARCH.

Germany's lead comes largely from banks, and many of its recent entries are cooperative banks adding crypto services, such as Raiffeisenbank Eifel and Volksbank Niederrhein in October 2026 ([edgeX News](https://pro.edgex.exchange/en-US/news/article/germany-leads-eu-mica-crypto-firms)). So a big number doesn't mean 437 exchanges, since many entries are banks and brokers offering crypto to existing customers.

## Which big exchanges are licensed?

From CASP Tracker's listing, synced December 22, 2026 ([CASP Tracker](https://www.casptracker.eu/)):

| Brand | Licensed entity seen | Home country |
| --- | --- | --- |
| Coinbase | Coinbase Luxembourg S.A. | Luxembourg |
| Bybit | Bybit EU GmbH | Austria |
| Bitpanda | Bitpanda GmbH | Austria |
| Bitstamp | Bitstamp Europe S.A. | Luxembourg |
| Crypto.com | Foris DAX MT Limited | Malta |
| Blockchain.com | Blockchain.com Operations (Malta) Limited | Malta |
| Bitvavo | Bitvavo B.V. | Netherlands |
| Kraken | Payward Europe Solutions Limited | Ireland |
| OKX | OKX Europe Limited | Malta |
| Binance, MEXC | Marked not licensed | n/a |

Verify any of these yourself in `CASPS.csv` before relying on it.

## What happened to Binance in the EU?

Binance began halting services across EU countries from July 1, 2026 after failing to secure MiCA approval, as Euronews reported on June 25, 2026 ([Euronews](https://www.euronews.com/business/2026/06/25/binance-to-halt-crypto-services-across-eu-countries-after-failing-to-secure-mica-approval)).

It had applied for a license in Greece, then withdrew the application, citing the timeline of the Greek process. French clients were told the French entity would stop taking new clients and end crypto services on July 1. Similar notices went out in other EU markets, and Binance said it would seek a license through another member state ([Euronews](https://www.euronews.com/business/2026/06/25/binance-to-halt-crypto-services-across-eu-countries-after-failing-to-secure-mica-approval)). As of December 22, 2026, CASP Tracker still marked it as not licensed. Separately, on October 29, 2026, attackers took about $6.3 billion from a Binance hot wallet by the company's own count, the largest crypto theft on record ([BleepingComputer](https://www.bleepingcomputer.com/news/security/fbi-links-63-billion-binance-crypto-heist-to-north-korean-hackers/)). There's more in [the Binance hack explained](https://lowob.com/research/binance-hack-2026-explained/).

## Red flags to watch for

- **The website says "EU licensed" but the contract names a non-EU company.** MiCA protection follows the legal entity, and a shared brand name carries none of it.
- **"Application pending."** A pending application doesn't count. Only a granted authorization allows a firm to keep serving clients ([Elliptic](https://www.elliptic.co/insights/what-the-end-of-micas-transitional-period-means-for-crypto-businesses/)).
- **"You came to us."** Non-EU firms can serve EU clients only under a narrow reverse solicitation exception, meaning the client approached them unprompted. Any EU-targeted marketing generally rules that out ([ESMA](https://www.esma.europa.eu/sites/default/files/2026-04/ESMA75-113276571-1679_Statement_on_the_end_of_transitional_periods_under_MiCA.pdf), [Elliptic](https://www.elliptic.co/insights/what-the-end-of-micas-transitional-period-means-for-crypto-businesses/)).
- **Custody handed to an unlicensed party.** Outsourcing custody to an unauthorized entity is prohibited ([ESMA](https://www.esma.europa.eu/sites/default/files/2026-04/ESMA75-113276571-1679_Statement_on_the_end_of_transitional_periods_under_MiCA.pdf)).

## What if your provider isn't licensed?

ESMA's guidance is direct: move your crypto to an authorized provider or a self-hosted wallet, or consider closing your positions. Staying may mean less legal protection and a greater risk of losing access to your assets ([ESMA](https://www.esma.europa.eu/sites/default/files/2026-04/ESMA75-113276571-1679_Statement_on_the_end_of_transitional_periods_under_MiCA.pdf)).

Unlicensed firms were supposed to have an orderly wind-down plan in place by July 1, 2026, give clients notice, and help them move assets without undue harm ([ESMA](https://www.esma.europa.eu/sites/default/files/2026-04/ESMA75-113276571-1679_Statement_on_the_end_of_transitional_periods_under_MiCA.pdf)). If yours didn't, report it to your national regulator.

For businesses, there's a second check. If you route payments or trades through a CASP that failed to get authorized, you may have exposure yourself, so map which CASPs sit behind your transaction flows ([Elliptic](https://www.elliptic.co/insights/what-the-end-of-micas-transitional-period-means-for-crypto-businesses/)).

## What lowob would do

1. **List every crypto provider you use** with the legal entity named in each contract.
2. **Check each one in `CASPS.csv`** and `NCASP.csv` today, and save the file with the date as evidence.
3. **Move assets off any unlisted provider** to a licensed one or a self-hosted wallet.
4. **If you're a business, add the register check to vendor onboarding** and repeat it quarterly, since authorizations can be withdrawn.

## Common questions

**How do I check if a crypto exchange is MiCA licensed?**
Download `CASPS.csv` from ESMA's MiCA page, search for the exchange's exact legal entity name from your contract, and confirm the country and services listed. Also check `NCASP.csv`, the non-compliant entities list.

**How many crypto firms have a MiCA license?** About 437 as of December 22, 2026, per CASP Tracker's sync of the ESMA register. Germany has the most with 144, then France with 39 and the Netherlands with 31.

**Is Binance MiCA licensed?**
No. Binance began halting services across EU countries from July 1, 2026 after failing to secure MiCA approval, per Euronews. It had withdrawn its Greek application. CASP Tracker marks it as not licensed.

**Is Coinbase MiCA licensed?**
CASP Tracker lists Coinbase Luxembourg S.A. as an authorized CASP. Check that your account is with that entity.

**What happened when the MiCA transition ended?**
From July 1, 2026, any firm serving EU clients without MiCA authorization breaches EU law and must stop. Firms were expected to wind down in an orderly way and help clients move assets.

**Does a pending MiCA application count?**
No. Only a granted authorization lets a firm keep serving EU clients. A pending application gives no cover.

**How often is the ESMA register updated?**
ESMA publishes a new version weekly. National regulators' reports may take time to appear, so check the home-country register for very recent decisions.

## Next move

Open `CASPS.csv` from ESMA's MiCA page this week and check every crypto provider you or your company uses against it, by legal entity name.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [ESMA: Markets in Crypto-Assets Regulation (MiCA) page and interim register](https://esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica)
- [ESMA: Statement on the end of transitional periods under MiCA (Apr 17, 2026)](https://www.esma.europa.eu/sites/default/files/2026-04/ESMA75-113276571-1679_Statement_on_the_end_of_transitional_periods_under_MiCA.pdf)
- [CASP Tracker: MiCA crypto-asset service providers (synced Dec 22, 2026)](https://www.casptracker.eu/)
- [edgeX News: Germany accounts for 122 of 394 MiCA-licensed crypto firms](https://pro.edgex.exchange/en-US/news/article/germany-leads-eu-mica-crypto-firms)
- [Cointelegraph: MiCA list expands with 12 companies in fourth post-deadline update](https://cointelegraph.com/news/mica-register-casps-fourth-post-deadline-update)
- [Elliptic: What the end of MiCA's transitional period means for crypto businesses](https://www.elliptic.co/insights/what-the-end-of-micas-transitional-period-means-for-crypto-businesses/)
- [Euronews: Binance to halt crypto services across EU countries after failing to secure MiCA approval](https://www.euronews.com/business/2026/06/25/binance-to-halt-crypto-services-across-eu-countries-after-failing-to-secure-mica-approval)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Check if a Crypto Firm Has a MiCA License: A Step-by-Step Guide to the ESMA Register. **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-check-a-mica-license/](https://lowob.com/research/how-to-check-a-mica-license/)

BibTeX

```
@online{lowob2026howtocheckamicalicense,
  author  = {{lowob RESEARCH}},
  title   = {How to Check if a Crypto Firm Has a MiCA License: A Step-by-Step Guide to the ESMA Register},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-11-30},
  url     = {https://lowob.com/research/how-to-check-a-mica-license/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/how-to-check-a-mica-license/#figure-1](https://lowob.com/research/how-to-check-a-mica-license/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Refreshed the count of licensed firms to 437 as of December 22, 2026, and added the licensed entities for Kraken, OKX and Blockchain.com.
- Nov 30, 2026: First published.
- **Next review, Feb 2027:** refresh counts, confirm whether ESMA has moved the register off CSV files, recheck Kraken, OKX and Binance status.
