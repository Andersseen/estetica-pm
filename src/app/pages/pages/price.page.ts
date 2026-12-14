import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { MoveAnimateDirective } from 'angular-movement';
import { VoltCard, VoltCardContent, VoltCardHeader, VoltSeparator } from '@voltui/components';
import { LmnCheckIcon } from 'lumen-icons/check';
import { TREATMENT_PRICES } from '../../data/treatment-prices';
import { PageWrapper } from '../../ui/page-wrapper';

export const routeMeta: RouteMeta = { title: 'Precios · Estética Paloma Molero' };

@Component({
  selector: 'app-price-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageWrapper, MoveAnimateDirective, VoltCard, VoltCardHeader, VoltCardContent, VoltSeparator, LmnCheckIcon],
  template: `
    <app-page-wrapper>
      <section class="min-h-screen w-full p-2 shadow-lg md:p-8">
        <div class="mt-6 grid grid-cols-12 grid-rows-2 gap-4 px-0 md:px-8">
          @for (item of prices; track item.id; let i = $index) {
            <div
              class="col-span-12 md:col-span-6 lg:col-span-4"
              [class]="item.doubleRow ? 'row-span-1' : 'row-span-2'"
              move="fade-up"
              [moveDelay]="i * 100"
            >
              <volt-card class="bg-transparent">
                <volt-card-header class="flex-row items-center gap-3">
                  <lmn-check [size]="20" />
                  <h5 class="text-base">{{ item.name }}</h5>
                </volt-card-header>
                <volt-separator />
                <volt-card-content>
                  <ul>
                    @for (t of item.treatments; track $index) {
                      <li class="flex justify-between gap-2 rounded px-2 py-1.5 text-xs hover:bg-main-400/20">
                        <span>{{ t.name }}</span>
                        <span class="whitespace-nowrap">{{ t.price }}</span>
                      </li>
                    }
                  </ul>
                </volt-card-content>
              </volt-card>
            </div>
          }
        </div>
      </section>
    </app-page-wrapper>
  `,
})
export default class PricePage {
  protected readonly prices = TREATMENT_PRICES;
}
