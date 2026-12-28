'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const foliageY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const notesOpacity = useTransform(scrollYProgress, [0.05, 0.38], [0.32, 1]);
  const notesY = useTransform(scrollYProgress, [0.05, 0.4], ['26px', '0px']);

  return (
    <>
    <link rel="preload" as="image" href="/images/tiger-instagram-portrait.webp" fetchPriority="high" />
    <section ref={ref} className="hero" aria-labelledby="hero-title">
      <motion.div className="hero-photo" style={{ y: backgroundY }} aria-hidden="true">
        <img src="/images/tiger-instagram-portrait.webp" alt="" fetchPriority="high" loading="eager" decoding="async" />
      </motion.div>
      <div className="hero-shade" aria-hidden="true" />
      <motion.div className="hero-title-layer" style={{ y: titleY }}>
        <div className="hero-kicker">Field monograph 01 <span>·</span> Kabini & Bandipur</div>
        <h1 id="hero-title">The forest<br />sets the pace.</h1>
        <p className="hero-species">Panthera tigris · Bengal tiger</p>
      </motion.div>
      <motion.div className="hero-foliage" style={{ y: foliageY }} aria-hidden="true">
        <img src="/images/rainforest-leaves-dark.jpg" alt="" />
      </motion.div>
      <motion.div className="hero-fieldnote" style={{ opacity: notesOpacity, y: notesY }}>
        <p>At first light, the track belongs to whoever reaches it first.</p>
        <span className="mono">12°08′N 76°21′E&nbsp; · &nbsp;1/800s&nbsp; · &nbsp;f/4&nbsp; · &nbsp;ISO 1600</span>
      </motion.div>
      <div className="hero-bottomline">
        <span className="mono">Nagarahole · Karnataka, India</span>
        <div><Link href="/gallery">View photographs <span aria-hidden="true">↗</span></Link><Link href="/stories">Read field stories <span aria-hidden="true">↗</span></Link></div>
      </div>
      <span className="hero-index mono" aria-hidden="true">01 / 08</span>
    </section>
    </>
  );
}
