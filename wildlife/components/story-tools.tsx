'use client';

import { useEffect, useState } from 'react';

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(100, Math.max(0, window.scrollY / total * 100)) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  return <div className="reading-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>;
}

export function ReadingListButton({ slug, title }: { slug: string; title: string }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const list = JSON.parse(localStorage.getItem('wildframe-reading-list') || '[]') as Array<{ slug: string; title: string }>;
    setSaved(list.some((item) => item.slug === slug));
  }, [slug]);
  const toggle = () => {
    const list = JSON.parse(localStorage.getItem('wildframe-reading-list') || '[]') as Array<{ slug: string; title: string }>;
    const next = saved ? list.filter((item) => item.slug !== slug) : [...list.filter((item) => item.slug !== slug), { slug, title }];
    localStorage.setItem('wildframe-reading-list', JSON.stringify(next));
    setSaved(!saved);
  };
  return <button className="bookmark-button" onClick={toggle} aria-pressed={saved}>{saved ? 'Saved to reading list' : 'Save to reading list'} <span aria-hidden="true">{saved ? '✓' : '+'}</span></button>;
}
