import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { ServicePage } from '../../../ui/service-page';
import { MANICURE_PAGE } from '../../../data/services';
import { PAGE_SEO } from '../../../data/seo';

export const routeMeta: RouteMeta = { title: PAGE_SEO['/pages/services/manicura'].title };

@Component({
  selector: 'app-manicura-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ServicePage],
  template: `<app-service-page [blocks]="blocks" slug="manicura" />`,
})
export default class Page {
  protected readonly blocks = MANICURE_PAGE;
}
