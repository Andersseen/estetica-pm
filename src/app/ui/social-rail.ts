import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SOCIAL } from '../data/links';
import { IconFacebook, IconInstagram, IconWhatsapp } from './icons';

/** Pestañas laterales fijas que se despliegan al pasar el ratón o con el foco. */
@Component({
  selector: 'app-social-rail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconFacebook, IconInstagram, IconWhatsapp],
  template: `
    <ul class="fixed left-0 top-1/3 z-40 hidden flex-col gap-1 md:flex" aria-label="Redes sociales">
      <li>
        <a [href]="social.instagram" target="_blank" rel="noreferrer" class="tab">
          <span>Instagram</span><app-icon-instagram />
        </a>
      </li>
      <li>
        <a [href]="social.facebook" target="_blank" rel="noreferrer" class="tab">
          <span>Facebook</span><app-icon-facebook />
        </a>
      </li>
      <li>
        <a [href]="social.whatsapp" target="_blank" rel="noreferrer" class="tab">
          <span>Whatsapp</span><app-icon-whatsapp />
        </a>
      </li>
    </ul>
  `,
  styles: `
    .tab {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 0.75rem;
      width: 9.5rem;
      height: 2.75rem;
      padding-right: 0.625rem;
      border: 1px solid var(--border);
      border-left: 0;
      border-radius: 0 9999px 9999px 0;
      background: var(--surface);
      color: var(--accent-ink);
      box-shadow: 0 8px 20px rgb(0 0 0 / 0.12);
      font-size: 0.8125rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      /* Plegada solo asoma el icono. */
      transform: translateX(calc(-100% + 2.75rem));
      transition:
        transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
        background-color 0.3s,
        color 0.3s;
    }
    .tab:hover,
    .tab:focus-visible {
      transform: translateX(0);
      background: var(--primary);
      color: var(--primary-foreground);
    }
    app-icon-instagram,
    app-icon-facebook,
    app-icon-whatsapp {
      display: inline-flex;
      font-size: 1.05rem;
    }
  `,
})
export class SocialRail {
  protected readonly social = SOCIAL;
}
