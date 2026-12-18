import type { ReactNode } from 'react';
import { clsx } from 'clsx';

export type BadgeVariant = 'default' | 'accent' | 'filled';
export type BadgeSize = 'default' | 'sm' | 'lg';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
  onClick?: () => void;
  role?: string;
}

/**
 * Versatile badge/tag component for skills, categories, status indicators
 */
export function Badge({
  children,
  variant = 'default',
  size = 'default',
  className = '',
  onClick,
  role,
}: BadgeProps) {
  const baseStyles =
    'inline-flex items-center font-mono font-medium tracking-wider transition-all duration-[var(--transition-standard)] rounded-full border';

  const variantStyles = {
    default: 'border-[var(--color-border)] text-[var(--color-text-secondary)] bg-transparent hover:border-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
    accent: 'border-[var(--color-accent-lime)] text-[var(--color-accent-lime)] bg-transparent hover:bg-[var(--color-accent-lime)] hover:text-[var(--color-background)]',
    filled: 'bg-[var(--color-accent-lime)] text-[var(--color-background)] border-[var(--color-accent-lime)]',
  };

  const sizeStyles = {
    default: 'px-3 py-1 text-[0.6875rem]',
    sm: 'px-2.5 py-0.5 text-[0.625rem]',
    lg: 'px-4 py-1.5 text-[0.75rem]',
  };

  const interactiveStyles = onClick
    ? 'cursor-pointer select-none'
    : '';

  const Component = onClick ? 'button' : 'span';

  return (
    <Component
      className={clsx(baseStyles, variantStyles[variant], sizeStyles[size], interactiveStyles, className)}
      onClick={onClick}
      type={onClick ? 'button' : undefined}
      role={role}
      aria-pressed={onClick ? undefined : undefined}
    >
      {children}
    </Component>
  );
}