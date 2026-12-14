import { ChangeDetectionStrategy, Component } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { injectLoad, RouteMeta } from '@analogjs/router';
import { MoveAnimateDirective, MoveInViewDirective } from 'angular-movement';
import { VoltCard, VoltCardContent, VoltCardHeader } from '@voltui/components';
import type { load } from './price.server';

export const routeMeta: RouteMeta = { title: 'Precios · Estética Paloma Molero' };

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
        <div class="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          @for (section of data().sections; track $index) {
            <volt-card class="block" moveInView="fade-up" [moveDuration]="900" [moveDelay]="delay($index)">
              <volt-card-header class="pb-2">
                <h2 class="text-2xl font-semibold capitalize">{{ section.titulo.toLowerCase() }}</h2>
              </volt-card-header>
              <volt-card-content>
                <ul>
                  @for (t of section.tratamientos; track $index) {
                    <li class="flex items-baseline gap-2 py-1.5 text-sm" [class.pl-4]="t.variante" [class.text-soft]="t.variante">
                      <span>{{ t.nombre }}</span>
                      <span class="min-w-4 flex-1 border-b border-dotted border-line"></span>
                      <span class="whitespace-nowrap font-medium tabular-nums">{{ t.precio }}</span>
                    </li>
                  }
                </ul>
              </volt-card-content>
            </volt-card>
          }
        </div>
      </div>
  `,
})
export default class PricePage {
  /**
   * Una tarjeta tras otra. La primera fila espera a que pase la cortina de la transición de
   * página; si no, la animación ocurre detrás de ella y no se ve.
   */
  protected delay(index: number): number {
    return index < 3 ? 700 + index * 220 : (index % 3) * 180;
  }

  protected readonly data = toSignal(injectLoad<typeof load>(), { requireSync: true });
}
