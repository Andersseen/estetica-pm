import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { PageWrapper } from '../../ui/page-wrapper';
import { TreatmentGrid } from '../../ui/treatment-grid';

export const routeMeta: RouteMeta = { title: 'Tratamientos y servicios · Estética Paloma Molero' };

@Component({
  selector: 'app-treatment-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageWrapper, TreatmentGrid],
  template: `
    <app-page-wrapper>
      <div class="container-page py-14 lg:py-20">
        <header class="mx-auto mb-12 max-w-2xl text-center">
          <p class="eyebrow">Carta de servicios</p>
          <h1 class="title-xl mt-3">Tratamientos y servicios</h1>
          <p class="lead mt-4">Nos adaptamos a las necesidades de cada cliente. Elige un tratamiento para ver los detalles.</p>
        </header>
        <app-treatment-grid />
      </div>
    </app-page-wrapper>
  `,
})
export default class TreatmentPage {}
