import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { ServicePage } from '../../../ui/service-page';
import { BODY_PAGE } from '../../../data/services';

export const routeMeta: RouteMeta = { title: 'Tratamientos corporales · Estética Paloma Molero' };

@Component({
  selector: 'app-body-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ServicePage],
  template: `<app-service-page [blocks]="blocks" slug="body" />`,
})
export default class Page {
  protected readonly blocks = BODY_PAGE;
}
