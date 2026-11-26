import React, { useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function Magnet({
  children,
  padding = 60,
  disabled = false,
  magnetStrength = 0.35,
  activeTransition = 'transform 0.15s ease-out',
  inactiveTransition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
  wrapperClassName = '',
  innerClassName = '',
  ...props
}) {
  const [isActive, setIsActive] = useState(false);
  const ref = useRef(null);

  const x = useSpring(0, { damping: 15, stiffness: 150 });
  const y = useSpring(0, { damping: 15, stiffness: 150 });

  const handleMouseMove = (e) => {
    if (disabled || !ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    x.set(distanceX * magnetStrength);
    y.set(distanceY * magnetStrength);
  };

  const handleMouseEnter = () => {
    if (disabled) return;
    setIsActive(true);
  };

  const handleMouseLeave = () => {
    if (disabled) return;
    setIsActive(false);
    x.set(0);
    y.set(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${wrapperClassName}`}
      {...props}
    >
      <motion.div
        style={{ x, y }}
        className={innerClassName}
      >
        {children}
      </motion.div>
    </div>
  );
}
