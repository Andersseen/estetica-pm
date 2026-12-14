import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { ServicePage } from '../../../ui/service-page';
import { FACIAL_PAGE } from '../../../data/services';
import { PAGE_SEO } from '../../../data/seo';

export const routeMeta: RouteMeta = { title: PAGE_SEO['/pages/services/facial'].title };

@Component({
  selector: 'app-facial-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ServicePage],
  template: `<app-service-page [blocks]="blocks" slug="facial" />`,
})
export default class Page {
  protected readonly blocks = FACIAL_PAGE;
}
