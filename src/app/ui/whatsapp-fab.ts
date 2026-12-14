import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MoveHoverDirective, MoveTapDirective } from 'angular-movement';
import { SOCIAL } from '../data/links';
import { IconWhatsapp } from './icons';

/** Botón flotante de reserva por WhatsApp. */
@Component({
  selector: 'app-whatsapp-fab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconWhatsapp, MoveHoverDirective, MoveTapDirective],
  template: `
    <a
      [href]="href"
      target="_blank"
      rel="noreferrer"
      aria-label="Reservar por WhatsApp"
      moveWhileHover="lift"
      moveWhileTap="press"
      class="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#1f7a4d] text-xl text-white shadow-lg"
    >
      <app-icon-whatsapp />
    </a>
  `,
})
export class WhatsappFab {
  protected readonly href = SOCIAL.whatsapp;
}
