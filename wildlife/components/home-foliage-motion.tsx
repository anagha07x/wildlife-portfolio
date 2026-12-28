'use client';

import { motion, useScroll, useTransform } from 'motion/react';

export function HomeFoliageMotion() {
  const { scrollYProgress } = useScroll();
  const near = useTransform(scrollYProgress, [0, 1], ['0%', '-7%']);
  const far = useTransform(scrollYProgress, [0, 1], ['0%', '4%']);
  const drift = useTransform(scrollYProgress, [0, 1], ['0%', '3%']);

  return (
    <div className="home-foliage-motion" aria-hidden="true">
      <motion.div className="photo-foliage photo-foliage-left" style={{ y: near }}>
        <img src="/images/rainforest-leaves-dark.jpg" alt="" />
      </motion.div>
      <motion.div className="photo-foliage photo-foliage-right" style={{ y: far, x: drift }}>
        <img src="/images/forest-canopy-backlit.jpg" alt="" />
      </motion.div>
      <motion.div className="photo-foliage photo-foliage-low" style={{ y: near }}>
        <img src="/images/rainforest-leaves-dark.jpg" alt="" />
      </motion.div>
    </div>
  );
}
