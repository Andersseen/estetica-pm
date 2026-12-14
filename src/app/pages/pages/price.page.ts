import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { MoveAnimateDirective, MoveInViewDirective } from 'angular-movement';
import { VoltCard, VoltCardContent, VoltCardHeader } from '@voltui/components';
import { TREATMENT_PRICES } from '../../data/treatment-prices';

export const routeMeta: RouteMeta = { title: 'Precios · Estética Paloma Molero' };

/** Las líneas "· · ·" de los datos son variantes del concepto anterior. */
const isSubItem = (name: string) => name.trimStart().startsWith('·');
const cleanName = (name: string) => name.replace(/^[\s·]+/, '');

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
        <div class="grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          @for (section of prices; track section.id) {
            <volt-card class="block" moveInView="fade-up" [moveDuration]="900" [moveDelay]="delay($index)">
              <volt-card-header class="pb-2">
                <h2 class="text-2xl font-semibold capitalize">{{ section.name.toLowerCase() }}</h2>
              </volt-card-header>
              <volt-card-content>
                <ul>
                  @for (t of section.treatments; track $index) {
                    <li class="flex items-baseline gap-2 py-1.5 text-sm" [class.pl-4]="t.sub" [class.text-soft]="t.sub">
                      <span>{{ t.label }}</span>
                      <span class="min-w-4 flex-1 border-b border-dotted border-line"></span>
                      <span class="whitespace-nowrap font-medium tabular-nums">{{ t.price }}</span>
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

  protected readonly prices = TREATMENT_PRICES.map((section) => ({
    ...section,
    treatments: section.treatments.map((t) => ({
      price: t.price,
      sub: isSubItem(t.name),
      label: cleanName(t.name),
    })),
  }));
}
