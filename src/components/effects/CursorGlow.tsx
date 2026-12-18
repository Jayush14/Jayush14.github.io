import { useEffect, useRef, useState } from 'react';

interface CursorGlowProps {
  className?: string;
  size?: number;
  color?: string;
  disabled?: boolean;
}

/**
 * Subtle radial gradient spotlight that follows the cursor
 * Only active on desktop (pointer: fine), respects reduced motion
 */
export function CursorGlow({
  className = '',
  size = 600,
  color = 'rgba(183, 243, 107, 0.08)',
  disabled = false,
}: CursorGlowProps) {
  const [position, setPosition] = useState({ x: -9999, y: -9999 });
  const [isActive, setIsActive] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    // Check if desktop with fine pointer
    const mediaQuery = window.matchMedia('(pointer: fine)');
    setIsDesktop(mediaQuery.matches);

    const handler = () => setIsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener?.('change', handler);

    // Check reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || disabled) {
      return;
    }

    return () => {
      mediaQuery.removeEventListener?.('change', handler);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [disabled]);

  useEffect(() => {
    if (!isDesktop || disabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Use requestAnimationFrame for smooth tracking
      animationRef.current = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
        setIsActive(true);
      });
    };

    const handleMouseLeave = () => {
      setIsActive(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isDesktop, disabled]);

  if (!isDesktop || disabled) return null;

  return (
    <div
      className={`fixed pointer-events-none z-[1] transition-opacity duration-300 ${className} ${
        isActive ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        top: position.y,
        left: position.x,
        width: size,
        height: size,
        transform: 'translate(-50%, -50%)',
        borderRadius: '50%',
        background: `radial-gradient(circle at center, ${color} 0%, transparent 70%)`,
      }}
      aria-hidden="true"
    />
  );
}