import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouteMeta } from '@analogjs/router';
import { Home } from '../ui/home';

export const routeMeta: RouteMeta = { title: 'Estética Paloma Molero' };

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Home],
  template: `<app-home />`,
})
export default class HomePage {}
