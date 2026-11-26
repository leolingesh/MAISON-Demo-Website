import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function BlurText({
  text = '',
  delay = 120,
  className = '',
  animateBy = 'words', // 'words' or 'letters'
  direction = 'top',
  threshold = 0.1,
  rootMargin = '0px',
  animationFrom,
  animationTo
}) {
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: threshold, margin: rootMargin });

  const defaultFrom =
    direction === 'top'
      ? { filter: 'blur(12px)', opacity: 0, transform: 'translate3d(0, -35px, 0)' }
      : { filter: 'blur(12px)', opacity: 0, transform: 'translate3d(0, 35px, 0)' };

  const defaultTo = [
    {
      filter: 'blur(4px)',
      opacity: 0.6,
      transform: direction === 'top' ? 'translate3d(0, 5px, 0)' : 'translate3d(0, -5px, 0)',
    },
    {
      filter: 'blur(0px)',
      opacity: 1,
      transform: 'translate3d(0, 0, 0)',
    },
  ];

  const fromState = animationFrom || defaultFrom;
  const toStates = animationTo || defaultTo;

  return (
    <p ref={ref} className={`inline-block ${className}`} style={{ display: 'inline-flex', flexWrap: 'wrap', gap: animateBy === 'words' ? '0.35em' : '0' }}>
      {elements.map((el, index) => (
        <motion.span
          key={index}
          initial={fromState}
          animate={inView ? toStates[toStates.length - 1] : fromState}
          transition={{
            duration: 0.7,
            delay: (index * delay) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: 'inline-block', willChange: 'transform, filter, opacity' }}
        >
          {el === ' ' ? '\u00A0' : el}
        </motion.span>
      ))}
    </p>
  );
}
