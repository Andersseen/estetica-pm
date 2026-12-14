import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  VoltDrawer,
  VoltDrawerClose,
  VoltDrawerContent,
  VoltDrawerOverlay,
  VoltDrawerTitle,
  VoltNativeButton,
  VoltNavigationMenu,
  VoltNavigationMenuContent,
  VoltNavigationMenuContentItem,
  VoltNavigationMenuItem,
  VoltNavigationMenuLink,
  VoltNavigationMenuList,
  VoltNavigationMenuTrigger,
} from '@voltui/components';
import { MoveAnimateDirective } from 'angular-movement';
import { LmnBars3Icon } from 'lumen-icons/bars-3';
import { LmnXMarkIcon } from 'lumen-icons/x-mark';
import { NavigationLink } from '../data/links';
import { TREATMENTS_SERVICES } from '../data/treatments';
import { Logo } from './logo';
import { ThemeToggle } from './theme-toggle';

const TREATMENTS_ROUTE = '/pages/treatment';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    RouterLinkActive,
    VoltNativeButton,
    VoltNavigationMenu,
    VoltNavigationMenuList,
    VoltNavigationMenuItem,
    VoltNavigationMenuTrigger,
    VoltNavigationMenuContent,
    VoltNavigationMenuContentItem,
    VoltNavigationMenuLink,
    VoltDrawer,
    VoltDrawerOverlay,
    VoltDrawerContent,
    VoltDrawerTitle,
    VoltDrawerClose,
    MoveAnimateDirective,
    LmnBars3Icon,
    LmnXMarkIcon,
    Logo,
    ThemeToggle,
  ],
  // The background and blur sit on the host: its `view-transition-name` would stop a child from blurring the page.
  host: {
    class:
      'sticky top-0 z-50 block border-b border-line bg-[color-mix(in_srgb,var(--background)_85%,transparent)] backdrop-blur-md',
  },
  template: `
    <header>
      <div class="container-page flex h-16 items-center justify-between gap-4">
        <a routerLink="/" aria-label="Inicio" class="flex items-center gap-3">
          <app-logo />
          <span class="font-display text-xl font-semibold tracking-wide">Paloma Molero</span>
        </a>

        <volt-navigation-menu aria-label="Principal" variant="underline" class="hidden lg:flex">
          <volt-navigation-menu-list>
            @for (item of links(); track item.route) {
              <volt-navigation-menu-item>
                @if (item.route === treatmentsRoute) {
                  <volt-navigation-menu-trigger [content]="panel">{{ item.label }}</volt-navigation-menu-trigger>
                } @else {
                  <a
                    voltNavigationMenuLink
                    [routerLink]="item.route"
                    routerLinkActive
                    [routerLinkActiveOptions]="{ exact: true }"
                    #rla="routerLinkActive"
                    [active]="rla.isActive"
                    >{{ item.label }}</a
                  >
                }
              </volt-navigation-menu-item>
            }
          </volt-navigation-menu-list>
        </volt-navigation-menu>

        <ng-template #panel>
          <volt-navigation-menu-content>
            <volt-navigation-menu-content-item>
              <a [routerLink]="treatmentsRoute">Ver todos los tratamientos</a>
            </volt-navigation-menu-content-item>
            @for (t of treatments; track t.id) {
              <volt-navigation-menu-content-item>
                <a [routerLink]="t.route">{{ t.name }}</a>
              </volt-navigation-menu-content-item>
            }
          </volt-navigation-menu-content>
        </ng-template>

        <div class="flex items-center gap-2">
          <app-theme-toggle />
          <button voltButton variant="ghost" size="icon" class="lg:hidden" aria-label="Abrir menú" [voltDrawer]="menu">
            <lmn-bars-3 [size]="24" />
          </button>
        </div>
      </div>
    </header>

    <ng-template #menu let-close="close">
      <div voltDrawerOverlay class="menu-overlay"></div>
      <div voltDrawerContent side="right" class="menu-panel">
        <div class="flex items-center justify-between border-b border-line p-4">
          <h2 voltDrawerTitle>Menú</h2>
          <volt-drawer-close><lmn-x-mark [size]="20" /></volt-drawer-close>
        </div>
        <nav class="overflow-y-auto p-5" aria-label="Móvil">
          <ul>
            @for (item of links(); track item.route) {
              <!-- Links come in one after another while the panel finishes arriving. -->
              <li class="border-b border-line last:border-0" move="fade-left" [moveDuration]="500" [moveDelay]="120 + $index * 60">
                <a [routerLink]="item.route" (click)="close()" class="block py-3 font-display text-2xl">{{ item.label }}</a>
                @if (item.route === treatmentsRoute) {
                  <ul class="pb-3">
                    @for (t of treatments; track t.id) {
                      <li><a [routerLink]="t.route" (click)="close()" class="block py-2 text-sm text-soft">{{ t.name }}</a></li>
                    }
                  </ul>
                }
              </li>
            }
          </ul>
        </nav>
      </div>
    </ng-template>
  `,
})
export class Header {
  readonly links = input.required<NavigationLink[]>();
  protected readonly treatments = TREATMENTS_SERVICES;
  protected readonly treatmentsRoute = TREATMENTS_ROUTE;
}
