import { ChangeDetectionStrategy, Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { injectLoad, RouteMeta } from '@analogjs/router';
import { MoveAnimateDirective, MoveInViewDirective } from 'angular-movement';
import { VoltCard, VoltCardContent, VoltCardHeader } from '@voltui/components';
import type { load } from './price.server';
import { PAGE_SEO } from '../../data/seo';

export const routeMeta: RouteMeta = { title: PAGE_SEO['/pages/price'].title };

@Component({
  selector: 'app-price-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MoveAnimateDirective, MoveInViewDirective, VoltCard, VoltCardHeader, VoltCardContent],
  template: `
      <div class="container-page py-14 lg:py-20">
        <header class="mx-auto mb-12 max-w-2xl text-center">
          <p class="eyebrow" move="fade-up" [moveDelay]="150">Tarifas</p>
          <h1 class="title-xl mt-3" move="fade-up" [moveDelay]="250">Precios</h1>
        </header>
        @if (data().failed) {
          <p class="lead text-center">Ahora mismo no podemos mostrar las tarifas. Escríbenos y te las enviamos.</p>
        }
        <!-- Masonry: cards of very different heights stack in columns without gaps. -->
        <div class="gap-5 md:columns-2 lg:columns-3">
          @for (section of data().sections; track $index) {
            <div class="mb-5 break-inside-avoid">
              <volt-card class="block" moveInView="fade-up" [moveDuration]="900" [moveDelay]="delay($index)">
                <volt-card-header class="pb-2">
                  <h2 class="text-2xl font-semibold capitalize">{{ section.title.toLowerCase() }}</h2>
                </volt-card-header>
                <volt-card-content>
                  <ul>
                    @for (t of section.treatments; track $index) {
                      <li class="flex items-baseline gap-2 py-1.5 text-sm" [class.pl-4]="t.variant" [class.text-soft]="t.variant">
                        <span>{{ t.name }}</span>
                        <span class="min-w-4 flex-1 border-b border-dotted border-line"></span>
                        <span class="whitespace-nowrap font-medium tabular-nums">{{ t.price }}</span>
                      </li>
                    }
                  </ul>
                </volt-card-content>
              </volt-card>
            </div>
          }
        </div>
      </div>
  `,
})
export default class PricePage {
  /**
   * One card after another, waiting for the page transition curtain to pass;
   * otherwise the animation happens behind it and is never seen.
   */
  protected delay(index: number): number {
    return 700 + (index % 3) * 180;
  }

  protected readonly data = toSignal(injectLoad<typeof load>(), { requireSync: true });
}
