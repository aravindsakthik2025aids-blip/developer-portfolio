import { forwardRef, useRef } from 'react';
import { isFinePointer, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Interactive button/link wrapper with subtle pointer magnetism on desktop.
 * Preserves a stable outer hit target so click accuracy never shifts away from pointer.
 */
const MagneticButton = forwardRef(function MagneticButton(
  { as = 'button', children, className = '', innerClassName = '', strength = 0.22, ...props },
  ref,
) {
  const innerRef = useRef(null);
  const Tag = as;

  const handleMouseMove = (e) => {
    if (!isFinePointer() || prefersReducedMotion() || !innerRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    const clampedX = Math.max(-7, Math.min(7, dx));
    const clampedY = Math.max(-7, Math.min(7, dy));
    innerRef.current.style.transform = `translate3d(${clampedX}px, ${clampedY}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!innerRef.current) return;
    innerRef.current.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex items-center justify-center ${className}`}
      {...props}
    >
      <span
        ref={innerRef}
        className={`inline-flex items-center justify-center gap-2 transition-transform duration-200 ease-out ${innerClassName}`}
      >
        {children}
      </span>
    </Tag>
  );
});

export default MagneticButton;
