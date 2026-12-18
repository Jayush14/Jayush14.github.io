import { useEffect, useState } from 'react';

/**
 * Hook to track the currently active section based on scroll position
 * Uses IntersectionObserver for performant scroll detection
 */
export function useActiveSection(
  sectionIds: string[],
  options: {
    rootMargin?: string;
    threshold?: number;
  } = {},
) {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || '');
  const { rootMargin = '-20% 0px -60% 0px', threshold = 0 } = options;

  useEffect(() => {
    if (sectionIds.length === 0) return;

    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const observers: IntersectionObserver[] = [];
    let currentActive = sectionIds[0];

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          currentActive = entry.target.id;
          setActiveSection(currentActive);
        }
      });
    };

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(handleIntersect, {
        rootMargin,
        threshold,
      });

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sectionIds, rootMargin, threshold]);

  return activeSection;
}

/**
 * Hook to smoothly scroll to a section
 */
export function useScrollToSection() {
  const scrollToSection = (sectionId: string, offset = 0) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const targetPosition = element.getBoundingClientRect().top + window.scrollY - offset;

    if (prefersReducedMotion) {
      window.scrollTo({ top: targetPosition, behavior: 'auto' });
    } else {
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }

    // Update URL hash without scrolling
    history.pushState(null, '', `#${sectionId}`);
  };

  return scrollToSection;
}