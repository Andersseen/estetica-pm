import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { MoveAnimateDirective } from 'angular-movement';
import { PageWrapper } from '../../ui/page-wrapper';

export const routeMeta: RouteMeta = { title: 'Nuestro centro · Estética Paloma Molero' };

@Component({
  selector: 'app-about-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageWrapper, MoveAnimateDirective],
  template: `
    <app-page-wrapper>
      <section class="mx-auto min-h-screen w-full overflow-x-auto px-4 py-8 shadow-lg sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        <div class="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
          <div class="relative h-64 overflow-hidden rounded-lg sm:h-80 lg:order-last lg:h-full" move="fade-left" [moveDelay]="300">
            <img src="/img/47.webp" alt="Centro de belleza" class="h-full w-full object-cover" />
          </div>
          <div class="lg:py-24">
            <div move="fade-down" [moveDelay]="300">
              <h2 class="text-3xl font-bold sm:text-4xl">Paloma Molero</h2>
              <h4 class="text-lg font-semibold sm:text-xl">Centro de belleza</h4>
            </div>
            <p class="mt-4" move="fade-up" [moveDelay]="300">
              En Centro de Estética Paloma Molero ofrecemos un amplio abanico de servicios que ponemos a disposición de todos nuestros clientes para cuidar de su cuerpo, su salud y su belleza. Nos adaptamos a las necesidades y requerimientos del cliente. El centro se encuentran en el barrio de las letras de Madrid desde el año 1988. En nuestro centro encontrarás novedosas soluciones estéticas. Nuestro equipo de trabajo esta en constante formación para ofrecer servicios de calidad. Combinamos una tecnología más actual con primeras marcas en cosmética. Nuestros servicios personalizados se amoldan a cualquier cliente y circunstancia.
            </p>
          </div>
        </div>
      </section>
    </app-page-wrapper>
  `,
})
export default class AboutPage {}
