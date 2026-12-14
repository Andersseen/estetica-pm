import type { Routes } from '@angular/router';

/** El panel va en su propio chunk: los visitantes de la web no lo descargan. */
export const ADMIN_MOUNT: Routes = [
  { path: 'admin', loadChildren: () => import('./admin.routes').then((m) => m.ADMIN_ROUTES) },
];
