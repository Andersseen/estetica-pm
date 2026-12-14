import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { VoltNativeButton } from '@voltui/components';
import { LmnBars3Icon } from 'lumen-icons/bars-3';
import { LmnChevronDownIcon } from 'lumen-icons/chevron-down';
import { LmnXMarkIcon } from 'lumen-icons/x-mark';
import { NavigationLink } from '../data/links';
import { TREATMENTS_SERVICES } from '../data/treatments';
import { Logo } from './logo';
import { ThemeToggle } from './theme-toggle';

const TREATMENTS_ROUTE = '/pages/treatment';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, VoltNativeButton, LmnBars3Icon, LmnChevronDownIcon, LmnXMarkIcon, Logo, ThemeToggle],
  host: { class: 'sticky top-0 z-50 block', '(keydown.escape)': 'open.set(false)' },
  template: `
    <header class="border-b border-line bg-[color-mix(in_srgb,var(--background)_85%,transparent)] backdrop-blur-md">
      <div class="container-page flex h-16 items-center justify-between gap-4">
        <a routerLink="/" aria-label="Inicio" class="flex items-center gap-3">
          <app-logo />
          <span class="font-display text-xl font-semibold tracking-wide">Paloma Molero</span>
        </a>

        <nav class="hidden items-center gap-1 lg:flex" aria-label="Principal">
          @for (item of links(); track item.route) {
            <div class="group relative">
              <a
                [routerLink]="item.route"
                routerLinkActive="!text-ink after:!scale-x-100"
                [routerLinkActiveOptions]="{ exact: item.route === '/' }"
                class="relative flex items-center gap-1 px-3 py-2 text-sm font-medium text-soft transition-colors hover:text-ink after:absolute after:inset-x-3 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent-ink after:transition-transform"
              >
                {{ item.label }}
                @if (item.route === treatmentsRoute) { <lmn-chevron-down [size]="14" /> }
              </a>
              @if (item.route === treatmentsRoute) {
                <div class="invisible absolute left-0 top-full pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul class="w-64 rounded-xl border border-line bg-panel p-2 shadow-xl">
                    @for (t of treatments; track t.id) {
                      <li>
                        <a [routerLink]="t.route" routerLinkActive="bg-[var(--muted)]" class="block rounded-lg px-3 py-2 text-sm hover:bg-[var(--muted)]">{{ t.name }}</a>
                      </li>
                    }
                  </ul>
                </div>
              }
            </div>
          }
        </nav>

        <div class="flex items-center gap-2">
          <app-theme-toggle />
          <button
            voltButton
            variant="ghost"
            size="icon"
            class="lg:hidden"
            [ariaLabel]="open() ? 'Cerrar menú' : 'Abrir menú'"
            [ariaExpanded]="open()"
            (click)="open.set(!open())"
          >
            @if (open()) { <lmn-x-mark [size]="24" /> } @else { <lmn-bars-3 [size]="24" /> }
          </button>
        </div>
      </div>

      @if (open()) {
        <nav class="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-canvas lg:hidden" aria-label="Móvil">
          <ul class="container-page py-4">
            @for (item of links(); track item.route) {
              <li class="border-b border-line last:border-0">
                <a [routerLink]="item.route" class="block py-3 font-display text-2xl">{{ item.label }}</a>
                @if (item.route === treatmentsRoute) {
                  <ul class="grid grid-cols-2 gap-x-4 pb-3">
                    @for (t of treatments; track t.id) {
                      <li><a [routerLink]="t.route" class="block py-2 text-sm text-soft">{{ t.name }}</a></li>
                    }
                  </ul>
                }
              </li>
            }
          </ul>
        </nav>
      }
    </header>
  `,
})
export class Header {
  readonly links = input.required<NavigationLink[]>();
  protected readonly open = signal(false);
  protected readonly treatments = TREATMENTS_SERVICES;
  protected readonly treatmentsRoute = TREATMENTS_ROUTE;

  constructor() {
    inject(Router)
      .events.pipe(
        filter((e) => e instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.open.set(false);
        (globalThis.document?.activeElement as HTMLElement | null)?.blur();
      });
  }
}
