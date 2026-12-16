import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { Home } from '../ui/home';
import { PAGE_SEO } from '../data/seo';

export const routeMeta: RouteMeta = { title: PAGE_SEO['/'].title };

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Home],
  template: `<app-home />`,
})
export default class HomePage {}
