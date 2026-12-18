# Module 8: Chatbot, assistant, agent: what's the difference

Source: https://lowob.com/research/learn/ai/chatbot-assistant-agent/
Publisher: lowob (https://lowob.com)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-14

> Summary: A chatbot replies, an assistant remembers and connects, an agent acts on its own. Five questions that place any AI product on the ladder before you buy.

The same three words sit on nearly every AI product page, and vendors do not use them the same way. You don't need the theory. You need to know which rung of a short ladder a product is really on, because that tells you how much it can do without you and how much you have to check.

**IN SHORT:** A chatbot answers messages. An assistant is a chatbot with memory and connections to your apps, and it still waits to be asked. An agent is given a goal and takes several steps on its own, choosing tools and acting in other systems. Buy the lowest rung that does the job, and never run an agent without an approval step before anything that can't be undone.

## What is the difference between a chatbot, an assistant and an agent?

It is a ladder. Each rung keeps everything below it and adds one thing. The question that separates them is always the same: **who decides the next step?**

| Rung | What it adds | Who decides the next step | Example request |
|---|---|---|---|
| **Chatbot** | A conversation: it replies to what you type or paste | You, every time | "Rewrite this email to sound friendlier." |
| **Assistant** | Memory, files and connectors to apps such as email or calendar | You; the assistant fetches and drafts | "Using my notes from yesterday's call, draft the follow-up in my usual style." |
| **Agent** | Tools and multi-step action toward a goal, often in other systems | The model, within limits someone set | "Follow up with everyone from Thursday's webinar and log it in the CRM." |

![Ladder diagram with three rungs, bottom to top. Rung 1 "Chatbot: replies to messages" with a speech-bubble icon. Rung 2 "Assistant: + memory, files, connectors" with a bookmark and plug icon. Rung 3 "Agent: + tools and multi-step actions toward a goal" with a checklist-and-arrow icon. A vertical arrow beside the ladder reads "more independence, more to check." A thin strip on the right maps the five autonomy levels from Feng, McDonald and Zhang (operator, collaborator, consultant, approver, observer) against the rungs, with operator beside the chatbot rung and approver and observer beside the agent rung.](https://lowob.com/assets/research/learn-ai/chatbot-assistant-agent-1.svg)

**The chatbot** is the plain conversation you have used through Modules 1 to 7. It works from training plus whatever you paste in, and it acts nowhere else.

**The assistant** is a chatbot set up to help you over time. Memory lets it carry facts and preferences between chats (ChatGPT has had it since February 2024; you can turn it off in settings). Connectors let it read your real email, calendar or files instead of guessing; [Module 9](https://lowob.com/research/learn/ai/connectors-and-mcp/) covers those. It still waits to be asked, and you still take the final action. Most products sold as a "copilot" live here: they suggest while you drive.

**The agent** is handed a goal instead of a message. It searches, reads what it finds, decides what to do next and repeats until the job is done or it gets stuck. OpenAI's definition is the shortest: "Agents are systems that independently accomplish tasks on your behalf." The good ones stop and ask before anything consequential. ChatGPT agent, launched July 17, 2025, "requests permission before taking actions of consequence."

How much an agent does alone is a setting, not a fixed property. Researchers Feng, McDonald and Zhang name five levels by the role you are left with: operator, collaborator, consultant, approver, observer. For anything touching customers or money, stay at approver or below: the agent does the work, you sign off. That sign-off is what [human-in-the-loop AI](https://lowob.com/research/what-is-human-in-the-loop-ai/) means.

## Where does workflow automation fit?

Beside the ladder, not on it. A workflow is a fixed recipe: "when a form arrives, summarize it, then post the summary to the team channel." An agent chooses its own path.

The rule: **if you can write the steps down and they never change, you want a workflow, not an agent.** Workflows are cheaper, more predictable and easier to fix. Agents cost more to run and their mistakes compound, a point Anthropic's own engineering guidance makes when it recommends "finding the simplest solution possible." Plenty of jobs marketed as agent work are a three-step workflow with one AI step inside. See [Workflow automation vs AI agents](https://lowob.com/research/workflow-automation-vs-ai-agents/).

## What does "agentic" usually mean in marketing?

Strictly, AI that plans and acts across several steps with some independence. On a pricing page it often means much less: a familiar feature with a new label.

Gartner calls it "agent washing": rebranding assistants, chatbots and older automation tools as agents. In June 2025 it estimated that "only about 130 of the thousands of agentic AI vendors are real," and predicted that over 40 percent of agentic AI projects will be canceled by the end of 2027. More in [What is agent washing?](https://lowob.com/research/what-is-agent-washing/)

## How do you read a vendor's agent claim?

Five questions place any product on the ladder. Ask them on the sales call, and ask to be shown the answer, not told it.

1. **What does it do without a person approving it?** If the answer is "nothing," it is an assistant. That may be exactly what you need, at an assistant's price.
2. **Does it choose its next step, or follow a fixed recipe?** A fixed recipe is a workflow.
3. **What can it touch, and can it change things or only read them?** Read access is low risk; sending, paying and deleting are not.
4. **Where does it stop and ask?** There should be an approval point before anything that cannot be undone.
5. **Can you see what it did?** A step-by-step log, so a wrong turn can be found and fixed.

A vendor who cannot answer question 4 has not run the product with real customers for long.

## Worked example: the same job on each rung

*Illustrative.* You ran a webinar on Thursday. Twelve people attended. The job: send each a personal follow-up and record it in your CRM, the contact database.

| | Chatbot | Assistant | Agent |
|---|---|---|---|
| **Your request** | Paste the attendee list and notes; ask for a follow-up email | "Draft a follow-up for each attendee in my usual style" | "Follow up with every attendee, personalize each email, log it in the CRM" |
| **What the AI does** | Writes one template | Reads the list via the email connector; remembers your voice; writes twelve drafts | Pulls the list, looks up each company, drafts twelve emails, asks for approval, sends the approved ones, updates the CRM, reports bounces |
| **What you do** | Personalize and send twelve emails, log each by hand | Review twelve drafts and send them, log by hand | Approve or edit the batch, then check the CRM and the log |
| **Main risk** | Generic emails | A wrong detail in a draft | A wrong detail sent and logged, at scale |

The agent saves the most time and carries the most risk. A mistaken company fact, a duplicated send or a record logged to the wrong contact repeats across all twelve. The approval step before sending is what makes the agent version safe to run.

> **Good vs bad**
>
> **Bad:** You buy an "autonomous AI sales agent" from a demo, connect it to email and the CRM with full access, and let it send to the whole contact list on day one.
>
> **Good:** You run the job at assistant level for two weeks, write down the steps that never change, then move it to an agent with send approvals on, one small list at a time.

## Hand over, check, keep

- **Hand over:** research, drafting and data entry across several steps, once you have run the same job by hand enough times to know what right looks like.
- **Check yourself:** the batch before it sends, the log after it runs, and the vendor's answers to the five questions before you pay.
- **Keep by hand:** the approval on anything that sends, pays, deletes or speaks to a customer in your name.

**Practice: add to your list.** List three AI tools you use or are considering. Answer the five questions for each and place it on the ladder: chatbot, assistant, agent or workflow. Then look at your Hand over list and mark one weekly job that could move up one rung, with the approval step it would need. Ten minutes.

## Common questions

### What is the difference between a chatbot and an AI agent?
A chatbot answers messages: it replies, and the person decides what happens next. An agent is given a goal and works toward it in several steps, using tools such as search, a browser or connected apps, and choosing its own next step. OpenAI's agent guide says simple chatbots are not agents.

### Is ChatGPT a chatbot or an agent?
It depends on the mode. An ordinary chat is a chatbot, or an assistant once memory and connectors are on. ChatGPT agent, launched by OpenAI on July 17, 2025, works on its own virtual computer, takes multi-step actions and asks permission before actions of consequence.

### What does agentic AI mean?
Strictly, AI that plans and takes multiple steps toward a goal with some independence. In marketing the word is used loosely, often for a fixed workflow with one AI step in it. Ask what the product does without a human approving each step, and what it can change.

### What is agent washing?
It is Gartner's term for rebranding existing products, such as AI assistants, robotic process automation and chatbots, as agents. In June 2025 Gartner estimated that only about 130 of the thousands of agentic AI vendors are real.

### Does a small business need an AI agent?
Usually not first. Most everyday jobs are covered by an assistant with memory and one or two connectors. Anthropic advises finding the simplest solution possible and only adding complexity when needed. Move a job to an agent once it repeats, is well defined and has a clear approval step.

### Is it safe to let an AI agent act on my behalf?
It can be, with limits. Keep a human approval step for anything that sends, pays, deletes or cannot be undone. OpenAI's agent guide says sensitive, irreversible or high-stakes actions should trigger human oversight until the agent has proven reliable.

## Sources
- [Building effective agents (Anthropic, December 19, 2024)](https://www.anthropic.com/engineering/building-effective-agents), accessed December 14, 2026
- [A practical guide to building agents (OpenAI)](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf), accessed December 14, 2026
- [Levels of Autonomy for AI Agents (Feng, McDonald and Zhang, arXiv 2506.12469, June 2025)](https://arxiv.org/abs/2506.12469), accessed December 14, 2026
- [Gartner predicts over 40% of agentic AI projects will be canceled by end of 2027 (Gartner, June 25, 2025)](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027), accessed December 14, 2026
- [Introducing ChatGPT agent (OpenAI, July 17, 2025)](https://openai.com/index/introducing-chatgpt-agent/), accessed December 14, 2026
- [Memory and new controls for ChatGPT (OpenAI, February 13, 2024, updated April 10, 2025)](https://openai.com/index/memory-and-new-controls-for-chatgpt/), accessed December 14, 2026

## Next move
Course home: [AI Without the Pitch](https://lowob.com/research/learn/ai/) · Previous: [Module 7: Your first week with AI: five jobs to hand over](https://lowob.com/research/learn/ai/your-first-week-with-ai/) · Next: [Module 9: What is a connector, and what is an MCP connection?](https://lowob.com/research/learn/ai/connectors-and-mcp/)

Going deeper: [AI agent vs chatbot](https://lowob.com/research/ai-agent-vs-chatbot/) · [What is agent washing?](https://lowob.com/research/what-is-agent-washing/) · [Workflow automation vs AI agents](https://lowob.com/research/workflow-automation-vs-ai-agents/)

Vetting an AI agent or vendor before you sign? **lowob** SYNAPSE audit, starting from $1,000, set by scope on a free one-hour consultation. [Book **lowob** SYNAPSE →](https://lowob.com/synapse/)

Want your own AI setup built around how you work? **lowob** CORTEX, starting from $500, set by scope on a free one-hour consultation. [Book **lowob** CORTEX →](https://lowob.com/cortex/)
