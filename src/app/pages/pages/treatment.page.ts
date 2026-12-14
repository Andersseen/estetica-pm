import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { MoveInViewDirective } from 'angular-movement';
import { TREATMENTS_SERVICES } from '../../data/treatments';
import { PageWrapper } from '../../ui/page-wrapper';
import { TiltCard } from '../../ui/tilt-card';

export const routeMeta: RouteMeta = { title: 'Tratamientos y servicios · Estética Paloma Molero' };

@Component({
  selector: 'app-treatment-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageWrapper, TiltCard, MoveInViewDirective],
  template: `
    <app-page-wrapper>
      <div class="grid min-h-screen w-full grid-cols-1 place-content-center place-items-center gap-8 px-4 py-12 shadow-lg sm:grid-cols-2 lg:grid-cols-3">
        @for (t of treatments; track t.id) {
          <div moveInView="fade-up"><app-tilt-card [treatment]="t" /></div>
        }
      </div>
    </app-page-wrapper>
  `,
})
export default class TreatmentPage {
  protected readonly treatments = TREATMENTS_SERVICES;
}
