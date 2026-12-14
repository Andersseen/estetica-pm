import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MoveInViewDirective } from 'angular-movement';
import { VoltNativeButton } from '@voltui/components';
import { CONTACT, NavigationLink, SOCIAL } from '../data/links';
import { IconFacebook, IconInstagram, IconWhatsapp } from './icons';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, MoveInViewDirective, VoltNativeButton, IconFacebook, IconInstagram, IconWhatsapp],
  template: `
    <section class="border-t border-line bg-panel">
      <div class="container-page flex flex-col items-center gap-5 py-16 text-center" moveInView="fade-up">
        <p class="eyebrow">Te esperamos</p>
        <h2 class="title-lg max-w-xl">Reserva tu cita en el Barrio de las Letras</h2>
        <div class="flex flex-wrap justify-center gap-3">
          <a voltButton size="lg" [href]="social.whatsapp" target="_blank" rel="noreferrer">
            <app-icon-whatsapp /> WhatsApp {{ contact.whatsapp }}
          </a>
          <a voltButton size="lg" variant="outline" [href]="contact.phoneHref">Llamar {{ contact.phone }}</a>
        </div>
      </div>
    </section>

    <footer class="border-t border-line">
      <div class="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p class="font-display text-2xl font-semibold">Paloma Molero</p>
          <p class="mt-2 text-sm text-soft">Centro de estética avanzada desde 1988.</p>
          <p class="mt-4 text-sm">{{ contact.address }}</p>
          <a class="break-all text-sm text-soft hover:text-ink" [href]="'mailto:' + contact.email">{{ contact.email }}</a>
        </div>
        <div>
          <p class="eyebrow mb-4">Horario</p>
          <dl class="space-y-2 text-sm">
            @for (h of contact.hours; track h.days) {
              <div><dt class="text-soft">{{ h.days }}</dt><dd>{{ h.time }} h</dd></div>
            }
          </dl>
        </div>
        <nav aria-label="Pie de página">
          <p class="eyebrow mb-4">Explora</p>
          <ul class="space-y-2 text-sm">
            @for (l of navLinks(); track l.route) {
              <li><a [routerLink]="l.route" class="text-soft hover:text-ink">{{ l.label }}</a></li>
            }
          </ul>
        </nav>
        <div>
          <p class="eyebrow mb-4">Síguenos</p>
          <div class="flex gap-4 text-lg">
            <a [href]="social.instagram" target="_blank" rel="noreferrer" aria-label="Instagram" class="hover:text-accent-ink"><app-icon-instagram /></a>
            <a [href]="social.facebook" target="_blank" rel="noreferrer" aria-label="Facebook" class="hover:text-accent-ink"><app-icon-facebook /></a>
          </div>
        </div>
      </div>
      <p class="container-page border-t border-line py-6 pr-24 text-xs text-soft">Estética Paloma Molero © {{ year }}</p>
    </footer>
  `,
})
export class Footer {
  readonly navLinks = input.required<NavigationLink[]>();
  protected readonly social = SOCIAL;
  protected readonly contact = CONTACT;
  protected readonly year = new Date().getFullYear();
}
