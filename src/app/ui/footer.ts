import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavigationLink, SOCIAL } from '../data/links';
import { IconFacebook, IconInstagram } from './icons';

/** Footer "de cortina": fijo al fondo y revelado cuando el espaciador entra en pantalla. */
@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconFacebook, IconInstagram],
  template: `
    <div #spacer class="bg-transparent" [style.height.px]="height()"></div>

    <footer #footer class="fixed bottom-0 left-0 w-full p-4 text-center text-main-900 dark:text-main-100">
      <div
        class="mx-auto max-w-screen-xl transition-all duration-1000 ease-in-out"
        [class.opacity-0]="!visible()"
        [class.translate-y-full]="!visible()"
      >
        <div class="md:flex md:justify-between">
          <div class="mb-6 md:mb-0">
            <a routerLink="/" class="flex items-center">
              <span class="self-center text-2xl font-semibold whitespace-nowrap">Estetica Paloma Molero</span>
            </a>
          </div>
          <div class="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-6">
            <div>
              <h2 class="mb-6 text-sm font-semibold uppercase">Recursos</h2>
              <ul>
                @for (l of navLinks(); track l.route) {
                  <li class="mb-2"><a [routerLink]="l.route" class="text-xs hover:underline">{{ l.label }}</a></li>
                }
              </ul>
            </div>
            <div>
              <h2 class="mb-6 text-sm font-semibold uppercase">Síguenos en</h2>
              <ul class="text-main-600 dark:text-main-400">
                <li class="mb-4"><a [href]="social.facebook" target="_blank" rel="noreferrer" class="hover:underline">Facebook</a></li>
                <li><a [href]="social.instagram" target="_blank" rel="noreferrer" class="hover:underline">Instagram</a></li>
              </ul>
            </div>
            <div>
              <h2 class="mb-6 text-sm font-semibold uppercase">Legal</h2>
              <ul class="text-main-600 dark:text-main-400">
                <li class="mb-4"><a href="#" class="hover:underline">Privacy Policy</a></li>
                <li><a href="#" class="hover:underline">Terms &amp; Conditions</a></li>
              </ul>
            </div>
          </div>
        </div>
        <hr class="my-6 border-main-200 dark:border-main-700 sm:mx-auto lg:my-8" />
        <div class="sm:flex sm:items-center sm:justify-between">
          <span class="text-sm text-main-500 dark:text-main-400">Copyright © {{ year }}</span>
          <div class="mt-4 flex space-x-6 sm:mt-0 sm:justify-center">
            <a [href]="social.facebook" target="_blank" rel="noreferrer" aria-label="Facebook" class="text-main-500 hover:text-main-900 dark:hover:text-white"><app-icon-facebook /></a>
            <a [href]="social.instagram" target="_blank" rel="noreferrer" aria-label="Instagram" class="text-main-500 hover:text-main-900 dark:hover:text-white"><app-icon-instagram /></a>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class Footer {
  readonly navLinks = input.required<NavigationLink[]>();
  protected readonly social = SOCIAL;
  protected readonly year = new Date().getFullYear();
  protected readonly height = signal(0);
  protected readonly visible = signal(false);

  private readonly spacer = viewChild.required<ElementRef<HTMLElement>>('spacer');
  private readonly footer = viewChild.required<ElementRef<HTMLElement>>('footer');

  constructor() {
    afterNextRender(() => {
      const el = this.footer().nativeElement;
      const measure = () => this.height.set(el.offsetHeight);
      measure();
      new ResizeObserver(measure).observe(el);
      new IntersectionObserver(([e]) => this.visible.set(e.isIntersecting)).observe(
        this.spacer().nativeElement,
      );
    });
  }
}
