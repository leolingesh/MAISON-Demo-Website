import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function ScrollReveal({
  children,
  text,
  className = '',
  wordAnimation = true,
  threshold = 0.15,
  delay = 0.05
}) {
  const content = text || children;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: threshold });

  if (typeof content === 'string' && wordAnimation) {
    const words = content.split(' ');
    return (
      <span ref={ref} className={`inline-block ${className}`}>
        {words.map((word, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0.15, filter: 'blur(4px)', y: 15 }}
            animate={isInView ? { opacity: 1, filter: 'blur(0px)', y: 0 } : { opacity: 0.15, filter: 'blur(4px)', y: 15 }}
            transition={{
              duration: 0.6,
              delay: i * delay,
              ease: [0.16, 1, 0.3, 1]
            }}
            style={{ display: 'inline-block', marginRight: '0.28em' }}
          >
            {word}
          </motion.span>
        ))}
      </span>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {content}
    </motion.div>
  );
}
