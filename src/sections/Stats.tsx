import { motion } from 'framer-motion';
import { SectionHeading } from '../components/common/SectionHeading';
import { CountUp } from '../components/effects/CountUp';
import { stats } from '../data/stats';
import { clsx } from 'clsx';

export function Stats() {
  return (
    <section
      id="stats"
      className="section py-20 lg:py-28 border-y border-[var(--color-border)]"
      aria-labelledby="stats-heading"
    >
      <div className="container mx-auto px-[var(--space-container-x)]">
        <SectionHeading
          number="02"
          title="Professional Snapshot"
          subtitle="Key metrics that define my engineering journey so far"
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              className={clsx(
                'text-center p-6 lg:p-8',
                'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card-lg)]',
                'transition-all duration-[var(--transition-standard)]',
                'hover:border-[var(--color-accent-muted)] hover:shadow-[var(--shadow-card)]',
              )}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -4 }}
            >
              <CountUp
                end={stat.value}
                suffix={stat.suffix}
                prefix={stat.prefix}
                duration={1800}
                className="mb-3"
              />
              <p className="text-card-heading font-heading text-[var(--color-text-primary)]">
                {stat.label}
              </p>
              {stat.description && (
                <p className="mt-2 text-metadata text-[var(--color-text-secondary)]">
                  {stat.description}
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}