import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { RouterLink } from '@angular/router';
import { PENDING } from '../../data/legal';
import { CONTACT } from '../../data/links';
import { LegalPage } from '../../ui/legal-page';
import { PAGE_SEO } from '../../data/seo';

export const routeMeta: RouteMeta = { title: PAGE_SEO['/pages/legal-notice'].title };

@Component({
  selector: 'app-legal-notice-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LegalPage],
  template: `
    <app-legal-page heading="Aviso legal">
      <h2>Titular del sitio web</h2>
      <p>En cumplimiento de la Ley 34/2002, de 11 de julio, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:</p>
      <ul>
        <li><strong>Titular:</strong>&ngsp;<mark>{{ pending.legalName }}</mark></li>
        <li><strong>Nombre comercial:</strong> Estética Paloma Molero</li>
        <li><strong>NIF:</strong>&ngsp;<mark>{{ pending.taxId }}</mark></li>
        <li><strong>Domicilio:</strong> {{ contact.address }}</li>
        <li><strong>Correo electrónico:</strong>&ngsp;<a [href]="'mailto:' + contact.email">{{ contact.email }}</a></li>
        <li><strong>Teléfono:</strong>&ngsp;<a [href]="contact.phoneHref">{{ contact.phone }}</a></li>
        <li><strong>Datos registrales:</strong>&ngsp;<mark>{{ pending.registry }}</mark></li>
      </ul>

      <h2>Objeto y condiciones de uso</h2>
      <p>Este sitio web informa sobre los tratamientos, servicios, precios y horarios del centro. Su uso es gratuito e implica la aceptación de este aviso. Te comprometes a utilizarlo de forma lícita y a no dañar su funcionamiento ni intentar acceder a las zonas restringidas.</p>

      <h2>Precios e información de los servicios</h2>
      <p>La información y los precios publicados son orientativos y pueden actualizarse. El tratamiento adecuado y su precio final se confirman en el centro antes de realizarlo. A través de esta web no se contrata ni se paga ningún servicio.</p>
      <p><mark>{{ pending.vat }}</mark></p>

      <h2>Propiedad intelectual e industrial</h2>
      <p>Los textos, imágenes, diseño, logotipos y demás contenidos pertenecen al titular o se utilizan con la autorización correspondiente. No está permitido reproducirlos, distribuirlos ni modificarlos sin permiso previo, salvo para uso personal y privado.</p>

      <h2>Responsabilidad</h2>
      <p>Procuramos que la información sea correcta y que la web esté disponible, pero no garantizamos la ausencia de errores o interrupciones. Los contenidos no sustituyen el consejo de un profesional sanitario.</p>

      <h2>Enlaces externos</h2>
      <p>La web enlaza a servicios de terceros, como WhatsApp, Instagram, Facebook o Google Maps. No controlamos su contenido ni sus políticas, que debes consultar en cada caso.</p>

      <h2>Protección de datos y cookies</h2>
      <p>Consulta la <a routerLink="/pages/privacy">política de privacidad</a> y la <a routerLink="/pages/cookies">política de cookies</a>.</p>

      <h2>Legislación aplicable</h2>
      <p>Este aviso se rige por la legislación española. Si eres consumidor, cualquier controversia se resolverá ante los juzgados y tribunales que te correspondan según la normativa de consumo.</p>
    </app-legal-page>
  `,
})
export default class LegalNoticePage {
  protected readonly pending = PENDING;
  protected readonly contact = CONTACT;
}
