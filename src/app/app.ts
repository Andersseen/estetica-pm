import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { LINKS } from './data/links';
import { Seo } from './seo.service';
import { BackToTop } from './ui/back-to-top';
import { Footer } from './ui/footer';
import { Header } from './ui/header';
import { SocialRail } from './ui/social-rail';
import { WhatsappFab } from './ui/whatsapp-fab';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, Header, Footer, SocialRail, WhatsappFab, BackToTop],
  template: `
    @if (isAdmin()) {
      <router-outlet />
    } @else {
      <app-header [links]="links" />
      <main class="relative z-10 min-h-[calc(100dvh-4rem)] bg-canvas">
        <router-outlet />
      </main>
      <app-footer [navLinks]="links" />
      <app-social-rail />
      <app-whatsapp-fab />
      <app-back-to-top />
    }
  `,
})
export class App {
  private readonly router = inject(Router);

  protected readonly links = LINKS;

  constructor() {
    // Created with the app so it sees the first navigation.
    inject(Seo);
  }
  /** The admin panel has its own header and navigation. */
  protected readonly isAdmin = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects.startsWith('/admin')),
    ),
    { initialValue: false },
  );
}
