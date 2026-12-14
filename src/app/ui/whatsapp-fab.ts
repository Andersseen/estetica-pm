import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MoveHoverDirective, MoveTapDirective } from 'angular-movement';
import { VoltNativeButton } from '@voltui/components';
import { SOCIAL } from '../data/links';
import { IconWhatsapp } from './icons';

/** Botón flotante de reserva por WhatsApp. */
@Component({
  selector: 'app-whatsapp-fab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [VoltNativeButton, IconWhatsapp, MoveHoverDirective, MoveTapDirective],
  template: `
    <a
      voltButton
      size="icon"
      [href]="href"
      target="_blank"
      rel="noreferrer"
      aria-label="Reservar por WhatsApp"
      moveWhileHover="lift"
      moveWhileTap="press"
      class="fixed bottom-5 right-5 z-40 size-14 rounded-full bg-[#1f7a4d] text-xl text-white shadow-lg hover:bg-[#186340]"
    >
      <app-icon-whatsapp />
    </a>
  `,
})
export class WhatsappFab {
  protected readonly href = SOCIAL.whatsapp;
}
