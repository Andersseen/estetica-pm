import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  viewChild,
} from '@angular/core';

/** Fondo de niebla (vanta + three). Solo se carga en el navegador. */
@Component({
  selector: 'app-vanta-fog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<section #host class="min-h-screen w-full"></section>`,
})
export class VantaFog implements OnDestroy {
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  private effect?: { destroy(): void };
  private destroyed = false;

  constructor() {
    afterNextRender(async () => {
      const [THREE, vanta] = await Promise.all([
        import('three'),
        import('vanta/dist/vanta.fog.min'),
      ]);
      if (this.destroyed) return;
      this.effect = (vanta.default as (o: object) => { destroy(): void })({
        el: this.host().nativeElement,
        THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        blurFactor: 0.7,
        speed: 0.3,
        zoom: 0.6,
        highlightColor: 0x5d5d5d,
        midtoneColor: 0x888888,
        lowlightColor: 0xd1d1d1,
        baseColor: 0xf6f6f6,
      });
    });
  }

  ngOnDestroy() {
    this.destroyed = true;
    this.effect?.destroy();
  }
}
