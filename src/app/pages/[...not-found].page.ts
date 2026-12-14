import { ChangeDetectionStrategy, Component } from '@angular/core';
import { injectResponse } from '@analogjs/router/tokens';
import { RouteMeta } from '@analogjs/router';
import { RouterLink } from '@angular/router';
import { VoltNativeButton } from '@voltui/components';

export const routeMeta: RouteMeta = {
  title: 'Página no encontrada · Estética Paloma Molero',
  meta: [{ name: 'robots', content: 'noindex' }],
};

@Component({
  selector: 'app-not-found-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, VoltNativeButton],
  template: `
    <div class="container-page py-24 text-center lg:py-36">
      <p class="eyebrow">Error 404</p>
      <h1 class="title-xl mt-3">Página no encontrada</h1>
      <p class="lead mx-auto mt-6 max-w-xl">La dirección que buscas no existe o ha cambiado.</p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <a voltButton size="lg" routerLink="/">Volver al inicio</a>
        <a voltButton size="lg" variant="outline" routerLink="/pages/treatment">Ver tratamientos</a>
      </div>
    </div>
  `,
})
export default class NotFoundPage {
  constructor() {
    // Solo existe durante el SSR: sin esto el Worker respondería 200 a cualquier URL.
    const response = injectResponse();
    if (response) response.statusCode = 404;
  }
}
