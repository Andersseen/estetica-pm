import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { ServicePage } from '../../../ui/service-page';
import { LASER_PAGE } from '../../../data/services';
import { PAGE_SEO } from '../../../data/seo';

export const routeMeta: RouteMeta = { title: PAGE_SEO['/pages/services/laser'].title };

@Component({
  selector: 'app-laser-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ServicePage],
  template: `<app-service-page [blocks]="blocks" slug="laser" />`,
})
export default class Page {
  protected readonly blocks = LASER_PAGE;
}
