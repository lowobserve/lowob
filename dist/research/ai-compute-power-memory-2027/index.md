# Compute in 2027: Power and Memory Set the Pace

Source: https://lowob.com/research/ai-compute-power-memory-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Strategy

> Summary: Chips get the headlines, but electricity and memory decide how fast AI capacity grows in 2027. The forecasts, the shortages, and what they mean for your costs.

**IN SHORT:** Electricity and memory, more than GPUs, will limit AI growth in 2027. Goldman Sachs forecasts US data center power demand will more than double, from 31 GW in 2025 to 66 GW in 2027. SK hynix says 2027 will be the worst year yet for memory supply, and Samsung says its high-bandwidth memory for the year is already sold out. If you're buying compute or hardware, expect higher prices and longer waits through 2027.

## 1. Power: the grid is the waiting list

Goldman Sachs forecasts US data center power demand will more than double, from 31 GW in 2025 to 66 GW in 2027, based on capacity reaching about 95 GW by the end of 2027 ([Goldman Sachs, May 2026](https://www.goldmansachs.com/insights/articles/us-data-center-power-demand-projected-to-double-by-2027)). S&P Global's 451 Research estimates data center grid power demand will nearly triple between 2025 and 2030, to about 183 GW ([S&P Global, May 2026](https://spglobal.com/energy/en/news-research/latest-news/electric-power/050626-surging-us-data-center-power-demand-tests-sustainability-targets)). BloombergNEF raised its 2035 US data center forecast to 194 GW, about 20% of US electricity ([Tom's Hardware, on BNEF](https://www.tomshardware.com/tech-industry/data-centers/bnef-nearly-doubles-its-us-data-center-power-forecast-to-194gw)).

The catch is how fast the grid can connect new load. BloombergNEF notes the most data center capacity ever connected to the US grid in a single year is 7.1 GW ([Tom's Hardware](https://www.tomshardware.com/uk/tech-industry/data-centers/bnef-nearly-doubles-its-us-data-center-power-forecast-to-194gw)). Getting from 31 GW to 66 GW of demand in two years would mean connecting far faster than that record. The IEA says slow grid connections are already pushing US developers toward on-site gas generation, though only about a fifth of those projects have started clearing land or building ([IEA](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary)).

The US Energy Information Administration expects the fastest load growth in two grid regions: ERCOT (most of Texas), averaging about 10% a year, and PJM (13 states including Northern Virginia's data center corridor), about 3% a year, between 2025 and 2027 ([EIA](https://www.eia.gov/TODAYinENERGY/detail.php?id=67344)). It forecasts total US electricity load up 1.9% in 2026 and 2.5% in 2027 ([EIA](https://eia.gov/todayinenergy/detail.php?id=67344)).

If you follow this closely, you'll know that utilities themselves warn that interconnection requests far exceed what gets built, which makes demand forecasts hard to trust ([ACEEE, ERCOT forecast paper](https://www.aceee.org/sites/default/files/proceedings/ssb26/pdfs/378_0959_1434_000928.pdf)). It makes sense to treat the high-end numbers as ceilings and plan below them.

**What it means:** in 2027, the sites that already have power are in the best position. Expect more on-site generation (gas turbines, batteries), more deals with utilities, and more political attention on who pays for grid upgrades.

![Bar chart of US data center power demand: 31 gigawatts in 2025 and a forecast 66 gigawatts in 2027. The most data center capacity connected to the US grid in a single year is 7.1 gigawatts.](https://lowob.com/assets/research/2027/ai-compute-power-memory-2027-1.svg)

*Chart: **lowob** RESEARCH. Source: Goldman Sachs Commodities Research, May 2026; BloombergNEF.*

## 2. Memory: the quieter shortage

High-bandwidth memory (HBM, a stacked type of memory placed right next to AI chips) has become the part that holds up AI hardware. It also eats into normal memory supply, because it's made on the same production lines.

This is what the makers are saying:

- **SK hynix** CEO Kwak Noh-jung said 2027 will be the "worst year" in the industry's history on the supply side, and that he expects demand to stay above supply beyond 2030 ([Tom's Hardware](https://www.tomshardware.com/pc-components/dram/sk-hynix-says-2027-will-be-the-worst-year-for-memory-shortage-forecasts-crunch-to-last-until-2030-ceo-shares-grim-outlook-on-the-day-sk-hynix-gets-listed-on-nasdaq)).
- **Samsung** said on its October 29, 2026 earnings call that its 2027 HBM supply was already sold out, with tight conditions possibly through 2028 ([eWeek](https://www.eweek.com/news/samsung-ai-memory-chip-shortage-2027-apac/)).
- **Micron** said in October 2026 that most of its 2027 supply was already committed and the squeeze would tighten through 2028 ([Computerworld](https://computerworld.com/article/4229635/memory-squeeze-set-to-tighten-through-2028-micron-says-3.html)).

And this is what the analysts expect:

- TrendForce projects blended HBM prices up 121% year over year in 2027 ([iConnect007, citing TrendForce](https://iconnect007.com/article/151778/hbm-supply-constraints-persist-2027-prices-seen-rising-121-yoy/151775/ein)).
- TrendForce estimates HBM could use about 30% of the big three makers' DRAM production capacity in 2027 while producing only 13% of their memory bits ([Motley Fool, citing TrendForce](https://fool.com/investing/2026/08/17/why-this-memory-chip-boom-may-have-more-staying-po)).
- Counterpoint Research says there is no scenario where memory prices correct in the second half of 2027 ([PC Gamer](https://www.pcgamer.com/hardware/memory/there-is-no-scenario-where-memory-prices-correct-in-the-second-half-of-2027-according-to-new-market-research)).

Gartner calls the knock-on effect "memflation" and expects it to persist through 2027, suppressing end-user hardware demand ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-10-21-gartner-forecasts-worldwide-it-spending-to-grow-15-percent-in-2027-totaling-7-point-35-trillion)).

**What it means:** anything with memory in it costs more in 2027, including servers, laptops, phones and storage. If you're refreshing hardware, buy earlier or get more time out of the equipment you have. If you're building a hardware product, lock in your memory supply before you commit to a launch date.

## 3. Where the money is going

The money is moving toward the same bottleneck. Gartner forecasts AI-optimized server spending rising from $527.6 billion in 2026 to $957.2 billion in 2027 ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-11-12-gartner-forecasts-artificial-intelligence-infrastructure-spending-to-represent-59-percent-of-total-global-artificial-intelligence-spending-in-2027)). Hardware startups on Carta raised nearly $34 billion through Q3 2026, more than double the same period a year earlier ([Carta](https://carta.com/data/state-of-private-markets-q3-2026)). Family offices name AI, infrastructure, and power and resources as their top three themes ([UBS](https://www.ubs.com/br/en/wealthmanagement/who-we-serve/family-office-and-uhnw/global-family-office-report.html)), even though J.P. Morgan found 79% had no infrastructure allocation yet ([Crain Currency](https://www.craincurrency.com/investing/ai-leads-family-office-investment-themes-jpmorgan-says)).

## 4. Will it ease?

Some relief is possible on both sides. Lawrence Berkeley National Laboratory has written about ways data centers can flex their demand, by shifting delay-tolerant computing to times when the grid has spare capacity and using on-site batteries ([LBNL, July 2026](https://eta-publications.lbl.gov/sites/default/files/2026-07/integrading_ai_data_centers_with_the_power_grid.pdf)), and that could let more capacity connect sooner. On memory, TrendForce expects new fabs to add 24% supply bit growth in 2027 but says relief will be limited ([TrendForce](https://www.trendforce.com/research/download/RP260728GY)).

The **lowob** read is that neither constraint clears in 2027. Both ease later, with power helped by flexibility deals and new generation, and memory by more new fabs coming online in 2028 and beyond.

## 5. The global picture

The IEA is the most cited neutral source on energy, and it published its updated "Key Questions on Energy and AI" in April 2026. Here's what it found:

- Global data center electricity demand grew 17% in 2025, in line with IEA projections, and demand from AI-focused data centers grew even faster, about 50% ([IEA](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary%C2%A0)).
- Total data center electricity use is projected to roughly double by 2030, from about 485 TWh to 950 TWh (around 3% of global demand), while AI-focused data centers triple to about 465 TWh ([Enlit, on the IEA](https://www.enlit.world/library/ai-and-data-centre-electricity-use-continue-to-surge-iea-finds)).
- Capital spending by just five technology companies, mostly on data centers, now exceeds global investment in oil and gas production ([IEA via ADB](https://asiacleanenergyforum.adb.org/wp-content/uploads/2026/06/Key-questions-on-energy-and-AI.pdf)).
- The IEA stresses that the pace depends on market sentiment, including expectations for returns on AI investment ([IEA](https://iea.org/reports/key-questions-on-energy-and-ai/executive-summary)).

Simple chat uses very little of this electricity. The IEA notes that replacing all conventional search with simple AI text queries would take under 4 TWh a year, less than 1% of what data centers use now, while video generation, reasoning and agentic tasks can use hundreds or thousands of times more energy per query ([IEA](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary)).

## 6. What the PJM auctions show

PJM is the grid operator for 13 states and DC, including Northern Virginia, and it runs capacity auctions that pay power plants to be available years ahead. Its last three auctions are the clearest real-world evidence of the power squeeze.

| Auction | Price | Outcome |
| --- | --- | --- |
| 2027/2028 (held December 2025) | $333.44/MW-day, at the cap | First time the whole region fell short of the reliability requirement |
| 2028/2029 (held July 2026) | $325/MW-day, at the cap, down 2.5% | 6,831 MW short of the reliability requirement |
| 2029/2030 (held December 2026) | $337.83/MW-day, at the cap | About 16 GW short of the reliability requirement |

Sources: [PJM](https://insidelines.pjm.com/?p=209684); [PJM, July 2026](https://www.pjm.com/-/media/DotCom/about-pjm/newsroom/2026-releases/20260714-pjm-capacity-auction-procures-138318-mw-of-generation-resources.pdf); [Utility Dive, December 2026](https://www.utilitydive.com/news/pjm-auction-falls-16-gw-short-of-reliability-requirement-prices-hit-cap-ag/886687/).

In the 2027/2028 auction, data centers drove almost all of the demand increase, with about 5,100 MW of the 5,250 MW rise in PJM's peak load forecast attributable to them ([PJM](https://insidelines.pjm.com/?p=209684)). PJM projects peak demand will grow by 32 GW from 2024 to 2030, with all but 2 GW coming from data centers ([Canary Media](https://www.canarymedia.com/articles/data-centers/pjm-record-capacity-costs-rising-bills)). Without a temporary price cap, PJM estimated the 2027/2028 price would have been nearly $530/MW-day, about 60% higher ([Utility Dive](https://www.utilitydive.com/news/pjm-interconnection-capacity-auction-data-centre/808264/)).

Right now the policy fight is about who pays. Consumer groups want new data centers to bring their own capacity ([NRDC](https://www.nrdc.org/press-releases/first-time-history-pjm-auction-fails-procure-necessary-power-supply)), and state utility advocates point to rising household costs ([Maryland Office of People's Counsel](https://content.govdelivery.com/accounts/MDOPC/bulletins/4006939)). PJM holds an incremental auction for 2027/2028 in February 2027.

**What it means:** if you're planning a large data center in a constrained region, "bring your own power" is becoming the expectation. That raises costs for builders and favors sites with on-site generation or flexible load.

![Bar chart of PJM capacity prices: $333.44 per megawatt-day for 2027/28 at the cap, nearly $530 estimated without the cap, and about $325 for 2028/29 at the cap.](https://lowob.com/assets/research/2027/ai-compute-power-memory-2027-2.svg)

*Chart: **lowob** RESEARCH. Source: PJM Interconnection; Utility Dive; S&P Global.*

## 7. The capex wave behind it

The companies buying all this power and memory are spending at record levels. Alphabet, Amazon, Microsoft and Meta planned about $725 billion of capex in 2026, up 77% on 2025, according to Financial Times compilations, and Microsoft attributed $25 billion of its record budget to higher memory and component costs ([Tom's Hardware](https://www.tomshardware.com/tech-industry/big-tech/microsoft-attributed-25-billion-of-its-record-ai-budget-to-memory-chip-costs)). Moody's expects hyperscaler capex to close in on $1 trillion in 2027 ([DatacenterDynamics](https://datacenterdynamics.com/en/news/moodys-hyperscaler-capex-forecasts-marked-up-by-85bn-to-close-in-on-1trn-by-2027/)), and Vanguard's consensus chart shows about $1.1 trillion in 2027 ([Vanguard](https://corporate.vanguard.com/etc.clientlibs/corporatesite/clientlibs/clientlib-site/resources/dwcharts/2dC6s.htm)).

Even the strongest balance sheets are feeling it now. S&P Global projects that only one of the major hyperscalers will have positive free cash flow in 2027 ([Motley Fool, on S&P Global](https://fool.com/investing/2026/09/06/hyperscalers-driving-ai-capex-cash-flow)).

**Why it matters for you:** when the biggest buyers spend beyond their cash flow, the companies supplying memory, power and construction can keep their prices up. It also means any wobble in investor confidence can trigger fast capex cuts, which is the main way the shortages in this piece could end suddenly.

## 8. Three scenarios for 2027

| Scenario | What happens | Signs it's happening |
| --- | --- | --- |
| **Base case (lowob view)** | Memory and power stay tight all year; prices rise; capex near $1T | Contract DRAM and HBM prices up through Q4; more on-site power deals |
| **Upside (for buyers)** | Capex growth slows; memory loosens in H2; grid flexibility deals speed connections | Hyperscaler guidance cuts; falling spot memory prices |
| **Downside (for buyers)** | Shortages worsen; delayed AI projects; rising cloud prices | Cloud price increases; GPU systems waiting on memory |

## Key dates to watch

| When | What | Why it matters |
| --- | --- | --- |
| Late January to early February 2027 | Hyperscaler Q4 earnings and 2027 capex guidance | Sets the demand curve for the year |
| February 2027 | PJM 2027/2028 incremental auction | Whether more capacity can be found |
| Quarterly | TrendForce and Counterpoint memory price updates | The best early signal of easing or tightening |
| May 2027 | PJM base residual auction for 2030/2031, scheduled to open May 12 ([ESAI Power](https://www.esaipower.com/capacity-market-auction-calendar/pjm-capacity-auction-calendar/)) | Whether "bring your own power" rules take hold |
| Through 2027 | IEA updates on data center demand | Neutral check on global forecasts |

## The case against this view

Memory booms have a habit of ending in busts, because high prices pull in new capacity, and once it arrives prices fall. The Motley Fool notes TrendForce found conventional server DRAM more profitable to make than HBM since early 2026, which gives makers reason to expand ([Motley Fool](https://fool.com/investing/2026/08/17/why-this-memory-chip-boom-may-have-more-staying-po)). If AI demand disappoints in early 2027, the memory market could flip faster than the forecasts above suggest. On power, flexibility (shifting compute to off-peak hours, on-site batteries) could free up more grid capacity than planners expect. The view here is that both happen, but after 2027.

## Glossary

- **GW / MW:** gigawatt and megawatt, units of power. 1 GW is 1,000 MW, roughly the output of a large power plant.
- **TWh:** terawatt-hour, a unit of energy used over time.
- **HBM (high-bandwidth memory):** stacked memory placed next to AI chips for very fast data access.
- **DRAM:** the standard working memory used in servers, PCs and phones.
- **Capacity auction:** a market where grid operators pay generators to be available in a future year.
- **Interconnection:** the process and queue for connecting new power plants or large loads to the grid.
- **Capex:** capital expenditure; spending on long-lived assets like data centers.

## The 2027 call

**The call:** memory, rather than GPUs, is the most-cited supply constraint in AI hardware earnings calls through 2027, and contract prices for server memory end 2027 higher than they start it.

**What would prove this wrong:** a sharp fall in AI server orders in the first half of 2027 (for example, if hyperscalers cut capex guidance), which would free memory supply and push prices down by the second half.

## What lowob would do

If you buy compute or hardware:

1. **Pull forward any 2027 hardware purchases you're sure of.** Prices are expected to rise.
2. **Extend refresh cycles where you can.** That means getting another year out of laptops and servers.
3. **Lock cloud capacity on longer terms if usage is predictable.**

If you build hardware or infrastructure:

1. **Secure memory before setting launch dates.** Major makers have committed most 2027 supply.
2. **Treat power as a feature.** Sites and products that bring their own power or can flex with the grid may get connected sooner, though the IEA says it isn't clear that on-site gas is faster at scale.
3. **Pitch to the themes family offices name.** Those are AI, infrastructure and power, and J.P. Morgan found 79% of the family offices it surveyed had no infrastructure allocation yet.

## Common questions

### How much power will data centers use in 2027?

Goldman Sachs forecasts US data center power demand of about 66 GW in 2027, up from 31 GW in 2025. Other forecasts differ, and how fast sites can connect to the grid limits how much actually comes online.

### Why is there a memory shortage in 2027?

There's a memory shortage because AI chips need high-bandwidth memory, which uses a large share of memory makers' production lines. TrendForce estimates HBM could take about 30% of DRAM capacity in 2027 while producing only 13% of memory bits, and that squeezes supply for everything else.

### Will memory prices go down in 2027?

Most forecasts say memory prices won't go down in 2027. SK hynix expects it to be the worst year of the shortage, Samsung says its 2027 HBM is sold out, and Counterpoint sees no scenario where prices correct in the second half of 2027.

### Which US regions have the most data center growth?

The EIA expects the fastest load growth in ERCOT (Texas) and PJM (which includes Northern Virginia) through 2027.

### Are GPUs still the main AI bottleneck?

GPUs are less of a bottleneck than before. In 2027, power availability and memory supply are the tighter constraints for most new capacity.

### How much electricity do data centers use globally?

Data centers used about 485 TWh of electricity globally in 2025, by the IEA's estimate, rising to around 950 TWh by 2030. The AI-focused ones are growing fastest, with demand up about 50% in 2025.

### What happened in the PJM capacity auction?

Prices hit the cap again in the latest PJM capacity auction, held in December 2026, at $337.83/MW-day for 2029/2030. The region fell about 16 GW short of its reliability requirement, more than double the gap in each of the two auctions before it ([Utility Dive](https://www.utilitydive.com/news/pjm-auction-falls-16-gw-short-of-reliability-requirement-prices-hit-cap-ag/886687/)). In the 2027/2028 auction, the first where the whole region fell short, data centers accounted for about 5,100 MW of the 5,250 MW increase in forecast peak load.

### How much are hyperscalers spending on AI infrastructure?

The four largest planned to spend about $725 billion in 2026, per Financial Times compilations, and Moody's expects close to $1 trillion in 2027 across the big cloud providers.

### Will electricity bills rise because of data centers?

Yes, in some regions data centers are already pushing electricity bills up. Maryland's Office of People's Counsel says most customers there began seeing high capacity costs on their bills in September 2025, and it ties those costs to data center demand ([Maryland OPC](https://content.govdelivery.com/accounts/MDOPC/bulletins/4006939)). The price cap holds back further increases for now, and the utility owner Exelon expects a limited effect on bills from the December 2026 auction ([Utility Dive](https://www.utilitydive.com/news/pjm-auction-falls-16-gw-short-of-reliability-requirement-prices-hit-cap-ag/886687/)).

### When will the memory shortage end?

Manufacturers expect the memory shortage to last at least into 2028, and SK hynix says demand will outpace supply beyond 2030. TrendForce expects new fabs to add supply in 2027 but says relief will be limited.

groundcontrol · Issue 01 · The 2027 Outlook

Take this call into the room.

This piece is free. Subscribers also get its full-form edition, a ready-to-present deck, and the research package behind it: 22 sources and 2 charts, with the method and limits.

Free. One email a month, checked by hand. [See what's in the package →](https://lowob.com/research/ground-control/2027/) Your email is handled under the [Privacy policy](https://lowob.com/privacy/).

## Next move

Go through your 2027 plan and list every hardware purchase with its target quarter, then move the ones you're certain about into Q1.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Method and limits

Power forecasts vary widely by source and method, and several are cited here to show the range. Memory outlooks come from manufacturer statements and analyst firms (TrendForce, Counterpoint), which can shift from quarter to quarter, and manufacturer comments reflect their commercial position. This piece is not investment advice.

## References

1. Goldman Sachs, US data center power demand projected to double by 2027. https://www.goldmansachs.com/insights/articles/us-data-center-power-demand-projected-to-double-by-2027
2. S&P Global, Surging US data center power demand tests sustainability targets. https://spglobal.com/energy/en/news-research/latest-news/electric-power/050626-surging-us-data-center-power-demand-tests-sustainability-targets
3. Tom's Hardware, BNEF nearly doubles US data center power forecast. https://www.tomshardware.com/tech-industry/data-centers/bnef-nearly-doubles-its-us-data-center-power-forecast-to-194gw
4. US EIA, Today in Energy: data center load growth. https://www.eia.gov/TODAYinENERGY/detail.php?id=67344
5. Tom's Hardware, SK hynix says 2027 will be the worst year for memory shortage. https://www.tomshardware.com/pc-components/dram/sk-hynix-says-2027-will-be-the-worst-year-for-memory-shortage-forecasts-crunch-to-last-until-2030-ceo-shares-grim-outlook-on-the-day-sk-hynix-gets-listed-on-nasdaq
6. eWeek, Samsung warns AI memory shortage could worsen in 2027. https://www.eweek.com/news/samsung-ai-memory-chip-shortage-2027-apac/
7. Computerworld, Memory squeeze set to tighten through 2028, Micron says. https://computerworld.com/article/4229635/memory-squeeze-set-to-tighten-through-2028-micron-says-3.html
8. iConnect007, citing TrendForce 2027 HBM price outlook. https://iconnect007.com/article/151778/hbm-supply-constraints-persist-2027-prices-seen-rising-121-yoy/151775/ein
9. PC Gamer, citing Counterpoint Research. https://www.pcgamer.com/hardware/memory/there-is-no-scenario-where-memory-prices-correct-in-the-second-half-of-2027-according-to-new-market-research
10. Gartner, Worldwide IT spending forecast 2027. https://www.gartner.com/en/newsroom/press-releases/2026-10-21-gartner-forecasts-worldwide-it-spending-to-grow-15-percent-in-2027-totaling-7-point-35-trillion
11. Lawrence Berkeley National Laboratory, Integrating AI data centers with the power grid. https://eta-publications.lbl.gov/sites/default/files/2026-07/integrading_ai_data_centers_with_the_power_grid.pdf
12. TrendForce, 2027 Global DRAM Outlook. https://www.trendforce.com/research/download/RP260728GY
13. IEA, Key questions on energy and AI (April 2026). https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary
14. [Enlit, on IEA data center electricity projections](https://www.enlit.world/library/ai-and-data-centre-electricity-use-continue-to-surge-iea-finds)
15. PJM, 2027/2028 Base Residual Auction results. https://insidelines.pjm.com/pjm-auction-procures-134479-mw-of-generation-resources/
16. PJM, 2028/2029 Base Residual Auction results (July 14, 2026). https://www.pjm.com/-/media/DotCom/about-pjm/newsroom/2026-releases/20260714-pjm-capacity-auction-procures-138318-mw-of-generation-resources.pdf
17. [Utility Dive, PJM capacity auction and price cap](https://www.utilitydive.com/news/pjm-interconnection-capacity-auction-data-centre/808264/)
18. Canary Media, PJM record capacity costs. https://www.canarymedia.com/articles/data-centers/pjm-record-capacity-costs-rising-bills
19. NRDC, PJM auction fails to procure necessary supply. https://www.nrdc.org/press-releases/first-time-history-pjm-auction-fails-procure-necessary-power-supply
20. Tom's Hardware, citing the Financial Times on 2026 Big Tech capex. https://www.tomshardware.com/tech-industry/big-tech/microsoft-attributed-25-billion-of-its-record-ai-budget-to-memory-chip-costs
21. DatacenterDynamics, Moody's hyperscaler capex forecast. https://datacenterdynamics.com/en/news/moodys-hyperscaler-capex-forecasts-marked-up-by-85bn-to-close-in-on-1trn-by-2027/
22. Motley Fool, on S&P Global hyperscaler free cash flow projections. https://fool.com/investing/2026/09/06/hyperscalers-driving-ai-capex-cash-flow
23. [Utility Dive, PJM 2029/2030 capacity auction (December 2026)](https://www.utilitydive.com/news/pjm-auction-falls-16-gw-short-of-reliability-requirement-prices-hit-cap-ag/886687/)
24. [ESAI Power, PJM capacity auction calendar](https://www.esaipower.com/capacity-market-auction-calendar/pjm-capacity-auction-calendar/)
25. [Maryland Office of People's Counsel, on the December 2025 PJM auction](https://content.govdelivery.com/accounts/MDOPC/bulletins/4006939)
26. [Motley Fool, citing TrendForce on memory supply](https://fool.com/investing/2026/08/17/why-this-memory-chip-boom-may-have-more-staying-po)
27. [Gartner, AI infrastructure spending forecast 2027](https://www.gartner.com/en/newsroom/press-releases/2026-11-12-gartner-forecasts-artificial-intelligence-infrastructure-spending-to-represent-59-percent-of-total-global-artificial-intelligence-spending-in-2027)
28. [ACEEE, ERCOT forecast paper](https://www.aceee.org/sites/default/files/proceedings/ssb26/pdfs/378_0959_1434_000928.pdf)
29. [Carta, State of Private Markets Q3 2026](https://carta.com/data/state-of-private-markets-q3-2026)
30. [UBS, Global Family Office Report](https://www.ubs.com/br/en/wealthmanagement/who-we-serve/family-office-and-uhnw/global-family-office-report.html)
31. [Crain Currency, on J.P. Morgan's family office report](https://www.craincurrency.com/investing/ai-leads-family-office-investment-themes-jpmorgan-says)
32. [Vanguard, hyperscaler capex consensus chart](https://corporate.vanguard.com/etc.clientlibs/corporatesite/clientlibs/clientlib-site/resources/dwcharts/2dC6s.htm)
33. [IEA via ADB, Key questions on energy and AI](https://asiacleanenergyforum.adb.org/wp-content/uploads/2026/06/Key-questions-on-energy-and-AI.pdf)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Compute in 2027: Power and Memory Set the Pace. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/ai-compute-power-memory-2027/](https://lowob.com/research/ai-compute-power-memory-2027/)

BibTeX

```
@online{lowob2026aicomputepowermemory2027,
  author  = {{lowob RESEARCH}},
  title   = {Compute in 2027: Power and Memory Set the Pace},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-21},
  url     = {https://lowob.com/research/ai-compute-power-memory-2027/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/ai-compute-power-memory-2027/#figure-1](https://lowob.com/research/ai-compute-power-memory-2027/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added PJM's December 2026 capacity auction result, corrected the date of its next auction, and limited the sold-out memory claim to Samsung.
- Nov 29, 2026: First published.
