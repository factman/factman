import { RenderMode, type ServerRoute } from '@angular/ssr';
import { projects } from '@data/projects';
import { services } from '@data/services';

/**
 * Every route is prerendered at build time (FR-01), including each service and project slug.
 */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'services', renderMode: RenderMode.Prerender },
  {
    path: 'services/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => services.map(({ slug }) => ({ slug })),
  },
  { path: 'projects', renderMode: RenderMode.Prerender },
  {
    path: 'projects/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => projects.map(({ slug }) => ({ slug })),
  },
  { path: 'blog', renderMode: RenderMode.Prerender },
  { path: 'privacy', renderMode: RenderMode.Prerender },
  { path: '404', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Prerender },
];
