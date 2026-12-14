import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MoveInViewDirective } from 'angular-movement';
import { VoltNativeButton } from '@voltui/components';
import { LmnArrowUturnLeftIcon } from 'lumen-icons/arrow-uturn-left';
import { LANDING_ROWS } from '../data/landing';
import { PageWrapper } from './page-wrapper';
import { VantaFog } from './vanta-fog';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoveInViewDirective, VoltNativeButton, LmnArrowUturnLeftIcon, PageWrapper, VantaFog],
  template: `
    <app-page-wrapper>
      <section class="shadow-lg">
        <div class="relative">
          <app-vanta-fog />
          <header class="absolute inset-0 z-10 flex items-center justify-center">
            <div class="text-center text-white">
              <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-8xl xl:text-9xl">Paloma Molero</h1>
              <p class="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl">Centro de estética avanzada</p>
            </div>
          </header>
        </div>

        <section class="mx-auto my-24 w-full shadow-lg md:px-6">
          <div class="pb-24">
            <h2 class="mb-16 text-center text-xl font-bold uppercase sm:text-4xl">Nuestros tratamintos y servicios</h2>
            @for (row of rows; track row.route; let odd = $odd) {
              <div class="mb-16 flex flex-wrap" [class.lg:flex-row-reverse]="odd">
                <div
                  class="mb-6 w-full shrink-0 grow-0 basis-auto lg:mb-0 lg:w-6/12"
                  [class]="odd ? 'lg:pl-6' : 'lg:pr-6'"
                  [moveInView]="odd ? 'fade-left' : 'fade-right'"
                >
                  <div class="relative overflow-hidden rounded-lg shadow-lg dark:shadow-black/20">
                    <img [src]="row.img" [alt]="row.alt" class="w-full" loading="lazy" />
                  </div>
                </div>
                <div class="align-center flex w-full shrink-0 grow-0 basis-auto flex-col justify-center lg:w-6/12 lg:pl-6">
                  <h3 class="mb-4 text-center text-xl font-bold uppercase sm:text-4xl">{{ row.title }}</h3>
                  @for (p of row.paragraphs ?? []; track $index) {
                    <p class="mb-6 px-8 pl-12 text-justify sm:p-4">{{ p }}</p>
                  }
                  @for (b of row.bullets ?? []; track $index) {
                    <h6 class="mb-2 px-12 text-xl font-bold sm:py-2">{{ b }}</h6>
                  }
                  <div class="mt-2 flex justify-end px-4 sm:justify-start md:mt-4">
                    <a voltButton variant="outline" [routerLink]="row.route">
                      <lmn-arrow-uturn-left [size]="20" /> LEER MÁS
                    </a>
                  </div>
                </div>
              </div>
            }
          </div>
        </section>

        <section>
          <div class="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
            <div class="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:items-stretch">
              <div class="grid place-content-center rounded p-6 sm:p-8">
                <div class="mx-auto max-w-md text-center lg:text-left">
                  <h2 class="text-xl font-bold sm:text-3xl">Productos</h2>
                  <p class="mt-4">También vendemos productos de Jorge de la Garza y Germaine de Capuccini</p>
                  <p class="mt-4 font-semibold">Cruelty free and vegan</p>
                  <p class="mt-4">Pregunta en nuestro centro de estética</p>
                </div>
              </div>
              <div class="lg:col-span-2 lg:py-8">
                <ul class="grid grid-cols-2 gap-4">
                  <li><img src="/gc.webp" alt="Germaine de Capuccini" class="m-5 w-full" loading="lazy" /></li>
                  <li><img src="/jdlg.webp" alt="Jorge de la Garza" class="m-5 w-full" loading="lazy" /></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </section>
    </app-page-wrapper>
  `,
})
export class Home {
  protected readonly rows = LANDING_ROWS;
}
