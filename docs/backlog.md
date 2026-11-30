# Known issues and backlog

What is known but not fixed at launch, and ideas for v1.1. Linear (project "Factman Website") is the source of truth. This page is the snapshot to hand over.

## Known issues

| Issue                                              | Impact                                                                                                                                              | Workaround or next step                                                                                                              |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| GTM's Preview mode (Tag Assistant) can't attach    | You can't debug tags in GTM Preview: the site's CSP and Trusted Types block Tag Assistant's scripts.                                                | Verify in GA4 DebugView on staging, where the `dev` build runs GA4 in debug mode ([analytics/gtm-setup.md](analytics/gtm-setup.md)). |
| Some meta descriptions are short                   | Detail pages use the project or service `summary`: NeoClock is 42 characters, ToDo App 53, and services 65–79. Search snippets show about 150.      | Lengthen the summaries in `projects.json` and `services.json` (ETE-133 content review).                                              |
| Light-theme field outlines are below 3:1 contrast  | Text-field borders in the light theme measure under the WCAG 1.4.11 non-text contrast ratio. The fields still have visible labels and a focus ring. | Owner decision (ETE-127): kept as designed. The change is on the unmerged branch of #145, if you want it later.                      |
| No manual screen-reader pass yet                   | Automated axe checks pass on every page, in both themes and with dialogs open (ETE-127), but no one has done a VoiceOver or NVDA walk-through.      | Do one pass on Home, a service page and the résumé preview before or soon after launch.                                              |
| Staging and previews need a Vercel login           | Anyone without access to the Vercel team can't open `factman.vercel.app` or the preview links.                                                      | Add them to the team, or share a production link.                                                                                    |
| LinkedIn and X can't be verified by the link check | Those hosts refuse bots, so the weekly check lists them as unverified.                                                                              | Open them by hand after you change the profile links.                                                                                |

## Switched off (feature flags in `site.json`)

These features are built and tested, but off. To turn one on, set its flag to `true`, check the result on staging, and release.

| Flag                | What it turns on                                                                              |
| ------------------- | --------------------------------------------------------------------------------------------- |
| `terminal`          | The interactive terminal (FR-36) and its command registry                                     |
| `contributionGraph` | The GitHub contribution graph on the home page (FR-33). The weekly sync keeps its data fresh. |
| `stackFilter`       | Category filters on the tech stack                                                            |
| `expandableRoles`   | Expandable roles in the experience timeline                                                   |
| `blogTagFilter`     | Tag filters on the blog                                                                       |
| `scrollSpy`         | Highlighting the header link of the section in view                                           |

## Ideas for v1.1

- **Speculation Rules prefetch** for likely next pages. Cancelled before launch as ETE-265; worth revisiting once there's real traffic data.
- **Blog posts on the site:** today the blog lists Medium posts, read live. Mirroring posts as prerendered pages would put them in search results under `factman.dev`.
- **Case-study pages for client work**, with screenshots and outcomes, for projects that can be shown.
- **Testimonials** from clients next to the services.
- **A GA4 dashboard** (Looker Studio) of the funnel: `scheduler_open`, then `scheduler_close` with the calendar loaded, then `service_enquiry`, by service.
- **Dark-mode OG image** and per-page OG images (project covers) instead of the one site image.

## Dropped by decision

- **Visual regression tests:** never added (ETE-125 cancelled). The suites are unit, Storybook with axe, E2E journeys and accessibility.
- **Lighthouse in CI:** removed because runner variance made it flaky. It is still available locally with `pnpm lhci` ([performance.md](performance.md)).
- **Weekly Medium sync:** the blog reads Medium live (ETE-32, ETE-102).
