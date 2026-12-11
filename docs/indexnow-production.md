# IndexNow after a production Workers Build

Cloudflare Workers Builds deploys `lowobserve/lowob` from `main`. The [IndexNow workflow](../.github/workflows/indexnow-production.yml) polls GitHub for Cloudflare's completed, successful production check for the commit. It verifies the Cloudflare app, the `lowob` Worker, the production build URL and the check suite's `main` branch. Preview builds and unsuccessful production builds cannot authorize a submission. [Cloudflare GitHub integration](https://developers.cloudflare.com/workers/ci-cd/builds/git-integration/github-integration/)

The workflow starts on `main` pushes and checks once an hour for successful deployments that need a submission. The scheduled check also covers commits pushed by workflows using `GITHUB_TOKEN`. GitHub suppresses some workflow-generated push events and check-run events. [GitHub workflow trigger behavior](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)

## Which URLs are submitted

The first run uses the last successful production commit before the workflow was added to `main`. Subsequent runs use the most recent `indexnow/production` success status on `main`'s first-parent history. It compares the two commits' checked-in `dist/` trees, so a multi-commit release or a missed run is included in the delta. The December 13 release history supplies the starting point. There is no Cloudflare version ID or workstation state to initialize.

- New and modified canonical pages come from the production sitemap and deployed file bytes. Changes to sitemap dates alone produce no submissions.
- Removed pages and changed redirects are checked by URL. Redirects are compared by status and destination. Preview paths, noindex pages and unchanged URLs are excluded.
- Before POSTing, the workflow checks the affected responses on `lowob.com` and verifies the existing public IndexNow key file. A mismatch fails the job and leaves the previous receipt in place.

## Receipts and retries

GitHub Actions serializes this workflow. It records a success status on the submitted commit after IndexNow accepts all batches, or when there are zero eligible changes. Once recorded, another run for the same commit skips submission. An unsuccessful run can be rerun from Actions or picked up by the next scheduled check. If IndexNow accepts a request and the connection fails before GitHub records the receipt, a retry can resend those URLs. HTTP 202 counts as receipt with key verification pending. [IndexNow response codes](https://www.indexnow.org/documentation)

The workflow uses the repository's built-in `GITHUB_TOKEN` to read Cloudflare checks and record the receipt. It uses the key already published by the site. Cloudflare remains responsible for builds and traffic promotion.

Run the checks with `python3 -m unittest discover -s tools -p 'test_indexnow_after_build.py'`. They exercise the release selection and URL delta with fixtures and mocked submissions.
