import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { RouterLink } from '@angular/router';
import { LegalPage } from '../../ui/legal-page';
import { PAGE_SEO } from '../../data/seo';

export const routeMeta: RouteMeta = { title: PAGE_SEO['/pages/cookies'].title };

// Keep the table in sync with what the site really stores: a new analytics or embed changes this page.
@Component({
  selector: 'app-cookies-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, LegalPage],
  template: `
    <app-legal-page heading="Política de cookies">
      <h2>Qué son las cookies</h2>
      <p>Son pequeños archivos que un sitio web guarda en tu navegador. También existen tecnologías similares, como el almacenamiento local. Esta política se ajusta al artículo 22.2 de la Ley 34/2002 (LSSI-CE).</p>

      <h2>Qué utiliza esta web</h2>
      <p>No usamos cookies de analítica ni de publicidad. Por eso no verás un aviso de cookies al entrar: lo propio de esta web es estrictamente técnico o responde a algo que tú pides, y no requiere consentimiento.</p>
      <div class="overflow-x-auto">
        <table>
          <thead>
            <tr><th scope="col">Nombre</th><th scope="col">Tipo</th><th scope="col">Finalidad</th><th scope="col">Duración</th></tr>
          </thead>
          <tbody>
            <tr><td>volt-theme</td><td>Almacenamiento local, propio</td><td>Recordar el tema claro u oscuro que eliges</td><td>Hasta que lo borres</td></tr>
            <tr><td>forge_session</td><td>Cookie propia</td><td>Mantener la sesión del personal en el panel de administración</td><td>24 horas</td></tr>
            <tr><td>forgecms-theme</td><td>Almacenamiento local, propio</td><td>Recordar el tema del panel de administración</td><td>Hasta que lo borres</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Cookies de terceros: Google Maps</h2>
      <p>El mapa de la página de <a routerLink="/pages/contact">contacto</a> lo ofrece Google y no se carga hasta que pulsas «Cargar mapa». Al hacerlo consientes que Google reciba datos como tu dirección IP y pueda instalar sus propias cookies, según su <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noreferrer">política de privacidad</a> y su <a href="https://policies.google.com/technologies/cookies?hl=es" target="_blank" rel="noreferrer">política de cookies</a>.</p>
      <p>No guardamos tu elección: cada vez que vuelvas a la página de contacto, el mapa estará bloqueado hasta que lo cargues de nuevo.</p>

      <h2>Cómo borrar o bloquear las cookies</h2>
      <p>Puedes eliminar las cookies ya instaladas, incluidas las de Google, y bloquear las futuras desde los ajustes de privacidad de tu navegador (Chrome, Firefox, Safari, Edge u otros). Si bloqueas las técnicas, es posible que no se recuerde el tema elegido o que el panel de administración no funcione.</p>
    </app-legal-page>
  `,
})
export default class CookiesPage {}
