interface SectionHeadingProps {
  number?: string; // e.g., "01"
  title: string;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center';
}

/**
 * Consistent section heading with optional number prefix and subtitle
 * Uses design system typography tokens
 */
export function SectionHeading({
  number,
  title,
  subtitle,
  className = '',
  align = 'left',
}: SectionHeadingProps) {
  const alignClasses = align === 'center' ? 'text-center' : '';

  return (
    <header className={`mb-12 ${alignClasses} ${className}`}>
      {number && (
        <span className="text-metadata mb-3 block">
          {number}
        </span>
      )}
      <h2 className="text-section-heading text-[var(--color-text-primary)] mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-body text-[var(--color-text-secondary)] max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </header>
  );
}