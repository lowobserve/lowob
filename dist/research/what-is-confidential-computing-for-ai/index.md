# What Is Confidential Computing for AI? How Confidential Inference Works

Source: https://lowob.com/research/what-is-confidential-computing-for-ai/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Strategy

> Summary: Confidential computing lets an AI model read your prompts only inside protected hardware, so the cloud host can't. How it works, who offers it and limits.

**Confidential computing for AI runs a model inside a hardware-protected area of the processor, so your prompts and outputs are only readable inside it and the cloud host can't see them.** The hardware proves what code it's running before you send data. Applied to AI serving, it's called confidential inference.

**IN SHORT:** Encryption has long covered data stored on disk and data moving across a network, and confidential computing covers the third state, which is data being processed. For AI, that means a provider can serve your model without being able to see your prompts, and you get a signed proof rather than having to take their word for it.

## Key facts

|  |  |
| --- | --- |
| Standard definition | Protecting data in use by computing in a hardware-based, attested trusted execution environment (Confidential Computing Consortium, as quoted by Microsoft) |
| First confidential GPU | NVIDIA H100 (per NVIDIA, September 24, 2024) |
| Azure confidential H100 VMs | Generally available September 24, 2024, in East US2 and West Europe |
| Google Cloud confidential GPU VMs | A3 High with H100 on Intel TDX; G4 with RTX PRO 6000 on AMD SEV (docs updated December 17, 2026) |
| Apple Private Cloud Compute | Announced June 10, 2024; Apple silicon servers, public transparency log |
| Cohere Model Vault, Encrypted tier | Live September 16, 2026, at no added cost (per VentureBeat) |
| OpenAI Private Intelligence | Announced at DevDay 2026; Private Inference in alpha with a small group of customers since November 2026, with no general release date ([Unite.AI](https://www.unite.ai/openai-begins-limited-customer-trials-of-alpha-private-inference/)) |
| Main limits | Side-channel, supply-chain and physical attacks; trust rests with the chip maker (EDPS) |

## What is confidential computing?

Confidential computing protects data while it's being used. The Confidential Computing Consortium, an industry group, defines it as protecting data in use by computing in a hardware-based, attested trusted execution environment. Microsoft, a founding member, quotes that definition on its overview page, and says that when it's properly configured, Microsoft can't access unencrypted customer data.

A trusted execution environment, or TEE, is a sealed-off area of a chip, where the memory is encrypted, debugging is switched off, and the operating system, hypervisor (the software that runs virtual machines) and cloud operator are kept out. The EDPS, the EU's data protection supervisor, lists the three core properties as data confidentiality, data integrity and code integrity.

The other half is attestation: a signed report from the hardware that says exactly what software is running. You check it before you hand over any data.

If you already know this: the hard part for AI was the GPU. CPU enclaves have existed for years, but models run on accelerators, so the protected area has to span the CPU, the GPU and the link between them.

## How does confidential computing work for AI inference?

Your prompt is encrypted on your side and can only be decrypted inside a verified TEE. Microsoft's technical write-up of Azure AI Confidential Inferencing is the clearest public example of the full chain:

1. **Hardware.** Azure confidential GPU VMs combine AMD SEV-SNP on 4th Gen EPYC processors with NVIDIA H100 GPUs in confidential mode, forming one TEE across CPU and GPU.
2. **Attestation.** The CPU and GPU each produce evidence of what's running. Clients can check it before sending a request.
3. **Encrypted transport.** Prompts are wrapped using Oblivious HTTP, so load balancers and front-end servers only see ciphertext.
4. **Key release.** A key management service hands decryption keys only to machines that pass a release policy.
5. **Transparency ledger.** An append-only log records which containers and models were deployed, so clients and auditors can check what processed their requests.

![Flow diagram of confidential inference. The client checks an attestation, then encrypts its prompt. Load balancers and the cloud host only see ciphertext. A key service releases the decryption key only to a trusted execution environment spanning CPU and GPU whose measurements match policy. The model runs inside it, and the response is encrypted back to the client.](https://lowob.com/research/what-is-confidential-computing-for-ai/lowob-confidential-inference-flow.svg)

Anthropic's June 2025 research design follows the same principle in its own words, which is that sensitive data should stay encrypted except at the point where it's processed. In its sketch, a small trusted loader decrypts inputs, passes them to the accelerator and returns encrypted results, and a key server releases keys only to environments it can verify. It also protects model weights, which matter to providers as much as prompts matter to customers.

## Who offers confidential computing for AI?

The clouds sell the hardware, and a smaller group of AI providers sell confidential inference on top of it. This table is built from vendor documentation and press coverage as of November 2026, with Google's docs and OpenAI's status read again in December, and the products weren't tested hands-on.

| Provider | What's offered | Hardware | Status (as published) |
| --- | --- | --- | --- |
| Microsoft Azure | Confidential GPU VMs (NCC H100 v5); Azure AI Confidential Inferencing | AMD SEV-SNP + NVIDIA H100 | VMs GA since Sept 2024; inferencing described as preview in Microsoft's write-up |
| Google Cloud | Confidential VMs with GPUs; Confidential Space with H100; open-source prompt encryption SDKs | Intel TDX + H100 (A3 High); AMD SEV + RTX PRO 6000 (G4) | Confidential Space with H100 GA; G4 listed as preview in the June 2026 post, and the December docs give no status; B200 and GB300 for eligible customers |
| Apple | Private Cloud Compute for Apple Intelligence | Apple silicon with Secure Enclave; a Google Cloud collaboration announced June 2026 | Live for Apple's own features, with no cloud service for sale |
| Cohere | Model Vault Encrypted tier for dedicated models | Intel TDX or AMD SEV-SNP + NVIDIA GPUs in confidential mode | Live Sept 16, 2026, no added cost (VentureBeat) |
| OpenAI | Private Intelligence: Private Safety Processing now, Private Inference next | Not named in coverage | Announced DevDay 2026; Private Inference in alpha with a small group of customers ([Unite.AI](https://www.unite.ai/openai-begins-limited-customer-trials-of-alpha-private-inference/), November 2026) |
| Anthropic | Confidential inference research design | Not tied to a named chip | Research, June 2025; implementation in progress per Anthropic |

There are two things to notice. First, Apple's design makes a useful checklist for any vendor, with no privileged runtime access (no remote shell, even during outages), stateless processing, and verifiable transparency, where devices only send requests to servers whose software appears in a public log. Second, Google's G4 docs note an NVIDIA confidential computing license fee on top of the VM, so confidential isn't always free.

## When do regulated buyers ask for it?

They ask for it when a policy promise stops being enough. Most AI buyers start with contract terms, meaning no training on their data and [zero data retention](https://lowob.com/research/what-is-zero-data-retention/). Confidential computing comes up when the buyer's risk team goes past "will you store it?" and asks the sharper question, "can anyone at your company, or your cloud, read it while it's processed?"

Vendor and regulator material names these cases:

- **Banks and financial services.** NVIDIA's launch post names multiparty clean rooms for financial analytics. Google's June 2026 post cites a provider giving financial institutions on-prem-level security through a SaaS model.
- **Hospitals and health data.** Cohere aims its Encrypted tier at banks, hospitals and public-sector teams. The EDPS says it can lower the risk of unlawful access to financial or health data.
- **Source code, legal documents and unpublished research.** VentureBeat reports these as the data OpenAI's Private Intelligence is aimed at.
- **Cross-border processing.** The EDPS says it can ease compliance with transfer rules when infrastructure sits in countries without an adequacy decision. That makes it a companion to [data residency](https://lowob.com/research/what-is-data-residency-for-ai/), and you still need both.

### How it compares with the other answers to "where does our data go?"

| Control | What it promises | How you verify it | What it doesn't cover |
| --- | --- | --- | --- |
| Zero data retention | Prompts aren't stored after the response | Contract and audit reports | Who can see data during processing |
| Data residency | Data is processed and stored in a named region | Contract, region settings | Who inside that region can see it |
| Confidential computing | Data can't be read by the host while processed | Hardware attestation, transparency logs | Side channels, chip supply chain, the app around the model |

**lowob**'s view is that a retention promise is only as good as the systems behind it, so for sensitive data, proof is worth more than policy. For a recent example of a retention promise under pressure, see the write-up of the [OpenRouter zero data retention incident](https://lowob.com/news/openrouter-zero-data-retention-incident/).

## What are the limits?

It narrows who can see your data, but it doesn't make you invulnerable. The EDPS says that depending on the product, TEEs generally offer weak protection against supply-chain attacks, side-channel attacks (leaking data through timing or power use), sophisticated physical attacks and availability attacks. In the end, you're trusting the hardware manufacturer. The EDPS also lists performance overhead and cost as reasons deployment has been limited.

The vendors point out their own gaps too:

- **Accelerator support is uneven.** Anthropic's design notes that not all accelerators fully support confidential computing yet, and that until they do, providers still have to secure the physical data center and hypervisor.
- **Proprietary code limits transparency.** Microsoft notes that source-level transparency isn't always possible with proprietary inference code, and that some side effects, such as billing based on completion size, remain under research.
- **Scope is narrow.** Microsoft's design listed confidential retrieval, fine-tuning and pre-training as future expansions, and none of them is a current feature. So the model call can be protected while the rest of your pipeline isn't.

### A worked example (illustrative)

Illustrative scenario: a health-tech company wants to summarize patient notes with a hosted model. With zero data retention alone, its security team has to trust that nobody at the provider or cloud looks at notes during processing. With confidential inference, the client checks the attestation, encrypts each note to keys only a verified TEE can use, and keeps the attestation reports as audit evidence. The company still has to handle its own retrieval database, the logs in its own app, and who inside the company can see the outputs, since the model call is sealed but the workflow around it isn't.

## What lowob would do

1. **Classify the data first.** List which prompts contain regulated or crown-jewel data, and if none do, zero data retention and good contract terms are probably enough.
2. **Ask vendors three questions:** Is inference running in a TEE that spans CPU and GPU? Can we verify the attestation ourselves? Is there a public log of the software that's allowed to receive keys?
3. **Check the current status.** Several of the offerings above were described as preview or alpha, so ask for the current availability, regions and models in writing.
4. **Price it.** Ask whether there's a premium, a license fee or a dedicated-capacity requirement.
5. **Write it into the security review.** Add attestation evidence to your vendor file, alongside retention and residency terms.
6. **If you're the vendor,** put a one-page answer on your trust page now. Regulated buyers will ask, and a clear "yes, here's how to verify" or "not yet, here's the date" is much better than silence.

## Common questions

### What is confidential inference?

Confidential inference is running an AI model inside a trusted execution environment so prompts and outputs stay encrypted everywhere except inside that protected hardware. The client can check a signed attestation before sending data, and the operator can't read what's being processed.

### Is confidential computing the same as zero data retention?

No. Zero data retention is a policy promise that a provider won't store your prompts, while confidential computing is a technical control that stops the provider from reading them while they're processed, and it comes with cryptographic proof. For regulated data, you'll often want both.

### What is a trusted execution environment?

A trusted execution environment, or TEE, is an isolated area of a processor where memory is encrypted and protected from the operating system, the hypervisor and the cloud operator. It can prove what code it's running through a signed report called an attestation.

### Do GPUs support confidential computing?

Some do. NVIDIA's H100 was the first GPU to support it, and Azure made confidential H100 VMs generally available in September 2024. Google Cloud offers confidential VMs with H100 and RTX PRO 6000 GPUs, and limits B200 and GB300 access to eligible customers.

### Which AI providers offer confidential inference?

Cohere offers an Encrypted tier of Model Vault, and Microsoft has described Azure AI Confidential Inferencing, both as of November 2026. OpenAI's Private Inference was in alpha with a small group of customers as of late November, with no general release date, and Anthropic has published a research design. Check each vendor's current status before you rely on it.

### Does confidential computing stop every attack?

No. The EDPS notes it generally offers weak protection against side-channel, supply-chain and sophisticated physical attacks, and that trust in the end rests with the chip maker. It narrows who can see your data without removing all risk.

### Does confidential computing slow AI down or cost more?

It can, and the EDPS lists performance overhead and cost as reasons adoption has been limited. Pricing varies. VentureBeat reports that Cohere's Encrypted tier comes at no added cost, while Google charges an NVIDIA license fee on confidential RTX PRO 6000 VMs.

### When do buyers ask for confidential computing?

Usually when the data is regulated or highly sensitive, such as health records, financial data, source code or legal documents, and when a policy promise isn't enough. It also comes up when data would be processed in a country the buyer's regulator doesn't consider adequate.

## Next move

This week, send your AI vendors the three questions in step 2, and file the answers next to your retention terms. For background, see [zero data retention](https://lowob.com/research/what-is-zero-data-retention/) and [data residency for AI](https://lowob.com/research/what-is-data-residency-for-ai/).

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Microsoft Learn: What is confidential computing? (updated 2026)](https://learn.microsoft.com/en-us/azure/confidential-computing/overview)
- [Microsoft Tech Community: Azure AI Confidential Inferencing technical deep dive (September 24, 2024, updated December 16, 2025)](https://techcommunity.microsoft.com/blog/azure-ai-services-blog/azure-ai-confidential-inferencing-technical-deep-dive/4253150)
- [NVIDIA: H100 GPUs in Azure confidential VMs now generally available (September 24, 2024)](https://blogs.nvidia.com/blog/azure-confidential-vm-h100-general-availability)
- [Google Cloud: Verifiable trust in the AI era, what's new in confidential computing (June 23, 2026)](https://cloud.google.com/blog/products/identity-security/verifiable-trust-in-the-ai-era-whats-new-in-confidential-computing)
- [Google Cloud docs: Create a Confidential VM instance with GPU (updated December 17, 2026)](https://docs.cloud.google.com/confidential-computing/confidential-vm/docs/create-a-confidential-vm-instance-with-gpu)
- [Apple Security Research: Private Cloud Compute (June 10, 2024)](https://security.apple.com/blog/private-cloud-compute/)
- [Anthropic: Confidential inference via trusted virtual machines (June 18, 2025)](https://www.anthropic.com/research/confidential-inference-trusted-vms)
- [VentureBeat: Cohere's Model Vault now encrypts AI inference (September 16, 2026)](https://venturebeat.com/data/coheres-model-vault-now-encrypts-ai-inference-so-even-cohere-cannot-see-enterprise-customers-data)
- [VentureBeat: OpenAI's new Private Intelligence (September 29, 2026)](https://venturebeat.com/ai/openais-new-private-intelligence-targets-a-growing-enterprise-concern-who-can-see-your-ai-data/)
- [EDPS TechSonar: Confidential computing](https://www.edps.europa.eu/data-protection/technology-monitoring/techsonar/confidential-computing)

[Unite.AI: OpenAI begins limited customer trials of Private Inference (November 2026)](https://www.unite.ai/openai-begins-limited-customer-trials-of-alpha-private-inference/)

Last checked November 28, 2026. Google's GPU docs and OpenAI's Private Inference status were checked again on December 23, 2026. Written by **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Confidential Computing for AI? How Confidential Inference Works. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/what-is-confidential-computing-for-ai/](https://lowob.com/research/what-is-confidential-computing-for-ai/)

BibTeX

```
@online{lowob2026whatisconfidentialcomput,
  author  = {{lowob RESEARCH}},
  title   = {What Is Confidential Computing for AI? How Confidential Inference Works},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-12-08},
  url     = {https://lowob.com/research/what-is-confidential-computing-for-ai/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Updated OpenAI's Private Inference to alpha with a small group of customers, and corrected the opening to say prompts are readable only inside the protected hardware.
- Nov 29, 2026: First published.
