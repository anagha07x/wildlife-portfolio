'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { galleryPhotos, type GalleryPhoto, type SpeciesGroup } from '@/data/gallery';

const groups: Array<'All' | SpeciesGroup> = ['All', 'Big Cats', 'Avian', 'Megafauna', 'Reptiles & Amphibians', 'Habitats'];

export default function GalleryPage() {
  const [group, setGroup] = useState<(typeof groups)[number]>('All');
  const [region, setRegion] = useState('All regions');
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const regions = ['All regions', ...Array.from(new Set(galleryPhotos.map((photo) => photo.region)))];
  const filtered = useMemo(() => galleryPhotos.filter((photo) => (group === 'All' || photo.group === group) && (region === 'All regions' || photo.region === region)), [group, region]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
      if (event.key === 'ArrowRight') {
        const index = galleryPhotos.findIndex((photo) => photo.id === selected.id);
        setSelected(galleryPhotos[(index + 1) % galleryPhotos.length]);
        setZoomed(false);
      }
      if (event.key === 'ArrowLeft') {
        const index = galleryPhotos.findIndex((photo) => photo.id === selected.id);
        setSelected(galleryPhotos[(index - 1 + galleryPhotos.length) % galleryPhotos.length]);
        setZoomed(false);
      }
    };
    window.addEventListener('keydown', onKey);
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = original; };
  }, [selected]);

  const move = (direction: -1 | 1) => {
    if (!selected) return;
    const index = galleryPhotos.findIndex((photo) => photo.id === selected.id);
    setSelected(galleryPhotos[(index + direction + galleryPhotos.length) % galleryPhotos.length]);
    setZoomed(false);
  };

  return (
    <div className="archive-page">
      <section className="archive-heading">
        <span className="section-kicker">The field archive · 01—06</span>
        <h1>Frames from<br />the living world.</h1>
        <p>Photographs made slowly, at a distance that leaves the subject in charge.</p>
      </section>
      <section className="gallery-controls" aria-label="Filter photographs">
        <div className="filter-list" role="group" aria-label="Species group">
          {groups.map((item) => <button key={item} className={group === item ? 'filter-button active' : 'filter-button'} onClick={() => setGroup(item)} aria-pressed={group === item}>{item}</button>)}
        </div>
        <label className="region-select-label">Region
          <select value={region} onChange={(event) => setRegion(event.target.value)}>
            {regions.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </section>
      <p className="gallery-count mono">{filtered.length.toString().padStart(2, '0')} photographs in this selection</p>
      <div className="gallery-grid">
        {filtered.map((photo, index) => (
          <button key={photo.id} className={`gallery-tile aspect-${photo.orientation} tile-${index % 4}`} onClick={() => { setSelected(photo); setZoomed(false); }} aria-label={`Open photograph: ${photo.title}`}>
            <img src={photo.image} alt={photo.alt} loading="lazy" />
            <span className="tile-caption"><span>{photo.title}</span><small>{photo.species}</small></span>
          </button>
        ))}
        {filtered.length === 0 && <p className="body-copy">No photographs in this selection.</p>}
      </div>
      {selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
        <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close photograph">Close <span>×</span></button>
        <button className="lightbox-arrow previous" onClick={() => move(-1)} aria-label="Previous photograph">←</button>
        <div className="lightbox-image"><img className={zoomed ? 'zoomed' : ''} src={selected.image} alt={selected.alt} onClick={() => setZoomed((value) => !value)} title="Click to toggle zoom" /></div>
        <button className="lightbox-arrow next" onClick={() => move(1)} aria-label="Next photograph">→</button>
        <aside className="lightbox-info"><span className="section-kicker">{selected.region} · {selected.group}</span><h2>{selected.title}</h2><p className="species-line">{selected.species}</p><p>{selected.note}</p><dl className="exif-list"><div><dt>Camera</dt><dd>{selected.camera}</dd></div><div><dt>Lens</dt><dd>{selected.lens}</dd></div><div><dt>Exposure</dt><dd>{selected.exposure}</dd></div><div><dt>ISO</dt><dd>{selected.iso}</dd></div><div><dt>GPS</dt><dd>{selected.gps}</dd></div></dl><Link className="text-link" href={`/contact?subject=${encodeURIComponent(`Print / license: ${selected.title}`)}`}>Request print / license <span>↗</span></Link></aside>
      </div>}
    </div>
  );
}
