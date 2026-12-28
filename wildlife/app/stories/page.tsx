import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Field stories', description: 'Long-form field journals from forest, floodplain, and high country.' };

async function getStories() {
  const directory = path.join(process.cwd(), 'data/stories');
  const files = (await fs.readdir(directory)).filter((file) => file.endsWith('.mdx'));
  return Promise.all(files.map(async (file) => {
    const source = await fs.readFile(path.join(directory, file), 'utf8');
    const { data } = matter(source);
    const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date || '');
    return { ...data, date, slug: String(data.slug || file.replace(/\.mdx$/, '')) } as { title: string; subtitle: string; slug: string; date: string; region: string; readingTime: number; cover: string; coverAlt: string };
  }));
}

export default async function StoriesPage() {
  const stories = await getStories();
  return <div className="stories-page"><section className="archive-heading"><span className="section-kicker">Field journals · Notes in sequence</span><h1>Time spent<br />in the field.</h1><p>Expeditions, small observations, and the work of keeping a respectful distance.</p></section><div className="story-index">{stories.map((story, index) => <article className="story-index-row" key={story.slug}><Link href={`/stories/${story.slug}`} className="story-cover"><img src={story.cover} alt={story.coverAlt} loading="lazy"/><span className="story-index-number mono">{String(index + 1).padStart(2, '0')}</span></Link><div className="story-index-text"><span className="section-kicker">{story.region} · {story.date}</span><h2><Link href={`/stories/${story.slug}`}>{story.title}</Link></h2><p className="story-subtitle">{story.subtitle}</p><div className="story-index-meta"><span>{story.readingTime} min read</span><Link className="text-link" href={`/stories/${story.slug}`}>Read field journal <span>↗</span></Link></div></div></article>)}</div></div>;
}
