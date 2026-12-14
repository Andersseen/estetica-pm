import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MoveInViewDirective } from 'angular-movement';
import { VoltNativeButton } from '@voltui/components';
import { ContentSectionData } from '../data/content-section.model';
import { SOCIAL } from '../data/links';
import { BackgroundSvg } from './background-svg';
import { IconWhatsapp } from './icons';

@Component({
  selector: 'app-content-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MoveInViewDirective, VoltNativeButton, BackgroundSvg, IconWhatsapp],
  template: `
    <section class="max-w-screen min-h-fit lg:min-h-[560px]">
      <app-background-svg [flip]="content().backgroundFlip" />
      <div class="mx-auto w-full pt-8 text-center lg:text-left xl:px-32">
        <div class="grid items-center lg:grid-cols-2">
          @if (content().imgSide === 'L') {
            <div class="flex w-full justify-center" moveInView="fade-left">
              <img class="z-0 max-h-[520px] w-full rounded-lg object-cover shadow-lg" [src]="content().imgSrc" [alt]="content().imgAlt ?? 'image'" loading="lazy" />
            </div>
          }
          <div
            class="relative z-[1] block rounded-lg px-6 py-12 backdrop-blur-[30px] shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] md:px-12"
            [class]="content().imgSide === 'L' ? 'lg:-ml-14' : 'lg:-mr-14'"
            [moveInView]="content().imgSide === 'L' ? 'fade-right' : 'fade-left'"
          >
            @if (content().pageTitle) {
              <h2 class="mb-4 text-4xl md:mb-8 md:text-6xl uppercase">{{ content().title }}</h2>
            } @else {
              <h2 class="mb-4 text-lg font-bold sm:text-2xl md:mb-8 md:text-4xl uppercase">{{ content().title }}</h2>
            }
            @for (p of content().description; track $index) {
              <p class="w-full leading-relaxed xl:text-lg">{{ p }}</p>
            }
            @if (content().button) {
              <div class="mt-4 md:mt-8">
                <a voltButton variant="outline" [href]="whatsapp" target="_blank" rel="noreferrer">
                  <app-icon-whatsapp /> RESERVA TU TRATAMIENTO
                </a>
              </div>
            }
          </div>
          @if (content().imgSide === 'R') {
            <div class="flex w-full justify-center" moveInView="fade-right">
              <img class="z-0 max-h-[520px] w-full rounded-lg object-cover shadow-lg" [src]="content().imgSrc" [alt]="content().imgAlt ?? 'image'" loading="lazy" />
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class ContentSection {
  readonly content = input.required<ContentSectionData>();
  protected readonly whatsapp = SOCIAL.whatsapp;
}
