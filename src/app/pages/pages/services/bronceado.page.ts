import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { ServicePage } from '../../../ui/service-page';
import { TANNING_PAGE } from '../../../data/services';

export const routeMeta: RouteMeta = { title: 'Bronceado · Estética Paloma Molero' };

@Component({
  selector: 'app-bronceado-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ServicePage],
  template: `<app-service-page [blocks]="blocks" slug="bronceado" />`,
})
export default class Page {
  protected readonly blocks = TANNING_PAGE;
}
