import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { RouteMeta } from '@analogjs/router';
import { MoveAnimateDirective, MoveInViewDirective } from 'angular-movement';
import { VoltCard, VoltCardContent, VoltNativeButton, VoltSeparator } from '@voltui/components';
import { CONTACT, SOCIAL } from '../../data/links';
import { IconWhatsapp } from '../../ui/icons';

export const routeMeta: RouteMeta = { title: 'Contacto · Estética Paloma Molero' };

const MAP_URL =
  'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12151.289730856768!2d-3.6983502!3d40.4127843!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd42262a064c5be7%3A0x978f2f4cff66454!2sPaloma%20Molero!5e0!3m2!1ses!2ses!4v1699703890789!5m2!1ses!2ses';

@Component({
  selector: 'app-contact-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MoveAnimateDirective, MoveInViewDirective, VoltCard, VoltCardContent, VoltNativeButton, VoltSeparator, IconWhatsapp],
  template: `
      <div class="container-page py-14 lg:py-20">
        <header class="mb-10">
          <p class="eyebrow" move="fade-up" [moveDelay]="150">Contacto</p>
          <h1 class="title-xl mt-3" move="fade-up" [moveDelay]="250">Ven a vernos</h1>
        </header>
        <div class="grid gap-5 lg:grid-cols-[1fr_1.6fr]">
          <volt-card class="block" moveInView="fade-up" [moveDelay]="350">
            <volt-card-content class="space-y-5 p-6">
              <div>
                <p class="eyebrow mb-2">Dirección</p>
                <p class="text-lg">{{ contact.address }}</p>
              </div>
              <volt-separator />
              <div>
                <p class="eyebrow mb-2">Teléfono y email</p>
                <p><a class="hover:underline" [href]="contact.phoneHref">{{ contact.phone }}</a></p>
                <p>WhatsApp {{ contact.whatsapp }}</p>
                <p><a class="break-all hover:underline" [href]="'mailto:' + contact.email">{{ contact.email }}</a></p>
              </div>
              <volt-separator />
              <div>
                <p class="eyebrow mb-2">Horario</p>
                @for (h of contact.hours; track h.days) {
                  <p class="flex justify-between gap-4"><span class="text-soft">{{ h.days }}</span><span>{{ h.time }}</span></p>
                }
                <p class="mt-3 text-sm text-soft">{{ contact.extra }}</p>
              </div>
              <a voltButton size="lg" class="w-full justify-center" [href]="whatsapp" target="_blank" rel="noreferrer">
                <app-icon-whatsapp /> Escríbenos por WhatsApp
              </a>
            </volt-card-content>
          </volt-card>
          <iframe moveInView="fade-up" [moveDelay]="500" class="h-full min-h-96 w-full rounded-2xl border border-line" title="Mapa del centro" loading="lazy" [src]="mapUrl"></iframe>
        </div>
      </div>
  `,
})
export default class ContactPage {
  protected readonly contact = CONTACT;
  protected readonly whatsapp = SOCIAL.whatsapp;
  protected readonly mapUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(MAP_URL);
}
