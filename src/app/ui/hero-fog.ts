import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';

/**
 * Fondo del hero: luces cálidas que se mueven muy despacio y un halo que sigue al ratón.
 * Solo degradados estáticos movidos con transform (sin filtros, máscaras ni ruido), para que
 * la GPU no tenga que repintar. El JS solo suaviza el seguimiento del puntero.
 */
@Component({
  selector: 'app-hero-fog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <i class="orb a"></i>
    <i class="orb b"></i>
    <i class="orb c"></i>
    <i class="halo" #halo></i>
  `,
  styles: `
    :host {
      --warm: color-mix(in srgb, var(--accent-ink) 24%, transparent);
      --soft: color-mix(in srgb, var(--accent-ink) 13%, transparent);
      --mist: color-mix(in srgb, var(--foreground) 9%, transparent);
      --glow: color-mix(in srgb, var(--accent-ink) 17%, transparent);
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      background: var(--background);
      contain: strict;
    }
    :host-context(html:not(.dark)) {
      --warm: color-mix(in srgb, var(--accent-ink) 22%, transparent);
      --soft: color-mix(in srgb, var(--accent-ink) 14%, transparent);
      --mist: rgb(255 255 255 / 0.9);
      --glow: rgb(255 255 255 / 0.9);
    }
    i {
      position: absolute;
      display: block;
      border-radius: 50%;
      will-change: transform;
    }
    /* Varias paradas para que el borde se funda sin escalones. */
    .orb {
      background: radial-gradient(
        closest-side,
        var(--color),
        color-mix(in srgb, var(--color) 72%, transparent) 30%,
        color-mix(in srgb, var(--color) 30%, transparent) 62%,
        transparent
      );
      animation: float var(--time) ease-in-out infinite alternate;
    }
    .a {
      --color: var(--warm);
      --time: 17s;
      --to: -18vw, 14vh;
      width: 70vw;
      height: 70vw;
      top: -28vw;
      right: -12vw;
    }
    .b {
      --color: var(--mist);
      --time: 23s;
      --to: 22vw, -12vh;
      width: 62vw;
      height: 62vw;
      bottom: -30vw;
      left: -16vw;
    }
    .c {
      --color: var(--soft);
      --time: 29s;
      --to: -20vw, -16vh;
      width: 52vw;
      height: 52vw;
      bottom: -22vw;
      right: 8vw;
    }
    .halo {
      top: -380px;
      left: -380px;
      width: 760px;
      height: 760px;
      background: radial-gradient(
        closest-side,
        var(--glow),
        color-mix(in srgb, var(--glow) 45%, transparent) 45%,
        transparent
      );
      opacity: 0;
      transition: opacity 1.2s ease;
    }
    :host([data-pointer]) .halo {
      opacity: 1;
    }
    :host([data-paused]) i {
      animation-play-state: paused;
    }
    @keyframes float {
      to {
        transform: translate3d(var(--to), 0);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .orb {
        animation: none;
      }
    }
  `,
})
export class HeroFog {
  private readonly halo = viewChild.required<ElementRef<HTMLElement>>('halo');

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const observer = new IntersectionObserver(([entry]) =>
        host.toggleAttribute('data-paused', !entry.isIntersecting),
      );
      observer.observe(host);
      destroyRef.onDestroy(() => observer.disconnect());

      if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;

      const area = host.parentElement ?? host;
      const halo = this.halo().nativeElement;
      const target = { x: 0, y: 0 };
      const current = { x: 0, y: 0 };
      let frame = 0;
      let last = 0;

      // Se acerca al puntero un poco en cada fotograma y se detiene al llegar.
      const follow = (now: number) => {
        const ease = 1 - Math.exp(-Math.min(now - last, 50) / 260);
        last = now;
        current.x += (target.x - current.x) * ease;
        current.y += (target.y - current.y) * ease;
        halo.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
        const far = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.5;
        frame = far ? requestAnimationFrame(follow) : 0;
      };
      const move = (event: PointerEvent) => {
        const box = host.getBoundingClientRect();
        target.x = event.clientX - box.left;
        target.y = event.clientY - box.top;
        if (!host.hasAttribute('data-pointer')) {
          Object.assign(current, target);
          host.setAttribute('data-pointer', '');
        }
        if (!frame) {
          last = performance.now();
          frame = requestAnimationFrame(follow);
        }
      };
      const leave = () => host.removeAttribute('data-pointer');

      area.addEventListener('pointermove', move, { passive: true });
      area.addEventListener('pointerleave', leave);
      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        area.removeEventListener('pointermove', move);
        area.removeEventListener('pointerleave', leave);
      });
    });
  }
}
