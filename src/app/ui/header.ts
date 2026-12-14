import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { VoltNativeButton } from '@voltui/components';
import { LmnBars3Icon } from 'lumen-icons/bars-3';
import { LmnXMarkIcon } from 'lumen-icons/x-mark';
import { NavigationLink } from '../data/links';
import { Logo } from './logo';
import { ThemeToggle } from './theme-toggle';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, VoltNativeButton, LmnBars3Icon, LmnXMarkIcon, Logo, ThemeToggle],
  template: `
    <header class="sticky top-0 z-[100] backdrop-blur-md bg-[color-mix(in_srgb,var(--main-color)_70%,transparent)]">
      <div class="flex h-16 items-center justify-between px-4 sm:px-6">
        <div class="flex items-center gap-3">
          <button
            voltButton
            variant="ghost"
            size="icon"
            class="md:hidden"
            [ariaLabel]="open() ? 'Cerrar menú' : 'Abrir menú'"
            (click)="open.set(!open())"
          >
            @if (open()) { <lmn-x-mark [size]="24" /> } @else { <lmn-bars-3 [size]="24" /> }
          </button>
          <a routerLink="/" aria-label="Inicio" (click)="open.set(false)"><app-logo /></a>
        </div>

        <nav class="hidden md:flex gap-2" aria-label="Principal">
          @for (item of links(); track item.route) {
            <a
              [routerLink]="item.route"
              routerLinkActive="font-bold text-main-950 dark:text-main-100 bg-main-400/60"
              [routerLinkActiveOptions]="{ exact: true }"
              class="rounded-md px-4 py-2 text-sm lg:text-base text-main-900 dark:text-main-300 duration-300 ease-in hover:bg-main-400/80"
            >{{ item.label }}</a>
          }
        </nav>

        <app-theme-toggle />
      </div>

      @if (open()) {
        <nav class="md:hidden flex flex-col items-center gap-2 pb-6" aria-label="Móvil">
          @for (item of links(); track item.route) {
            <a voltButton variant="ghost" size="lg" [routerLink]="item.route" (click)="open.set(false)">{{ item.label }}</a>
          }
        </nav>
      }
    </header>
  `,
})
export class Header {
  readonly links = input.required<NavigationLink[]>();
  protected readonly open = signal(false);
}
