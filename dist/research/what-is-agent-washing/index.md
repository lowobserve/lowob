# What Is Agent Washing?

Source: https://lowob.com/research/what-is-agent-washing/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-15
Updated: 2026-12-08
Function: Strategy

> Summary: Agent washing is rebranding chatbots, assistants or RPA tools as AI agents. Gartner thinks only about 130 vendors are genuine.

*[The Build Order](https://lowob.com/research/#the-build-order) · Agents*

<section id="answer">

Agent washing is the practice of rebranding existing AI assistants, chatbots or robotic process automation (RPA) tools as "agentic AI" without adding real agent capabilities. Gartner, which uses the term in its agentic AI research, estimates that only about 130 of the thousands of vendors claiming agentic products are genuine. For a buyer, the risk is paying agent prices for assistant behavior. A short, structured demo usually exposes the difference.

</section>

For why the agent market is so crowded and how honest sellers stand out, see [Selling AI Agents in 2027, Part 2](https://lowob.com/research/selling-ai-agents-crowded-market/).

## What agent washing means

Gartner used the term in its June 2025 forecast on agentic AI. Its analysts observed that many vendors were contributing to market hype by rebranding existing products as agentic: AI assistants, chatbots and RPA tools. By its estimate, only about 130 of the thousands of vendors making agentic claims actually offer genuine agentic features.

The same forecast predicted that more than 40% of agentic AI projects will be canceled by the end of 2027. Gartner's Anushree Verma said most agentic AI propositions "lack significant value or return on investment". Agent washing feeds that failure rate. A team that buys a relabelled chatbot expecting an agent will find the gap only after deployment.

The term borrows from "AI washing", a phrase regulators already use. In March 2024 the SEC settled charges against two investment advisers, Delphia and Global Predictions, for claiming AI capabilities they did not have. Then-chair Gary Gensler said: "Such AI washing hurts investors." In September 2024 the FTC announced Operation AI Comply, a set of actions against deceptive AI claims. Chair Lina Khan said there is "no AI exemption from the laws on the books."

| Genuine agent | Agent-washed product |
|---|---|
| Decides its own sequence of steps towards a goal | Follows a fixed script or decision tree |
| Chooses which tools to call based on the situation | Calls one integration in a predetermined order |
| Reads results and changes course when a step fails | Stops or returns an error when the script breaks |
| Can show a log of the steps it chose and why | Shows only the final output |
| Lets you set autonomy per task | Offers one mode: on |

## Why it matters for a commercial team

Commercial teams are a prime target. "AI SDR" and "autonomous agent" have become common labels on tools that schedule sequences or summarize calls. Those tools may be useful; the problem is the price and expectations the label brings.

Agent washing creates three specific costs. First, pricing: vendors often charge per agent or per outcome, which only makes sense if the product does the work of a person. Second, risk: a buyer who believes a tool will catch its own mistakes may give it more autonomy than it can handle. Third, opportunity: a team that spends a quarter discovering a product is a chatbot has lost a quarter on its first real agent.

There is a reverse problem too. Anthropic's guidance on building agents notes that many tasks are better served by a workflow, with steps fixed in code, than by a true agent. A relabelled workflow is not always a bad product. It is a mislabelled one, and should be priced and governed as what it is.

## How to test a vendor's agent claim

Five questions, asked in a live demo on your own data, separate most genuine agents from relabelled assistants.

| Question to ask | What a genuine agent shows | Warning sign |
|---|---|---|
| "Give it a goal it has not seen. What does it do?" | It plans steps and explains them | It asks for a template or a script |
| "Break one of its tools mid-task." | It notices and tries another route | It fails silently or stops |
| "Show me the log of what it chose and why." | A step-by-step trace with tool calls | A final answer only |
| "What can it never do, and where is that set?" | A configurable list of permissions | "It is safe by design" |
| "Which actions need a person to approve?" | Per-task autonomy settings | One global on/off switch |

Ask also how the vendor measures success: task completion and error rates on real work. Message counts say nothing.

Then write the answers down. In **lowob**'s view a buying decision is a record worth keeping: decision, reason, owner and expected outcome. If the product underperforms, the record shows whether the claim or the deployment was at fault.

## What **lowob** would do

- **Treat "agent" as a claim to test.** Gartner thinks most vendors using the label do not meet it.
- **Test on your data, live.** A goal the product has not seen, a broken tool and a request for the log reveal most washing.
- **Price what it is.** A relabelled workflow can be useful, but should not carry agent pricing or agent autonomy.
- **Record the decision.** Write down what the vendor claimed and what you expect, so the outcome can be checked.

## Common questions

### What does agent washing mean?

It means marketing an existing chatbot, AI assistant or RPA tool as an autonomous AI agent without adding real agent capabilities. Gartner used the term in its 2025 agentic AI forecast.

### How many agentic AI vendors are real?

Gartner estimates that only about 130 of the thousands of vendors claiming agentic AI products offer genuine agentic features.

### Is agent washing illegal?

The term itself has no legal definition, but false AI claims have been penalized. The SEC fined two advisers for AI washing in 2024, and the FTC has brought actions over deceptive AI claims.

### How can I tell if an AI product is a real agent?

Give it an unseen goal on your own data, break one of its tools mid-task and ask for a log of its decisions. A genuine agent plans, adapts and shows its steps.

## Sources and notes

- Gartner forecast, June 25, 2025, as reported by [RCR Wireless](https://www.rcrwireless.com/20250627/business/agentic-ai) and [Reuters via The Star](https://www.thestar.com.my/tech/tech-news/2025/06/25/over-40-of-agentic-ai-projects-will-be-scrapped-by-2027-gartner-says). Analyst estimate; Gartner does not publish its vendor list.
- [US SEC, press release 2024-36](https://www.sec.gov/newsroom/press-releases/2024-36), March 18, 2024. Settled charges against two investment advisers.
- FTC Operation AI Comply, September 2024, as summarized by [Orrick](https://www.orrick.com/en/Insights/2024/10/FTC-Targets-Unfair-or-Deceptive-AI-Practices-With-Five-New-Enforcement-Actions). Law firm summary of FTC actions.
- [Anthropic, Building effective agents](https://www.anthropic.com/research/building-effective-agents), December 19, 2024. Vendor engineering guidance.
- The five demo questions are **lowob**'s working method.

## Changelog

- Nov 15, 2026: First published.

## Related research

- [What Is an AI Agent, and Where Does It Fit in the Brain?](https://lowob.com/research/what-is-an-ai-agent/)
- [The RFP Nobody Can Answer Yet](https://lowob.com/research/the-rfp-nobody-can-answer-yet/)
- [Which AI Assistant, Which Seats](https://lowob.com/research/which-ai-assistant-which-seats/)
- [Seats, Usage or Outcomes](https://lowob.com/research/seats-usage-or-outcomes/)
- [The Financial Data Providers Your Agents Can Call Today](https://lowob.com/research/the-financial-data-providers-your-agents-can-call-today/)

## Next move

Before your next AI vendor demo, send the five questions in advance and ask for the demo to run on a sample of your own data. Note which questions the vendor declines to answer.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
