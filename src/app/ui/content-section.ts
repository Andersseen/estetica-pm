import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MoveInViewDirective } from 'angular-movement';
import { ContentSectionData } from '../data/content-section.model';

@Component({
  selector: 'app-content-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MoveInViewDirective],
  host: { class: 'block' },
  template: `
    <article class="container-page grid items-center gap-7 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
      <div class="overflow-hidden rounded-2xl" [class]="flip() ? 'lg:order-2' : ''" moveInView="fade-up">
        <img [src]="content().imgSrc" [alt]="content().imgAlt || content().title" loading="lazy" class="aspect-[4/3] w-full object-cover" />
      </div>
      <div moveInView="fade-up" [moveDelay]="120">
        <h2 class="title-lg">{{ title() }}</h2>
        <div class="mt-4 space-y-2">
          @for (p of content().description; track $index) {
            <p class="leading-relaxed text-soft">{{ p }}</p>
          }
        </div>
      </div>
    </article>
  `,
})
export class ContentSection {
  readonly content = input.required<ContentSectionData>();
  /** Coloca la imagen a la derecha en escritorio. */
  readonly flip = input(false);

  protected title() {
    // Los títulos heredados mezclan mayúsculas y acaban en " :"; se normalizan, respetando siglas.
    const clean = this.content()
      .title.replace(/\s*:\s*$/, '')
      .replace(/\p{Lu}{4,}/gu, (word) => word.toLowerCase());
    return clean.charAt(0).toUpperCase() + clean.slice(1);
  }
}
