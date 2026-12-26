# DeepSeek Publishes a Policy That Can Hold Back Its Most Capable Models From Open-Weight Release

Source: https://lowob.com/news/deepseek-open-weight-release-policy/
Publisher: lowob (https://lowob.com/)
Published: 2026-12-05
Updated: 2026-12-23

> Summary: DeepSeek now sorts each new model into three tiers, and its most capable models may reach you only through its API. If you self-host DeepSeek, plan for it.

**IN SHORT:** DeepSeek now sorts each new model into three tiers, and its most capable models may reach you only through its API. If you self-host DeepSeek, plan for an upgrade that may not come as a download.

![Steps: Keep a second model in your plan.; Route through a gateway so you can switch without code changes.](https://lowob.com/assets/news/visuals/deepseek-open-weight-release-policy-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

## What happened

DeepSeek's policy, published in December 2026, sorts each new model into three tiers, checked separately for cyberattacks, chemical and biological risk, manipulation and loss of control. A model below the best open model available can be released as open weights (files you download and run yourself). A model that matches or beats the best open model needs extra safeguards and committee approval first. A model that matches or beats the frontier only gets released if DeepSeek's own analysis shows a clear safety margin. Its website and API are judged separately, so a model can still reach you through the API when the weights stay locked.

## Why it matters

If you self-host DeepSeek to cut costs or keep data in house, you may have planned on being able to download the next version, and that's no longer a given.

It's worth being clear about what this does and doesn't change. DeepSeek says it still intends to release open weights, and the policy as published doesn't say what happens to models that are already out. If you've downloaded a model, you have the files, and your rights come from the license that came with them. So nothing breaks this week. What changes is your upgrade path.

The tier rules also tell you which releases are most at risk. The better a new DeepSeek model is against other open models, the more approval it needs before you can download it. A small, cheap update will probably still arrive as files, while the big jump you were waiting for is the one that could stay behind the API.

So it depends on why you self-host. If it's for cost, falling back to the API may be fine and you just need to compare prices. If it's because data can't leave your systems, the API isn't a substitute, and you should have a second open model tested now. Save a copy of the weights and the license text you're running today, because that's the version you can count on.

## What lowob would do

1. Keep a second model in your plan.
2. Route through a gateway so you can switch without code changes.

## Read next

- [What Is an Open-Weight Model?](https://lowob.com/research/what-is-an-open-weight-model/)

## Go deeper

- [Build your AI stack](https://lowob.com/synapse/builder/) with the **lowob** SYNAPSE stack builder
- [White House AI Task Force Reportedly Gives Six Frontier Labs Until December 31 to Hire Outside Safety Auditors](https://lowob.com/news/white-house-ai-task-force-lab-deadlines/)

## Sources

- [DeepSeek release policy (PDF)](https://fe-static.deepseek.com/chat/transparency/b1175a43248a48eecf814aea5f31a97ee12a229b3f11fc782d68e3d89424752e.pdf)

*Checked December 5, 2026. Written by **lowob** NEWSDESK.*
