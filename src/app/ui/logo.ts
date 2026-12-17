import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block shrink-0' },
  template: `
    <svg width="44" height="44" viewBox="8 23 374 374" shape-rendering="geometricPrecision" aria-hidden="true" focusable="false">
      <use href="/brand/paloma-molero-mark.svg#paloma-mark" />
    </svg>
  `,
})
export class Logo {}
