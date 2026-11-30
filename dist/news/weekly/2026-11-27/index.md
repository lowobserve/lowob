# Google Sets the Date AI Agents Must Change How They Read Gmail

*The Ground Control weekly · Issue 02 · Week of 27 November 2026 · By Chris Wells*

> This is the web edition. Dates, prices and statuses are as of 27 November 2026. [Ground Control](https://lowob.com/research/ground-control/) has the current version of every date.

## The one thing to know this week

<section id="answer">

From February 1, 2027, any AI tool that reads a customer's Gmail, Calendar or Drive has to go through Google's own connectors, and heavier use starts costing money on April 1. If you sell a notetaker or agent that touches Workspace, that's Q1 engineering work. The pattern this week: whoever holds the data or the money now sets the rules for how agents get in.

</section>

## What happened

**Google moves AI agents onto its own Workspace connectors**
Google launched eight Workspace MCP servers, including Gmail, Calendar and Drive. An MCP server is a standard connector that lets an AI tool read and act on an app's data. From February 1, AI tools must reach Workspace data through these servers or Google's command-line tool, and the free tier is capped at 5,000 requests a day per project per product.
*What to do:* Plan the switch for Q1, and check Google's own table for dates, because secondary reports disagree.
Source: [Google Workspace developers](https://developers.google.com/workspace/guides/quota-usage-tiers)

**The UK says an agent that moves money may need a license**
The FCA, the UK's financial regulator, published its approach to agentic AI (AI that takes actions for a person rather than just answering). If your agent makes payments, promotes financial products or gives financial advice to UK users, you may need authorization, and calling yourself a technology provider doesn't change that. The Financial Times also reports the FCA plans to pull DeFi platforms into its crypto regime; that's press reporting, not an FCA publication.
*What to do:* List what your agent does for UK users and check each action against the regulated activities before launch.
Sources: [FCA](https://www.fca.org.uk/firms/innovation/ai-approach/agentic-ai), [Startup Fortune, citing the FT](https://startupfortune.com/uks-fca-plans-to-license-defi-and-fence-it-off-from-regulated-retail-trades/)

**A "no data kept" badge on a model router is a promise about someone else's servers**
OpenRouter sends your request to one of many companies that host AI models. After security researchers found some of those hosts compromised or keeping prompts, it dropped three providers and took 125 endpoints off its zero data retention list. One host, Together, says some June and July prompts were downloaded.
*What to do:* Rotate any secret that went through a prompt, and pin the providers you trust instead of using the default pool.
Source: [OpenRouter](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)

**OpenAI's API shutdowns start Monday**
On November 30, OpenAI retires Agent Builder and reusable prompts, and hosted Evals goes read-only. Older image models go December 1, and GPT-5 (with its mini, nano and pro versions) and o3 shut down December 11. Inception's Mercury API also stops December 28.
*What to do:* Search your code for these names this week and test the replacements on real prompts before you switch.
Sources: [OpenAI](https://developers.openai.com/api/docs/deprecations), [Inception](https://docs.inceptionlabs.ai/support/wind-down)

**South Korea's draft crypto law reopens token sales**
South Korea's main financial regulator presented a draft law that would lift the ban on ICOs (public sales of new tokens) if the issuer files a public white paper. Won stablecoins would first come from groups where banks together own more than half, with at least 5 billion won (about $3.7 million) in equity. It's a draft with no effective date, and details come from press reports, not the regulator's own page.
*What to do:* If you want to issue a won stablecoin, start finding bank partners willing to hold the majority.
Sources: [Cointelegraph](https://cointelegraph.com/news/south-korea-draft-bill-crypto-innovation-user-protection), [crypto.news](https://crypto.news/south-korea-crypto-bill-ico-ban-stablecoin-rules/)

## Dates coming up (Ground Control)

- **November 30, December 1 and December 11: OpenAI API retirements.** Calls to retired names fail.
- **December 1: INSEAD AI Founder Sprint 2027 closes.** Free and no equity; feedback, not cash.
- **December 2: EU AI Act, new rules apply.** Generative AI output must carry machine-readable marking that it's synthetic.
- **December 2: Hong Kong crypto services bill, first reading.** Brokers, advisers and custodians would need licenses.
- **December 4: Consensus Hong Kong speaker submissions close.**
- **December (estimated): FINRA's 2027 oversight report.** Last year's came out December 9.
- **December 15: CFTC roundtable on 24/7 derivatives trading.** 1 to 4 p.m. ET, livestreamed.
- **December 17: GSMA Innovation Fund for AI-enabled financial health closes.** For AI firms serving Africa, South or Southeast Asia. Grant sizes aren't published.
- **December 17: Canada AI Compute Access Fund, statement of interest due.** Up to 80% of compute costs for Canadian health and life sciences AI firms. Invited full applications follow by January 4.

## Go deeper

Every date above lives in [Ground Control](https://lowob.com/research/ground-control/), with its source and the day we checked it. For this week's stories, see [Google's Feb 1 Workspace rule](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/), the [AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) and [what zero data retention really covers](https://lowob.com/research/what-is-zero-data-retention/).

## Tool watch

- **Notetakers and context platforms:** we're checking how each tool we rank meets Google's February 1 rule. See [notetakers](https://lowob.com/research/top-5-ai-notetakers-for-decision-capture/) and [context platforms](https://lowob.com/research/the-5-enterprise-context-platforms-ranked-for-regulated-firms/).
- **Eval platforms:** OpenAI's hosted Evals goes read-only November 30. [Our evaluation ranking](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) compares alternatives.
- **Still open from last week:** Claude Agent SDK after Anthropic's listing, Gemini 4 Neon in Gemini Enterprise, and Fin (Intercom), whose sale to Salesforce we haven't seen close.

## One question for you

Has Google's February 1 rule reached your roadmap yet? Tell us at [chris@lowob.com](mailto:chris@lowob.com). And if you know a deadline, event or tool we're missing, list it through the form on [Ground Control](https://lowob.com/research/ground-control/).
