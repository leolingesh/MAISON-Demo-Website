import React, { useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function TiltedCard({
  imageSrc,
  altText = 'Tilted Card',
  captionText = '',
  containerHeight = '380px',
  containerWidth = '100%',
  imageHeight = '100%',
  imageWidth = '100%',
  scaleOnHover = 1.04,
  rotateAmplitude = 12,
  showMobileWarning = false,
  showTooltip = true,
  overlayContent = null,
  displayOverlayContent = false,
  badge = null
}) {
  const ref = useRef(null);

  const rotateX = useSpring(0, { damping: 20, stiffness: 200 });
  const rotateY = useSpring(0, { damping: 20, stiffness: 200 });
  const scale = useSpring(1, { damping: 20, stiffness: 200 });

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  function handleMouse(e) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;

    const rotationX = (offsetY / (rect.height / 2)) * -rotateAmplitude;
    const rotationY = (offsetX / (rect.width / 2)) * rotateAmplitude;

    rotateX.set(rotationX);
    rotateY.set(rotationY);
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  function handleMouseEnter() {
    setIsHovered(true);
    scale.set(scaleOnHover);
  }

  function handleMouseLeave() {
    setIsHovered(false);
    scale.set(1);
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <figure
      ref={ref}
      className="relative flex items-center justify-center cursor-pointer select-none"
      style={{
        height: containerHeight,
        width: containerWidth,
        perspective: '900px',
      }}
      onMouseMove={handleMouse}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="relative overflow-hidden rounded-md border border-[rgba(198,164,106,0.3)] bg-[#1B1A17] shadow-2xl"
        style={{
          width: imageWidth,
          height: imageHeight,
          rotateX,
          rotateY,
          scale,
          transformStyle: 'preserve-3d',
        }}
      >
        <img
          src={imageSrc}
          alt={altText}
          className="w-full h-full object-cover transition-transform duration-700 ease-out"
          loading="lazy"
        />

        {/* Subtle luxury glare highlight */}
        {isHovered && (
          <div
            className="pointer-events-none absolute inset-0 mix-blend-overlay transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.25) 0%, transparent 60%)`,
            }}
          />
        )}

        {/* Badge if present */}
        {badge && (
          <div className="absolute top-4 left-4 z-20">
            {badge}
          </div>
        )}

        {/* Overlay Content */}
        {displayOverlayContent && overlayContent && (
          <div className="absolute inset-0 z-10 flex flex-col justify-end p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
            {overlayContent}
          </div>
        )}
      </motion.div>

      {/* Tooltip / Caption */}
      {showTooltip && captionText && isHovered && (
        <motion.figcaption
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-none absolute bottom-4 px-3 py-1.5 rounded bg-black/80 backdrop-blur-md border border-[#C6A46A]/40 text-xs font-serif text-[#F5F0E6] tracking-wider uppercase z-30"
        >
          {captionText}
        </motion.figcaption>
      )}
    </figure>
  );
}
