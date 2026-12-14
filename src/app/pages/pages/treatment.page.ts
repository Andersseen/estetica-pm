import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { MoveAnimateDirective } from 'angular-movement';
import { TreatmentGrid } from '../../ui/treatment-grid';
import { PAGE_SEO } from '../../data/seo';

export const routeMeta: RouteMeta = { title: PAGE_SEO['/pages/treatment'].title };

@Component({
  selector: 'app-treatment-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MoveAnimateDirective, TreatmentGrid],
  template: `
      <div class="container-page py-14 lg:py-20">
        <header class="mx-auto mb-12 max-w-2xl text-center">
          <p class="eyebrow" move="fade-up" [moveDelay]="150">Carta de servicios</p>
          <h1 class="title-xl mt-3" move="fade-up" [moveDelay]="250">Tratamientos y servicios</h1>
          <p class="lead mt-4" move="fade-up" [moveDelay]="350">Nos adaptamos a las necesidades de cada cliente. Elige un tratamiento para ver los detalles.</p>
        </header>
        <app-treatment-grid />
      </div>
  `,
})
export default class TreatmentPage {}
