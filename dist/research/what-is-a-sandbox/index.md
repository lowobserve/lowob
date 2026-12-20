# What Is a Sandbox (in AI and Software)?

Source: https://lowob.com/research/what-is-a-sandbox/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: A sandbox is an isolated place to run code or test safely. What it means for AI agents, how it differs from an API test sandbox, and its history.

<section id="answer">

**A sandbox is an isolated environment in which software can run or be tested with strictly limited access to the rest of a system, so that mistakes or attacks do not spread.** For AI agents, a sandbox is where code the model writes can run without touching your files, network or accounts. The word has other meanings: an API sandbox is a fake copy of a service for testing, and a regulatory sandbox is a supervised program for testing financial products. This page defines the software sense.

</section>

**IN SHORT:** A sandbox is a fenced-off place to run something, so if it goes wrong the damage stays inside the fence. Agents that write and run code need one. A sandbox limits what code can reach, but it doesn't approve what leaves it.

## Key facts

| Field | Value |
|---|---|
| Term | Sandbox |
| Also called | Isolated environment, container, microVM, jail (older) |
| Created by | No creator. The origin of the word in computing is not confirmed |
| First released | Firecracker's repository starts October 23, 2017 and v0.1.0 follows March 5, 2018 ([Firecracker on GitHub](https://github.com/firecracker-microvm/firecracker)). gVisor's repository starts April 27, 2018 ([gVisor on GitHub](https://github.com/google/gvisor)) |
| Current version | Not versioned. The Claude Agent SDK for Python (v0.2.200, December 20, 2026) has a `sandbox` option in `ClaudeAgentOptions` (read December 20, 2026; no link in **lowob**'s fact base) |
| Standard body | None |
| Three senses | Software isolation (this page); API test sandbox; regulatory sandbox |
| Related terms | Container, virtual machine, microVM, least privilege, approval gate, code execution, agent |
| Checked | December 20, 2026 |

## What is a sandbox?

Think of it as a place where code runs with a short list of things it's allowed to touch. Everything else is off limits. If the code has a bug, or someone has slipped a malicious instruction into it, the damage stays inside.

A plain example: an AI assistant writes a short program to analyze a spreadsheet you upload. It runs the program in a sandbox, a temporary container with only that file in it. If the code goes wrong, it can't read your other files or reach your accounts.

Visual: The fence holds the code; the gate holds the exits

1. Agent: The model writes code: Or a tool call.
2. Tool call: It runs inside a sandbox: No access to your files by default.
3. Stop: Blocked: files, network, secrets: Unless explicitly allowed.
4. Person approves: Exits need approval: Anything that writes outside.
5. Output: Results come back: Text, files, logs.
The picture to notice: the fence holds the code, and a separate gate holds the exits.

## What are the three meanings of sandbox?

Three different things share the word. Always say which one you mean.

| Sense | What it is | Read more |
|---|---|---|
| Software sandbox | Isolation for running code. This page | Here |
| API or payments sandbox | A test copy of a service with fake data, such as a bank's developer sandbox | [Fintech API sandbox to paid pilot](https://lowob.com/research/fintech-api-sandbox-to-paid-pilot/) |
| Regulatory sandbox | A supervised program where firms test products with relaxed rules | [What is an AI regulatory sandbox?](https://lowob.com/research/what-is-an-ai-regulatory-sandbox/) |

People also use "sandbox" loosely for any safe place to experiment with AI tools. That's a fourth, informal use. It isn't a security boundary.

## How does a software sandbox work?

A software sandbox works by cutting what the code can see: which files, which network addresses, which secrets. Two common ways to build one are containers and microVMs.

- **Container.** A lighter wall. It isolates processes but shares the host machine's kernel (the core of the operating system).
- **MicroVM.** A stronger wall. It's a very small virtual machine with its own kernel. Firecracker is the best-known example.
- **Process limits.** A third option is restricting a single process directly, with no container at all.

"Sandbox" names the goal. Container and microVM name methods. A virtual machine is one way to build a sandbox, not a synonym for it.

## Why do AI agents need a sandbox?

Agents can write and run code, and they read content from places you don't control. Without isolation, a mistake or a malicious instruction hidden in a web page could touch your files or accounts. A sandbox limits what that code can reach.

It doesn't cover everything. Actions that leave the sandbox, such as sending an email or paying an invoice, still need an [approval gate](https://lowob.com/research/what-is-an-approval-gate/). Browsing tools are a common case: [browser automation](https://lowob.com/research/what-is-browser-automation/) often runs inside a sandbox for the same reason. For how this fits a working agent, see [agent tools, browsing and sandboxes](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/) and [what is an agent loop?](https://lowob.com/research/what-is-an-agent-loop/).

## How did it come about?

No single person or company created the sandbox idea. **lowob** could not find a primary source for where the word came from in computing, so no guess is made. What can be dated is the modern tooling that AI agents run on.

| Date | Milestone | Source (read December 20, 2026) |
|---|---|---|
| Unknown | Origin of the word "sandbox" in computing | Not established from a primary source |
| Oct 23, 2017 | First commit in the Firecracker repository | [Firecracker git log](https://github.com/firecracker-microvm/firecracker) |
| Apr 27, 2018 | First commit in the gVisor repository (a user-space kernel for containers) | [gVisor git log](https://github.com/google/gvisor) |
| Nov 26, 2018 | AWS announces Firecracker, a lightweight virtualization technology for serverless computing (post by Jeff Barr) | [AWS News Blog](https://aws.amazon.com/blogs/aws/firecracker-lightweight-virtualization-for-serverless-computing/) |
| Dec 20, 2026 | Claude Agent SDK for Python v0.2.200 has a `sandbox` option, next to `max_turns`, `max_budget_usd` and `can_use_tool` | `ClaudeAgentOptions` (**lowob** fact base; no link) |

The problem it solved: running code you don't fully trust, including code an AI model writes, can damage files or leak data. Its limits decide what that code can touch.

Where it stands today: agent platforms run model-written code in sandboxes, often containers or microVMs. Isolation can fail, and **lowob** has a news item on [a Docker sandbox flaw](https://lowob.com/news/docker-sandboxes-ai-api-key-flaw/). That item hasn't been re-read for this page, so check it before relying on the details.

## What does a sandbox not protect?

The fence protects what's outside it. It says nothing about what you let in or what you let out.

- **What you put inside.** If you load a secret into the sandbox, the code can use it.
- **What you allow out.** If the sandbox can send email or call your payment tool, the fence isn't the control. The gate is.
- **The wall itself.** Isolation flaws have been found. Keep the software updated and keep little inside.
- **Common mix-ups.** An API sandbox with fake data protects nothing about your real systems. It's a test copy, not a fence.

## How do you choose and test one?

Ask the vendor five questions and write down the answers. Copy this into your notes:

```text
Sandbox questions to ask a vendor
1. What is the isolation: container, microVM or something else?
2. What can code inside reach: files, network, secrets?
3. Is it destroyed after each task?
4. What leaves the sandbox, and who approves it?
5. What is logged, and for how long?
```

Then test it. Give the environment a harmless fake secret and a harmless fake file outside the allowed folder, and see whether the code can reach either. Until you test it, a sandbox is only a claim.

## What we'd do

1. List every place an AI tool can run code or open files for you this week.
2. Next to each, write what it can reach: files, network, secrets.
3. Remove anything from that list the task doesn't need.
4. Put an approval step on any action that leaves the sandbox.
5. Use the five vendor questions above on any tool that can't tell you its isolation method.

If you want help connecting your tools safely, book [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### What is a sandbox in software?

It's an isolated environment where code runs with strictly limited access to files, network and secrets, so a bug or an attack stays inside. Containers and microVMs such as Firecracker are common ways to build one.

### What is the difference between a sandbox and a container?

A container is one way to build a sandbox. It isolates processes but shares the host's kernel. A microVM, such as Firecracker, gives stronger isolation with its own kernel. "Sandbox" names the goal, and container and microVM name methods.

### Why do AI agents need a sandbox?

Agents can write and run code. Without isolation, a mistake or a malicious instruction hidden in content could touch your files or accounts. Actions that leave the sandbox, such as sending or paying, still need approval.

### Is an API sandbox the same thing?

No. An API sandbox is a test copy of a service with fake data, so developers can try integrations without real money or records. A software sandbox isolates running code. The word is the same and the purpose differs.

### Can a sandbox be escaped?

Yes. Isolation flaws have been found. Keep software updated and limit what is inside.

### Is a sandbox enough for an agent?

No. You also need least-privilege access (give it only what the job needs) and approval gates.

### Does it cost extra?

Often, per run. Check each vendor.

### Does the Claude Agent SDK have a sandbox option?

Yes. The `ClaudeAgentOptions` in v0.2.200 include a `sandbox` field. Read its docs for what it does, because **lowob** hasn't tested it.

## Sources

- [Firecracker repository (git log)](https://github.com/firecracker-microvm/firecracker)
- [gVisor repository (git log)](https://github.com/google/gvisor)
- [AWS News Blog: Firecracker, lightweight virtualization for serverless computing](https://aws.amazon.com/blogs/aws/firecracker-lightweight-virtualization-for-serverless-computing/)
- Claude Agent SDK for Python, `ClaudeAgentOptions` (**lowob** fact base, read December 20, 2026)
- [lowob news: Docker sandbox API key flaw](https://lowob.com/news/docker-sandboxes-ai-api-key-flaw/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is an AI Regulatory Sandbox? How They Work, Where to Apply, What You Get](https://lowob.com/research/what-is-an-ai-regulatory-sandbox/)
- [Your Fintech API Sandbox Is Busy. Which Teams Are Ready for a Paid Pilot?](https://lowob.com/research/fintech-api-sandbox-to-paid-pilot/)
- [The Best Agent Tools for Browsing, Search and Sandboxes in 2027](https://lowob.com/synapse/stack/agent-tools-browsing-and-sandboxes/)
- [Docker Fixes a Sandboxes Flaw That Could Send Developers' AI API Keys to an Attacker](https://lowob.com/news/docker-sandboxes-ai-api-key-flaw/)
- [What Is an Agent Loop?](https://lowob.com/research/what-is-an-agent-loop/)
- [What Is an Approval Gate for AI Agents?](https://lowob.com/research/what-is-an-approval-gate/)
- [What Is an AI Agent, and Where Does It Fit in the Brain?](https://lowob.com/research/what-is-an-ai-agent/)
