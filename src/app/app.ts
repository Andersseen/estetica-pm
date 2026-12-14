import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LINKS } from './data/links';
import { Footer } from './ui/footer';
import { Header } from './ui/header';
import { WhatsappFab } from './ui/whatsapp-fab';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, Header, Footer, WhatsappFab],
  template: `
    <app-header [links]="links" />
    <main class="min-h-[70dvh]">
      <router-outlet />
    </main>
    <app-footer [navLinks]="links" />
    <app-whatsapp-fab />
  `,
})
export class App {
  protected readonly links = LINKS;
}
