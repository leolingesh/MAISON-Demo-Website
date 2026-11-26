import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function FadeContent({
  children,
  blur = true,
  duration = 0.9,
  easing = [0.16, 1, 0.3, 1],
  threshold = 0.15,
  initialOpacity = 0,
  className = '',
  delay = 0
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: threshold });

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: initialOpacity,
        filter: blur ? 'blur(10px)' : 'none',
        scale: 0.98,
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              filter: blur ? 'blur(0px)' : 'none',
              scale: 1,
            }
          : {
              opacity: initialOpacity,
              filter: blur ? 'blur(10px)' : 'none',
              scale: 0.98,
            }
      }
      transition={{
        duration,
        delay,
        ease: easing,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
