import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { clsx } from 'clsx';

interface RevealProps {
  children: ReactNode;
  className?: string;
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  stagger?: number; // ms delay per child
}

/**
 * Scroll-triggered reveal animation using IntersectionObserver
 * Respects prefers-reduced-motion
 */
export function Reveal({
  children,
  className = '',
  threshold = 0.1,
  rootMargin = '0px 0px -50px 0px',
  triggerOnce = true,
  delay = 0,
  direction = 'up',
  stagger = 0,
}: RevealProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
            if (triggerOnce) {
              setHasTriggered(true);
            }
          }, delay);
        } else if (!triggerOnce && !hasTriggered) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce, delay, hasTriggered]);

  const directionClasses = {
    up: 'translate-y-8',
    down: '-translate-y-8',
    left: 'translate-x-8',
    right: '-translate-x-8',
  };

  const childArray = Array.isArray(children) ? children : [children];

  const styledChildren = childArray.map((child, index) => {
    if (!child || typeof child !== 'object') return child;

    const childDelay = delay + index * stagger;
    const style = {
      opacity: isVisible ? 1 : 0,
      transform: isVisible ? 'none' : directionClasses[direction],
      transition: `opacity 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)`,
      transitionDelay: `${childDelay}ms`,
    } as React.CSSProperties;

    return (
      <span key={index} style={style} className="inline-block">
        {child}
      </span>
    );
  });

  return (
    <div
      ref={elementRef}
      className={clsx('reveal-container', className)}
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      {styledChildren}
    </div>
  );
}

/**
 * Simpler reveal for single elements (sections, cards)
 */
export function RevealElement({
  children,
  className = '',
  threshold = 0.1,
  rootMargin = '0px 0px -50px 0px',
  triggerOnce = true,
  delay = 0,
  direction = 'up',
}: Omit<RevealProps, 'stagger'>) {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce, delay]);

  const directionClasses = {
    up: 'translate-y-8',
    down: '-translate-y-8',
    left: 'translate-x-8',
    right: '-translate-x-8',
  };

  return (
    <div
      ref={elementRef}
      className={clsx(
        'transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]',
        isVisible ? 'opacity-100 translate-y-0' : `opacity-0 ${directionClasses[direction]}`,
        className,
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}