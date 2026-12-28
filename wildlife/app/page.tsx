import type { Metadata } from 'next';
import Link from 'next/link';
import { HomeHero } from '@/components/home-hero';
import { HomeFoliageMotion } from '@/components/home-foliage-motion';

export const metadata: Metadata = {
  title: 'Wildlife, met at its own pace',
  description: 'Field photographs and journals from India’s forests, floodplains, and high country.',
};

const imageObject = {
  '@context': 'https://schema.org',
  '@type': 'ImageObject',
  name: 'Bengal tiger at the waterline',
  description: 'A tiger drinking at a shaded forest waterline.',
  contentUrl: '/images/tiger-instagram-portrait.webp',
  creator: { '@type': 'Person', name: 'Wildframe field archive' },
  locationCreated: { '@type': 'Place', name: 'Kabini, Karnataka, India' },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(imageObject).replace(/</g, '\\u003c') }} />
      <main className="home-main">
      <HomeFoliageMotion />
      <HomeHero />
      <section className="field-highlights section-wrap" aria-labelledby="highlights-title">
        <div className="section-side">
          <span className="section-kicker">From the field</span>
          <h2 id="highlights-title">Three ways<br />into the archive.</h2>
        </div>
        <div className="highlight-story">
          <Link href="/stories/monsoon-watch" className="highlight-image">
            <img src="/images/forest-bird.jpg" alt="A colorful bird among rainforest branches" />
          </Link>
          <div className="highlight-caption">
            <div><span className="section-kicker">Field journal · Western Ghats</span><h3><Link href="/stories/monsoon-watch">Listening for the monsoon</Link></h3></div>
            <span className="mono">06 min read</span>
          </div>
          <p className="body-copy">A week on a rain-dark ridge, waiting for the canopy to begin speaking again.</p>
        </div>
        <div className="highlight-location">
          <span className="section-kicker">Habitat index · 04</span>
          <h3><Link href="/locations">The river forests of Kabini</Link></h3>
          <p className="body-copy">Where dry deciduous woodland meets a changing waterline.</p>
          <Link className="text-link" href="/locations">Open the field atlas <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="highlight-film">
          <Link href="/videos" className="film-still"><img src="/images/elephants-river.jpg" alt="Elephants moving along a green riverbank" /><span className="film-label mono">02:18 &nbsp; / &nbsp; Field note</span></Link>
          <div><span className="section-kicker">Short documentary</span><h3><Link href="/videos">A crossing before noon</Link></h3></div>
        </div>
      </section>
      <section className="ethics-band" aria-labelledby="ethics-title">
        <div className="ethics-inner">
          <span className="section-kicker">Field practice</span>
          <h2 id="ethics-title">The photograph is never worth the disturbance.</h2>
          <div className="ethics-copy">
            <p>Every frame begins with the animal’s right to carry on undisturbed. No baiting. No calls or playback. No pressure to move an animal for a clearer view.</p>
            <p>We keep a safe distance, work within local rules, and leave the habitat as we found it. If a photograph would require crossing that line, the camera stays down.</p>
            <Link className="text-link" href="/about">Read the field philosophy <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <section className="home-contact section-wrap">
        <span className="section-kicker">Prints · licensing · assignments</span>
        <p>For a considered use of an image, or a project that asks for time in the field.</p>
        <Link className="text-link" href="/contact">Make an enquiry <span aria-hidden="true">↗</span></Link>
      </section>
      </main>
    </>
  );
}
