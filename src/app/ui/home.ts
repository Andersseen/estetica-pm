import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MoveAnimateDirective, MoveInViewDirective } from 'angular-movement';
import { VoltBadge, VoltCard, VoltCardContent, VoltNativeButton } from '@voltui/components';
import { LmnArrowRightIcon } from 'lumen-icons/arrow-right';
import { LmnClockIcon } from 'lumen-icons/clock';
import { LmnMapPinIcon } from 'lumen-icons/map-pin';
import { LANDING_ROWS } from '../data/landing';
import { SOCIAL } from '../data/links';
import { TREATMENTS_SERVICES } from '../data/treatments';
import { HeroSilk } from './hero-silk';
import { IconWhatsapp } from './icons';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HeroSilk, RouterLink, MoveAnimateDirective, MoveInViewDirective, VoltNativeButton, VoltBadge, VoltCard, VoltCardContent, LmnArrowRightIcon, LmnClockIcon, LmnMapPinIcon, IconWhatsapp],
  template: `
      <section class="relative overflow-hidden">
        <app-hero-silk />

        <div class="container-page relative grid items-center gap-12 py-12 lg:min-h-[calc(100svh-9.5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:py-10">
          <div class="text-center lg:text-left">
            <div move="fade-up" [moveDelay]="100">
              <volt-badge variant="outline" class="gap-2 rounded-full px-4 py-1.5">
                <lmn-map-pin [size]="14" /> Barrio de las Letras · Madrid
              </volt-badge>
            </div>
            <h1 class="mt-6 font-display text-5xl font-medium leading-[0.98] sm:text-7xl lg:text-6xl xl:text-[4.75rem]">
              <span class="block" move="fade-up" [moveDelay]="220">Tu piel,</span>
              <span class="block italic text-accent-ink" move="fade-up" [moveDelay]="340">en buenas manos</span>
            </h1>
            <p class="lead mx-auto mt-6 max-w-lg !text-ink/80 lg:mx-0" move="fade-up" [moveDelay]="460">
              En Paloma Molero, centro de estética avanzada, cuidamos de tu cuerpo y tu belleza desde 1988.
            </p>
            <div class="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start" move="fade-up" [moveDelay]="580">
              <a voltButton size="lg" [href]="whatsapp" target="_blank" rel="noreferrer"><app-icon-whatsapp /> Reservar cita</a>
              <a voltButton size="lg" variant="outline" routerLink="/pages/treatment">Ver tratamientos <lmn-arrow-right [size]="16" /></a>
            </div>
            <dl class="mx-auto mt-10 grid max-w-md grid-cols-3 divide-x divide-line lg:mx-0" move="fade-up" [moveDelay]="700">
              @for (s of stats; track s.label) {
                <div class="flex flex-col-reverse px-3 first:pl-0">
                  <dt class="mt-1 text-xs text-ink/70">{{ s.label }}</dt>
                  <dd class="font-display text-3xl font-semibold sm:text-4xl">{{ s.value }}</dd>
                </div>
              }
            </dl>
          </div>

          <div class="relative mx-auto w-full max-w-lg">
            <!-- Mosaic: two columns split at different heights. -->
            <div class="grid aspect-[16/15] grid-cols-2 grid-rows-10 gap-3">
              @for (photo of mosaic; track photo.src) {
                <div [class]="'min-h-0 ' + photo.cell" move="zoom-in" [moveDuration]="900" [moveDelay]="200 + $index * 140">
                  <img [src]="photo.src" [alt]="photo.alt" fetchpriority="high" class="size-full rounded-3xl object-cover shadow-xl" />
                </div>
              }
            </div>
            <div class="absolute -bottom-10 left-0 sm:-left-8" move="fade-up" [moveDelay]="900">
              <volt-card class="block shadow-2xl">
                <volt-card-content class="flex items-center gap-3 p-4">
                  <lmn-clock [size]="24" />
                  <div class="text-left text-sm">
                    <p class="font-semibold">Lun – Vie · 10 a 20 h</p>
                    <p class="text-soft">Sábados · 10 a 14 h</p>
                  </div>
                </volt-card-content>
              </volt-card>
            </div>
          </div>
        </div>

        <nav class="relative border-t border-line bg-[color-mix(in_srgb,var(--background)_70%,transparent)]" aria-label="Tratamientos destacados">
          <ul class="container-page flex gap-2 overflow-x-auto py-3 lg:justify-between" move="fade-up" [moveDelay]="1000">
            @for (t of treatments; track t.id) {
              <li class="shrink-0"><a voltButton variant="ghost" [routerLink]="t.route">{{ t.name }}</a></li>
            }
          </ul>
        </nav>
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
          <div moveInView="fade-up" [moveDelay]="120">
            <img
              src="/img/professional-cosmetics-still-life.webp"
              alt="Frasco de sérum, tarro de crema y brocha de maquillaje"
              width="1000"
              height="750"
              loading="lazy"
              decoding="async"
              class="aspect-[3/2] w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>
  `,
})
export class Home {
  protected readonly rows = LANDING_ROWS;
  protected readonly treatments = TREATMENTS_SERVICES;
  protected readonly mosaic = [
    { src: '/img/facial-massage-portrait.webp', alt: 'Masaje en las sienes', cell: 'col-start-1 row-start-1 row-span-6' },
    { src: '/img/facial-care.webp', alt: 'Tratamiento facial', cell: 'col-start-2 row-start-1 row-span-4' },
    { src: '/img/manicure-detail.webp', alt: 'Manicura con lima', cell: 'col-start-1 row-start-7 row-span-4' },
    { src: '/img/body-care-still-life.webp', alt: 'Útiles de maderoterapia', cell: 'col-start-2 row-start-5 row-span-6' },
  ];
  protected readonly stats = [
    { value: `${new Date().getFullYear() - 1988}`, label: 'años de experiencia' },
    { value: `${TREATMENTS_SERVICES.length}`, label: 'áreas de tratamiento' },
    { value: '2', label: 'firmas de cosmética' },
  ];
  protected readonly whatsapp = SOCIAL.whatsapp;
}
