import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MoveInViewDirective } from 'angular-movement';
import { VoltCard } from '@voltui/components';
import { LmnArrowRightIcon } from 'lumen-icons/arrow-right';
import { TREATMENTS_SERVICES } from '../data/treatments';

@Component({
  selector: 'app-treatment-grid',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoveInViewDirective, VoltCard, LmnArrowRightIcon],
  host: { class: 'block' },
  template: `
    <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      @for (t of treatments; track t.id; let i = $index) {
        <li moveInView="fade-up" [moveDelay]="(i % 3) * 80">
          <volt-card class="block overflow-hidden rounded-2xl p-0">
          <a [routerLink]="t.route" class="group relative block aspect-[4/5] overflow-hidden bg-panel focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-ink">
            <img [src]="t.img" alt="" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></span>
            <span class="absolute inset-x-0 bottom-0 block p-6 text-white">
              <span class="block font-display text-3xl font-medium leading-tight">{{ t.name }}</span>
              <span class="mt-2 block text-sm text-white/85">{{ t.summary }}</span>
              <span class="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
                Ver tratamiento <lmn-arrow-right [size]="16" />
              </span>
            </span>
          </a>
          </volt-card>
        </li>
      }
    </ul>
  `,
})
export class TreatmentGrid {
  protected readonly treatments = TREATMENTS_SERVICES;
}
