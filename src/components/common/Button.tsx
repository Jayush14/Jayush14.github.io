import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import { clsx } from 'clsx';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'default' | 'lg' | 'sm';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: 'arrow' | 'download' | 'external' | ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  fullWidth?: boolean;
}

/**
 * Design system button component with consistent styling
 * Supports primary (lime), secondary (outline), and ghost variants
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'default',
      icon,
      iconPosition = 'right',
      loading = false,
      fullWidth = false,
      className = '',
      disabled,
      ...props
    },
    ref,
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center gap-2 font-body font-medium transition-all duration-[var(--transition-standard)] rounded-[var(--radius-button)] focus-visible:outline-[2px] focus-visible:outline-[var(--color-accent-lime)] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variantStyles = {
      primary: 'bg-[var(--color-accent-lime)] text-[var(--color-background)] border border-[var(--color-accent-lime)] hover:bg-[#a0d958] hover:border-[#a0d958] hover:shadow-[var(--shadow-glow)]',
      secondary: 'bg-transparent text-[var(--color-text-primary)] border border-[var(--color-border)] hover:bg-[var(--color-surface-elevated)] hover:border-[var(--color-text-secondary)]',
      ghost: 'bg-transparent text-[var(--color-text-secondary)] border-transparent hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-elevated)]',
    };

    const sizeStyles = {
      default: 'px-6 py-3.5 text-sm',
      lg: 'px-8 py-4 text-base rounded-[var(--radius-button-lg)]',
      sm: 'px-4 py-2.5 text-xs',
    };

    const widthStyles = fullWidth ? 'w-full' : '';

    const IconComponent = () => {
      if (!icon || loading) return null;
      if (typeof icon === 'string') {
        switch (icon) {
          case 'arrow':
            return <ArrowRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />;
          case 'download':
            return <Download className="w-4 h-4 flex-shrink-0" aria-hidden="true" />;
          case 'external':
            return <ExternalLink className="w-4 h-4 flex-shrink-0" aria-hidden="true" />;
          default:
            return null;
        }
      }
      return <span className="flex-shrink-0" aria-hidden="true">{icon}</span>;
    };

    return (
      <button
        ref={ref}
        className={clsx(baseStyles, variantStyles[variant], sizeStyles[size], widthStyles, className)}
        disabled={disabled || loading}
        {...props}
      >
        {iconPosition === 'left' && <IconComponent />}
        {loading ? (
          <span className="flex items-center gap-2">
            <svg
              className="animate-spin w-4 h-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Loading...</span>
          </span>
        ) : (
          children
        )}
        {iconPosition === 'right' && !loading && <IconComponent />}
      </button>
    );
  },
);

Button.displayName = 'Button';