# From chatbots to agents: a dated timeline

Source: https://lowob.com/research/from-chatbots-to-agents-timeline/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: How AI went from scripted chatbots to agents that use tools: ELIZA, ChatGPT, function calling, computer use, MCP and A2A, each sourced. Checked Dec 2026.

<section id="answer">

**An AI agent is software that uses a language model to decide its own next steps toward a goal, calling tools and acting on the results, rather than only replying to messages.** A chatbot answers; an agent plans, acts through tools (APIs, a browser, files), checks what came back, and repeats until done or stopped. The move from one to the other happened between 2022 and 2025, as models learned to call functions and standards like MCP gave them tools.

</section>

**IN SHORT:** A chatbot talks; an agent talks, then does the job. ChatGPT made chat mainstream in November 2022, function calling gave models a way to ask for actions in June 2023, and shared standards for tools arrived in 2024 and 2025. By December 2026 the hard problems are reliability, permissions and cost per finished task, not conversation.

## Key facts

| Fact | Detail |
|---|---|
| Created by | No single creator. Tool-use research ran from 2022 to 2023 (ReAct in October 2022 and Toolformer in February 2023, months taken from arXiv IDs; abstracts not re-read) ([arXiv 2210.03629](https://arxiv.org/abs/2210.03629), [arXiv 2302.04761](https://arxiv.org/abs/2302.04761)) |
| First productized | Function calling, June 13, 2023, in OpenAI's API ([OpenAI](https://openai.com/index/function-calling-and-other-api-updates/)) |
| Chat went mainstream | ChatGPT, November 30, 2022, fine-tuned from a GPT-3.5 series model ([OpenAI](https://openai.com/index/chatgpt/)) |
| Key standards | MCP, announced November 25, 2024, current revision 2026-07-28 ([Anthropic](https://www.anthropic.com/news/model-context-protocol)); A2A 1.0.0, March 12, 2026 ([A2A changelog](https://raw.githubusercontent.com/a2aproject/A2A/main/CHANGELOG.md)) |
| Standard bodies | MCP sits with the Agentic AI Foundation, a Linux Foundation fund ([MCP blog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-12-09-mcp-joins-agentic-ai-foundation.md)). A2A is an open source project under the Linux Foundation, contributed by Google ([A2A README](https://raw.githubusercontent.com/a2aproject/A2A/main/README.md)) |
| Also called | Agentic AI, autonomous agent. "AI worker" is marketing language |

Visual: Chatbots answered; between 2022 and 2025 models learned to use tools and became agents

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

AI went from scripted chatbots like ELIZA (1966) to conversational models like ChatGPT (November 30, 2022) to agents that call tools. Function calling in June 2023, computer use in October 2024 and the Model Context Protocol in November 2024 made that shift practical.

"Read" means **lowob** read the primary record on December 20, 2026. "ID only" means the month comes from the arXiv ID and the abstract was not re-read.

| Date | Milestone | Source | Evidence |
|---|---|---|---|
| January 1966 | Joseph Weizenbaum publishes ELIZA, a pattern-matching program that imitated a therapist. | Communications of the ACM, 1966 | Not confirmed as of December 20, 2026 |
| June 12, 2017 | "Attention Is All You Need" introduces the transformer. See [how the transformer changed everything](https://lowob.com/research/how-the-transformer-changed-everything/). | [arXiv 1706.03762](https://arxiv.org/abs/1706.03762) | Read |
| June 11, 2020 | OpenAI opens its GPT-3 API with a "text in, text out" interface. | [OpenAI](https://openai.com/index/openai-api/) | Read |
| October 2022 | The ReAct paper has models interleave reasoning and actions (tool calls). | [arXiv 2210.03629](https://arxiv.org/abs/2210.03629) | ID only |
| November 30, 2022 | ChatGPT launches, fine-tuned from a GPT-3.5 series model. | [OpenAI](https://openai.com/index/chatgpt/) | Read |
| February 2023 | Toolformer: a model teaches itself to call APIs. | [arXiv 2302.04761](https://arxiv.org/abs/2302.04761) | ID only |
| June 13, 2023 | OpenAI adds function calling to its API. | [OpenAI](https://openai.com/index/function-calling-and-other-api-updates/) | Read |
| November 6, 2023 | OpenAI announces the Assistants API at DevDay. | [OpenAI](https://openai.com/index/new-models-and-developer-products-announced-at-devday/) | Read |
| November 21, 2023 | Claude 2.1 adds tool use in beta. | [Anthropic](https://www.anthropic.com/news/claude-2-1) | Read |
| September 12, 2024 | OpenAI's o1 models arrive: reasoning before answering, the base for longer agent runs. | [openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md) | Read |
| October 22, 2024 | Anthropic releases computer use in beta: a model operates a desktop through screenshots and clicks. | [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) | Read |
| November 25, 2024 | Anthropic releases MCP. | [Anthropic](https://www.anthropic.com/news/model-context-protocol) | Read |
| March 2025 | OpenAI adopts MCP in its Agents SDK. | Secondary reports only | Not confirmed from OpenAI's own page as of December 20, 2026 |
| April 2025 | Google introduces the Agent2Agent (A2A) protocol, later contributed to the Linux Foundation. | [A2A README](https://raw.githubusercontent.com/a2aproject/A2A/main/README.md) | Governance read. Launch date not confirmed |
| December 9, 2025 | Anthropic donates MCP to the new Agentic AI Foundation under the Linux Foundation, alongside Block's goose and OpenAI's AGENTS.md. | [MCP blog](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-12-09-mcp-joins-agentic-ai-foundation.md) | Read |
| March 12, 2026 | A2A protocol 1.0.0 is released. | [A2A changelog](https://raw.githubusercontent.com/a2aproject/A2A/main/CHANGELOG.md) | Read |
| April 8, 2026 | Anthropic's API adds Claude Managed Agents. | [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md) | Read |

For the MCP rows in detail, see [how MCP came about](https://lowob.com/research/how-mcp-came-about/).

## Why did chatbots turn into agents?

Five things lined up between 2022 and 2025.

1. **Language got good enough.** Transformers trained at scale made open-ended conversation work, which scripted bots never could.
2. **Models learned a format for actions.** ReAct and Toolformer showed models could emit tool calls. Function calling in June 2023 turned that into a product feature with structured JSON.
3. **Reasoning models stretched the loop.** Models that think before answering (o1, September 2024) could keep a multi-step plan on track longer.
4. **Tools became standard.** Each app used to wire its own tools. MCP (2024) and A2A (2025) gave a common way to plug in tools and other agents, and moving both to the Linux Foundation made rivals willing to adopt them.
5. **Money followed the work.** Vendors moved from selling chat seats toward selling completed tasks, which rewards agents. See [how AI pricing evolved](https://lowob.com/research/how-ai-pricing-evolved/).

## Where do agents stand in December 2026?

Every major model API now ships agent features: managed agent runtimes (Anthropic, April 2026), agent session settings (OpenAI's SDK, September 2026), and computer and browser tools. Agents are also ranked as agents. Arena's top-level leaderboard is now an "Agent Arena Index", and it posted an Agent Arena paper and data release on December 18, 2026 ([Arena](https://arena.ai/leaderboard)).

MCP and A2A 1.0 are the two shared protocols. Definitions still differ by vendor, so this page uses one: a model that picks its own steps, calls tools and reads the results.

## What's the difference in practice?

A chatbot can tell you how to reschedule a meeting. An agent opens your calendar, finds a free slot, drafts the invite and waits for you to press send.

## What gets mixed up?

- **Agent vs chatbot.** Covered in [AI agent vs chatbot](https://lowob.com/research/ai-agent-vs-chatbot/).
- **Agent vs workflow automation.** A workflow follows fixed steps someone wrote. An agent picks its steps. See [workflow automation vs AI agents](https://lowob.com/research/workflow-automation-vs-ai-agents/).
- **Agentic AI vs generative AI.** See [agentic AI vs generative AI](https://lowob.com/research/agentic-ai-vs-generative-ai/).

## What we'd do

1. **Run the four-question test on anything sold as an agent.** Does it choose its own next step? Does it call at least one tool that changes something? Does it read the result and decide again? Can it stop itself when done? Four yeses make an agent. Fewer is an assistant or a workflow, and that can be fine.
2. **Ask where a person approves.** If nothing acts without a click, it's a chatbot with buttons. Ask vendors which steps their "agent" takes alone.
3. **Start with one boring, checkable task.** See [the first AI agent should be boring](https://lowob.com/research/the-first-ai-agent-should-be-boring/).
4. **Buy tools that expose MCP or documented APIs.** Agents can't use what they can't call.

## Common questions

### What was the first chatbot?

ELIZA (1966) is usually cited. **lowob** has not confirmed the date against a primary source as of December 20, 2026.

### When did AI agents start?

As products, with function calling in June 2023. As research, with papers like ReAct (arXiv, October 2022).

### Is ChatGPT an agent?

It began as a chatbot in November 2022. It now includes features that browse and act, so the label depends on the mode you use.

### When did models get function calling?

OpenAI added it to its API on June 13, 2023. Anthropic added tool use in beta with Claude 2.1 on November 21, 2023.

### What is computer use?

A model operating a computer through screenshots, mouse and keyboard. Anthropic released it in beta on October 22, 2024. See [what a computer use agent is](https://lowob.com/research/what-is-a-computer-use-agent/).

### What are MCP and A2A?

MCP connects an agent to tools and data. A2A lets agents talk to other agents. See [MCP vs A2A](https://lowob.com/research/mcp-vs-a2a/).

### Who governs MCP now?

Since December 9, 2025, the Agentic AI Foundation, a directed fund under the Linux Foundation. MCP's maintainers still set technical direction.

## Sources

- [Attention Is All You Need, arXiv 1706.03762](https://arxiv.org/abs/1706.03762); [ReAct, arXiv 2210.03629](https://arxiv.org/abs/2210.03629); [Toolformer, arXiv 2302.04761](https://arxiv.org/abs/2302.04761)
- OpenAI: [GPT-3 API](https://openai.com/index/openai-api/), [ChatGPT](https://openai.com/index/chatgpt/), [function calling](https://openai.com/index/function-calling-and-other-api-updates/), [DevDay](https://openai.com/index/new-models-and-developer-products-announced-at-devday/), [openai-python changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md)
- Anthropic: [Claude 2.1](https://www.anthropic.com/news/claude-2-1), [MCP announcement](https://www.anthropic.com/news/model-context-protocol), [anthropic-sdk-python changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md)
- [MCP joins the Agentic AI Foundation](https://raw.githubusercontent.com/modelcontextprotocol/modelcontextprotocol/main/blog/content/posts/2025-12-09-mcp-joins-agentic-ai-foundation.md)
- [A2A README](https://raw.githubusercontent.com/a2aproject/A2A/main/README.md) and [A2A changelog](https://raw.githubusercontent.com/a2aproject/A2A/main/CHANGELOG.md)
- [Arena leaderboard](https://arena.ai/leaderboard)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [AI Agent vs Chatbot: The Difference That Matters to a Buyer](https://lowob.com/research/ai-agent-vs-chatbot/)
- [What Is an AI Agent, and Where Does It Fit in the Brain?](https://lowob.com/research/what-is-an-ai-agent/)
- [What Is an Agent Loop?](https://lowob.com/research/what-is-an-agent-loop/)
- [What Is Agentic AI?](https://lowob.com/research/what-is-agentic-ai/)
- [MCP vs A2A: How the Two Agent Protocols Fit Together](https://lowob.com/research/mcp-vs-a2a/)
- [What Is the Agent2Agent (A2A) Protocol?](https://lowob.com/research/what-is-the-agent2agent-protocol/)
- [What Is a Computer-Use Agent?](https://lowob.com/research/what-is-a-computer-use-agent/)
- [What Is a Reasoning Model?](https://lowob.com/research/what-is-a-reasoning-model/)
