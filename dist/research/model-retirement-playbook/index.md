# The Model Retirement Playbook: Switch Models Without Breaking Production

Source: https://lowob.com/research/model-retirement-playbook/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Revenue

> Summary: A two-week routine for moving off a retiring AI model: inventory, test set, side-by-side run, cost check, flagged switch. With a checklist you can copy.

**To switch off a retiring model safely, inventory every place it's called, run a fixed test set on the replacement, compare quality, length, latency and cost per task, then switch behind a flag and watch a week of real traffic.** With a test set and a gateway in place, a retirement becomes a routine release.

**IN SHORT:** OpenAI, Anthropic, Mistral and Inception have retirement dates between December 28, 2026 and January 22, 2027 ([**lowob**'s calendar](https://lowob.com/research/ai-model-retirement-calendar/)). If your model names are in one place and you've got a test set ready, your team won't really notice when one comes around, and this is the routine **lowob** recommends.

To work out when to start, count back two weeks from the date. OpenAI's gpt-4o and gpt-4.1 text models retire on January 14, 2027, so Day 1 is December 31, 2026 at the latest. Claude Opus 4.5 goes on January 22, which makes it January 8. Inception's Mercury API stops on December 28, 2026 and Mistral's Codestral 25.08 on December 31, so Day 1 for those was December 14 and December 17, and neither vendor names a replacement. If you've missed the start date, run the side-by-side test on your busiest feature first and move the rest once that one holds up. These dates come from [**lowob**'s calendar](https://lowob.com/research/ai-model-retirement-calendar/), which says when each vendor was last checked, and the vendors can still change them.

## Key facts

|  |  |
| --- | --- |
| Typical notice | About two to six months for recent retirements, though Mercury and Codestral 25.08 got about one |
| Time needed with this routine | About two weeks elapsed, a few days of work |
| What to compare | Quality on your tasks, output length, latency, cost per finished task |
| Minimum test set | 50 real inputs; 200 is better |
| Tooling | A gateway or single config, an eval tool, a feature flag |

![Key numbers: About two to six months of notice, and about one for two recent retirements; About two weeks elapsed, a few days of work; Quality on your tasks, output length, latency, cost per finished task; 50 real inputs; 200 is better](https://lowob.com/assets/research/visuals/model-retirement-playbook-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## Week 1: find, test, decide

**Day 1, inventory.** Search your code, configs, prompts and no-code tools for the model ID, then list every feature, its daily volume and who owns it.

**Day 2, assemble the test set.** Pull 50 to 200 real inputs from your logs, covering easy cases, hard cases and known past failures. For each one, keep the output you were happy with.

**Days 3 and 4, side-by-side run.** Run the set on the old model, the named replacement and one or two alternatives, and score them like this:

| Check | How |
| --- | --- |
| Quality | Human review of a sample, plus an LLM-as-judge pass against your known-good outputs |
| Format | Does anything that parses the output still parse? |
| Length and tone | Word count and a quick read; newer models often run longer |
| Latency | Median and slow-case response time |
| Cost per task | Tokens used times price, per finished task, including retries |

**Day 5, decide.** Pick the model, note why, and record the decision with its evidence so you've got somewhere to start from at the next retirement.

## Week 2: switch and watch

1. Adjust your prompts for the new model, where shorter and more direct instructions often help.
2. Switch behind a flag for 10% of traffic, then 50%, then 100%.
3. Watch error rates, user complaints, output length and spend daily.
4. Remove the old model ID from config once you've been at 100% for a week, or on the retirement date if that comes first, because calls to it will fail after that.
5. Tell customers if they'll notice a change.

## The checklist

- [ ] Every call site found and listed
- [ ] Test set of 50+ real inputs with known-good outputs
- [ ] Replacement and one alternative tested
- [ ] Cost per task compared, as well as price per token
- [ ] Decision recorded with evidence
- [ ] Switch behind a flag, staged
- [ ] Old ID removed, calendar updated for the next retirement

## Common questions

### How long should a model switch take?

If your team already has a test set and a gateway, it's a few days of work spread over two weeks, and most of that time is waiting for real traffic to confirm things. Without them, plan on several weeks.

### Should I always move to the vendor's named replacement?

No. Test it, but also test one cheaper model and one from another vendor, since a retirement is a free chance to shop around again.

### What if the replacement is worse for my task?

Look at prompt changes first, because newer models often need shorter, more direct instructions. If it's still worse, try another vendor or an open-weight model you host.

### Do I need to tell customers?

Yes, if output style, speed or price changes in a way they'll notice. Sending a short note before the switch builds more trust than explaining it afterwards.

In this series · Model retirement

- [AI Model Retirement Calendar](https://lowob.com/research/ai-model-retirement-calendar/) Calendar hub
- [What Is a Model Deprecation, and How Do You Plan for One?](https://lowob.com/research/what-is-model-deprecation/) Definition

## Next move

Check the [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/). If any of your models retires in the next month, start Day 1 now, since the routine takes about two weeks.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations)
- [Anthropic model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) and [Inception's wind-down notice](https://docs.inceptionlabs.ai/support/wind-down)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The Model Retirement Playbook: Switch Models Without Breaking Production. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/model-retirement-playbook/](https://lowob.com/research/model-retirement-playbook/)

BibTeX

```
@online{lowob2026modelretirementplaybook,
  author  = {{lowob RESEARCH}},
  title   = {The Model Retirement Playbook: Switch Models Without Breaking Production},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/model-retirement-playbook/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added Mistral's Codestral 25.08, which retires December 31, 2026, and its start date.
- December 23, 2026: Added start dates for the next retirements and linked Inception's notice.
- Nov 29, 2026: First published.
