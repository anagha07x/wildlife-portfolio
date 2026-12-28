'use client';

import Link from 'next/link';
import { useState } from 'react';
import { locations, type FieldLocation } from '@/data/locations';

export default function LocationsPage() {
  const [active, setActive] = useState<FieldLocation>(locations[1]);
  return <div className="locations-page"><section className="archive-heading"><span className="section-kicker">Expedition atlas · India</span><h1>Five habitats.<br />Many ways to wait.</h1><p>Field notes on the places behind the photographs.</p></section><div className="atlas-layout"><nav className="atlas-list" aria-label="Select a location">{locations.map((location, index) => <button key={location.slug} className={active.slug === location.slug ? 'atlas-choice active' : 'atlas-choice'} onClick={() => setActive(location)} aria-current={active.slug === location.slug ? 'true' : undefined}><span className="mono">0{index + 1}</span><span>{location.name}</span><span aria-hidden="true">↗</span></button>)}</nav><article className="atlas-log"><div className="atlas-photo"><img src={active.image} alt={`${active.name} habitat`} /></div><div className="atlas-log-content"><span className="section-kicker">{active.region}</span><h2>{active.name}</h2><p className="atlas-overview">{active.overview}</p><dl className="atlas-facts"><div><dt>Elevation</dt><dd>{active.elevation}</dd></div><div><dt>Climate</dt><dd>{active.climate}</dd></div><div><dt>Seasonal window</dt><dd>{active.season}</dd></div></dl><div className="atlas-species"><span className="section-kicker">Species in the field notes</span><p>{active.species.join(' · ')}</p></div><blockquote>{active.fieldNote}</blockquote><div className="atlas-links"><Link className="text-link" href={`/gallery?region=${encodeURIComponent(active.name)}`}>Photographs <span>↗</span></Link><Link className="text-link" href="/videos">Field cinema <span>↗</span></Link><Link className="text-link" href="/stories">Journals <span>↗</span></Link></div></div></article></div></div>;
}
