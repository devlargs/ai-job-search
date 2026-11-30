import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CATEGORY_LABEL, REMOTE_SITES } from './remote-sites.js';
import { filterSites, SiteCard } from './SitesDirectory.js';

describe('REMOTE_SITES', () => {
  it('lists exactly 100 sites', () => {
    expect(REMOTE_SITES).toHaveLength(100);
  });

  it('has unique names and hosts', () => {
    expect(new Set(REMOTE_SITES.map((s) => s.name)).size).toBe(REMOTE_SITES.length);
    const hosts = REMOTE_SITES.map((s) => `${new URL(s.url).host}${new URL(s.url).pathname}`);
    expect(new Set(hosts).size).toBe(REMOTE_SITES.length);
  });

  it('uses https links and a known category for every site', () => {
    for (const site of REMOTE_SITES) {
      expect(new URL(site.url).protocol).toBe('https:');
      expect(CATEGORY_LABEL[site.category]).toBeDefined();
      expect(site.note.length).toBeGreaterThan(0);
    }
  });
});

describe('filterSites', () => {
  const all = { query: '', category: 'all', phOnly: false } as const;

  it('returns every site with no filter', () => {
    expect(filterSites(REMOTE_SITES, all)).toHaveLength(100);
  });

  it('filters by category', () => {
    const ph = filterSites(REMOTE_SITES, { ...all, category: 'philippines' });
    expect(ph.length).toBeGreaterThan(0);
    expect(ph.every((s) => s.category === 'philippines')).toBe(true);
  });

  it('drops "check each listing" boards when phOnly is set', () => {
    const open = filterSites(REMOTE_SITES, { ...all, phOnly: true });
    expect(open.length).toBeGreaterThan(0);
    expect(open.some((s) => s.ph === 'varies')).toBe(false);
    expect(open.map((s) => s.name)).toContain('OnlineJobs.ph');
  });

  it('searches name, note and url case-insensitively', () => {
    expect(filterSites(REMOTE_SITES, { ...all, query: '  ONLINEJOBS ' }).map((s) => s.name)).toEqual(['OnlineJobs.ph']);
    expect(filterSites(REMOTE_SITES, { ...all, query: 'no-such-site-xyz' })).toEqual([]);
  });
});

describe('SiteCard', () => {
  it('opens the site in a new tab without an opener and shows its access badge', () => {
    const site = REMOTE_SITES.find((s) => s.name === 'OnlineJobs.ph')!;
    const html = renderToStaticMarkup(<SiteCard site={site} />);
    expect(html).toContain('href="https://www.onlinejobs.ph"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain('<span class="badge badge-ph">Hires in PH</span>');
    expect(html).toContain('<span class="site-host">onlinejobs.ph</span>');
  });
});
