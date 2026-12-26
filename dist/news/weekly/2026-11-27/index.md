# Google Sets the Date AI Agents Must Change How They Read Gmail

Source: https://lowob.com/news/weekly/2026-11-27/
Publisher: lowob (https://lowob.com/)
Published: 2026-11-27
Updated: 2026-12-23

> Summary: Week of Nov 27, 2026: Google's Feb 1 Workspace rule, the FCA on agents that move money, OpenAI API shutdowns, and South Korea's crypto draft.

*The groundcontrol by **lowob** BETA weekly · Issue 02 · Week of November 27, 2026 · By **lowob** NEWSDESK*

Previous issue: [Issue 01, week of November 20, 2026](https://lowob.com/news/weekly/2026-11-20/).

> This is the web edition. Dates, prices and statuses are as of November 27, 2026. [groundcontrol by **lowob** BETA](https://lowob.com/research/ground-control/) has the current version of every date.

## The one thing to know this week

From February 1, 2027, outside AI agents that read a customer's Gmail, Calendar or Drive have to go through Google's own connectors, and heavier use starts costing money on April 1. So if you sell a notetaker or agent that touches Workspace, that's Q1 engineering work. The pattern this week is that whoever holds the data or the money now sets the rules for how agents get in.

## What happened

**Google moves AI agents onto its own Workspace connectors** Google launched nine Workspace MCP servers, including Gmail, Calendar and Drive. An MCP server is a standard connector that lets an AI tool read and act on an app's data. From February 1, outside AI tools must reach Workspace data through these servers or Google's command-line tool, and the free tier is capped at 5,000 requests a day per project per product. Tools a company builds for its own use can be exempt. What to do: Plan the switch for Q1, and check Google's own table for dates, because secondary reports disagree. Source: [Google Workspace developers](https://developers.google.com/workspace/guides/quota-usage-tiers)

**The UK says an agent that moves money may need a license** The FCA, the UK's financial regulator, published its approach to agentic AI (AI that takes actions for a person rather than just answering). If your agent makes payments, promotes financial products or gives financial advice to UK users, you may need authorization, and calling yourself a technology provider doesn't change that. The Financial Times also reports the FCA plans to require DeFi platforms to be authorized. That plan is press reporting, but the FCA has consulted on its [DeFi guidance](https://www.fca.org.uk/publications/guidance-consultations/gc26-7-decentralised-finance-guidance) and aims to publish final guidance on what falls inside its rules in January 2027. What to do: List what your agent does for UK users and check each action against the regulated activities before launch. Sources: [FCA](https://www.fca.org.uk/firms/innovation/ai-approach/agentic-ai), [FCA, GC26/7](https://www.fca.org.uk/publications/guidance-consultations/gc26-7-decentralised-finance-guidance), [**lowob** on the FCA's DeFi plans](https://lowob.com/news/uk-fca-defi-crypto-regime/)

**A "no data kept" badge on a model router is a promise about someone else's servers**
OpenRouter sends your request to one of many companies that host AI models. After security researchers found some of those hosts compromised or keeping prompts, it dropped three providers and took 125 endpoints off its zero data retention list. One host, Together, says some June and July prompts were downloaded.
*What to do:* Rotate any secret that went through a prompt, and pin the providers you trust instead of using the default pool.
Source: [OpenRouter](https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/)

**OpenAI's API shutdowns start Monday** On November 30, OpenAI retires Agent Builder and reusable prompts, and hosted Evals shuts down. Older image models go December 1, then GPT-5 (with its mini, nano and pro versions) and o3 shut down December 11, and Inception's Mercury API also stops December 28. What to do: Search your code for these names this week and test the replacements on real prompts before you switch. Sources: [OpenAI](https://developers.openai.com/api/docs/deprecations), [Inception](https://docs.inceptionlabs.ai/support/wind-down)

**South Korea's draft crypto law reopens token sales** South Korea's main financial regulator presented a draft law that would lift the ban on ICOs (public sales of new tokens) if the issuer files a public white paper. Won stablecoins would first come from groups where banks together own more than half, with at least 5 billion won (about $3.7 million) in equity. It's still a draft with no effective date, and the details come from press reports because **lowob** couldn't load the regulator's own page. What to do: If you want to issue a won stablecoin, start finding bank partners willing to hold the majority. Sources: [Cointelegraph](https://cointelegraph.com/news/south-korea-draft-bill-crypto-innovation-user-protection), [crypto.news](https://crypto.news/south-korea-crypto-bill-ico-ban-stablecoin-rules/)

## Dates coming up (groundcontrol by lowob BETA)

- **November 30, December 1 and December 11: OpenAI API retirements.** Calls to retired names fail.
- **December 1: INSEAD AI Founder Sprint 2027 closes.** It's free and takes no equity. The reward is feedback, with no cash.
- **December 2: EU AI Act, new rules apply.** Generative AI output must carry machine-readable marking that it's synthetic.
- **December 2: Hong Kong crypto services bill, first reading.** Brokers, advisers and custodians would need licenses.
- **December 4: Consensus Hong Kong speaker submissions close.**
- **December (estimated): FINRA's 2027 oversight report.** Last year's came out December 9.
- **December 15: CFTC roundtable on 24/7 derivatives trading.** 1 to 4 p.m. ET, livestreamed.
- **December 17: GSMA Innovation Fund for AI-enabled financial health closes.** For AI firms serving Africa, South or Southeast Asia. Grant sizes aren't published.
- **December 17: Canada AI Compute Access Fund, statement of interest due.** It covers up to 80% of compute costs for Canadian health and life sciences AI firms, and invited full applications follow by January 4.

## Go deeper

Every date above lives in [groundcontrol by **lowob** BETA](https://lowob.com/research/ground-control/), with its source and the day it was checked. For this week's stories, see [Google's Feb 1 Workspace rule](https://lowob.com/research/google-workspace-mcp-rule-feb-2027/), the [AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) and [what zero data retention really covers](https://lowob.com/research/what-is-zero-data-retention/).

## Tool watch

- **Notetakers and context platforms:** each ranked tool is being checked against Google's February 1 rule. See [notetakers](https://lowob.com/research/top-5-ai-notetakers-for-decision-capture/) and [context platforms](https://lowob.com/research/the-5-enterprise-context-platforms-ranked-for-regulated-firms/).
- **Eval platforms:** OpenAI's hosted Evals shuts down November 30, after going read-only on October 31. [The evaluation ranking](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/) compares alternatives.
- **Still open from last week:** Claude Agent SDK after Anthropic's listing, Gemini 4 Neon in Gemini Enterprise, and Fin (Intercom), which Salesforce finished acquiring on September 10.

## One question for you

Has Google's February 1 rule reached your roadmap yet? Write to [chris@lowob.com](mailto:chris@lowob.com). And if you know a deadline, event or tool that's missing, list it through the form on [groundcontrol by **lowob** BETA](https://lowob.com/research/ground-control/).

groundcontrol · The weekly

Get the next issue.

What changed in AI, crypto and fintech, what it means for commercial teams, and the dates coming up, by email. Subscribers also get the 2027 Outlook package.

Free. Checked by hand. [See what's in the package →](https://lowob.com/research/ground-control/2027/) Your email is handled under the [Privacy policy](https://lowob.com/privacy/).
