import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { ServicePage } from '../../../ui/service-page';
import { OTHER_PAGE } from '../../../data/services';

export const routeMeta: RouteMeta = { title: 'Otros servicios · Estética Paloma Molero' };

@Component({
  selector: 'app-other-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ServicePage],
  template: `<app-service-page [blocks]="blocks" slug="other" />`,
})
export default class Page {
  protected readonly blocks = OTHER_PAGE;
}
