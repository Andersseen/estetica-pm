import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MoveInViewDirective } from 'angular-movement';
import { VoltNativeButton } from '@voltui/components';
import { ServiceBlock } from '../data/service-page.model';
import { SOCIAL } from '../data/links';
import { BackgroundSvg } from './background-svg';
import { ContentSection } from './content-section';
import { IconWhatsapp } from './icons';
import { PageWrapper } from './page-wrapper';

/** Página de servicio genérica: una lista de bloques (contenido, galería, llamada a la acción). */
@Component({
  selector: 'app-service-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageWrapper, ContentSection, BackgroundSvg, MoveInViewDirective, VoltNativeButton, IconWhatsapp],
  template: `
    <app-page-wrapper>
      <section class="h-fit shadow-lg">
        @for (block of blocks(); track $index) {
          @switch (block.kind) {
            @case ('content') {
              <app-content-section [content]="block.data" />
            }
            @case ('gallery') {
              <section class="pb-8 shadow-lg">
                <app-background-svg [flip]="true" />
                <div class="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6 lg:px-8">
                  <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div class="grid grid-cols-2 gap-4 md:grid-cols-1 lg:grid-cols-2">
                      @for (src of block.images; track src) {
                        <img [src]="src" alt="" loading="lazy" class="h-40 w-full object-cover sm:h-56 md:h-full max-h-[560px]" />
                      }
                    </div>
                    <div class="p-8 md:p-12 lg:px-16 lg:py-24" moveInView="fade-up">
                      <div class="mx-auto max-w-xl space-y-3 text-center">
                        @for (t of block.texts; track $index) {
                          @switch (t.tag) {
                            @case ('h6') { <h6 class="text-sm uppercase tracking-wide opacity-70">{{ t.text }}</h6> }
                            @case ('h5') { <h5 class="text-lg font-bold">{{ t.text }}</h5> }
                            @default { <p [class.md:text-xl]="block.large">{{ t.text }}</p> }
                          }
                        }
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            }
            @case ('cta') {
              <section class="overflow-hidden bg-cover bg-center bg-no-repeat shadow-lg" [style.background-image]="'url(' + block.bg + ')'">
                <div class="bg-black/20 p-8 md:p-12 lg:px-16 lg:py-24">
                  <div class="text-center sm:text-left">
                    @if (block.title) {
                      <h2 class="text-2xl font-bold sm:text-3xl md:text-5xl text-white">{{ block.title }}</h2>
                    }
                    <div [class]="block.spaced ? 'mt-8 md:mt-16' : 'mt-4 md:mt-8'">
                      <a voltButton variant="outline" [href]="whatsapp" target="_blank" rel="noreferrer">
                        <app-icon-whatsapp /> RESERVA TU TRATAMIENTO
                      </a>
                    </div>
                  </div>
                </div>
              </section>
            }
          }
        }
      </section>
    </app-page-wrapper>
  `,
})
export class ServicePage {
  readonly blocks = input.required<ServiceBlock[]>();
  protected readonly whatsapp = SOCIAL.whatsapp;
}
