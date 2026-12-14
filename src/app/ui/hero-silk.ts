import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  viewChild,
} from '@angular/core';
import { FRAGMENT, VERTEX } from './hero-silk.shader';

type Rgb = [number, number, number];

const PALETTES = {
  dark: { deep: '#3a281c', mid: '#7d5638', shine: '#d9b48c' },
  light: { deep: '#e5d5c0', mid: '#d2b08c', shine: '#fffdf9' },
};

/** The effect is blurry: at half resolution nobody notices and it costs four times less. */
const RENDER_SCALE = 0.5;

const rgb = (hex: string): Rgb => {
  const value = parseInt(hex.trim().slice(1), 16);
  return [(value >> 16) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
};

/** Animated WebGL hero background, no libraries. Without WebGL the CSS gradient remains. */
@Component({
  selector: 'app-hero-silk',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `<canvas #canvas></canvas>`,
  styles: `
    :host {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
      background: radial-gradient(
        120% 90% at 85% 10%,
        color-mix(in srgb, var(--accent-ink) 22%, var(--background)),
        var(--background) 70%
      );
    }
    canvas {
      display: block;
      width: 100%;
      height: 100%;
      opacity: 0;
      transition: opacity 1.4s ease;
    }
    canvas.ready {
      opacity: 1;
    }
  `,
})
export class HeroSilk {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const stop = start(host, this.canvas().nativeElement);
      destroyRef.onDestroy(() => stop?.());
    });
  }
}

function start(host: HTMLElement, canvas: HTMLCanvasElement): (() => void) | undefined {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false });
  if (!gl) return;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  // A single triangle covering the whole screen.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    resolution: uniform('resolution'),
    time: uniform('time'),
    pointer: uniform('pointer'),
    velocity: uniform('velocity'),
    energy: uniform('energy'),
    base: uniform('base'),
    deep: uniform('deep'),
    mid: uniform('mid'),
    shine: uniform('shine'),
  };

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const target = { x: 1, y: 0.5 };
  const pointer = { x: 1, y: 0.5 };
  const velocity = { x: 0, y: 0 };
  let energy = 0;
  let time = 12;
  let frame = 0;
  let last = 0;
  let visible = true;
  let inside = false;

  const draw = () => {
    gl.uniform1f(u.time, time);
    gl.uniform2f(u.pointer, pointer.x, pointer.y);
    gl.uniform2f(u.velocity, velocity.x * 0.04, velocity.y * 0.04);
    gl.uniform1f(u.energy, energy);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    // On 120 Hz screens half the frames are enough.
    if (now - last < 15) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;

    const ease = 1 - Math.exp(-dt / 0.7);
    const dx = (target.x - pointer.x) * ease;
    const dy = (target.y - pointer.y) * ease;
    pointer.x += dx;
    pointer.y += dy;

    // The pointer is barely noticeable: the inertia builds up and dies down slowly.
    const speed = Math.min(Math.hypot(dx, dy) / dt, 0.8);
    energy += (speed - energy) * (1 - Math.exp(-dt / (speed > energy ? 0.9 : 2)));
    const drag = 1 - Math.exp(-dt / 1);
    velocity.x += (Math.max(-1, Math.min(1, dx / dt)) - velocity.x) * drag;
    velocity.y += (Math.max(-1, Math.min(1, dy / dt)) - velocity.y) * drag;

    time += dt * (1 + energy * 0.25);
    draw();
  };

  const play = () => {
    cancelAnimationFrame(frame);
    if (still || !visible) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const paint = () => {
    const dark = document.documentElement.classList.contains('dark');
    const palette = dark ? PALETTES.dark : PALETTES.light;
    gl.uniform3fv(u.base, rgb(getComputedStyle(host).getPropertyValue('--background')));
    gl.uniform3fv(u.deep, rgb(palette.deep));
    gl.uniform3fv(u.mid, rgb(palette.mid));
    gl.uniform3fv(u.shine, rgb(palette.shine));
    draw();
  };

  const resize = new ResizeObserver(() => {
    canvas.width = Math.max(1, Math.round(host.clientWidth * RENDER_SCALE));
    canvas.height = Math.max(1, Math.round(host.clientHeight * RENDER_SCALE));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.resolution, canvas.width, canvas.height);
    paint();
    canvas.classList.add('ready');
  });
  resize.observe(host);

  const theme = new MutationObserver(paint);
  theme.observe(document.documentElement, { attributeFilter: ['class'] });

  const onScreen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play();
  });
  onScreen.observe(host);

  const area = host.parentElement ?? host;
  const move = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    const box = host.getBoundingClientRect();
    target.x = (event.clientX - box.left) / box.height;
    target.y = (box.bottom - event.clientY) / box.height;
    if (!inside) {
      // No jump from the previous position when the pointer enters.
      inside = true;
      Object.assign(pointer, target);
    }
  };
  const leave = () => (inside = false);
  area.addEventListener('pointermove', move, { passive: true });
  area.addEventListener('pointerleave', leave);

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    theme.disconnect();
    onScreen.disconnect();
    area.removeEventListener('pointermove', move);
    area.removeEventListener('pointerleave', leave);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
}
