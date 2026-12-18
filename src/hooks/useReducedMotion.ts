import { useEffect, useState } from 'react';

/**
 * Hook to detect and respond to prefers-reduced-motion preference
 * Returns true if user prefers reduced motion
 */
export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener?.('change', handleChange);

    return () => {
      mediaQuery.removeEventListener?.('change', handleChange);
    };
  }, []);

  return prefersReducedMotion;
}

/**
 * Hook to get reduced motion safe animation props
 */
export function useAnimationProps<T extends Record<string, unknown>>(
  animatedProps: T,
  staticProps: T,
): T {
  const prefersReducedMotion = useReducedMotion();
  return prefersReducedMotion ? staticProps : animatedProps;
}

/**
 * CSS transition string that respects reduced motion
 */
export function useTransition(
  property: string = 'all',
  duration: string = 'var(--transition-standard)',
  easing: string = 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
): string {
  const prefersReducedMotion = useReducedMotion();
  return prefersReducedMotion ? 'none' : `${property} ${duration} ${easing}`;
}