# AWS and Anthropic Let Enterprises Run Claude in Their Own Data Centers

Source: https://lowob.com/news/aws-anthropic-claude-on-premises/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-04
Updated: 2026-12-23

> Summary: Since December 2, 2026 companies can run Claude models in their own data centers through AWS AI Factories. AWS published no price or minimum size.

**IN SHORT:** Since December 2, 2026, companies can run Claude models on premises through AWS AI Factories, though AWS hasn't published a price. For banks, governments and anyone under strict data laws, that removes a reason to say no, so other AI vendors should expect to be asked the same question.

![Steps: Write down where your product's data and model calls run today.; Decide whether you could support a customer-hosted deployment, and at what size.; Prepare a short answer on data residency for procurement.](https://lowob.com/assets/news/visuals/aws-anthropic-claude-on-premises-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happened

On December 2 at re:Invent, AWS said companies can now run Claude models (Opus, Sonnet, Haiku and Fable) on premises through AWS AI Factories. That's AWS hardware, managed by AWS, sitting in your building: you supply the space and power, AWS runs the rest. AWS says its Nitro v7 isolation hardware keeps its own operators out, and that model providers such as Anthropic don't get access to customer content either. AWS also launched Claude Managed Agents for Amazon Bedrock in preview, a service for running Claude-based agents with their tools and code in your own AWS account. No pricing, regions or minimum size were published.

## Why it matters

For regulated buyers, "Our data can't leave the building" used to be where the conversation ended. If you sell AI into those markets, there's a good chance they'll ask next whether your product can run the same way, and it's worth having an answer ready.

The two announcements cover different things, and a buyer could easily read them as one. With AI Factories, the model's work on your prompt happens inside your own data center. With Claude Managed Agents, AWS says Bedrock runs the agent and stores its memory and session history, while the tools and code run in your AWS account. AWS's post doesn't say the agent service runs inside an AI Factory, so if you need everything on site, get that answered in writing before you design around it.

Three questions sort out most of these deals. Where does the model run? Where are prompts, memory and logs kept afterward? Who can get into the machines? A vendor can pass the first and miss the second, which is why [data residency for AI](https://lowob.com/research/what-is-data-residency-for-ai/) treats storage and processing as two settings. If your own product only calls a hosted API, say so plainly and offer what you can support, because a vague answer will cost you more time in security review than a clear no.

## What lowob would do

1. Write down where your product's data and model calls run today.
2. Decide whether you could support a customer-hosted deployment, and at what size.
3. Prepare a short answer on data residency for procurement.

## If you already know this

The managed agents service is in preview, and AWS hasn't said where AI Factories can be deployed. AWS quotes two early customers, Akbank and Forlex. It says Akbank is looking to bring Claude on premises, and Forlex calls AI Factories a next step.

## Read next

- [What Is Data Residency for AI Tools?](https://lowob.com/research/what-is-data-residency-for-ai/)

## Go deeper

- [Anthropic review](https://lowob.com/synapse/tools/anthropic/) on **lowob** SYNAPSE
- [AWS Lets AI Agents Buy From Its Marketplace and Pay on the AWS Bill](https://lowob.com/news/aws-marketplace-agents-x402/)
- [New Federal Law Makes AI Data Centers and Crypto Miners Pay the Grid Costs of Serving Them](https://lowob.com/news/data-centers-crypto-miners-grid-cost-law/)

## Sources

- [Amazon, Dec 2](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents)
- [TechCrunch, Dec 2](https://techcrunch.com/2026/12/02/aws-is-making-anthropic-claude-available-on-premises-for-the-first-time/)

*Checked December 4, 2026. Written by **lowob** NEWSDESK.*
