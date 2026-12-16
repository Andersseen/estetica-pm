import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MoveAnimateDirective, MoveInViewDirective } from 'angular-movement';
import {
  VoltBreadcrumbItem,
  VoltBreadcrumbList,
  VoltBreadcrumbPage,
  VoltBreadcrumbSeparator,
  VoltBreadcrumbs,
  VoltNativeBreadcrumbLink,
  VoltNativeButton,
} from '@voltui/components';
import { ServiceBlock } from '../data/service-page.model';
import { SOCIAL } from '../data/links';
import { TREATMENTS_SERVICES } from '../data/treatments';
import { ContentSection } from './content-section';
import { IconWhatsapp } from './icons';

/** Service page: header (first block) followed by the list of blocks. */
@Component({
  selector: 'app-service-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ContentSection, MoveAnimateDirective, MoveInViewDirective, VoltNativeButton, VoltBreadcrumbs, VoltBreadcrumbList, VoltBreadcrumbItem, VoltNativeBreadcrumbLink, VoltBreadcrumbPage, VoltBreadcrumbSeparator, IconWhatsapp],
  template: `
      @if (hero(); as h) {
        <header class="border-b border-line bg-panel">
          <div class="container-page grid items-center gap-8 py-10 lg:grid-cols-2 lg:gap-16 lg:py-16">
            <div>
              <volt-breadcrumbs move="fade-right" [moveDelay]="150">
                <volt-breadcrumb-list>
                  <volt-breadcrumb-item><a voltBreadcrumbLink routerLink="/">Inicio</a></volt-breadcrumb-item>
                  <volt-breadcrumb-separator />
                  <volt-breadcrumb-item><a voltBreadcrumbLink routerLink="/pages/treatment">Tratamientos</a></volt-breadcrumb-item>
                  <volt-breadcrumb-separator />
                  <volt-breadcrumb-item><volt-breadcrumb-page>{{ service()?.name }}</volt-breadcrumb-page></volt-breadcrumb-item>
                </volt-breadcrumb-list>
              </volt-breadcrumbs>
              <h1 class="title-xl mt-5" move="fade-up" [moveDelay]="250">{{ service()?.name }}</h1>
              @for (p of h.description; track $index) {
                <p class="lead mt-4" move="fade-up" [moveDelay]="350">{{ p }}</p>
              }
              <a voltButton size="lg" class="mt-7" move="fade-up" [moveDelay]="450" [href]="whatsapp" target="_blank" rel="noreferrer">
                <app-icon-whatsapp /> Reserva tu tratamiento
              </a>
            </div>
            <img
              [src]="h.imgSrc"
              [alt]="h.imgAlt ?? service()?.name ?? ''"
              [attr.width]="h.responsiveImage?.width"
              [attr.height]="h.responsiveImage?.height"
              [attr.srcset]="h.responsiveImage?.srcset"
              [attr.sizes]="h.responsiveImage ? heroImageSizes : null"
              fetchpriority="high"
              move="blur-in"
              [moveDelay]="300"
              class="aspect-[4/3] h-auto w-full rounded-2xl object-cover"
            />
          </div>
        </header>
      }

      <div class="py-6">
        @for (block of rest(); track $index) {
          @switch (block.kind) {
            @case ('content') {
              <app-content-section [content]="block.data" [flip]="$odd" />
            }
            @case ('gallery') {
              <section class="container-page grid gap-8 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
                <div class="grid grid-cols-2 gap-4" moveInView="fade-up">
                  @for (src of block.images; track src) {
                    <img [src]="src" alt="" loading="lazy" decoding="async" class="aspect-[3/4] w-full rounded-2xl object-cover" />
                  }
                </div>
                <div class="self-center" moveInView="fade-up">
                  @for (t of block.texts; track $index) {
                    @switch (t.tag) {
                      @case ('h6') { <p class="eyebrow mb-3">{{ t.text }}</p> }
                      @case ('h5') { <h3 class="mt-6 font-display text-2xl font-semibold">{{ t.text }}</h3> }
                      @default { <p class="mt-2 leading-relaxed text-soft" [class.text-lg]="block.large">{{ t.text }}</p> }
                    }
                  }
                </div>
              </section>
            }
            @case ('cta') {
              <section class="container-page py-10">
                <div moveInView="fade-up" class="relative overflow-hidden rounded-3xl bg-neutral-800">
                  <img [src]="block.bg" alt="" loading="lazy" decoding="async" class="absolute inset-0 h-full w-full object-cover" />
                  <div class="relative flex min-h-72 flex-col items-start justify-end gap-5 bg-gradient-to-t from-black/80 via-black/40 to-black/10 p-8 md:p-12">
                    <h2 class="title-lg max-w-2xl text-white">{{ block.title || 'Reserva tu próxima cita' }}</h2>
                    <a voltButton size="lg" class="!bg-white !text-neutral-900" [href]="whatsapp" target="_blank" rel="noreferrer">
                      <app-icon-whatsapp /> Reserva tu tratamiento
                    </a>
                  </div>
                </div>
              </section>
            }
          }
        }
      </div>
  `,
})
export class ServicePage {
  readonly blocks = input.required<ServiceBlock[]>();
  /** Route identifier, e.g. "facial". */
  readonly slug = input.required<string>();
  protected readonly whatsapp = SOCIAL.whatsapp;
  protected readonly heroImageSizes = '(min-width: 72rem) 30.5rem, (min-width: 64rem) calc((100vw - 11rem) / 2), (min-width: 48rem) calc(100vw - 7rem), (min-width: 40rem) calc(100vw - 4rem), calc(100vw - 2.5rem)';

  protected readonly service = computed(() =>
    TREATMENTS_SERVICES.find((t) => t.route.endsWith('/' + this.slug())),
  );
  protected readonly hero = computed(() => {
    const first = this.blocks()[0];
    return first?.kind === 'content' ? first.data : undefined;
  });
  protected readonly rest = computed(() => this.blocks().slice(this.hero() ? 1 : 0));
}
