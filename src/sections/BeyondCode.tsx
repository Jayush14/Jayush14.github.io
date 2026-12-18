import { motion } from 'framer-motion';
import { SectionHeading } from '../components/common/SectionHeading';
import { beyondCode } from '../data/beyondCode';
import { clsx } from 'clsx';

interface GalleryItemProps {
  item: typeof beyondCode[0];
  index: number;
}

function GalleryItem({ item, index }: GalleryItemProps) {
  return (
    <motion.article
      className={clsx(
        'group relative aspect-square overflow-hidden rounded-[var(--radius-card-lg)]',
        'bg-[var(--color-surface)] border border-[var(--color-border)]',
        'transition-all duration-[var(--transition-standard)]',
        'hover:shadow-[var(--shadow-card)]',
      )}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ scale: 1.02 }}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={item.src}
          alt={item.alt}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            const nextEl = e.currentTarget.nextElementSibling as HTMLElement | null;
            if (nextEl) nextEl.style.display = 'flex';
          }}
        />
        {/* Placeholder */}
        <div
          className="absolute inset-0 flex items-center justify-center text-[var(--color-text-secondary)] hidden"
          aria-hidden="true"
        >
          <span className="text-metadata">Image</span>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span
            className={clsx(
              'px-3 py-1 rounded-full text-[0.625rem] font-mono font-medium tracking-wider uppercase',
              'bg-[var(--color-background)]/80 backdrop-blur-sm border border-[var(--color-border)]',
              'text-[var(--color-text-secondary)]',
            )}
          >
            {item.category}
          </span>
        </div>
      </div>

      {/* Caption Overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[var(--color-background)]/95 to-transparent transform transition-transform duration-[var(--transition-standard)] group-hover:translate-y-0">
        <p className="text-sm text-[var(--color-text-primary)] font-medium line-clamp-1">
          {item.caption}
        </p>
      </div>
    </motion.article>
  );
}

export function BeyondCode() {
  return (
    <section
      id="beyond-code"
      className="section"
      aria-labelledby="beyond-code-heading"
    >
      <div className="container mx-auto px-[var(--space-container-x)]">
        <SectionHeading
          number="10"
          title="Beyond Code"
          subtitle="Life outside the terminal — motorcycles, mountains, and the joy of building with hands"
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {beyondCode.map((item, index) => (
            <GalleryItem key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* Mobile swipe hint */}
        <motion.p
          className="mt-8 text-center text-metadata text-[var(--color-text-secondary)] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          Swipe to explore →
        </motion.p>
      </div>
    </section>
  );
}