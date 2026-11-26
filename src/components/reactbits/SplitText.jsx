import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function SplitText({
  text = '',
  className = '',
  delay = 50,
  animationFrom = { opacity: 0, y: 30 },
  animationTo = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = '-50px',
  textAlign = 'left',
  onLetterAnimationComplete
}) {
  const words = text.split(' ').map(word => word.split(''));
  const letters = text.split('');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: threshold, margin: rootMargin });

  return (
    <span
      ref={ref}
      className={`inline-block ${className}`}
      style={{ textAlign, display: 'inline-flex', flexWrap: 'wrap' }}
    >
      {words.map((word, wordIndex) => (
        <span key={wordIndex} style={{ display: 'inline-block', whiteSpace: 'nowrap', marginRight: '0.3em' }}>
          {word.map((letter, letterIndex) => {
            const index = words.slice(0, wordIndex).reduce((acc, w) => acc + w.length, 0) + letterIndex;
            return (
              <motion.span
                key={index}
                initial={animationFrom}
                animate={isInView ? animationTo : animationFrom}
                transition={{
                  duration: 0.6,
                  delay: (index * delay) / 1000,
                  ease: [0.16, 1, 0.3, 1]
                }}
                onAnimationComplete={
                  index === letters.length - 1 ? onLetterAnimationComplete : undefined
                }
                style={{ display: 'inline-block', willChange: 'transform, opacity' }}
              >
                {letter}
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
