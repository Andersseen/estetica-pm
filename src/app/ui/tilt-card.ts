import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TreatmentService } from '../data/treatments';

@Component({
  selector: 'app-tilt-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <a [routerLink]="treatment().route" class="block" [attr.aria-label]="treatment().name" style="perspective: 1000px">
      <div
        class="relative h-80 w-80 rounded-xl bg-[var(--foreground-color)]"
        [style.transform]="transform()"
        [style.transition]="'transform 0.15s ease-out'"
        style="transform-style: preserve-3d"
        (mousemove)="move($event)"
        (mouseleave)="reset()"
      >
        <p class="text-center text-2xl font-bold" style="transform: translateZ(50px)">{{ treatment().name }}</p>
        <div
          class="absolute inset-4 top-8 rounded-xl bg-cover shadow-lg"
          style="transform: translateZ(75px); transform-style: preserve-3d"
          [style.background-image]="'url(' + treatment().img + ')'"
        ></div>
      </div>
    </a>
  `,
})
export class TiltCard {
  readonly treatment = input.required<TreatmentService>();
  private readonly x = signal(0);
  private readonly y = signal(0);
  protected readonly transform = computed(
    () => `rotateX(${-this.y() * 35}deg) rotateY(${this.x() * 35}deg)`,
  );

  protected move(e: MouseEvent) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    this.x.set((e.clientX - rect.left) / rect.width - 0.5);
    this.y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  protected reset() {
    this.x.set(0);
    this.y.set(0);
  }
}
