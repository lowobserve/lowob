# From chatbots to agents: a dated timeline

Source: https://lowob.com/research/from-chatbots-to-agents-timeline/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: How AI went from scripted chatbots to agents that use tools: ELIZA, ChatGPT, function calling, computer use, MCP and A2A, each sourced. Checked Dec 2026.

**An AI agent is software that uses a language model to decide its own next steps toward a goal, calling tools and acting on the results, rather than only replying to messages.** Where a chatbot answers, an agent makes a plan, acts through tools (APIs, a browser, files), checks what came back, and repeats until it's done or someone stops it. The move from one to the other happened between 2022 and 2025, as models learned to call functions and standards like MCP gave them tools.

**IN SHORT:** A chatbot talks to you, while an agent talks and then does the job. ChatGPT made chat mainstream in November 2022, function calling gave models a way to ask for actions in June 2023, and shared standards for tools arrived in 2024 and 2025. As of December 2026 the hard problems are reliability, permissions and cost per finished task.

## Key facts

| Fact | Detail |
| --- | --- |
| Created by | No single creator. Tool-use research ran from 2022 to 2023 (ReAct in October 2022 and Toolformer in February 2023, dated by arXiv submission month) ([arXiv 2210.03629](https://arxiv.org/abs/2210.03629), [arXiv 2302.04761](https://arxiv.org/abs/2302.04761)) |
| First productized | Function calling, June 13, 2023, in OpenAI's API ([OpenAI](https://openai.com/index/function-calling-and-other-api-updates/)) |
| Chat went mainstream | ChatGPT, November 30, 2022, fine-tuned from a GPT-3.5 series model ([OpenAI](https://openai.com/index/chatgpt/)) |
| Key standards | MCP, announced November 25, 2024, current revision 2026-07-28 ([Anthropic](https://www.anthropic.com/news/model-context-protocol)); A2A 1.0.0, March 12, 2026 ([A2A changelog](https://raw.githubusercontent.com/a2aproject/A2A/main/CHANGELOG.md)) |
| Standard bodies | MCP sits with the Agentic AI Foundation, a Linux Foundation fund ([MCP blog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-12-09-mcp-joins-agentic-ai-foundation.md)). Google contributed A2A to the Linux Foundation, and it joined the Agentic AI Foundation on August 17, 2026 ([AAIF](https://aaif.io/blog/a2a-joins-aaif)) |
| Also called | Agentic AI, autonomous agent. "AI worker" is marketing language |

![Decades of scripted chatbots, then four years of rapid change: ChatGPT in 2022, function calling in 2023, computer use and MCP in 2024, and shared agent protocols under the Linux Foundation by 2026.](https://lowob.com/assets/research/visuals/from-chatbots-to-agents-timeline-1.svg)

Chatbots answered; between 2022 and 2025 models learned to use tools and became agents

Text version of this visual

1. Jun 12, 2017 (origin): Transformer paper. Source: arXiv 1706.03762.
2. Oct 2022 (origin): ReAct: reason + act. Source: arXiv 2210.03629.
3. Nov 30, 2022 (release): ChatGPT. Source: openai.com.
4. Jun 13, 2023 (release): Function calling. Source: openai.com.
5. Nov 21, 2023 (release): Claude 2.1 tool use beta. Source: anthropic.com.
6. Sep 12, 2024 (release): o1 reasoning models. Source: openai-python changelog.
7. Oct 22, 2024 (release): Computer use beta. Source: anthropic-sdk changelog.
8. Nov 25, 2024 (standard): MCP released. Source: anthropic.com.
9. Dec 9, 2025 (shift): MCP to Agentic AI Foundation. Source: MCP blog.
10. Mar 12, 2026 (standard): A2A 1.0.0. Source: A2A changelog.
11. Apr 8, 2026 (adoption): Managed agents in the API. Source: anthropic-sdk changelog.
12. Now, Dec 2026: Where it stands: agents ranked as agents; MCP + A2A shared protocols

## How it came about

AI went from scripted chatbots like ELIZA (1966) to conversational models like ChatGPT (November 30, 2022) to agents that call tools. What made that last shift practical was function calling in June 2023, computer use in October 2024 and the Model Context Protocol in November 2024.

Sources were checked on December 20, 2026, except the ELIZA record and A2A's move to the Agentic AI Foundation, which were checked on December 23. For the two research papers, the month comes from the arXiv number.

| Date | Milestone | Source | Evidence |
| --- | --- | --- | --- |
| January 1966 | Joseph Weizenbaum publishes ELIZA, a pattern-matching program that imitated a therapist. | [Communications of the ACM, 1966](https://interlisp.org/history/bibliography/kvdn9pe5/) | Catalog record read |
| June 12, 2017 | "Attention Is All You Need" introduces the transformer. See [how the transformer changed everything](https://lowob.com/research/how-the-transformer-changed-everything/). | [arXiv 1706.03762](https://arxiv.org/abs/1706.03762) | Read |
| June 11, 2020 | OpenAI opens its GPT-3 API with a "text in, text out" interface. | [OpenAI](https://openai.com/index/openai-api/) | Read |
| October 2022 | The ReAct paper has models interleave reasoning and actions (tool calls). | [arXiv 2210.03629](https://arxiv.org/abs/2210.03629) | ID only |
| November 30, 2022 | ChatGPT launches, fine-tuned from a GPT-3.5 series model. | [OpenAI](https://openai.com/index/chatgpt/) | Read |
| February 2023 | Toolformer: a model teaches itself to call APIs. | [arXiv 2302.04761](https://arxiv.org/abs/2302.04761) | ID only |
| June 13, 2023 | OpenAI adds function calling to its API. | [OpenAI](https://openai.com/index/function-calling-and-other-api-updates/) | Read |
| November 6, 2023 | OpenAI announces the Assistants API at DevDay. It was [shut down on August 26, 2026](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/). | [OpenAI](https://openai.com/index/new-models-and-developer-products-announced-at-devday/) | Read |
| November 21, 2023 | Claude 2.1 adds tool use in beta. | [Anthropic](https://www.anthropic.com/news/claude-2-1) | Read |
| September 12, 2024 | OpenAI's o1 models arrive: reasoning before answering, the base for longer agent runs. | [openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md) | Read |
| October 22, 2024 | Anthropic releases computer use in beta: a model operates a desktop through screenshots and clicks. | [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) | Read |
| November 25, 2024 | Anthropic releases MCP. | [Anthropic](https://www.anthropic.com/news/model-context-protocol) | Read |
| March 26, 2025 | OpenAI adds MCP support to its Agents SDK (release v0.0.7). | openai-agents-python releases | Read |
| April 9, 2025 | Google introduces the Agent2Agent (A2A) protocol, later contributed to the Linux Foundation. | [A2A README](https://raw.githubusercontent.com/a2aproject/A2A/main/README.md), [Google for Developers](https://developers.googleblog.com/en/a2a-a-new-era-of-agent-interoperability/) | Day taken from Google's launch post |
| December 9, 2025 | Anthropic donates MCP to the new Agentic AI Foundation under the Linux Foundation, alongside Block's goose and OpenAI's AGENTS.md. | [MCP blog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-12-09-mcp-joins-agentic-ai-foundation.md) | Read |
| March 12, 2026 | A2A protocol 1.0.0 is released. | [A2A changelog](https://raw.githubusercontent.com/a2aproject/A2A/main/CHANGELOG.md) | Read |
| April 8, 2026 | Anthropic's API adds Claude Managed Agents. | [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) | Read |
| August 17, 2026 | A2A joins the Agentic AI Foundation, which already hosts MCP. | [Agentic AI Foundation](https://aaif.io/blog/a2a-joins-aaif) | Read |

For the MCP rows in detail, see [how MCP came about](https://lowob.com/research/how-mcp-came-about/).

![How AI agent connects to the terms around it. The term AI agent sits in the middle, linked to chatbot, agent loop, tool call, function calling, MCP, A2A, computer use, reasoning model.](https://lowob.com/assets/research/visuals/from-chatbots-to-agents-timeline-2.svg)

How AI agent connects to the terms around it

Text version of this visual

- The term: AI agent
- Related: chatbot
- Related: agent loop
- Related: tool call
- Related: function calling
- Related: MCP
- Related: A2A
- Related: computer use
- Related: reasoning model
- Related: workflow

## Why did chatbots turn into agents?

Five things lined up between 2022 and 2025.

1. **Language got good enough.** Transformers trained at scale made open-ended conversation work, which scripted bots never could.
2. **Models learned a format for actions.** ReAct and Toolformer showed models could emit tool calls. Function calling in June 2023 turned that into a product feature with structured JSON.
3. **Reasoning models stretched the loop.** Models that think before answering (o1, September 2024) could stay on track through a multi-step plan for longer.
4. **Tools became standard.** Each app used to wire up its own tools, and MCP (2024) and A2A (2025) gave them a common way to plug in tools and other agents. OpenAI added MCP support in March 2025, months before the protocol moved to the Linux Foundation, and neither protocol now belongs to a single vendor.
5. **Money followed the work.** Some vendors moved from selling chat seats toward selling completed tasks, which rewards agents. See [how AI pricing evolved](https://lowob.com/research/how-ai-pricing-evolved/).

## Where do agents stand in December 2026?

Both Anthropic and OpenAI now ship agent features in their developer tools, such as managed agent runtimes (Anthropic, April 2026), agent session settings (OpenAI's SDK, September 2026), and computer and browser tools. Public leaderboards score agents too. Arena's top-level leaderboard is an "Agent Arena Index", and it posted an Agent Arena paper and data release on December 18, 2026 ([Arena](https://arena.ai/leaderboard)).

MCP and A2A 1.0 are the two shared protocols. Vendors still define "agent" differently, so this page sticks to one definition, which is a model that picks its own steps, calls tools and reads the results.

## What's the difference in practice?

Say you need to reschedule a meeting. A chatbot can tell you how to do it, but an agent opens your calendar, finds a free slot, drafts the invite and waits for you to press send.

## What gets mixed up?

- **Agent vs chatbot.** Covered in [AI agent vs chatbot](https://lowob.com/research/ai-agent-vs-chatbot/).
- **Agent vs workflow automation.** A workflow follows fixed steps that someone wrote, while an agent picks its own. See [workflow automation vs AI agents](https://lowob.com/research/workflow-automation-vs-ai-agents/).
- **Agentic AI vs generative AI.** See [agentic AI vs generative AI](https://lowob.com/research/agentic-ai-vs-generative-ai/).

## What lowob would do

1. **Run the four-question test on anything sold as an agent.** Does it choose its own next step? Does it call at least one tool that changes something? Does it read the result and decide again? Can it stop itself when done? If the answer is yes all four times, it's an agent. With fewer, it's an assistant or a workflow, and that can be fine.
2. **Ask where a person approves.** If every single step waits for your click, it's closer to a chatbot with buttons, so ask vendors which steps their "agent" takes alone.
3. **Start with one boring, checkable task.** See [the first AI agent should be boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/).
4. **Buy tools that expose MCP or documented APIs.** Agents can't use what they can't call.

## Common questions

### What was the first chatbot?

ELIZA is usually cited. Joseph Weizenbaum described it in Communications of the ACM in January 1966, volume 9, issue 1 ([catalog record](https://interlisp.org/history/bibliography/kvdn9pe5/)).

### When did AI agents start?

As products, they started with function calling in June 2023. As research, they go back to papers like ReAct (arXiv, October 2022).

### Is ChatGPT an agent?

It began as a chatbot in November 2022. It has features that browse and act now, so the label depends on which mode you're using.

### When did models get function calling?

OpenAI added it to its API on June 13, 2023. Anthropic added tool use in beta with Claude 2.1 on November 21, 2023.

### What is computer use?

It's a model operating a computer through screenshots, mouse and keyboard. Anthropic released it in beta on October 22, 2024. See [what a computer use agent is](https://lowob.com/research/what-is-a-computer-use-agent/).

### What are MCP and A2A?

MCP connects an agent to tools and data. A2A lets agents talk to other agents. See [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/).

### Who governs MCP now?

Since December 9, 2025, the Agentic AI Foundation, a directed fund under the Linux Foundation. MCP's maintainers still set technical direction.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Take one tool you've been sold as an agent, run the four questions above on it, and bring the answers to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-from-chatbots-to-agents-timeline) Starts with a free one-hour consultation.

## Sources

- [Attention Is All You Need, arXiv 1706.03762](https://arxiv.org/abs/1706.03762); [ReAct, arXiv 2210.03629](https://arxiv.org/abs/2210.03629); [Toolformer, arXiv 2302.04761](https://arxiv.org/abs/2302.04761)
- OpenAI: [GPT-3 API](https://openai.com/index/openai-api/), [ChatGPT](https://openai.com/index/chatgpt/), [function calling](https://openai.com/index/function-calling-and-other-api-updates/), [DevDay](https://openai.com/index/new-models-and-developer-products-announced-at-devday/), [openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md)
- Anthropic: [Claude 2.1](https://www.anthropic.com/news/claude-2-1), [MCP announcement](https://www.anthropic.com/news/model-context-protocol), [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md)
- [MCP joins the Agentic AI Foundation](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-12-09-mcp-joins-agentic-ai-foundation.md)
- [A2A README](https://raw.githubusercontent.com/a2aproject/A2A/main/README.md) and [A2A changelog](https://raw.githubusercontent.com/a2aproject/A2A/main/CHANGELOG.md)
- [Arena leaderboard](https://arena.ai/leaderboard)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). From chatbots to agents: a dated timeline. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/from-chatbots-to-agents-timeline/](https://lowob.com/research/from-chatbots-to-agents-timeline/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added that OpenAI's Assistants API was shut down on August 26, 2026, and gave the exact day A2A launched.
- December 23, 2026: Added A2A's move to the Agentic AI Foundation on August 17, 2026, confirmed the 1966 date for ELIZA, and corrected why rivals adopted MCP.
- December 20, 2026: First published.
