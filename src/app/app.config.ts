import { provideHttpClient } from '@angular/common/http';
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideFileRouter } from '@analogjs/router';
import { withInMemoryScrolling, withViewTransitions } from '@angular/router';
import { provideMovement } from 'angular-movement';
import { provideVoltTheme } from '@voltui/components';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideFileRouter(
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
      withViewTransitions({ skipInitialTransition: true }),
    ),
    provideHttpClient(),
    provideClientHydration(withEventReplay()),
    provideMovement({ duration: '800ms', easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }),
    // Sin `dark`: el modo lo decide el script de index.html (preferencia guardada).
    provideVoltTheme({ color: 'volt', style: 'sharp' }),
  ],
};
