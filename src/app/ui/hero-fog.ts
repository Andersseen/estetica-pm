import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
} from '@angular/core';

/**
 * Fondo de niebla del hero. El humo es ruido SVG rasterizado una sola vez y movido con
 * transform desde CSS; el JS solo pasa la posición del ratón en variables y pausa la
 * animación cuando el hero no está en pantalla.
 */
@Component({
  selector: 'app-hero-fog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <div class="depth far"><i class="smoke a"></i></div>
    <div class="depth mid"><i class="smoke b"></i></div>
    <i class="shade one"></i>
    <i class="shade two"></i>
    <div class="depth near"><i class="smoke c"></i></div>
    <i class="veil"></i>
    <i class="light"></i>
  `,
  styles: `
    :host {
      --mx: 0;
      --my: 0;
      --px: 68vw;
      --py: 35%;
      --smoke-warm: color-mix(in srgb, var(--accent-ink) 34%, transparent);
      --smoke-soft: color-mix(in srgb, var(--foreground) 17%, transparent);
      --smoke-near: color-mix(in srgb, var(--foreground) 10%, transparent);
      --shadow: rgb(0 0 0 / 0.55);
      --glow: color-mix(in srgb, var(--accent-ink) 34%, transparent);
      --noise: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Cfilter id='f' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.005' numOctaves='4' seed='8' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 3.2 0 0 0 -1.3'/%3E%3C/filter%3E%3Crect width='600' height='600' filter='url(%23f)'/%3E%3C/svg%3E");
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      background: var(--background);
      contain: strict;
    }
    :host-context(html:not(.dark)) {
      --smoke-warm: color-mix(in srgb, var(--accent-ink) 30%, transparent);
      --smoke-soft: color-mix(in srgb, var(--foreground) 14%, transparent);
      --smoke-near: rgb(255 255 255 / 0.85);
      --shadow: rgb(120 105 90 / 0.28);
      --glow: rgb(255 255 255 / 0.95);
    }
    i {
      position: absolute;
      display: block;
    }

    /* Paralaje: cada capa sigue al ratón con distinta fuerza; CSS suaviza el movimiento. */
    .depth {
      position: absolute;
      inset: -90px;
      transform: translate3d(calc(var(--mx) * var(--d) * 1px), calc(var(--my) * var(--d) * 1px), 0);
      transition: transform 1.6s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .far {
      --d: -40;
    }
    .mid {
      --d: 70;
    }
    .near {
      --d: 130;
    }

    /* Deriva continua: cada capa avanza justo una tesela, así el bucle no salta. */
    .smoke {
      inset: 0;
      right: calc(var(--tile) * -1);
      bottom: calc(var(--tile) * -1);
      background: var(--color);
      mask: var(--noise) 0 0 / var(--tile) var(--tile) repeat;
      animation: drift var(--time) linear infinite;
    }
    .a {
      --tile: 1100px;
      --time: 70s;
      --color: var(--smoke-soft);
    }
    .b {
      --tile: 760px;
      --time: 46s;
      --color: var(--smoke-warm);
      animation-direction: reverse;
    }
    .c {
      --tile: 900px;
      --time: 34s;
      --color: var(--smoke-near);
    }

    .shade {
      width: 70vmax;
      height: 70vmax;
      border-radius: 50%;
      background: radial-gradient(closest-side, var(--shadow), transparent);
      animation: breathe 19s ease-in-out infinite alternate;
    }
    .one {
      right: -25vmax;
      bottom: -30vmax;
    }
    .two {
      left: -30vmax;
      top: -35vmax;
      animation-delay: -9s;
    }

    /* Halo que persigue al puntero. */
    .light {
      top: 0;
      left: 0;
      width: 720px;
      height: 720px;
      margin: -360px 0 0 -360px;
      border-radius: 50%;
      background: radial-gradient(closest-side, var(--glow), transparent);
      transform: translate3d(var(--px), var(--py), 0);
      transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
    }

    /* Calma la zona del texto para mantener el contraste. */
    .veil {
      inset: 0;
      background: linear-gradient(
        100deg,
        color-mix(in srgb, var(--background) 62%, transparent) 20%,
        transparent 62%
      );
    }

    :host([data-paused]) i {
      animation-play-state: paused;
    }

    @keyframes drift {
      to {
        transform: translate3d(calc(var(--tile) * -1), calc(var(--tile) * -1), 0);
      }
    }
    @keyframes breathe {
      to {
        transform: translate3d(-6vmax, 4vmax, 0) scale(1.18);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      i {
        animation: none;
      }
      .depth,
      .light {
        transition: none;
      }
    }
  `,
})
export class HeroFog {
  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const area = host.parentElement ?? host;
      // El porcentaje de translate se refiere al propio halo, así que se fija en píxeles.
      const place = (x: number, y: number) => {
        host.style.setProperty('--px', `${x}px`);
        host.style.setProperty('--py', `${y}px`);
      };
      place(host.clientWidth * 0.68, host.clientHeight * 0.35);

      const observer = new IntersectionObserver(([entry]) =>
        host.toggleAttribute('data-paused', !entry.isIntersecting),
      );
      observer.observe(host);
      destroyRef.onDestroy(() => observer.disconnect());

      if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;

      let frame = 0;
      const move = (event: PointerEvent) => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const box = host.getBoundingClientRect();
          const x = event.clientX - box.left;
          const y = event.clientY - box.top;
          place(x, y);
          host.style.setProperty('--mx', (x / box.width - 0.5).toFixed(3));
          host.style.setProperty('--my', (y / box.height - 0.5).toFixed(3));
        });
      };
      area.addEventListener('pointermove', move, { passive: true });
      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        area.removeEventListener('pointermove', move);
      });
    });
  }
}
