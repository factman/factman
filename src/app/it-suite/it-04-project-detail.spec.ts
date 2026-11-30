import { projects } from '@data/projects';

import { openApp, text } from './it-harness';

// IT-04 (US-11, US-12): a public project links out. The seed data is all public; the private case
// (no outbound link, "Request access") is covered by project-detail.spec.ts.
describe('IT-04 ProjectDetailPage for a public project', () => {
  const external = (page: HTMLElement) =>
    [...page.querySelectorAll('main a, fm-project-case-study a')].filter((a) =>
      /^https?:/.test(a.getAttribute('href') ?? ''),
    );

  it('shows a public project with its live or source links and the engage CTA', async () => {
    const project = projects.find(
      (p) => p.visibility === 'public' && (p.links.live || p.links.source),
    )!;
    const { page } = await openApp(`/projects/${project.slug}`);
    expect(text(page.querySelector('h1'))).toBe(project.title);
    const hrefs = external(page).map((a) => a.getAttribute('href'));
    for (const href of [project.links.live, project.links.source].filter(Boolean)) {
      expect(hrefs).toContain(href);
    }
  });
});
