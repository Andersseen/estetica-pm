import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MoveAnimateDirective } from 'angular-movement';

/** Transición de entrada de página: cortina que se retira + contenido que sube. */
@Component({
  selector: 'app-page-wrapper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MoveAnimateDirective],
  template: `
    <div
      class="privacy-screen"
      [moveInitial]="{ scaleX: 1 }"
      [moveAnimate]="{ scaleX: 0 }"
      [moveDuration]="500"
      moveEasing="cubic-bezier(0, 0.55, 0.45, 1)"
    ></div>
    <div
      [moveInitial]="{ opacity: 0, y: 25 }"
      [moveAnimate]="{ opacity: 1, y: 0 }"
      [moveDelay]="200"
    >
      <ng-content />
    </div>
  `,
})
export class PageWrapper {}
