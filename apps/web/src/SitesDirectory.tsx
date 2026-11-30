import { useMemo, useState } from 'react';
import {
  CATEGORY_LABEL,
  PH_ACCESS_LABEL,
  REMOTE_SITES,
  type PhAccess,
  type RemoteSite,
  type SiteCategory,
} from './remote-sites.js';

const CATEGORIES = Object.keys(CATEGORY_LABEL) as SiteCategory[];

export interface SiteFilter {
  query: string;
  category: SiteCategory | 'all';
  /** Hide boards where most listings are country-locked. */
  phOnly: boolean;
}

/** Sites matching the filter, in list order. Pure, so it is easy to test. */
export function filterSites(sites: readonly RemoteSite[], filter: SiteFilter): RemoteSite[] {
  const query = filter.query.trim().toLowerCase();
  return sites.filter(
    (site) =>
      (filter.category === 'all' || site.category === filter.category) &&
      (!filter.phOnly || site.ph !== 'varies') &&
      (query === '' || `${site.name} ${site.note} ${site.url}`.toLowerCase().includes(query)),
  );
}

function hostname(url: string): string {
  return new URL(url).hostname.replace(/^www\./, '');
}

export function PhAccessBadge({ access }: { access: PhAccess }) {
  return <span className={`badge badge-${access}`}>{PH_ACCESS_LABEL[access]}</span>;
}

export function SiteCard({ site }: { site: RemoteSite }) {
  return (
    <li className="site-card">
      <div className="site-card-head">
        <a className="title" href={site.url} target="_blank" rel="noopener noreferrer">
          {site.name}
        </a>
        <PhAccessBadge access={site.ph} />
      </div>
      <p className="site-note">{site.note}</p>
      <span className="site-host">{hostname(site.url)}</span>
    </li>
  );
}

/** The top 100 work-from-home job sites (`#/sites`), with search and filters. */
export function SitesDirectory() {
  const [filter, setFilter] = useState<SiteFilter>({ query: '', category: 'all', phOnly: false });
  const sites = useMemo(() => filterSites(REMOTE_SITES, filter), [filter]);

  return (
    <main className="page page-wide">
      <h1 tabIndex={-1}>Top {REMOTE_SITES.length} work-from-home job sites</h1>
      <p className="lede">
        Picked for applying from the Philippines. <strong>Hires in PH</strong> sites recruit Filipinos directly.{' '}
        <strong>Open worldwide</strong> sites let anyone sign up. On <strong>Check each listing</strong> boards, read
        the location before you apply, because many jobs there are limited to one country.
      </p>

      <div className="toolbar" role="search">
        <input
          type="search"
          className="search"
          placeholder="Search sites, e.g. virtual assistant, React, writing"
          aria-label="Search sites"
          value={filter.query}
          onChange={(e) => setFilter({ ...filter, query: e.target.value })}
        />
        <label className="toggle">
          <input
            type="checkbox"
            checked={filter.phOnly}
            onChange={(e) => setFilter({ ...filter, phOnly: e.target.checked })}
          />
          Only sites open to me
        </label>
      </div>

      <div className="chips" role="group" aria-label="Category">
        {(['all', ...CATEGORIES] as const).map((category) => (
          <button
            key={category}
            type="button"
            className="chip"
            aria-pressed={filter.category === category}
            onClick={() => setFilter({ ...filter, category })}
          >
            {category === 'all' ? 'All' : CATEGORY_LABEL[category]}
          </button>
        ))}
      </div>

      <p className="status" role="status">
        {sites.length} {sites.length === 1 ? 'site' : 'sites'}
      </p>
      {sites.length > 0 && (
        <ul className="site-grid">
          {sites.map((site) => (
            <SiteCard key={site.url} site={site} />
          ))}
        </ul>
      )}
    </main>
  );
}
