import type { Project, Projects } from '@shared';

import projectsJson from '../../data/projects.json';
import { projectsByRecency } from './selectors';

/** Projects from `src/data/projects.json`, newest first (schema-validated by `pnpm data:validate`). */
export const projects: readonly Project[] = projectsByRecency(projectsJson as Projects);
