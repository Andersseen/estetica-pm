import type { Routes } from '@angular/router';

/** The admin panel is a separate chunk, so site visitors never download it. */
export const ADMIN_MOUNT: Routes = [
  { path: 'admin', loadChildren: () => import('./admin.routes').then((m) => m.ADMIN_ROUTES) },
];
