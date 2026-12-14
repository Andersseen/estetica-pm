import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { VoltNativeButton } from '@voltui/components';
import { LmnArrowUpIcon } from 'lumen-icons/arrow-up';
import { showBackToTop } from './back-to-top.logic';

/** Botón flotante para volver arriba. */
@Component({
  selector: 'app-back-to-top',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [VoltNativeButton, LmnArrowUpIcon],
  template: `
    <button
      voltButton
      size="icon"
      variant="outline"
      type="button"
      aria-label="Volver arriba"
      class="fixed bottom-5 right-5 z-40 size-14 rounded-full bg-panel text-xl text-accent-ink shadow-lg transition-all duration-500 motion-reduce:transition-none"
      [class.invisible]="!visible()"
      [class.opacity-0]="!visible()"
      [class.translate-y-3]="!visible()"
      (click)="toTop()"
    >
      <lmn-arrow-up />
    </button>
  `,
})
export class BackToTop {
  protected readonly visible = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      let previousY = window.scrollY;
      const onScroll = () => {
        const y = window.scrollY;
        this.visible.set(showBackToTop(y, previousY, window.innerHeight, this.visible()));
        previousY = y;
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
  }

  /** La suavidad la pone `scroll-behavior` en CSS, que ya respeta "reducir movimiento". */
  protected toTop(): void {
    window.scrollTo({ top: 0 });
  }
}
