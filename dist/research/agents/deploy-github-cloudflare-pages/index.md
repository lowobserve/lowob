# How to deploy a website through GitHub and Cloudflare Pages with an agent

Source: https://lowob.com/research/agents/deploy-github-cloudflare-pages/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Let an agent prepare the deploy while a person merges: branch, pull request, preview checks and a rollback plan for GitHub and Cloudflare Pages.

**To deploy through GitHub and Cloudflare Pages, put the site in a repository, connect the repository to Pages, open a pull request for each change so you get a preview URL, have a person approve and merge it, and keep Pages' rollback ready.** An agent can prepare everything up to the merge: the branch, the file list, the pull request text and the checklists. It never pushes to the production branch.

**IN SHORT:** Cloudflare builds a live preview of every pull request, and anything pushed to the production branch goes live. So the safe version is that the agent writes the plan, a named person approves and merges, and you can roll back to the previous deployment in Cloudflare if something looks wrong.

## Key facts

| Fact | Detail |
| --- | --- |
| How it connects | Cloudflare's GitHub app is installed on all or selected repositories. A push to the production branch deploys, and each pull request gets its own preview deployment. Pull requests from forks get no preview URL ([Cloudflare](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/)) |
| Rollback | Pages can roll back to a previous production deployment that built successfully. Preview deployments are not valid targets, and deleted deployments cannot be restored ([Cloudflare](https://developers.cloudflare.com/pages/configuration/rollbacks/)) |
| Pages Free limits | 500 builds a month, 20,000 files per site, 25 MiB per file ([Cloudflare](https://developers.cloudflare.com/pages/platform/limits/)) |
| Protected branches | GitHub can require a set number of approving reviews and passing checks, and block force pushes and deletion. On private repositories they need a paid plan; Free covers public repositories only ([GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)) |
| GitHub Pages limits | Sites up to 1 GB, 100 GB a month soft bandwidth, 10 builds an hour soft limit; free hosting for an online business, a store or commercial SaaS isn't allowed (copy read October 27, 2026, so recheck) ([GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)) |
| Locking the agent down | In the Claude Agent SDK, pair `allowed_tools` with `permission_mode="dontAsk"`; `allowed_tools` alone does not limit `bypassPermissions` ([Claude Agent SDK permissions](https://code.claude.com/docs/en/agent-sdk/permissions)) |
| Human approval in tools | In the OpenAI Agents SDK, `needs_approval=True` on a tool pauses the run until a person approves ([OpenAI Agents SDK](https://openai.github.io/openai-agents-python/human_in_the_loop/)) |

## Copy the skill and try it

### Want this? Copy this skill

This skill takes a change pack you've already reviewed and gets the deploy ready, which means the branch, the exact files to commit, the pull request text, the preview checklist, the after-deploy checks and the rollback. A person does the merge, and the skill never pushes to the production branch. If you don't have a pack yet, start with [building a change pack with undo copies](https://lowob.com/research/agents/site-change-pack-with-undo/).

```
---
name: pages-deploy-plan
description: "Turns an approved site change pack into a safe deploy plan for a site hosted from GitHub on Cloudflare Pages: a branch name, the exact files to commit, a pull request description, a preview checklist, post-deploy checks and the rollback steps. Never merges, pushes to the production branch or deploys; a person approves the pull request. Use after a change pack is reviewed and before anything goes live."
license: CC-BY-4.0
metadata:
  author: lowob
  version: "1.0"
---
# Plan a deploy through GitHub and Cloudflare Pages

You prepare the deploy. A person merges it. Never push to the production branch, never merge, never click Deploy.

## Step 1: Check the pack
The pack must contain `new/`, `undo/` and `CHANGES.md`. If any is missing, stop and say which. Every file in `new/` must be listed in `CHANGES.md`. Flag any file that is not.

## Step 2: Prepare the branch
- Branch name: `pack-YYYY-MM-DD` (today's date, plus a short word if there are two in a day).
- List the exact files to commit and their paths in the repository. Commit nothing that is not in `CHANGES.md`.

## Step 3: Write the pull request
Title: one line, what changes. Body: what changed (from CHANGES.md), why, the pages affected with live URLs, the undo (the `undo/` files or the previous production deployment), and who must approve.

## Step 4: Preview checklist
Cloudflare Pages builds a preview URL for each pull request. List what to open on it: every changed page, the pages that share a changed header, footer or script, one page that did not change, and the 404 page. Add: no `agent:` tags or tracking snippets that were not on live; counts match their data files; links and images load.

## Step 5: After the merge
List what to check on the live site within 10 minutes: the same pages, the status code of each (200), and the date in the footer or data file if one changed.

## Step 6: Rollback
Give both routes: (1) in Cloudflare Pages, roll back to the previous production deployment; (2) in GitHub, revert the merge commit. Say which is faster.

## Output
The branch name, file list, pull request text, preview checklist, post-deploy checks and rollback. End: "Nothing has been committed, merged or deployed. A person approves the pull request."
```

### Try it in 5 minutes

- **Claude (claude.ai or desktop):** the quickest way is to paste the whole block into a new chat, then your input. To install it, save it as `SKILL.md` inside a folder named `pages-deploy-plan`, ZIP the folder, and upload it under Plugins (Add, then Upload plugin), or under Customize > Skills if your sidebar still shows that ([Claude help](https://support.claude.com/en/articles/12512180)). This needs code execution turned on. Menu names move, so check the current help article.
- **Claude Code:** save it to `.claude/skills/pages-deploy-plan/SKILL.md` in a project, or `~/.claude/skills/pages-deploy-plan/SKILL.md` for every project, then type `/pages-deploy-plan` ([Claude Code docs](https://code.claude.com/docs/en/skills)).
- **ChatGPT:** paste the block with your input, or ask "Build me a skill from this" and install it when offered ([OpenAI Academy](https://openai.com/academy/skills)). Which ChatGPT plans include skills is not confirmed as of December 20, 2026.
- **First message:** "Plan the deploy for pack-2026-12-20. Pack: new/index.html and new/tools/index.html, with undo copies and a CHANGES.md that lists both pages (date line and a corrected phone link)."

### What you should see

Tested by **lowob** on December 20, 2026, following the skill text exactly. The pack is a made-up sample: `new/index.html`, `new/tools/index.html`, matching `undo/` files, and a CHANGES.md listing the homepage phone link and the date on /tools/. A live preview-URL walkthrough on a real test repository has not been done yet.

```
Branch: pack-2026-12-20
Commit exactly: index.html, tools/index.html (both listed in CHANGES.md; nothing else in new/)

PR title: Fix homepage phone link and update the /tools/ date
PR body:
  What changed: homepage phone number and its tel: link; the Updated date on /tools/
  Why: the old number was still dialing; the date was stale
  Pages: https://example.com/ and https://example.com/tools/
  Undo: undo/ files in the pack, or roll back to the previous production deployment
  Approver: ops lead (1 approving review required)

Preview checklist (open the pull request's preview URL):
  [ ] / and /tools/ show the changes
  [ ] a page that shares the header (for example /about/) looks the same
  [ ] one unchanged page loads
  [ ] the 404 page loads
  [ ] no agent: tags or new tracking snippets in the page source
  [ ] the tel: link dials the new number

After the merge (within 10 minutes):
  [ ] both live URLs return 200 and show the change
  [ ] the Updated date on /tools/ reads December 20, 2026

Rollback:
  1. Cloudflare Pages: roll back to the previous production deployment (fastest; no git needed)
  2. GitHub: revert the merge commit and let Pages redeploy

Nothing has been committed, merged or deployed. A person approves the pull request.
```

It kept the commit to the two files listed in CHANGES.md, and it gave two ways back, with the fast one first.

### Make it yours

1. **Branch naming:** use your own pattern.
2. **Required approvals:** set how many reviews your protected branch needs. That's configured in GitHub, not by the skill.
3. **Preview checklist:** add your own must-check pages.
4. **Host:** the same skill works for any host that builds previews per pull request. Swap the rollback step.

### When it goes wrong

- The agent offers to merge or push to main. The skill says never. Turn on branch protection so the repository enforces it.
- The preview looks right but live is stale. Check the production branch name in your Pages settings (Build, Branch control) and that the merge went to it.

## How do GitHub and Cloudflare Pages fit together?

GitHub holds the files and the review, and Cloudflare builds and serves the site. Once the GitHub app is connected, a push to the production branch deploys, and every pull request from your own repository gets its own preview ([Cloudflare](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/)). That preview is your checkpoint. The agent writes the plan before it, and a person opens it, works the checklist and decides whether to merge.

![An eight-step deploy from a reviewed change pack to a live site. The agent prepares the branch, file list and pull request and Cloudflare builds a preview, then a person works the checklist, approves the merge and does the after-deploy checks.](https://lowob.com/assets/agents/deploy-github-cloudflare-pages-1.svg)

The preview is the checkpoint.

Text version of this visual

1. Input: Reviewed change pack
2. Agent step: Make branch and file list
3. Agent step: Write the pull request
4. Tool call: Cloudflare builds a preview
5. Person reviews: Work the preview checklist
6. Person approves: Person approves and merges
7. Output: Live site updated
8. Person reviews: After-deploy checks

## What does the agent prepare, and what does it never touch?

It prepares the text and the lists, and it never touches the production branch.

| The agent does | A person does |
| --- | --- |
| Names the branch and lists the exact files | Approves the pull request |
| Writes the pull request text | Merges to production |
| Writes the preview checklist | Opens the preview and ticks it |
| Writes the after-deploy checks and the rollback | Runs them after the merge |

There aren't many parts to it. The model prepares the plan, the skill gives six steps, the tools read the pack and draft the git and pull request text, and there's no memory.

![The deploy agent plans and checks; GitHub and Cloudflare do the work. The five parts of an agent and which ones are used here.](https://lowob.com/assets/agents/deploy-github-cloudflare-pages-2.svg)

The deploy agent plans and checks; GitHub and Cloudflare do the work

Text version of this visual

1. Model, used. Claude prepares the plan.
2. Instructions, used. The skill: six steps, never merge.
3. Skills, used. pages-deploy-plan.
4. Tools, used. Read the pack; git branch and pull request text.
5. Memory, not used

## What is on the preview checklist?

There are six checks. The changed pages show the change, a page that shares the header looks the same, an unchanged page loads, the 404 page loads, there are no stray `agent:` tags or tracking snippets in the source, and any link you changed works. Add the pages that matter most to you, and keep in mind that preview deployments are only for checking, since you can't roll back to one.

## How do you protect the branch so only a person merges?

Turn on GitHub branch protection for your production branch and require at least one approving review ([GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)). **lowob**'s rule of thumb is to protect the branch any time an agent can write to the repository, because then GitHub enforces the rule even if the agent ignores its instructions. On private repositories that needs a paid plan, and [groundcontrol](https://lowob.com/research/ground-control/tools/) lists GitHub Team from $4 a user a month. At Quillmoor, a made-up 12-person firm whose site is a repository built by Pages, the ops lead is the only person who can merge to production.

If you build the agent yourself, lock it to a list of tools: pair `allowed_tools` with `permission_mode="dontAsk"` in the Claude Agent SDK ([docs](https://code.claude.com/docs/en/agent-sdk/permissions)), or set `needs_approval=True` on a tool in the OpenAI Agents SDK ([docs](https://openai.github.io/openai-agents-python/human_in_the_loop/)). See [agent SDKs compared](https://lowob.com/research/agent-sdks-compared/).

![Three columns showing who does what. The agent drafts the pull request text and the preview checklist, the ops lead approves and merges, and the agent never pushes to the production branch or deletes a deployment.](https://lowob.com/assets/agents/deploy-github-cloudflare-pages-4.svg)

Branch protection makes it a rule, not a habit.

Text version of this visual

1. Runs alone: Write the pull request text: Draft
2. Runs alone: Write the preview checklist: Draft
3. Needs a person: Approve the pull request: Ops lead
4. Needs a person: Merge to production: Ops lead
5. Never: Push to the production branch: Bypasses review
6. Never: Delete a deployment: Loses a rollback target
7. Rule: Production changes only through an approved pull request.

## What should you check right after the deploy?

Check that every page you changed returns a 200 and shows the change, and that any date or number you edited reads correctly. Do it within ten minutes of the merge, because the change is live as soon as it deploys, and the sooner you roll back, the fewer visitors see the mistake.

## How do you roll back fast?

In Cloudflare Pages you roll back to the previous production deployment, and you don't need git to do it ([Cloudflare](https://developers.cloudflare.com/pages/configuration/rollbacks/)). The only valid targets are production deployments that built successfully, and deleted deployments can't be restored, so don't delete old ones. **lowob** hasn't timed a rollback on a real project. The second route is to revert the merge commit in GitHub and let Pages redeploy.

## GitHub Pages, Cloudflare Pages, Netlify or Vercel?

Pick the one your team already knows, unless that's GitHub Pages and the site is for a business, because GitHub doesn't allow it as free hosting for an online business, a store or commercial SaaS. If you're choosing fresh, [**lowob**'s hosting comparison](https://lowob.com/synapse/stack/hosting-and-deploy/) has Vercel as the top pick, mainly for Next.js sites and AI apps, and Cloudflare as the best value. The prices come from groundcontrol by **lowob**, read December 20, 2026, and the limits come from vendor docs and are dated. **lowob** hasn't checked Netlify's limits.

| Host | Price (groundcontrol) | Limits and notes |
| --- | --- | --- |
| GitHub Pages | Free | 1 GB site, 100 GB a month soft bandwidth, 10 builds an hour soft; not allowed as free hosting for an online business or commercial SaaS (copy read October 27, 2026) |
| Cloudflare | Free plan; Workers Paid is $5 a month minimum | Pages Free: 500 builds a month, 20,000 files, 25 MiB per file; per-pull-request previews; production rollback |
| Netlify | Free tier; Personal $9 a month (one member); Pro $20 a month, unlimited members | Not checked by **lowob** |
| Vercel | Hobby is free for one developer, and Pro is $20 per developer seat a month plus usage | Hobby usage is capped and you can't buy more ([**lowob** review](https://lowob.com/synapse/tools/vercel/)) |

If you're starting from scratch, look at Cloudflare Workers too, because Cloudflare's guide to moving off Pages says Workers has the broader set of features, and both have preview URLs and rollbacks ([Cloudflare](https://developers.cloudflare.com/workers/static-assets/migration-guides/migrate-from-pages/), December 23, 2026). For the agent itself, Claude Code is $20 a month ($17 annual). A deploy plan should only take a small number of tokens, though that hasn't been measured. See [Cloudflare](https://lowob.com/synapse/tools/cloudflare/), [GitHub Copilot](https://lowob.com/synapse/tools/github-copilot/) and [Claude Code](https://lowob.com/synapse/tools/claude-code/).

## What lowob would do

1. Put one small site in a repository and connect it to Pages.
2. Protect the production branch and require one approving review.
3. Run the skill on your next change pack and read the plan.
4. Open the pull request, work the preview checklist, then merge.
5. Practice one rollback on a quiet day, so you already know where the button is when you need it.
6. Want help building your first agent? **lowob** SYNAPSE engagements start from a fixed scope. [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is Cloudflare Pages free?

Yes, there's a Free plan with 500 builds a month, 20,000 files per site and 25 MiB per file. The paid price groundcontrol lists for Cloudflare, a $5 a month minimum, is for Workers Paid.

### Can I roll back a preview deployment?

No. Only successful production deployments are valid rollback targets.

### Does GitHub Pages allow a business site?

Not as free hosting. GitHub says Pages isn't intended for or allowed to be used that way for an online business, a store or commercial SaaS. That's from a copy of its page read on October 27, 2026, so check the current text.

In this series · **lowob** AGENTS · Module 4: Site management and web

- [**lowob** AGENTS: build AI agents one job at a time](https://lowob.com/research/agents/) Hub
- [How to build a website change pack from live, with undo copies](https://lowob.com/research/agents/site-change-pack-with-undo/) Site management and web
- [How to check links and watch for 404s with an agent](https://lowob.com/research/agents/link-checker-and-404-watch/) Site management and web
- [How to recheck your data on a schedule: the groundcontrol recheck, step by step](https://lowob.com/research/agents/scheduled-data-rechecks/) Site management and web
- [How to get a weekly analytics report written for you](https://lowob.com/research/agents/weekly-analytics-report-agent/) Site management and web
- [How to route website form leads to the right person with an agent](https://lowob.com/research/agents/website-forms-and-lead-routing/) Site management and web
- [How to run an accessibility check on your website with an agent](https://lowob.com/research/agents/website-accessibility-check/) Site management and web
- [How to check and fix page speed with an agent](https://lowob.com/research/agents/page-speed-check/) Site management and web
- [How to tidy up your website images and assets with an agent](https://lowob.com/research/agents/image-and-asset-tidy-up/) Site management and web
- [How to watch your website for downtime and unexpected changes](https://lowob.com/research/agents/website-uptime-and-change-alerts/) Site management and web

## Next move

Before any agent gets write access to your site's repository, protect the production branch so a merge needs a person's approval. If the site isn't in a repository yet, bring a note of where it's hosted to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-deploy-github-cloudflare-pages) Starts with a free one-hour consultation.

## Sources

- [Cloudflare Pages: GitHub integration](https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/)
- [Cloudflare Pages: rollbacks](https://developers.cloudflare.com/pages/configuration/rollbacks/)
- [Cloudflare Pages: limits](https://developers.cloudflare.com/pages/platform/limits/)
- [GitHub: protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [GitHub Pages: limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [Claude Agent SDK: permissions](https://code.claude.com/docs/en/agent-sdk/permissions)
- [OpenAI Agents SDK: human in the loop](https://openai.github.io/openai-agents-python/human_in_the_loop/)
- [Agent Skills specification](https://agentskills.io/specification)
- [Claude help: skills](https://support.claude.com/en/articles/12512180) and [Claude Code: skills](https://code.claude.com/docs/en/skills)
- [OpenAI Academy: skills](https://openai.com/academy/skills)
- groundcontrol by **lowob**, tool entries read December 20, 2026

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). How to deploy a website through GitHub and Cloudflare Pages with an agent. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/agents/deploy-github-cloudflare-pages/](https://lowob.com/research/agents/deploy-github-cloudflare-pages/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the free tiers at Netlify and Vercel, and when not to pick GitHub Pages.
- December 23, 2026: Corrected GitHub's rule on business sites, who works the preview checklist and how Cloudflare compares Pages with Workers.
- December 20, 2026: First published.
