import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function AnimatedContent({
  children,
  distance = 60,
  direction = 'vertical',
  reverse = false,
  duration = 0.8,
  delay = 0,
  className = '',
  threshold = 0.15,
  ease = [0.16, 1, 0.3, 1]
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: threshold });

  const isVertical = direction === 'vertical';
  const val = reverse ? -distance : distance;

  const initial = isVertical ? { opacity: 0, y: val } : { opacity: 0, x: val };
  const animate = isVertical ? { opacity: 1, y: 0 } : { opacity: 1, x: 0 };

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={isInView ? animate : initial}
      transition={{
        duration,
        delay,
        ease
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
