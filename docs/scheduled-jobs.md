# Scheduled jobs

Two GitHub Actions workflows run on a schedule. Each has only the permissions it needs, and each can also run by hand.

| Workflow                                                          | When              | What it does                                                                                                                                                                                                                       | Permissions                               |
| ----------------------------------------------------------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| [Link check](../.github/workflows/link-check.yml)                 | Mondays 07:00 UTC | Checks every link and asset on every page of `www.factman.dev`'s sitemap (see below). A broken link opens an issue labelled `link-check` and assigned to the repository owner, or comments on the open one. A clean run closes it. | `contents: read`, `issues: write`         |
| [Sync GitHub contributions](../.github/workflows/sync-github.yml) | Mondays 06:00 UTC | Snapshots the public contribution calendar and, when it changed, opens a pull request from `chore/sync-github` into `dev`, or updates the open one. It never commits to `dev` or `main`.                                           | `contents: write`, `pull-requests: write` |

There is no scheduled résumé rebuild. The résumé PDFs only change when the data changes, and every build runs `scripts/resume/check-resumes.ts` first. That check fails the build (CI and Vercel) while the committed PDFs in `public/resumes/` don't match the data, so a stale résumé can't be deployed. Run `pnpm build:resumes` after editing the data. The Medium sync was dropped (ETE-131): the blog reads Medium live.

## One-time setup

The sync job opens its pull request with the workflow's own token, which GitHub refuses until **Settings → Actions → General → Workflow permissions → Allow GitHub Actions to create and approve pull requests** is ticked. Without it the job pushes `chore/sync-github` and then fails on `gh pr create`; open the PR from that branch by hand. Pull requests opened with this token don't trigger the CI workflow on their own: close and reopen the PR, or push to its branch, to run CI before merging.

## Notifications

GitHub notifies the issue's assignee. The link-check issue is assigned to the repository owner, so a broken link reaches them by email and in GitHub notifications, as their notification settings allow. A failed scheduled run also sends GitHub's own "workflow run failed" email to whoever last edited the schedule.

## Run by hand

- **From the Actions tab:** open the workflow and press **Run workflow**. Link check also takes a `site` to check, such as a preview URL that doesn't need a login.
- **With the GitHub CLI:**

  ```bash
  gh workflow run link-check.yml
  ```

  ```bash
  gh workflow run link-check.yml -f site=https://www.factman.dev
  ```

  ```bash
  gh workflow run sync-github.yml
  ```

- **Locally:**

  ```bash
  pnpm links:check
  ```

  ```bash
  node tools/links/check-links.mjs --site https://www.factman.dev --report links-report.md
  ```

## Disable or enable

```bash
gh workflow disable link-check.yml
```

```bash
gh workflow enable link-check.yml
```

You can also use **Actions → the workflow → ⋯ → Disable workflow**. GitHub also disables scheduled workflows by itself after 60 days without repository activity; re-enable them the same way.

## How the link check judges a link

| Kind                                                                 | Passes when                                                           | Otherwise                                   |
| -------------------------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------- |
| Internal (same origin): pages, scripts, styles, images               | It answers `200`                                                      | Broken                                      |
| External                                                             | It answers below `400` (redirects are followed; HEAD first, then GET) | Broken                                      |
| External that refuses bots: `401`, `403`, `429`, or LinkedIn's `999` | It is listed as **unverified**                                        | Not a failure; check it by hand if in doubt |

`mailto:`, `tel:` and `#` links are skipped. The checker and its tests are in `tools/links/` (run them with `pnpm test:links`).
