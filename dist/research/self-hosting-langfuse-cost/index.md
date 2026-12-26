# Self-Hosting Langfuse vs Langfuse Cloud Pro: What It Takes and What It Costs

Source: https://lowob.com/research/self-hosting-langfuse-cost/
Publisher: lowob (https://lowob.com)
Published: 2026-12-09 · Updated: 2026-12-09

> Summary: Self-hosted Langfuse is free under its MIT core but needs six services. lowob compares it with Cloud Pro at $220, $705 and $4,821 a month across three volumes.

**Self-hosted Langfuse has no license fee and no usage limits** under its MIT core, but you run six services yourself, with a documented minimum of 9 CPUs and 21.5 GiB of memory before blob storage. At AWS list prices that is about $130 a month on one small server or about $336 for separately sized services, before backups and staff time. Langfuse Cloud Pro lists at $220, $705 and $4,821 a month for the benchmark agent at three volumes.

**IN SHORT:** The open-source edition is the full core product, free and unlimited. The cost moves to compute, ClickHouse memory, storage and the people who keep it running. Self-hosting rarely pays at pilot volume; at scale, compare the yearly Cloud bill with a real infrastructure quote.

**What this means for 2027:** If a security review requires traces to stay in your own network, the choice is made for you. Langfuse is one of the few tools whose full core can run in your own cloud for free, so the 2027 decision is an engineering-time question more than a license one.

## Key facts

| Item                                               | Self-hosted open source                                                   | Langfuse Cloud Pro                                                                                     |
|----------------------------------------------------|---------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------|
| License or price                                   | MIT core, "Free," unlimited usage, projects and users                     | $199 a month, 100,000 units included                                                                  |
| Overage                                            | None (you pay for infrastructure)                                         | $8 per 100k units to 1M, $7 to 10M, $6.50 to 50M, $6 above                                         |
| Retention                                          | Kept until you delete it; automatic deletion needs the Enterprise edition | 3 years of access; deletion policy included                                                            |
| Support                                            | Community                                                                 | Included                                                                                               |
| Retention policies, audit logs, project-level RBAC | Enterprise self-hosted edition, custom price                              | Retention policy on Pro; project-level RBAC with the $300 Teams add-on; audit logs on Enterprise only |
| Checked                                            | December 9, 2026                                                          | December 9, 2026                                                                                       |

## What does self-hosted Langfuse need?

Two application containers and four storage services. Langfuse's self-hosting docs list Langfuse Web and Langfuse Worker, plus Postgres for transactional data, ClickHouse for traces, observations and scores, Redis or Valkey as a queue and cache, and S3-compatible blob storage that "persist\[s\] all incoming events." Its scaling guide gives these minimums:

| Component        | Minimum CPU                                                  | Minimum memory    |
|------------------|--------------------------------------------------------------|-------------------|
| Web container    | 2 CPU                                                        | 4 GiB             |
| Worker container | 2 CPU                                                        | 4 GiB             |
| PostgreSQL       | 2 CPU                                                        | 4 GiB             |
| Redis or Valkey  | 1 CPU                                                        | 1.5 GiB           |
| ClickHouse       | 2 CPU                                                        | 8 GiB             |
| Blob storage     | Serverless (S3 or compatible), or SeaweedFS / MinIO at 2 CPU | 4 GiB if self-run |

That totals 9 CPUs and 21.5 GiB of memory before blob storage. For larger deployments Langfuse recommends at least 16 GiB of memory for ClickHouse. Docker Compose runs everything on one server, without high availability or horizontal scaling, and you schedule the backups; Langfuse suggests at least 4 cores, 16 GiB of memory and 100 GiB of disk for it, such as a t3.xlarge on AWS ([Langfuse](https://langfuse.com/self-hosting/deployment/docker-compose)). Larger or critical setups use Kubernetes (Helm) or one of the cloud guides for AWS, Azure or GCP.

## What does Cloud Pro cost at three volumes?

The [cost benchmark](https://lowob.com/research/llm-observability-cost-benchmark/) agent creates 12 units per run (one trace, 10 spans, one score). On Langfuse Cloud Pro, with its graduated overage:

![Lollipop chart: Langfuse Cloud Pro list price for the benchmark agent. Pilot, 30,000 runs: $220; production, 600,000 runs: $705; scale, 6 million runs: $4,821 a month. Source: lowob RESEARCH.](https://lowob.com/research/self-hosting-langfuse-cost/chart-cloud.svg)

| Monthly runs         | Units a month | Cloud Pro a month | Cloud Pro a year |
|----------------------|---------------|-------------------|------------------|
| Pilot (30,000)       | 360,000       | $220             | $2,640          |
| Production (600,000) | 7,200,000     | $705             | $8,460          |
| Scale (6,000,000)    | 72,000,000    | $4,821           | $57,852         |

## Where does the self-hosted bill come from?

Here is a floor for the infrastructure, at AWS list prices in US East (N. Virginia) and 730 hours a month. Your region, discounts and trace volume will move it.

| Setup                                             | List-price math                                                                                                                                                                   | A month     | Suits                                                                                 |
|---------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------|---------------------------------------------------------------------------------------|
| One server, Docker Compose                        | t3.xlarge at $0.167 an hour ([AWS](https://aws.amazon.com/ec2/instance-types/t3/)) = $122, plus 100 GB of gp3 disk at $0.08 ([AWS](https://aws.amazon.com/ebs/pricing/)) = $8 | About $130 | One team, a pilot, or a tool that can be down for a morning                           |
| Documented minimum, each service sized separately | 9 vCPUs = $266 and 21.5 GB of memory = $70, at Fargate rates ([AWS](https://aws.amazon.com/fargate/pricing/))                                                                   | About $336 | A yardstick for compute only. Disk, blob storage, backups and second copies are extra |

The second row uses Fargate's per-CPU and per-GB rates as a common measure. Managed Postgres, Redis and ClickHouse are priced differently, so get those quotes before you decide. What pushes the bill above the floor:

- **Compute for six services,** at least 9 CPUs, more once you add replicas for high availability.
- **ClickHouse memory and disk.** It holds every trace, observation and score, and it scales by adding memory. At scale volume that is 72 million rows a month before retention.
- **Blob storage growth.** Every incoming event is persisted, so storage grows with volume and with how long you keep data.
- **Worker scaling.** Langfuse treats load above 50% on a 2-CPU worker as saturated and recommends adding containers.
- **People.** Upgrades, backups, on-call and security patching for six services. At an illustrative $100 an hour, four hours a month is $400, more than the $336 compute floor.
- **Enterprise features.** Data retention policies and audit logs are in the Enterprise self-hosted edition, priced on request and added to a ClickHouse commercial plan. The license also covers project-level roles, server-side data masking, SCIM user provisioning and the instance management API ([Langfuse](https://langfuse.com/self-hosting/license-key)). Single sign-on is in the free edition.

## When does self-hosting pay?

Rarely on price alone at pilot volume: $220 a month for Cloud Pro against $130 for one server leaves $90, less than an hour of engineering at $100. At 600,000 runs, $705 against the $336 floor leaves $369, or under four hours a month, before disk and backups. At scale the cloud bill is $57,852 a year, which is enough to fund the infrastructure and part of an engineer, so get a quote from your cloud team and compare. The stronger reasons are data residency and a security review. Check first whether Langfuse Cloud already answers them: it stores data in the US, the EU or Japan ([Langfuse](https://langfuse.com/pricing)). If a region is all you need, Cloud is less work. If traces can't leave your network at all, self-host. Data then stays until you delete it, so write the cleanup job or price the Enterprise edition before personal data goes in.

## What **lowob** would do

Start on Langfuse Cloud and send traces through OpenTelemetry, so moving to self-hosted later is a configuration change. Before moving, price the minimum stack with high availability in your own cloud, add a realistic share of an engineer, and compare against the yearly Cloud Pro figure for your volume. [Langfuse vs LangSmith](https://lowob.com/research/langfuse-vs-langsmith/) and [open-source LLM observability tools](https://lowob.com/research/open-source-llm-observability-tools/) cover the alternatives.

Want help choosing? [Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&topic=langfuse-self-host&source=self-hosting-langfuse-cost)

## Common questions

### Is self-hosted Langfuse free?

Yes. The open-source edition is MIT-licensed, includes all core features, and has no limits on usage, projects or users. You pay for the infrastructure it runs on, from about $130 a month for one small AWS server at list price.

### What infrastructure does Langfuse need?

Langfuse Web and Worker containers, Postgres, ClickHouse, Redis or Valkey, and S3-compatible blob storage. The documented minimum is about 9 CPUs and 21.5 GiB of memory before blob storage.

### How much does Langfuse Cloud Pro cost at volume?

$199 a month with 100,000 units, then $8 per 100,000 to 1 million, falling to $6 above 50 million. For the benchmark agent that is about $705 a month at 600,000 runs and $4,821 at 6 million.

### Which Langfuse features need an Enterprise license when self-hosting?

The self-hosted Enterprise edition adds management APIs, SCIM, project-level RBAC, data retention policies, server-side masking and audit logs, at a custom price.

## Sources

- [Langfuse docs: self-hosting overview](https://langfuse.com/self-hosting)
- [Langfuse docs: scaling and minimum infrastructure](https://langfuse.com/self-hosting/configuration/scaling)
- [Langfuse docs: Docker Compose](https://langfuse.com/self-hosting/deployment/docker-compose)
- [Langfuse docs: license keys](https://langfuse.com/self-hosting/license-key)
- [Langfuse docs: data retention](https://langfuse.com/docs/administration/data-retention)
- [Langfuse: self-hosted pricing](https://langfuse.com/pricing-self-host)
- [AWS: T3 instance prices](https://aws.amazon.com/ec2/instance-types/t3/)
- [AWS: EBS disk prices](https://aws.amazon.com/ebs/pricing/)
- [AWS: Fargate prices](https://aws.amazon.com/fargate/pricing/)
- [Langfuse: Cloud pricing](https://langfuse.com/pricing)
- [Langfuse: license (MIT core)](https://github.com/langfuse/langfuse/blob/main/LICENSE)
- [**lowob** RESEARCH: LLM observability cost benchmark, Q1 2027](https://lowob.com/research/llm-observability-cost-benchmark/)

Using a chart or the data? Credit "Source: **lowob** RESEARCH" and link to this page.

Changelog

- Dec 21, 2026: Corrected the number of services to run.
- Dec 9, 2026: Published.
