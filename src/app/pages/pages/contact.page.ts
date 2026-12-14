import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { DomSanitizer } from '@angular/platform-browser';
import { inject } from '@angular/core';
import {
  VoltNativeButton,
  VoltPopoverContent,
  VoltPopoverTrigger,
  VoltSeparator,
} from '@voltui/components';
import { LmnMagnifyingGlassIcon } from 'lumen-icons/magnifying-glass';
import { SOCIAL } from '../../data/links';
import { IconFacebook, IconInstagram } from '../../ui/icons';
import { PageWrapper } from '../../ui/page-wrapper';

export const routeMeta: RouteMeta = { title: 'Contacto · Estética Paloma Molero' };

const MAP_URL =
  'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12151.289730856768!2d-3.6983502!3d40.4127843!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd42262a064c5be7%3A0x978f2f4cff66454!2sPaloma%20Molero!5e0!3m2!1ses!2ses!4v1699703890789!5m2!1ses!2ses';

@Component({
  selector: 'app-contact-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PageWrapper, VoltNativeButton, VoltPopoverTrigger, VoltPopoverContent, VoltSeparator, LmnMagnifyingGlassIcon, IconFacebook, IconInstagram],
  template: `
    <app-page-wrapper>
      <section class="relative flex min-h-screen w-full justify-end shadow-lg">
        <div class="absolute inset-0">
          <iframe width="100%" height="100%" title="Mapa" loading="lazy" [src]="mapUrl"></iframe>
        </div>
        <div class="relative p-8">
          <button voltButton size="lg" [voltPopover]="card" placement="bottom">
            <lmn-magnifying-glass [size]="20" /> Contactos
          </button>
        </div>
      </section>

      <ng-template #card>
        <volt-popover-content class="w-[min(400px,90vw)]">
          <div class="flex flex-col gap-1 p-2">
            <p>C/ AMOR DE DIOS 9. MADRID</p>
            <p class="text-sm">WhatsApp: 696 79 74 83</p>
            <p>TEL: 914 294 686</p>
            <p class="text-sm">esteticapaloma.molero&#64;gmail.com</p>
          </div>
          <volt-separator />
          <div class="flex flex-col gap-1 p-2">
            <p>HORARIO</p>
            <p class="text-sm">DE LUNES A VIERNES DE 10:00 A 20:00 H.</p>
            <p>SÁBADOS DE 10:00 A 14:00 H.</p>
            <p class="text-sm">Servicio a domicilio consultar precios</p>
          </div>
          <volt-separator />
          <div class="flex justify-evenly p-2">
            <a [href]="social.facebook" target="_blank" rel="noreferrer" aria-label="Facebook"><app-icon-facebook /></a>
            <a [href]="social.instagram" target="_blank" rel="noreferrer" aria-label="Instagram"><app-icon-instagram /></a>
          </div>
        </volt-popover-content>
      </ng-template>
    </app-page-wrapper>
  `,
})
export default class ContactPage {
  protected readonly social = SOCIAL;
  protected readonly mapUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(MAP_URL);
}
