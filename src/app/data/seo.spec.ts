import { absoluteUrl, findPage, PAGE_SEO, structuredData } from './seo';

const pages = Object.entries(PAGE_SEO);

describe('seo', () => {
  it('gives every page its own title and description', () => {
    expect(new Set(pages.map(([, page]) => page.title)).size).toBe(pages.length);
    expect(new Set(pages.map(([, page]) => page.description)).size).toBe(pages.length);
  });

  it('keeps titles and descriptions short enough not to be cut in results', () => {
    for (const [path, page] of pages) {
      expect(page.title.length, path).toBeLessThanOrEqual(60);
      expect(page.description.length, path).toBeLessThanOrEqual(165);
    }
  });

  it('does not treat inherited object keys as pages', () => {
    expect(findPage('constructor')).toBeUndefined();
    expect(findPage('/admin')).toBeUndefined();
  });

  it('describes a treatment page with its business, breadcrumbs and service', () => {
    const path = '/pages/services/facial';
    const data = structuredData(path, findPage(path)!) as { '@graph': Record<string, unknown>[] };

    expect(data['@graph'].map((node) => node['@type'])).toEqual(['BeautySalon', 'WebSite', 'BreadcrumbList', 'Service']);
    expect(data['@graph'][2]['itemListElement']).toEqual(
      ['/', '/pages/treatment', path].map((route, index) =>
        expect.objectContaining({ position: index + 1, item: absoluteUrl(route) }),
      ),
    );
  });
});
