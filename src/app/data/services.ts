import type { Service, Services } from '@shared';

import servicesJson from '../../data/services.json';
import { servicesByOrder } from './selectors';

/** Services from `src/data/services.json` in display order (schema-validated by `pnpm data:validate`). */
export const services: readonly Service[] = servicesByOrder(servicesJson as Services);
