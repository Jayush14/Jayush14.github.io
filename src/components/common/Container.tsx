import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: 'default' | 'narrow' | 'wide';
}

const sizeClasses = {
  default: 'max-w-[1240px]',
  narrow: 'max-w-[800px]',
  wide: 'max-w-[1400px]',
};

/**
 * Responsive container with consistent padding and max-width
 * Uses design system spacing tokens
 */
export function Container({ children, className = '', size = 'default' }: ContainerProps) {
  return (
    <div className={`${sizeClasses[size]} mx-auto px-[var(--space-container-x)] ${className}`}>
      {children}
    </div>
  );
}