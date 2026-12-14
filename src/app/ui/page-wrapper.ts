import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MoveAnimateDirective } from 'angular-movement';

/** Transición de entrada de página. */
@Component({
  selector: 'app-page-wrapper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MoveAnimateDirective],
  template: `<div move="fade-up" [moveDuration]="450"><ng-content /></div>`,
  host: { class: 'block' },
})
export class PageWrapper {}
