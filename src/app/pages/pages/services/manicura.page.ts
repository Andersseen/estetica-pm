import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { ServicePage } from '../../../ui/service-page';
import { MANICURA_PAGE } from '../../../data/services';

export const routeMeta: RouteMeta = { title: 'Pedicura y manicura · Estética Paloma Molero' };

@Component({
  selector: 'app-manicura-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ServicePage],
  template: `<app-service-page [blocks]="blocks" slug="manicura" />`,
})
export default class Page {
  protected readonly blocks = MANICURA_PAGE;
}
