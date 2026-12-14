import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LINKS } from './data/links';
import { Footer } from './ui/footer';
import { Header } from './ui/header';
import { SocialRail } from './ui/social-rail';
import { WhatsappFab } from './ui/whatsapp-fab';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, Header, Footer, SocialRail, WhatsappFab],
  template: `
    <app-header [links]="links" />
    <main class="relative z-10 min-h-[calc(100dvh-4rem)] bg-canvas">
      <router-outlet />
    </main>
    <app-footer [navLinks]="links" />
    <app-social-rail />
    <app-whatsapp-fab class="md:hidden" />
  `,
})
export class App {
  protected readonly links = LINKS;
}
