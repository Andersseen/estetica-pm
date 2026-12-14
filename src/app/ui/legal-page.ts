import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { LEGAL_UPDATED } from '../data/legal';

/** Shared frame of the legal texts: plain, readable and without animations. */
@Component({
  selector: 'app-legal-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <article class="container-page py-14 lg:py-20">
      <div class="mx-auto max-w-3xl">
        <p class="eyebrow">Información legal</p>
        <h1 class="title-xl mt-3">{{ heading() }}</h1>
        <p class="mt-4 text-sm text-soft">Última actualización: {{ updated }}</p>
        <div class="legal-prose mt-10"><ng-content /></div>
      </div>
    </article>
  `,
})
export class LegalPage {
  readonly heading = input.required<string>();
  protected readonly updated = LEGAL_UPDATED;
}
