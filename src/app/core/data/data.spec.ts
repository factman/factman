import { Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter, Router } from '@angular/router';

import { clients } from '@data/clients';
import { projects } from '@data/projects';
import { services } from '@data/services';

import { projectResolver } from './project.resolver';
import { NOT_FOUND_PATH, serviceResolver } from './service.resolver';

@Component({ template: '{{ title }}' })
class ServicePage {
  readonly title = inject(ActivatedRoute).snapshot.data['service']?.title;
}
@Component({ template: 'not found' })
class NotFound {}

describe('data access', () => {
  it('serves the data ready-ordered: services and clients by order, projects newest first', () => {
    expect(services).toHaveLength(8);
    expect(services[0].slug).toBe('consultancy');
    expect(clients).toHaveLength(15);
    expect(clients.map((c) => c.order)).toEqual(
      [...clients.map((c) => c.order)].sort((a, b) => a - b),
    );
    expect(projects).toHaveLength(7);
    expect(projects[0].slug).toBe('factman-portfolio');
  });

  describe('projectResolver', () => {
    beforeEach(() =>
      TestBed.configureTestingModule({
        providers: [
          provideRouter([
            {
              path: 'projects/:slug',
              component: ServicePage,
              resolve: { project: projectResolver },
            },
            { path: NOT_FOUND_PATH.slice(1), component: NotFound },
          ]),
        ],
      }),
    );

    it('resolves a known slug to its project', async () => {
      const router = TestBed.inject(Router);
      await router.navigateByUrl('/projects/graphui');
      expect(router.url).toBe('/projects/graphui');
    });

    it('shows the not-found page for an unknown slug without changing the address bar', async () => {
      const router = TestBed.inject(Router);
      await router.navigateByUrl('/projects/nope');
      expect(router.routerState.snapshot.root.firstChild?.routeConfig?.path).toBe('404');
      expect(TestBed.inject(Location).path()).not.toBe(NOT_FOUND_PATH);
    });
  });

  describe('serviceResolver', () => {
    beforeEach(() =>
      TestBed.configureTestingModule({
        providers: [
          provideRouter([
            {
              path: 'services/:slug',
              component: ServicePage,
              resolve: { service: serviceResolver },
            },
            { path: NOT_FOUND_PATH.slice(1), component: NotFound },
          ]),
        ],
      }),
    );

    it('resolves a known slug to its service', async () => {
      const router = TestBed.inject(Router);
      await router.navigateByUrl('/services/devops');
      expect(router.url).toBe('/services/devops');
    });

    it('shows the not-found page for an unknown slug without changing the address bar', async () => {
      const router = TestBed.inject(Router);
      await router.navigateByUrl('/services/nope');
      expect(router.routerState.snapshot.root.firstChild?.routeConfig?.path).toBe('404');
      expect(TestBed.inject(Location).path()).not.toBe(NOT_FOUND_PATH);
    });
  });
});
