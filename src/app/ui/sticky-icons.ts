import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SOCIAL } from '../data/links';
import { IconFacebook, IconInstagram, IconWhatsapp } from './icons';

@Component({
  selector: 'app-sticky-icons',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconFacebook, IconInstagram, IconWhatsapp],
  template: `
    <div class="fixed top-80 left-0 z-20 flex w-36 flex-col">
      <a [href]="social.instagram" target="_blank" rel="noreferrer" class="item">
        Instagram <app-icon-instagram />
      </a>
      <a [href]="social.facebook" target="_blank" rel="noreferrer" class="item">
        Facebook <app-icon-facebook />
      </a>
      <a [href]="social.whatsapp" target="_blank" rel="noreferrer" class="item">
        Whatsapp <app-icon-whatsapp />
      </a>
    </div>
  `,
  styles: `
    .item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      text-transform: uppercase;
      text-align: left;
      padding: 0 0.5rem;
      border-radius: 0 9999px 9999px 0;
      background: var(--color-main-500);
      color: #fff;
      transform: translateX(-6rem);
      transition: transform 0.8s;
    }
    .item:hover {
      transform: translateX(0);
    }
  `,
})
export class StickyIcons {
  protected readonly social = SOCIAL;
}
