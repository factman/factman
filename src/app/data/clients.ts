import type { Client, Clients } from '@shared';

import clientsJson from '../../data/clients.json';
import { clientsByOrder } from './selectors';

/** Companies and clients from `src/data/clients.json` in display order (schema-validated by `pnpm data:validate`). */
export const clients: readonly Client[] = clientsByOrder(clientsJson as Clients);
