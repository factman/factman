# Runbook

How to deploy, roll back, and handle the jobs and checks that can fail. For setup and every script, see the [README](../README.md). For changing content, see [data-authoring.md](data-authoring.md).

## Environments

| Environment           | URL                                         | Built from        | Built by                      | Notes                                                                                                                                               |
| --------------------- | ------------------------------------------- | ----------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Production            | `www.factman.dev` (`factman.dev` redirects) | `main`            | Vercel, with `pnpm build`     | Full analytics after consent. No Storybook or reports.                                                                                              |
| Staging               | `factman.vercel.app`                        | `dev`             | CI, with `pnpm build:dev`     | Needs a Vercel team login. `noindex`. Analytics in debug mode (GA4 DebugView). Storybook at `/storybook`; reports at `/coverage` and `/playwright`. |
| Pull request previews | `factman-<hash>-eteam-apps.vercel.app`      | each pull request | CI, with `pnpm build:preview` | Needs a Vercel team login. `noindex`. No analytics. The preview comment links the reports.                                                          |

Branches:

- Work branches go into `dev` through pull requests, merged with a merge commit once CI is green.
- `main` changes only through a release pull request.
- Never force-push or rebase shared branches.

## Release to production

1. Check that `dev` is green: the last CI run on `dev` passed, and staging looks right.
2. Cut the release branch from `dev` and bump the version in `package.json`. Use semver: `0.1.0` for the launch, `0.1.1` for a fix, `0.2.0` for new features, `-beta.N` for pre-releases.

   ```bash
   git switch dev && git pull && git switch -c release/vX.Y.Z
   ```

   ```bash
   npm version X.Y.Z --no-git-tag-version
   ```

   ```bash
   git commit -am "chore(release): vX.Y.Z" && git push -u origin HEAD
   ```

3. Open a pull request into `main`. Name it "Release vX.Y.Z", and list what ships since the last release, what is unchanged and any known gaps. Merge it with a merge commit once CI is green. Vercel then builds and deploys `main` to `www.factman.dev`. It runs `resume:check --production`, so an unfilled placeholder fails the deploy.
4. Tag the release (add `--prerelease` for a beta):

   ```bash
   gh release create vX.Y.Z --target main --title vX.Y.Z --generate-notes
   ```

5. Merge `main` back into `dev`, so `dev` carries the version bump:

   ```bash
   git switch dev && git pull && git merge --no-edit origin/main && git push
   ```

6. Smoke test:

   ```bash
   curl -sI https://www.factman.dev | head -1
   ```

   ```bash
   curl -s https://www.factman.dev | grep -o '<meta name="robots"[^>]*>'
   ```

   ```bash
   curl -sI https://www.factman.dev/storybook | head -1
   ```

   ```bash
   pnpm links:check
   ```

   Expect `200` from the site, `index` in the robots tag once launched, and `404` from `/storybook`. The link check should report 0 broken links. Then open the site in a private window: the cookie prompt appears, and after "Accept all", GA4 Realtime shows the visit.

## Roll back

Production is whatever deployment Vercel has promoted, so rolling back takes seconds and needs no build:

1. **Vercel → factman → Deployments**, find the last good production deployment, open **⋯** and choose **Instant Rollback**. You can also roll back from the CLI:

   ```bash
   vercel rollback
   ```

   ```bash
   vercel promote <deployment-url>
   ```

2. After a rollback, Vercel stops assigning new `main` builds to the domain until you undo it. Fix forward on `dev`, either by reverting the bad pull request with `gh pr revert <n>` or with a fix, then cut a patch release as above. When that release is ready, go to **Deployments → the new deployment → Promote to Production**. That also ends the rollback.
3. If the bad change is data (a wrong price, a broken link), it's quicker to fix the JSON on `dev` and cut a patch release than to roll back.

## Failed jobs and checks

### The weekly link check opened an issue

The issue is labelled `link-check` and assigned to you. It lists each broken URL and the pages it appears on.

- **External link moved or gone:** update the URL in `src/data/*.json` and release.
- **Internal link 404:** a route or slug changed. Fix the link, or add a redirect in `vercel.json`.
- **Unverified hosts** (LinkedIn, X) aren't failures. Open them by hand if in doubt.

The next clean run closes the issue. To check sooner, run it by hand:

```bash
gh workflow run link-check.yml
```

See [scheduled-jobs.md](scheduled-jobs.md).

### The GitHub contributions sync pull request fails CI

The Monday workflow opens `chore/sync-github-<date>` into `dev`. If its CI fails:

1. Read the failing job. Usually the snapshot's shape changed (GitHub's markup or API) and the type check or a test caught it.
2. Run it locally with `pnpm sync:github`. Fix `scripts/github/sync-github.ts` in a normal pull request.
3. Close the sync pull request and delete its branch. Next Monday's run, or `gh workflow run sync-github.yml`, opens a fresh one.

The site keeps the last good snapshot in the meantime. The contribution graph is also behind the `contributionGraph` feature flag, which is off.

### A build fails on the résumés

`resume:check` runs before every build. It fails when the PDFs in `public/resumes/` don't match the data, when a PDF has too many pages, or, in production, when a placeholder is unfilled. To rebuild the résumés:

```bash
pnpm build:resumes
```

Then commit the PDFs and `resumes.manifest.json` together. Open the three PDFs before releasing: 2 pages maximum, selectable text, and working links. See [data-authoring.md](data-authoring.md#résumés).

### CSP errors in the console after changing `src/index.html`

Inline scripts are allowed by their hash. After editing the theme pre-paint or the GTM snippet, update the hashes in `vercel.json`:

```bash
pnpm csp:hashes
```

`tools/build/csp.test.mjs` fails while they're stale.

### A preview didn't deploy

CI deploys previews with the `VERCEL_TOKEN` secret. If it is missing or expired, the job says so. To fix it, create a new token in Vercel (Account → Tokens, scoped to the eteam-apps team) and update the repository secret:

```bash
gh secret set VERCEL_TOKEN
```

## Analytics

- How events reach GA4, and the GTM setup: [analytics/gtm-setup.md](analytics/gtm-setup.md).
- To check that analytics still works, accept analytics on staging and watch **GA4 → DebugView**.
- If what is collected changes, raise `consent.version` in `site.json`. Visitors are then asked again.

## Where things are

| Need                                                      | Look in                                                                            |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Content (projects, services, experience, contact)         | `src/data/*.json`, guide in [data-authoring.md](data-authoring.md)                 |
| Site settings, nav, analytics ids, consent, feature flags | `src/data/site.json`                                                               |
| Headers, CSP, redirects                                   | `vercel.json` (tested by `pnpm test:headers`)                                      |
| CI                                                        | `.github/workflows/ci.yml`                                                         |
| Scheduled jobs                                            | [scheduled-jobs.md](scheduled-jobs.md)                                             |
| Decisions                                                 | [adr/README.md](adr/README.md)                                                     |
| Known issues and the backlog                              | [backlog.md](backlog.md)                                                           |
| Test reports for a commit                                 | its preview, at `/coverage` and `/playwright` ([test-reports.md](test-reports.md)) |
