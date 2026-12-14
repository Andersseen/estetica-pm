import type { Routes } from '@angular/router';
import {
  ForgeAdminLayoutComponent,
  ForgeUsersWorkspaceComponent,
  forgeAdminAuthRoutes,
  forgeAdminContentRoutes,
} from '@forge-cms/admin';
import { forgeAuthGuard } from '@forge-cms/angular';

export const ADMIN_ROUTES: Routes = [
  ...forgeAdminAuthRoutes(),
  {
    path: '',
    component: ForgeAdminLayoutComponent,
    canActivate: [forgeAuthGuard()],
    data: {
      config: {
        title: 'Paloma Molero',
        collections: [{ slug: 'tarifas' }],
        nav: [
          {
            items: [
              { label: 'Precios', routerLink: '/admin/collections/tarifas', icon: 'collections' },
              {
                label: 'Usuarios',
                routerLink: '/admin/users',
                icon: 'users',
                adminOnly: true,
                exact: true,
              },
            ],
          },
        ],
      },
    },
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'collections/tarifas' },
      ...forgeAdminContentRoutes(),
      {
        path: 'users',
        component: ForgeUsersWorkspaceComponent,
        canActivate: [forgeAuthGuard({ roles: ['admin'] })],
      },
    ],
  },
];
