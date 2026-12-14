import { provideHttpClient } from '@angular/common/http';
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideFileRouter, withExtraRoutes } from '@analogjs/router';
import { provideForgeCms } from '@forge-cms/angular';
import {
  withComponentInputBinding,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';
import { provideMovement } from 'angular-movement';
import { provideVoltTheme } from '@voltui/components';
import { ADMIN_MOUNT } from './admin/admin.mount';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideFileRouter(
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
      withViewTransitions({ skipInitialTransition: true }),
      // The admin panel reads its route data as component inputs.
      withComponentInputBinding(),
      withExtraRoutes(ADMIN_MOUNT),
    ),
    provideHttpClient(),
    provideForgeCms({ baseUrl: '/api/v1', authBaseUrl: '/api/auth', credentials: 'include' }),
    provideClientHydration(withEventReplay()),
    provideMovement({ duration: '800ms', easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }),
    // No `dark` here: the script in index.html picks the mode (saved preference).
    provideVoltTheme({ color: 'volt', style: 'sharp' }),
  ],
};
