import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { MDXRemote } from 'next-mdx-remote/rsc';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ReadingListButton, ReadingProgress } from '@/components/story-tools';

async function getStory(slug: string) {
  try {
    const raw = await fs.readFile(path.join(process.cwd(), 'data/stories', `${slug}.mdx`), 'utf8');
    return matter(raw);
  } catch { return null; }
}

export async function generateStaticParams() {
  const directory = path.join(process.cwd(), 'data/stories');
  const files = (await fs.readdir(directory)).filter((file) => file.endsWith('.mdx'));
  return files.map((file) => ({ slug: file.replace(/\.mdx$/, '') }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStory(slug);
  if (!story) return { title: 'Story not found' };
  return { title: String(story.data.title), description: String(story.data.subtitle), openGraph: { images: [String(story.data.cover)] } };
}

export default async function StoryArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = await getStory(slug);
  if (!story) notFound();
  const d = story.data;
  const date = d.date instanceof Date ? d.date.toISOString().slice(0, 10) : String(d.date || '');
  const articleJsonLd = { '@context': 'https://schema.org', '@type': 'Article', headline: d.title, description: d.subtitle, image: d.cover, datePublished: date, author: { '@type': 'Person', name: 'Wildframe field archive' }, articleSection: d.region };
  return <article className="journal-article"><ReadingProgress /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c') }} /><header className="journal-header"><a href="/stories" className="back-link">← All field journals</a><span className="section-kicker">{d.region} · {date} · {d.readingTime} min read</span><h1>{d.title}</h1><p className="journal-subtitle">{d.subtitle}</p><ReadingListButton slug={slug} title={String(d.title)} /></header><figure className="journal-cover"><img src={String(d.cover)} alt={String(d.coverAlt)} /><figcaption>{d.coverAlt}</figcaption></figure><div className="journal-layout"><aside className="journal-toc"><span className="section-kicker">In this entry</span><a href="#a-patient-opening">A patient opening</a><a href="#the-walk-out">The walk out</a><a href="#staying-in-place">Staying in place</a><a href="#what-the-road-carries">What the road carries</a></aside><div className="journal-body"><MDXRemote source={story.content} /></div></div></article>;
}
