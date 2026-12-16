import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { ServicePage } from '../../../ui/service-page';
import { BODY_PAGE } from '../../../data/services';
import { PAGE_SEO } from '../../../data/seo';

export const routeMeta: RouteMeta = { title: PAGE_SEO['/pages/services/body'].title };

@Component({
  selector: 'app-body-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ServicePage],
  template: `<app-service-page [blocks]="blocks" slug="body" />`,
})
export default class Page {
  protected readonly blocks = BODY_PAGE;
}
