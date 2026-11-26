const iconPaths = {
  days: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3-2v4m8-4v4M3 10h18m-13 5h2m4 0h2',
  duration: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
  distance: 'M7 18h11a3 3 0 0 0 0-6H6a3 3 0 0 1 0-6h11m-10 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM21 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  naturespot: 'M3 19 9 8l4 7 3-5 5 9H3Zm15-13h.01',
  culturespot: 'M3 9h18L12 4 3 9Zm2 11h14m-12-1v-7m5 7v-7m5 7v-7',
  budget: 'M20 16v3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v3m-4 0h5v6h-5a3 3 0 0 1 0-6Zm0 3h.01',
  motion: 'm5 11 1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11M5 11h14a2 2 0 0 1 2 2v4H3v-4a2 2 0 0 1 2-2Zm0 6v2m14-2v2M7 14h1m8 0h1',
  difficulty: 'M4 20v-4h4v4m2 0v-8h4v8m2 0V8h4v12M4 11l5-4 3 1 6-5m-4 0h4v4',
  accessibility: 'M13 5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm-1.5 4v5H17l3 5m-6-2a4.5 4.5 0 1 1-6-6',
};

export function TravelFacts({ items, country = false }) {
  return <dl className={country ? 'facts country-facts' : 'facts'}>
    {items.map(([label, value, icon]) => <div key={label}>
      <dt>
        <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d={iconPaths[icon]} />
        </svg>
        <span>{label}</span>
      </dt>
      <dd>{value}</dd>
    </div>)}
  </dl>;
}
