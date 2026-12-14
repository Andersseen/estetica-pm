import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MoveAnimateDirective, MoveInViewDirective } from 'angular-movement';
import { VoltNativeButton } from '@voltui/components';
import { LmnArrowRightIcon } from 'lumen-icons/arrow-right';
import { LANDING_ROWS } from '../data/landing';
import { SOCIAL } from '../data/links';
import { IconWhatsapp } from './icons';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoveAnimateDirective, MoveInViewDirective, VoltNativeButton, LmnArrowRightIcon, IconWhatsapp],
  template: `
      <section class="relative flex min-h-[calc(100svh-4rem)] items-center">
        <div class="fog" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="container-page relative grid items-center gap-10 py-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div class="text-center lg:text-left">
            <p class="eyebrow !text-ink" move="fade-up" [moveDelay]="100">Barrio de las Letras · Madrid · desde 1988</p>
            <h1 class="mt-5 font-display text-6xl font-medium leading-[0.95] sm:text-8xl xl:text-9xl" move="fade-up" [moveDelay]="250">Paloma Molero</h1>
            <p class="mt-4 font-display text-2xl italic sm:text-3xl" move="fade-up" [moveDelay]="400">Centro de estética avanzada</p>
            <div class="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start" move="fade-up" [moveDelay]="550">
              <a voltButton size="lg" [href]="whatsapp" target="_blank" rel="noreferrer"><app-icon-whatsapp /> Reservar cita</a>
              <a voltButton size="lg" variant="outline" routerLink="/pages/treatment">Ver tratamientos</a>
            </div>
          </div>
          <div class="mx-auto w-full max-w-xs sm:max-w-sm" move="blur-in" [moveDuration]="1200" [moveDelay]="300">
            <img src="/img/49.webp" alt="Tratamiento facial en el centro" fetchpriority="high" class="aspect-[3/4] w-full rounded-t-full rounded-b-2xl object-cover shadow-2xl" />
          </div>
        </div>
      </section>

      <section class="container-page py-20 text-center" moveInView="fade-up">
        <p class="eyebrow">El centro</p>
        <p class="mx-auto mt-5 max-w-3xl font-display text-2xl leading-snug sm:text-3xl">
          Cuidamos de tu cuerpo, tu salud y tu belleza combinando la tecnología más actual con primeras marcas en cosmética.
        </p>
        <a voltButton variant="link" class="mt-4" routerLink="/pages/about">Conoce nuestro centro</a>
      </section>

      <section class="container-page pb-24" aria-labelledby="servicios">
        <div class="mb-12 text-center" moveInView="fade-up">
          <p class="eyebrow">Qué hacemos</p>
          <h2 id="servicios" class="title-xl mt-3">Nuestros tratamientos y servicios</h2>
        </div>
        <div class="space-y-16 lg:space-y-24">
          @for (row of rows; track row.route; let odd = $odd) {
            <article class="grid items-center gap-7 lg:grid-cols-2 lg:gap-16">
              <div class="overflow-hidden rounded-2xl" [class]="odd ? 'lg:order-2' : ''" moveInView="fade-up">
                <img [src]="row.img" [alt]="row.alt" loading="lazy" class="aspect-[4/3] w-full object-cover" />
              </div>
              <div moveInView="fade-up" [moveDelay]="120">
                <p class="font-display text-2xl text-accent-ink">0{{ $index + 1 }}</p>
                <h3 class="title-lg mt-2">{{ row.title }}</h3>
                @for (p of row.paragraphs ?? []; track $index) {
                  <p class="lead mt-4">{{ p }}</p>
                }
                @if (row.bullets) {
                  <ul class="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    @for (b of row.bullets; track b) {
                      <li class="border-b border-line pb-2 text-sm">{{ b }}</li>
                    }
                  </ul>
                }
                <a voltButton variant="outline" class="mt-7" [routerLink]="row.route">
                  Leer más <lmn-arrow-right [size]="16" />
                </a>
              </div>
            </article>
          }
        </div>
      </section>

      <section class="border-t border-line bg-panel">
        <div class="container-page grid items-center gap-10 py-20 lg:grid-cols-[1fr_1.4fr]">
          <div moveInView="fade-up">
            <p class="eyebrow">Productos</p>
            <h2 class="title-lg mt-3">Cosmética profesional</h2>
            <p class="lead mt-4">También vendemos productos de Jorge de la Garza y Germaine de Capuccini.</p>
            <p class="mt-3 font-semibold">Cruelty free and vegan</p>
            <p class="mt-1 text-soft">Pregunta en nuestro centro de estética.</p>
          </div>
          <ul class="grid grid-cols-2 gap-4">
            <li moveInView="fade-up"><img src="/gc.webp" alt="Germaine de Capuccini" loading="lazy" class="aspect-square w-full rounded-2xl object-cover" /></li>
            <li moveInView="fade-up" [moveDelay]="120"><img src="/jdlg.webp" alt="Jorge de la Garza" loading="lazy" class="aspect-square w-full rounded-2xl object-cover" /></li>
          </ul>
        </div>
      </section>
  `,
})
export class Home {
  protected readonly rows = LANDING_ROWS;
  protected readonly whatsapp = SOCIAL.whatsapp;
}
