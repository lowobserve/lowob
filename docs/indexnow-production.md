# IndexNow after a Lowob production deployment

## Wrangler release procedure

Use the production wrapper from a checkout of these tools. Give it the Wrangler config of the reviewed, complete deployable artifact. Keep the state file in a persistent release directory outside `dist/`. Use the same state file for each production release.

```sh
python3 tools/deploy_production.py plan \
  --config "$APPROVED_RELEASE/wrangler.jsonc" --state "$INDEXNOW_STATE"

python3 tools/deploy_production.py publish \
  --config "$APPROVED_RELEASE/wrangler.jsonc" --state "$INDEXNOW_STATE" \
  --message 'Publish reviewed Lowob release'
```

The wrapper compares the last deployed release's public sitemap URLs and redirect rules with the approved artifact. Content hashes identify modified pages independently of sitemap dates. Redirect comparisons include the status and destination. Previously listed URLs remain tracked while a staged file still serves them. Redirect patterns resolve against known URLs. An unexpanded pattern has no URL to send. Cloudflare zone rules outside the staged artifact need direct review when they change. [Cloudflare static redirects](https://developers.cloudflare.com/workers/static-assets/redirects/)

The wrapper uploads the approved version and checks that production still points to the recorded baseline before promoting it. It waits for the uploaded version to receive 100% of traffic. It then verifies the live key and the changed pages, redirects and deletions before submitting a batch. The preview command stays separate from this production entry point. Ordinary static dependencies outside the sitemap, such as CSS, are outside the automatic crawl list. [Cloudflare deployments](https://developers.cloudflare.com/workers/versions-and-deployments/)

## State and recovery

The initial state was seeded from the live Updates 9 and 10 artifact, Cloudflare version `de7f4755-823d-40f9-ba6e-c329b2e5914f`. It records 1,370 pages and 1,704 redirect sources. The initial check verified representative live HTML against that artifact. For a later bootstrap, point `initialize` at the artifact that is already serving production and use the active deployment status. The wrapper checks the version again before any promotion.

```sh
python3 tools/deploy_production.py initialize \
  --config "$ACTIVE_RELEASE/wrangler.jsonc" --state "$INDEXNOW_STATE"
```

If the deployment succeeds and a live check or IndexNow request fails, the state keeps the pending changes. Retry using the same artifact and state file. A later `publish` also resumes a pending batch for the live version before starting a new release. Successful batches are checkpointed. A connection failure before the response can leave receipt uncertain. HTTP 202 records receipt with key validation pending. [IndexNow response codes](https://www.indexnow.org/documentation)

```sh
python3 tools/deploy_production.py retry \
  --config "$ACTIVE_RELEASE/wrangler.jsonc" --state "$INDEXNOW_STATE"
```

## Cloudflare Git builds

The recent production releases were promoted directly with Wrangler. GitHub `main` is older than the live artifact, and Cloudflare Workers Builds has independently deployed commits from `main`. The automation branch carries the manual production entry point and runs its tests in GitHub CI. Before routing Git-triggered production through it, reconcile the Git source with the live release and give the production runner access to the same durable state. Configure the wrapper as the production Deploy command on that runner and keep the preview command separate. A per-build temporary state file cannot track earlier releases or interrupted submissions. [Cloudflare Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)

## Verification

- Nine automated tests cover URL classification, preview exclusion, Cloudflare edge scripts, failed promotions, full-traffic verification and batch retry. The existing metadata and indexing safeguard checks also passed.
- Comparing the current live artifact with itself produced zero URLs. Comparing Update 8 with Updates 9 and 10 found 1,342 modified pages, 28 new pages and 44 changed redirect paths. The live sample matched 344 outcomes, including all 28 new pages and all 44 redirect paths. The deletion path was verified with fixtures.
- The earlier manual submission returned HTTP 200 for its 314 URLs. The workflow tests simulated publication and IndexNow responses. The live verification used read-only requests.
