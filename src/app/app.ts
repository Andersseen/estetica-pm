import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LINKS } from './data/links';
import { Footer } from './ui/footer';
import { Header } from './ui/header';
import { StickyIcons } from './ui/sticky-icons';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, Header, StickyIcons, Footer],
  template: `
    <app-header [links]="links" />
    <app-sticky-icons />
    <main class="relative z-10 min-h-screen" style="background: var(--main-color)">
      <router-outlet />
    </main>
    <app-footer [navLinks]="links" />
  `,
})
export class App {
  protected readonly links = LINKS;
}
