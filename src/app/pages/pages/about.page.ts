import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { RouterLink } from '@angular/router';
import { MoveInViewDirective } from 'angular-movement';
import { VoltNativeButton } from '@voltui/components';
import { PageWrapper } from '../../ui/page-wrapper';

export const routeMeta: RouteMeta = { title: 'Nuestro centro · Estética Paloma Molero' };

@Component({
  selector: 'app-about-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageWrapper, RouterLink, MoveInViewDirective, VoltNativeButton],
  template: `
    <app-page-wrapper>
      <div class="container-page grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <p class="eyebrow">Nuestro centro</p>
          <h1 class="title-xl mt-3">Paloma Molero, centro de belleza</h1>
          <p class="lead mt-6">
            En Centro de Estética Paloma Molero ofrecemos un amplio abanico de servicios que ponemos a disposición de todos nuestros clientes para cuidar de su cuerpo, su salud y su belleza. Nos adaptamos a las necesidades y requerimientos del cliente.
          </p>
          <p class="lead mt-4">
            El centro se encuentra en el Barrio de las Letras de Madrid desde el año 1988. En él encontrarás novedosas soluciones estéticas. Nuestro equipo está en constante formación para ofrecer servicios de calidad, combinando la tecnología más actual con primeras marcas en cosmética.
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <a voltButton size="lg" routerLink="/pages/treatment">Ver tratamientos</a>
            <a voltButton size="lg" variant="outline" routerLink="/pages/contact">Cómo llegar</a>
          </div>
        </div>
        <div moveInView="fade-up">
          <img src="/img/47.webp" alt="Fachada del Centro de Estética Paloma Molero" class="aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl" />
        </div>
      </div>
    </app-page-wrapper>
  `,
})
export default class AboutPage {}
