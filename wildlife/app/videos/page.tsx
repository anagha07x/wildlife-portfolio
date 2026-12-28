'use client';

import { useState } from 'react';
import { films, filmCategories, type FieldFilm, type FilmCategory } from '@/data/videos';

export default function VideosPage() {
  const [category, setCategory] = useState<FilmCategory | 'All'>('All');
  const [active, setActive] = useState<FieldFilm | null>(null);
  const selection = films.filter((film) => category === 'All' || film.category === category);
  return <div className="cinema-page">
    <section className="cinema-heading"><span className="section-kicker">Field cinema · 01—04</span><h1>Moving pictures,<br />made quietly.</h1><p>Short films from the track, the hide, and the edge of the water.</p></section>
    <div className="cinema-tabs" role="tablist" aria-label="Film category">
      {(['All', ...filmCategories] as const).map((item) => <button key={item} role="tab" aria-selected={category === item} className={category === item ? 'cinema-tab active' : 'cinema-tab'} onClick={() => setCategory(item)}>{item}</button>)}
    </div>
    <div className="film-list">{selection.map((film, index) => <article className="film-row" key={film.id}>
      <button className="film-poster" onClick={() => setActive(film)} aria-label={`Play ${film.title}`}><img src={film.poster} alt="" loading="lazy"/><span className="play-mark" aria-hidden="true">▶</span><span className="mono film-duration">{film.duration}</span></button>
      <div className="film-details"><span className="section-kicker">{film.category} · {film.location}</span><h2>{film.title}</h2><p>{film.note}</p><button className="text-link play-link" onClick={() => setActive(film)}>Open field note <span>↗</span></button></div>
      <span className="film-number mono">{String(index + 1).padStart(2, '0')}</span>
    </article>)}</div>
    {active && <div className="film-modal" role="dialog" aria-modal="true" aria-labelledby="film-modal-title" onMouseDown={(event) => { if (event.target === event.currentTarget) setActive(null); }}><button className="film-modal-close" onClick={() => setActive(null)}>Close ×</button><div className="film-modal-frame"><img src={active.poster} alt=""/><div className="film-modal-message"><span className="section-kicker">Field film · {active.duration}</span><h2 id="film-modal-title">{active.title}</h2><p>This archive entry is presented as a lightweight preview. A hosted film can be connected here when a final cut is available.</p><p className="mono">{active.location}</p></div></div><p className="film-director-note"><span className="section-kicker">Director’s note</span><br />{active.note}</p></div>}
  </div>;
}
