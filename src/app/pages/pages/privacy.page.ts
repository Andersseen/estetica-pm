import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { RouterLink } from '@angular/router';
import { PENDING } from '../../data/legal';
import { CONTACT } from '../../data/links';
import { LegalPage } from '../../ui/legal-page';
import { PAGE_SEO } from '../../data/seo';

export const routeMeta: RouteMeta = { title: PAGE_SEO['/pages/privacy'].title };

@Component({
  selector: 'app-privacy-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LegalPage],
  template: `
    <app-legal-page heading="Política de privacidad">
      <p>Te explicamos cómo tratamos tus datos personales conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales.</p>

      <h2>Responsable del tratamiento</h2>
      <ul>
        <li><strong>Responsable:</strong>&ngsp;<mark>{{ pending.legalName }}</mark> (Estética Paloma Molero)</li>
        <li><strong>NIF:</strong>&ngsp;<mark>{{ pending.taxId }}</mark></li>
        <li><strong>Dirección:</strong> {{ contact.address }}</li>
        <li><strong>Correo electrónico:</strong>&ngsp;<a [href]="'mailto:' + contact.email">{{ contact.email }}</a></li>
        <li><strong>Teléfono:</strong>&ngsp;<a [href]="contact.phoneHref">{{ contact.phone }}</a></li>
      </ul>

      <h2>Qué datos tratamos, para qué y con qué base legal</h2>
      <p>Esta web no tiene formularios ni registro de clientes. Solo recibimos los datos que tú nos facilitas al contactar por teléfono, correo electrónico o WhatsApp.</p>
      <ul>
        <li><strong>Consultas y citas</strong> (nombre, teléfono, correo y lo que nos cuentes): responderte y gestionar tu cita. Base legal: la aplicación de medidas precontractuales o la ejecución del servicio que solicitas (art. 6.1.b RGPD) y nuestro interés legítimo en atender las consultas (art. 6.1.f).</li>
        <li><strong>Obligaciones legales</strong> (datos de facturación, si contratas un servicio): cumplir las obligaciones contables y fiscales (art. 6.1.c).</li>
        <li><strong>Datos técnicos</strong> (dirección IP, navegador y página solicitada): servir la web y protegerla frente a abusos. Base legal: nuestro interés legítimo en la seguridad (art. 6.1.f).</li>
      </ul>
      <p>Te pedimos que no incluyas datos de salud en tus mensajes si no son imprescindibles.</p>
      <p>No enviamos comunicaciones comerciales sin tu consentimiento, no elaboramos perfiles ni tomamos decisiones automatizadas.</p>

      <h2>Cuánto tiempo los conservamos</h2>
      <p>El necesario para atender tu consulta o prestarte el servicio y, después, durante los plazos en que puedan exigirse responsabilidades legales. Los datos de facturación se conservan los años que exija la normativa mercantil y fiscal.</p>

      <h2>Quién puede acceder a tus datos</h2>
      <p>No vendemos ni cedemos tus datos, salvo obligación legal. Utilizamos proveedores que pueden tratarlos para prestarnos sus servicios:</p>
      <ul>
        <li><strong>Cloudflare:</strong> alojamiento y seguridad de la web.</li>
        <li><strong>Google:</strong> correo electrónico.</li>
        <li><strong>WhatsApp (Meta):</strong> mensajería, si nos escribes por ese canal.</li>
      </ul>
      <p>Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. Esas transferencias se amparan en el Marco de Privacidad de Datos UE-EE. UU. o en cláusulas contractuales tipo aprobadas por la Comisión Europea.</p>

      <h2>Tus derechos</h2>
      <p>Puedes solicitar el acceso, la rectificación, la supresión, la oposición, la limitación del tratamiento y la portabilidad de tus datos, y retirar tu consentimiento en cualquier momento. Escríbenos a <a [href]="'mailto:' + contact.email">{{ contact.email }}</a> o acude al centro, indicando el derecho que quieres ejercer. Podemos pedirte que acredites tu identidad.</p>
      <p>Si consideras que no hemos atendido correctamente tus derechos, puedes reclamar ante la <a href="https://www.aepd.es" target="_blank" rel="noreferrer">Agencia Española de Protección de Datos</a>.</p>

      <h2>Cookies y servicios de terceros</h2>
      <p>Consulta la <a routerLink="/pages/cookies">política de cookies</a>.</p>
    </app-legal-page>
  `,
})
export default class PrivacyPage {
  protected readonly pending = PENDING;
  protected readonly contact = CONTACT;
}
