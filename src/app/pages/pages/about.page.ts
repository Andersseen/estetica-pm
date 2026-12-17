import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { RouterLink } from '@angular/router';
import { MoveAnimateDirective, MoveInViewDirective } from 'angular-movement';
import { VoltNativeButton } from '@voltui/components';
import { PAGE_SEO } from '../../data/seo';

export const routeMeta: RouteMeta = { title: PAGE_SEO['/pages/about'].title };

@Component({
  selector: 'app-about-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoveAnimateDirective, MoveInViewDirective, VoltNativeButton],
  template: `
      <div class="container-page grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <p class="eyebrow" move="fade-up" [moveDelay]="150">Nuestro centro</p>
          <h1 class="title-xl mt-3" move="fade-up" [moveDelay]="250">Paloma Molero, centro de belleza</h1>
          <p class="lead mt-6" move="fade-up" [moveDelay]="350">
            En Centro de Estética Paloma Molero ofrecemos un amplio abanico de servicios que ponemos a disposición de todos nuestros clientes para cuidar de su cuerpo, su salud y su belleza. Nos adaptamos a las necesidades y requerimientos del cliente.
          </p>
          <p class="lead mt-4" move="fade-up" [moveDelay]="450">
            El centro se encuentra en el Barrio de las Letras de Madrid desde el año 1988. En él encontrarás novedosas soluciones estéticas. Nuestro equipo está en constante formación para ofrecer servicios de calidad, combinando la tecnología más actual con primeras marcas en cosmética.
          </p>
          <div class="mt-8 flex flex-wrap gap-3" move="fade-up" [moveDelay]="550">
            <a voltButton size="lg" routerLink="/pages/treatment">Ver tratamientos</a>
            <a voltButton size="lg" variant="outline" routerLink="/pages/contact">Cómo llegar</a>
          </div>
        </div>
        <figure moveInView="fade-up">
          <img
            src="/img/paloma-molero-facade.webp"
            alt="Recreación de la fachada de Paloma Molero, con su rótulo negro, escaparate y entrada"
            width="1000"
            height="750"
            srcset="/img/paloma-molero-facade-480.webp 480w, /img/paloma-molero-facade-768.webp 768w, /img/paloma-molero-facade.webp 1000w"
            sizes="(min-width: 72rem) 30.5rem, (min-width: 64rem) calc((100vw - 11rem) / 2), (min-width: 48rem) calc(100vw - 7rem), (min-width: 40rem) calc(100vw - 4rem), calc(100vw - 2.5rem)"
            fetchpriority="high"
            class="h-auto w-full rounded-2xl shadow-2xl"
          />
          <figcaption class="mt-3 text-sm text-soft">Recreación de la fachada · Calle del Amor de Dios, 9</figcaption>
        </figure>
      </div>
  `,
})
export default class AboutPage {}
