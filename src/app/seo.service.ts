import { DOCUMENT, inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { absoluteUrl, findPage, SHARE_IMAGE, SITE_NAME, structuredData } from './data/seo';

/**
 * Keeps the `<head>` in step with the current route, during prerendering and in the browser.
 * Titles are set by each page's `routeMeta`.
 */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => this.update(event.urlAfterRedirects));
  }

  private update(url: string): void {
    const path = url.split(/[?#]/)[0].replace(/(?!^)\/$/, '');
    const page = findPage(path);
    const canonical = page && absoluteUrl(path);

    // Anything without an entry (admin panel, unknown address) stays out of search results.
    this.tag('name', 'robots', page ? 'index, follow, max-image-preview:large' : 'noindex');
    this.tag('name', 'description', page?.description);

    this.tag('property', 'og:type', page && 'website');
    this.tag('property', 'og:locale', page && 'es_ES');
    this.tag('property', 'og:site_name', page && SITE_NAME);
    this.tag('property', 'og:title', page?.title);
    this.tag('property', 'og:description', page?.description);
    this.tag('property', 'og:url', canonical);
    this.tag('property', 'og:image', page && absoluteUrl(SHARE_IMAGE.path));
    this.tag('property', 'og:image:width', page && String(SHARE_IMAGE.width));
    this.tag('property', 'og:image:height', page && String(SHARE_IMAGE.height));
    this.tag('property', 'og:image:alt', page && SHARE_IMAGE.alt);

    this.tag('name', 'twitter:card', page && 'summary_large_image');
    this.tag('name', 'twitter:title', page?.title);
    this.tag('name', 'twitter:description', page?.description);
    this.tag('name', 'twitter:image', page && absoluteUrl(SHARE_IMAGE.path));
    this.tag('name', 'twitter:image:alt', page && SHARE_IMAGE.alt);

    this.canonical(canonical);
    this.jsonLd(page && structuredData(path, page));
  }

  private tag(attribute: 'name' | 'property', key: string, content: string | undefined): void {
    if (content) this.meta.updateTag({ [attribute]: key, content });
    else this.meta.removeTag(`${attribute}="${key}"`);
  }

  private canonical(href: string | undefined): void {
    const link = this.headElement('link[rel="canonical"]', 'link', { rel: 'canonical' });
    if (href) link.setAttribute('href', href);
    else link.remove();
  }

  private jsonLd(data: object | undefined): void {
    const script = this.headElement('script#structured-data', 'script', {
      id: 'structured-data',
      type: 'application/ld+json',
    });
    if (data) script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    else script.remove();
  }

  /** The element already rendered by the server, or a new one. */
  private headElement(selector: string, tag: string, attributes: Record<string, string>): Element {
    const existing = this.document.head.querySelector(selector);
    if (existing) return existing;
    const element = this.document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    return this.document.head.appendChild(element);
  }
}
