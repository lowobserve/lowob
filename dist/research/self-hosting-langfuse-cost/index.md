# Self-Hosting Langfuse vs Langfuse Cloud Pro: What It Takes and What It Costs

Source: https://lowob.com/research/self-hosting-langfuse-cost/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Self-hosted Langfuse is free under its MIT core but needs six services. We compare it with Cloud Pro at $220, $705 and $4,821 a month across three volumes.

**Self-hosted Langfuse has no license fee and no usage limits** under its MIT core, but you run six services yourself, with a documented minimum of 9 CPUs and 21.5 GiB of memory before blob storage. Langfuse Cloud Pro lists at $220, $705 and $4,821 a month for our benchmark agent at three volumes.

**IN SHORT:** The open-source edition is the full core product, free and unlimited. The cost moves to compute, ClickHouse memory, storage and the people who keep it running. Self-hosting rarely pays at pilot volume; at scale, compare the yearly Cloud bill with a real infrastructure quote.

**What this means for 2027:** Security reviews increasingly ask where traces live. Langfuse is one of the few tools whose full core can run in your own cloud for free, so the 2027 decision is an engineering-time question more than a license one.

## Key facts

| Item | Self-hosted open source | Langfuse Cloud Pro |
| --- | --- | --- |
| License or price | MIT core, "Free," unlimited usage, projects and users | $199 a month, 100,000 units included |
| Overage | None (you pay for infrastructure) | $8 per 100k units to 1M, $7 to 10M, $6.50 to 50M, $6 above |
| Retention | Your choice | 3 years |
| Support | Community | Included |
| Retention policies, audit logs, project-level RBAC | Enterprise self-hosted edition, custom price | Plan dependent |
| Checked | December 9, 2026 | December 9, 2026 |

## What does self-hosted Langfuse need?

Two application containers and four storage services. Langfuse's self-hosting docs list Langfuse Web and Langfuse Worker, plus Postgres for transactional data, ClickHouse for traces, observations and scores, Redis or Valkey as a queue and cache, and S3-compatible blob storage that "persist[s] all incoming events." Its scaling guide gives these minimums:

| Component | Minimum CPU | Minimum memory |
| --- | --- | --- |
| Web container | 2 CPU | 4 GiB |
| Worker container | 2 CPU | 4 GiB |
| PostgreSQL | 2 CPU | 4 GiB |
| Redis or Valkey | 1 CPU | 1.5 GiB |
| ClickHouse | 2 CPU | 8 GiB |
| Blob storage | Serverless (S3 or compatible), or SeaweedFS / MinIO at 2 CPU | 4 GiB if self-run |

That totals 9 CPUs and 21.5 GiB of memory before blob storage. For larger deployments Langfuse recommends at least 16 GiB of memory for ClickHouse. Docker Compose runs on a "single VM without high availability, scaling, or backups," so production setups use Kubernetes (Helm) or one of the cloud guides for AWS, Azure or GCP.

## What does Cloud Pro cost at three volumes?

The [cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) agent creates 12 units per run (one trace, 10 spans, one score). On Langfuse Cloud Pro, with its graduated overage:

| Monthly runs | Units a month | Cloud Pro a month | Cloud Pro a year |
| --- | --- | --- | --- |
| Pilot (30,000) | 360,000 | $220 | $2,640 |
| Production (600,000) | 7,200,000 | $705 | $8,460 |
| Scale (6,000,000) | 72,000,000 | $4,821 | $57,852 |

## Where does the self-hosted bill come from?

We don't price the infrastructure here, because cloud rates depend on your provider, region and commitments, and we haven't sourced them for this page. The drivers are clear, though:

* **Compute for six services,** at least 9 CPUs, more once you add replicas for high availability.
* **ClickHouse memory and disk.** It holds every trace, observation and score, and it scales by adding memory. At scale volume that is 72 million rows a month before retention.
* **Blob storage growth.** Every incoming event is persisted, so storage grows with volume and with how long you keep data.
* **Worker scaling.** Langfuse treats load above 50% on a 2-CPU worker as saturated and recommends adding containers.
* **People.** Upgrades, backups, on-call and security patching for five stateful or stateless services. This is usually the largest line.
* **Enterprise features.** Data retention policies and audit logs are in the Enterprise self-hosted edition, priced on request and "additive to your ClickHouse commercial plan."

## When does self-hosting pay?

Rarely on price alone at pilot volume: $220 a month buys very little engineering time. At scale the cloud bill is $57,852 a year, which is enough to fund the infrastructure and part of an engineer, so get a quote from your cloud team and compare. Most teams that self-host do it for data residency or a security review, and the savings come second.

## What we'd do

Start on Langfuse Cloud and send traces through OpenTelemetry, so moving to self-hosted later is a configuration change. Before moving, price the minimum stack with high availability in your own cloud, add a realistic share of an engineer, and compare against the yearly Cloud Pro figure for your volume. [Langfuse vs LangSmith](https://lowob.com/research/langfuse-vs-langsmith/) and [open-source LLM observability tools](https://lowob.com/research/open-source-llm-observability-tools/) cover the alternatives.

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=langfuse-self-host&source=self-hosting-langfuse-cost)

## Common questions

### Is self-hosted Langfuse free?

Yes. The open-source edition is MIT-licensed, includes all core features, and has no limits on usage, projects or users. You pay for the infrastructure it runs on.

### What infrastructure does Langfuse need?

Langfuse Web and Worker containers, Postgres, ClickHouse, Redis or Valkey, and S3-compatible blob storage. The documented minimum is about 9 CPUs and 21.5 GiB of memory before blob storage.

### How much does Langfuse Cloud Pro cost at volume?

$199 a month with 100,000 units, then $8 per 100,000 to 1 million, falling to $6 above 50 million. For our benchmark agent that is about $705 a month at 600,000 runs and $4,821 at 6 million.

### Which Langfuse features need an Enterprise license when self-hosting?

The self-hosted Enterprise edition adds management APIs, project-level RBAC, data retention policies and audit logs, at a custom price.

## Sources

* [Langfuse docs: self-hosting overview](https://langfuse.com/self-hosting)
* [Langfuse docs: scaling and minimum infrastructure](https://langfuse.com/self-hosting/configuration/scaling)
* [Langfuse: self-hosted pricing](https://langfuse.com/pricing-self-host)
* [Langfuse: Cloud pricing](https://langfuse.com/pricing)
* [Langfuse: license (MIT core)](https://github.com/langfuse/langfuse/blob/main/LICENSE)
* [lowob RESEARCH: LLM observability cost benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

* 9 Dec 2026: Published.
