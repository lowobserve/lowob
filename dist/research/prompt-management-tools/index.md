# Prompt Management Tools: Versioning, Rollback and Lock-In

Source: https://lowob.com/research/prompt-management-tools/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-13
Updated: 2026-12-23
Function: Strategy

> Summary: Langfuse, LangSmith and MLflow compared on versions, rollback and price from $29 a month, plus what to do now that PromptLayer is closing.

**A prompt management tool stores your prompts outside the application code, saves every change as a numbered version and serves whichever version is marked for production. That lets you change or roll back a prompt without shipping code. Langfuse, LangSmith and MLflow all mark production with a movable pointer (a label, a tag or an alias). Self-serve paid plans checked December 23, 2026 run from $29 a month at Langfuse Core to $249 at Braintrust Pro, with LangSmith Plus at $39 per seat. PromptLayer said on December 22, 2026 that it is closing after a security breach, so check two things before you pick a tool: who can lock the production prompt, and how you'd get your prompts out if the vendor went away.**

**IN SHORT:** Prompt management is the part of [LLM observability](https://lowob.com/research/what-is-llm-observability/) that controls what goes in, while tracing records what came out. The mechanics are close to identical across tools, with immutable versions plus one pointer that says which version is live. The differences that matter are the price model (flat or per seat), whether locking production costs extra, and how the prompt history connects to traces and eval scores. Humanloop's shutdown in 2025 and PromptLayer's in December 2026 are the reason to keep your own copy.

## Key facts

| Fact | Detail |
| --- | --- |
| Langfuse default | With no label or version requested, Langfuse serves the version labeled `production`; if none has it, the call returns 404 ([Langfuse docs](https://langfuse.com/docs/prompt-management/features/prompt-version-control)) |
| Langfuse rollback | Move the `production` label to an earlier version in the UI (same source) |
| Langfuse lock | Protected labels on Enterprise and Self-Hosted Enterprise; Pro needs the $300 a month Teams add-on; not on Hobby or Core ([Langfuse docs](https://langfuse.com/docs/prompt-management/features/prompt-version-control), [pricing](https://langfuse.com/pricing)) |
| LangSmith versions | Every change is a commit; reserved tags `staging` and `production` are set through a Promote flow, with rollback history per environment ([LangSmith docs](https://docs.langchain.com/langsmith/manage-prompts)) |
| LangSmith lock | "Owners only" mode: only owners can tag, promote or delete (same source) |
| MLflow Prompt Registry | Open source; versions are immutable; aliases such as `production` point to a version, `@latest` is reserved ([MLflow docs](https://mlflow.org/docs/latest/genai/prompt-registry/index.html)) |
| Entry paid plans | Langfuse Core $29/month, LangSmith Plus $39/seat/month, Braintrust Pro $249/month, checked December 23, 2026 |
| Exit cases | PromptLayer: dashboard and API offline for good, closure announced December 22, 2026 ([PromptLayer](https://www.promptlayer.com/)). Humanloop: billing stopped July 30, 2025; platform and data permanently inaccessible after September 8, 2025 ([Humanloop changelog](https://humanloop.com/docs/changelog)) |

## What is prompt management?

Prompt management is the practice of keeping the prompts your AI features use in a central store, with a version history and rules about which version runs in production. A **prompt** here means the instruction text your application sends to a model, including the [system prompt](https://lowob.com/research/what-is-a-system-prompt/) that sets the model's role and rules. A **prompt template** is a prompt with variables, such as a customer name or a retrieved document, filled in at run time.

A prompt management tool, sometimes called a prompt registry, does four jobs: it stores the text, versions every change, serves the right version to your code through an SDK or API, and records who changed what. [Langfuse's overview](https://langfuse.com/docs/prompt-management/overview) puts the first three plainly: prompts are stored, versioned and served centrally so they aren't hard-coded, and people who don't write code can edit them in the UI while the app picks up the new version without a code deploy.

Writing the prompt itself is a different skill, covered in [prompt engineering vs context engineering](https://lowob.com/research/prompt-engineering-vs-context-engineering/).

If your team has one prompt that changes twice a year, this isn't for you. A text file in your repository, reviewed like any other code, does the same job for free.

## Why keep prompts out of application code?

Because the people who own the words usually aren't the people who ship the code. A support lead who wants to change how an agent apologizes shouldn't wait for an engineering release to do it.

The second reason is evidence. Once each prompt has a version number, you can line up quality and cost against the version that produced them. Langfuse says you can link prompts to traces to compare performance by prompt version ([Langfuse](https://langfuse.com/docs/prompt-management/overview)). A **trace** is the record of one run of your application, step by step.

The usual objection is latency: fetching a prompt over the network on every call sounds slow. Langfuse says its SDK caches prompts client-side and claims prompt management "adds no latency to your application." The page gives no measured figure, so treat it as the vendor's claim and test it on your own traffic.

There's a downside, though. A prompt change in a registry can reach production without a code review, and if anyone with a login can move the production pointer, you have traded a slow release process for no release process at all.

## How do versions, labels and aliases work?

Every tool here uses the same two parts. A **version** is a saved snapshot of the prompt that never changes once written. A **pointer** (Langfuse calls it a label, LangSmith a tag, MLflow an alias) names one version and can be moved. Your code asks for the pointer, so moving it changes what runs.

**Langfuse.** Each version gets an automatic version number. You can add custom labels for environments, tenants or experiments. Ask for a prompt with no label or version and Langfuse serves the one labeled `production`; if no version carries that label, the call returns a 404 error. The `latest` label is maintained automatically and points to the newest version. Missing labels don't fall back silently, though the SDKs can use a fallback prompt you configure, and asking for a label and a version in the same call returns a 400 error ([Langfuse version control](https://langfuse.com/docs/prompt-management/features/prompt-version-control)).

**LangSmith.** Every prompt change is saved as a commit, and a Diff toggle compares a commit with the one before. Tags point to one commit and can be moved. The reserved tags are `staging` and `production`, set through a Promote flow. Code can pull by tag, for example `client.pull_prompt("joke-generator:production")`, so moving the tag changes the running version without a code change ([LangSmith docs](https://docs.langchain.com/langsmith/manage-prompts); the copy read was dated October 26, 2026).

**MLflow Prompt Registry.** Versions are commit-based, with optional commit messages, and the docs state that "Prompt versions in MLflow are immutable." A Compare tab highlights differences between versions. Aliases are mutable pointers to a version, such as `production`, and `@latest` is reserved ([MLflow docs](https://mlflow.org/docs/latest/genai/prompt-registry/index.html)).

| Tool | Pointer | When code asks with no version | Rollback | Who can lock production |
| --- | --- | --- | --- | --- |
| Langfuse | Labels; `production`, plus automatic `latest` | Serves `production`; 404 if missing | Move the `production` label | Protected labels: Enterprise, Self-Hosted Enterprise, or Pro plus Teams add-on |
| LangSmith | Commit tags; reserved `staging` and `production` | Code pulls by tag or commit | Rollback history per environment | Owners only mode |
| MLflow | Aliases; reserved `@latest`; immutable versions | Code loads by alias or version | Repoint the alias (implied, not shown step by step) | Not stated on the page |

![All three tools mark production with a movable pointer. Grid comparing Langfuse labels, LangSmith tags and MLflow aliases: default version served, rollback and who can lock production.](https://lowob.com/assets/research/batch-d/prompt-management-tools-2.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Langfuse version control, LangSmith manage-prompts and MLflow Prompt Registry docs, read December 13, 2026*

The Langfuse 404 behavior is the detail to plan around. If someone removes the `production` label without placing it elsewhere, code that asks for the default gets an error, and a configured fallback prompt is the only thing between that and a failed request.

## How do you roll back a bad prompt?

Move the pointer back to the last version that worked. Because versions are immutable, the old text is still there, and nothing has to be rewritten or redeployed.

In Langfuse you move the `production` label to an earlier version in the UI ([Langfuse](https://langfuse.com/docs/prompt-management/features/prompt-version-control)). LangSmith keeps a rollback history for each environment, so `production` can return to a previous commit ([LangSmith](https://docs.langchain.com/langsmith/manage-prompts)). MLflow's docs say aliases are used for A/B tests and rollbacks. The page doesn't walk through the steps, so the mechanism is implied: repoint the alias ([MLflow](https://mlflow.org/docs/latest/genai/prompt-registry/index.html)).

A rollback is only fast if someone knows which version was last good, so each promotion needs a note of what changed and why, and MLflow's commit messages and LangSmith's diff view exist for this. Langfuse's SDK also caches prompts on the client, and none of the docs read for this page gives a refresh interval. Test how long a moved label takes to reach a running app before you rely on it in an incident.

The same discipline applies at a larger scale when you're changing the model rather than the prompt, and [how to migrate off a deprecated AI model](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/) covers that case.

## Which tools offer prompt management, and what do they cost?

Each of these four tools offers prompt features inside a wider product. Prices below are list prices checked December 23, 2026, before usage overages. PromptLayer was on this list until it announced on December 22, 2026 that it is closing.

| Tool | Plan | List price | What the plan includes (as published) |
| --- | --- | --- | --- |
| MLflow Prompt Registry | Open source | No license fee; hosting not included | Integrated with MLflow Tracing, Evaluation and Monitoring |
| Langfuse | Hobby | $0 | 50k units/month, 30 days data access, 2 users; prompt fetching listed as unlimited |
| Langfuse | Core | $29/month | 100k units, $8 per extra 100k, 90 days |
| Langfuse | Pro | $199/month | 100k units, $8 per 100k, 3 years |
| Langfuse | Enterprise | From $2,499/month | Protected labels included |
| LangSmith | Developer | $0 | 1 seat, 5k base traces/month |
| LangSmith | Plus | $39/seat/month | 10k base traces/month; Prompt Hub and Playground on all plans |
| Braintrust | Starter | $0 | 10 credits then $1 each, 1 GB processed data then $4/GB, 10k scores then $2.50 per 1,000, 14-day retention, unlimited users |
| Braintrust | Pro | $249/month | 100 credits then $1 each; 5 GB then $3/GB; 50k scores then $1.50 per 1,000; 30-day retention; "Environments" |

Sources: [Langfuse pricing](https://langfuse.com/pricing), [LangChain pricing](https://www.langchain.com/pricing), [Braintrust pricing](https://www.braintrust.dev/pricing), [MLflow docs](https://mlflow.org/docs/latest/genai/prompt-registry/index.html). LangSmith keeps base traces 14 days and extended traces 180 days.

Read the table with two caveats. Prompt management on every Langfuse cloud plan is inferred from the prompt-fetching row appearing on Hobby. Braintrust lists "Environments", which tag object versions, on Pro, but its pricing page doesn't say outright that prompt versioning is included. Ask each vendor before you rely on a plan.

![LangSmith Plus at $39 per seat a month is the only plan here priced per seat. On December 23, 2026, Langfuse Core was $29 a month, Langfuse Pro $199 and Braintrust Pro $249, with no license fee for MLflow.](https://lowob.com/assets/research/batch-d/prompt-management-tools-1.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Langfuse, LangChain and Braintrust pricing pages and MLflow docs, checked December 23, 2026. Plan fee only, before usage.*

**Worked example (illustrative).** Say a five-person team only needs prompts and basic tracing. On LangSmith Plus it pays 5 × $39 = $195 a month. On Langfuse Core it pays $29 flat. On Braintrust Pro it pays $249, with unlimited users. Usage overages are excluded in all three. The per-seat model is the one that grows with headcount, which matters once product managers and support leads, the people prompt management is meant for, get logins. For the full cost of each tool on real trace volumes, see [LLM observability pricing compared](https://lowob.com/research/llm-observability-pricing-compared/), and for the two most common picks, [Langfuse vs LangSmith](https://lowob.com/research/langfuse-vs-langsmith/), [Langfuse pricing](https://lowob.com/research/langfuse-pricing/), [LangSmith pricing](https://lowob.com/research/langsmith-pricing-2027/) and [Braintrust pricing](https://lowob.com/research/braintrust-pricing/).

There's a cheaper way in for the same team. Braintrust Starter is $0 with unlimited users, so all five people could start there if 14 days of retention is enough. Ask first whether it covers prompt versioning, because the pricing page lists Environments on Pro. The other two free plans are too small for five people, with 2 users on Langfuse Hobby and 1 seat on LangSmith Developer. Headcount changes the order as well, since LangSmith Plus comes to 7 × $39 = $273 at seven people, which is more than Braintrust Pro's flat $249.

MLflow is the option for a team that already runs MLflow and has someone to host it. Paying no license fee doesn't mean it costs nothing, and [self-hosting Langfuse](https://lowob.com/research/self-hosting-langfuse-cost/) shows how the infrastructure and staff time add up for a similar open-source tool.

## Who should be allowed to change a production prompt?

Anyone on the team can draft a prompt, but one named owner should promote it. Editing a draft version is harmless, because nothing runs it. Moving the production pointer changes what customers see, so it deserves the same gate as a code release. The [system prompt guide](https://lowob.com/research/what-is-a-system-prompt/) sets out the ownership and re-test habits, and this section covers what each tool lets you enforce.

**Langfuse** lets admins and owners protect labels such as `production`, so viewer and member roles can't change them. The feature sits on Enterprise and Self-Hosted Enterprise. Pro needs the Teams add-on, and Hobby and Core don't have it ([Langfuse](https://langfuse.com/docs/prompt-management/features/prompt-version-control)).

**Worked example (illustrative).** Locking production on Langfuse cloud costs Pro at $199 plus the Teams add-on at $300, which is $499 a month, against $29 for Core without the lock. The next step up, Enterprise, starts at $2,499 a month. The Teams add-on also brings enterprise SSO, fine-grained role-based access control and dedicated support ([Langfuse pricing](https://langfuse.com/pricing)).

**LangSmith** has a workspace setting with two values: Workspace authorized users, the default, or Owners only. In Owners only mode, only owners can tag, promote or delete prompts. One webhook per workspace fires on prompt commits ([LangSmith](https://docs.langchain.com/langsmith/manage-prompts)). The sources read for this page don't say which plans include Owners only mode, so confirm it before you buy Plus for the purpose.

**MLflow's** registry page doesn't state who can move an alias. If you self-host it, access control is yours to build.

One more LangSmith detail belongs here. Prompts in its public prompt hub are made by the community and not reviewed by LangChain ([LangSmith](https://docs.langchain.com/langsmith/manage-prompts)). Copying one into production without reading it is like installing a package nobody has vetted, and a prompt pulled from outside is a route for [prompt injection](https://lowob.com/research/what-is-prompt-injection/).

## How do you link a prompt version to traces and eval scores?

Record the prompt version on every trace, then compare eval scores by version. If you want prompt version, template and the chain of calls in one view, pick a tool whose prompt registry and tracer live in the same product.

Langfuse documents linking prompts to traces so you can compare performance by prompt version ([Langfuse](https://langfuse.com/docs/prompt-management/overview)). MLflow's registry is integrated with MLflow Tracing, Evaluation and Monitoring ([MLflow](https://mlflow.org/docs/latest/genai/prompt-registry/index.html)). Braintrust's Pro plan lists Environments that tag object versions ([Braintrust](https://www.braintrust.dev/pricing)). The LangSmith prompt doc read for this page covers commits, tags and webhooks but not how a commit appears on a trace, so check that in a trial.

The LangSmith commit webhook suggests a workable pattern for any tool with a similar hook: when a new prompt version is saved, run your eval set against it and post the score before anyone promotes it. An **eval set** is a fixed list of test inputs with a way to score the outputs; [what are AI evals](https://lowob.com/research/what-are-ai-evals/) covers how to build one, [LLM evaluation metrics: which predict production quality](https://lowob.com/research/llm-evaluation-metrics/) covers which scores to trust, and [LLM evaluation platforms compared](https://lowob.com/research/llm-evaluation-platforms-compared/) covers the tools that run them.

Without the version on the trace, a quality drop after a prompt change looks the same as one after a model update, and you can't tell which to roll back.

## What happens to your prompts if the vendor shuts down?

You lose them unless you exported them first. Humanloop is the documented case. Its changelog headline reads "Humanloop joins Anthropic: Platform sunset." Billing stopped on July 30, 2025, the platform was sunset on September 8, 2025, and after that date "the platform and all data will be permanently inaccessible." Customers were pointed to a migration guide for exporting, and yearly subscribers past the date were to be contacted about prorated refunds ([Humanloop changelog](https://humanloop.com/docs/changelog)).

![Humanloop data became inaccessible 40 days after billing stopped. Timeline from July 1 to October 1, 2025: billing stopped July 30, platform sunset September 8, with the 40-day gap between them highlighted.](https://lowob.com/assets/research/batch-d/prompt-management-tools-3.svg)

*Chart:* ***lowob*** *RESEARCH. Source: Humanloop changelog, read December 13, 2026; day count is* ***lowob*** *arithmetic (1 + 31 + 8 = 40)*

From the end of billing to the loss of access was 40 days: 1 day left in July, 31 in August and 8 in September. Weights & Biases and Agenta also list migration guides for Humanloop users. PromptLayer listed one too, and now it's closing itself.

**PromptLayer is the second case, and its customers had far less time.** The [company says](https://www.promptlayer.com/) an attacker stole customer API keys for third-party AI providers on December 18 and 19, 2026, and on December 22 it announced it is closing. Its dashboard and API went offline on December 20 ([RuntimeWire](https://runtimewire.com/article/promptlayer-security-incident-api-outage-key-rotation)) and won't come back. If you used it, revoke every provider key you ever stored there, directly with each provider. Then check those accounts for usage you don't recognize, and ask for your data through the export form on PromptLayer's homepage.

The two cases need different protection. With Humanloop, an export was enough, because there was time to move. With PromptLayer, an app that fetched its prompts live lost them along with the API, so it needed a fallback prompt already in place. It also needed provider keys that could be revoked without taking everything else down.

Ownership can change without a shutdown too. Langfuse has been part of ClickHouse since January 2026, per its README. MLflow's page names the MLflow Project, a Series of LF Projects, LLC, though it doesn't name the license.

Protecting yourself doesn't cost much. Export every prompt and its version history on a schedule into a repository you own, and configure an SDK fallback prompt where the tool supports one, as Langfuse's does. Then run the drill in [vendor exit day](https://lowob.com/research/vendor-exit-day-could-you-leave-your-ai-stack/): an export only counts once something else can serve it.

## Is prompt management the same as an LLMOps platform?

No. Prompt management is one part of LLMOps. **LLMOps** is the operating work around an LLM application in production: tracing, evaluation, prompt and model versioning, cost tracking and access control. An LLMOps platform, or "LLM management platform" in search terms, is a product that bundles several of those parts.

The tools on this page show the bundling. MLflow wires its registry into tracing, evaluation and monitoring. LangSmith lists Prompt Hub and Playground on the same plans as its traces. Langfuse links prompt versions to traces. So the practical question is rarely "which prompt tool" and more often "which tracing and eval tool, and is its prompt registry good enough." The shortlist is in [the top LLM observability and evaluation platforms](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/), and the full directory is the [observability and evals stack](https://lowob.com/synapse/stack/observability-and-evals/), with tool pages for [Langfuse](https://lowob.com/synapse/tools/langfuse/) and [Braintrust](https://lowob.com/synapse/tools/braintrust/).

"AI agent management platform" usually means something else: a platform for building and running agents, listed in the [enterprise agent platforms directory](https://lowob.com/synapse/stack/enterprise-agent-platforms/) and covered in [how to choose an AI agent platform](https://lowob.com/research/how-to-choose-an-ai-agent-platform/).

## What lowob would do

1. Pick the prompt registry that comes with your tracing tool, so every trace carries the prompt version. Buy a separate one only if your tracer has none.
2. Price it at the headcount you'll have once non-engineers get logins. Per-seat plans grow with every product manager you add.
3. Lock the production pointer on day one, and budget for it. On Langfuse cloud that means Pro plus Teams or Enterprise, and on LangSmith, confirm Owners only mode on your plan.
4. Require a commit note and an eval run before any promotion. Use a commit webhook where the tool has one.
5. Export prompts and history to your own repository every week, and set an SDK fallback prompt. If the tool has to store model provider keys, give it separate ones, so you can revoke them without breaking anything else.
6. Rehearse a rollback once, timed, so you know how long a moved label takes to reach production.

## Common questions

### What is a prompt management tool?

It's software that stores your application's prompts outside the code, saves each change as a version and serves the version marked for production through an SDK or API. Langfuse, LangSmith, MLflow Prompt Registry and Braintrust all offer some form of it.

### What is an LLM management platform?

It usually means an LLMOps platform, which is a product that bundles tracing, evaluation, prompt versioning and cost tracking for LLM applications. Prompt management is one feature inside it.

### What are the best LLMOps platforms?

There's no single best one, and the fit depends on hosting, price model and framework. Langfuse is open source with flat plans from $29 a month. LangSmith is $39 per seat on Plus, and MLflow is open source for teams already on it. See [the top platforms compared](https://lowob.com/research/top-5-llm-observability-and-evaluation-platforms/).

### Which LLM observability tools show prompt versions alongside traces in production?

Langfuse documents linking prompt versions to traces, and MLflow's registry is integrated with MLflow Tracing and Evaluation. For LangSmith, the prompt doc read for this page doesn't cover it, so check in a trial.

### How do you roll back a prompt in Langfuse?

Move the `production` label to an earlier version in the UI. Code that asks for the default version then gets the older one.

### What happens if no prompt version has the production label in Langfuse?

The call returns a 404 error. Langfuse doesn't fall back silently, but its SDKs can use a fallback prompt you configure.

### Can you stop team members changing the production prompt?

Yes, on some plans. Langfuse protected labels need Enterprise or Pro with the $300 a month Teams add-on. LangSmith has an Owners only mode in which only owners can tag, promote or delete.

### Is there a free prompt management tool?

MLflow Prompt Registry is open source with no license fee, though you host it. Langfuse Hobby, LangSmith Developer and Braintrust Starter are $0 plans with usage limits.

### Should prompts live in git or in a prompt registry?

Both, for anything customer-facing. The registry serves and versions prompts without a deploy, while a git export is your copy if the vendor changes terms or shuts down.

### What happened to Humanloop?

Its changelog says it joined Anthropic and sunset the platform on September 8, 2025, with billing stopped on July 30, 2025. After the sunset, the platform and all data became permanently inaccessible.

## Next move

List every prompt your product runs in production this week, with its owner and where it lives. If any live only inside a vendor's UI, export them before you do anything else. The wider picture is in [what is LLM observability](https://lowob.com/research/what-is-llm-observability/).

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=batchd-bd-05)

[Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse&source=batchd-bd-05) to pick and connect a prompt registry and tracing tool that fit your team, or map the rest of your tools in the free [stack builder](https://lowob.com/synapse/stack/).

Building a tool that belongs here? [Suggest it for review](mailto:chris@lowob.com?subject=Tool%20review).

## Sources

- [Langfuse: Prompt management overview](https://langfuse.com/docs/prompt-management/overview)
- [Langfuse: Prompt version control](https://langfuse.com/docs/prompt-management/features/prompt-version-control)
- [Langfuse: Pricing](https://langfuse.com/pricing)
- [LangSmith: Manage prompts](https://docs.langchain.com/langsmith/manage-prompts) (as of October 26, 2026)
- [LangChain: Pricing](https://www.langchain.com/pricing)
- [MLflow: Prompt Registry](https://mlflow.org/docs/latest/genai/prompt-registry/index.html)
- [PromptLayer: closing notice](https://www.promptlayer.com/), December 22, 2026, and [RuntimeWire on the outage](https://runtimewire.com/article/promptlayer-security-incident-api-outage-key-rotation), December 20, 2026
- [Braintrust: Pricing](https://www.braintrust.dev/pricing)
- [Humanloop: Changelog](https://humanloop.com/docs/changelog)

Prices and PromptLayer's status checked December 23, 2026. Other documentation last checked December 13, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Prompt Management Tools: Versioning, Rollback and Lock-In. **lowob**. Published December 13, 2026, updated December 23, 2026. [https://lowob.com/research/prompt-management-tools/](https://lowob.com/research/prompt-management-tools/)

BibTeX

```
@online{lowob2026promptmanagementtools,
  author  = {{lowob RESEARCH}},
  title   = {Prompt Management Tools: Versioning, Rollback and Lock-In},
  year    = {2026},
  publisher = {lowob RESEARCH},
  url     = {https://lowob.com/research/prompt-management-tools/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added the free plans to the five-person price example, and the team size at which LangSmith Plus costs more than Braintrust Pro.
- December 23, 2026: PromptLayer announced on December 22, 2026 that it is closing after a security breach, so it's out of the price comparison and the page now covers what its customers should do. Other prices rechecked.
- December 13, 2026: First published. Prices and docs checked December 13, 2026.
