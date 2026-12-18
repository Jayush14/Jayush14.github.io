import { motion } from 'framer-motion';
import { SectionHeading } from '../components/common/SectionHeading';
import { clsx } from 'clsx';

const principles = [
  {
    number: '01',
    title: 'Understand the Problem',
    description: 'Before writing a single line of code, I invest time in deeply understanding the problem space. What are we really solving? For whom? What does success look like?',
  },
  {
    number: '02',
    title: 'Choose the Right Abstraction',
    description: 'Not every problem needs a microservice, not every UI needs a framework. I pick tools that match the complexity — simple solutions for simple problems, robust architecture where it matters.',
  },
  {
    number: '03',
    title: 'Measure the Result',
    description: 'Intuition is a starting point, not a conclusion. I instrument, benchmark, and observe. Latency, throughput, error rates, user satisfaction — data drives the next iteration.',
  },
  {
    number: '04',
    title: 'Improve Continuously',
    description: 'Software is never done. I design for change: clean interfaces, comprehensive tests, observable systems. Technical debt is a choice — I make it deliberately and pay it down systematically.',
  },
];

export function Philosophy() {
  return (
    <section
      id="philosophy"
      className="section border-y border-[var(--color-border)]"
      aria-labelledby="philosophy-heading"
    >
      <div className="container mx-auto px-[var(--space-container-x)]">
        <SectionHeading
          number="08"
          title="How I Think About Engineering"
          align="center"
        />

        {/* Main Statement */}
        <motion.blockquote
          className="max-w-3xl mx-auto text-center my-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <p className="text-hero font-heading text-[var(--color-text-primary)] leading-[1.1] mb-6">
            Good engineering isn&apos;t about writing more code.
            <br />
            <span className="text-gradient-lime">It&apos;s about solving the right problem.</span>
          </p>
          <p className="text-body text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed">
            Understand the problem. Choose the right abstraction. Measure the result. Improve continuously.
          </p>
        </motion.blockquote>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {principles.map((principle, index) => (
            <motion.article
              key={principle.number}
              className={clsx(
                'relative p-6 lg:p-8',
                'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card-lg)]',
                'transition-all duration-[var(--transition-standard)]',
                'hover:border-[var(--color-accent-muted)] hover:shadow-[var(--shadow-card)] hover:-translate-y-1',
              )}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Number */}
              <span className="text-metadata text-[var(--color-accent-lime)] font-mono font-bold mb-3 block">
                {principle.number}
              </span>

              {/* Title */}
              <h3 className="text-card-heading font-heading text-[var(--color-text-primary)] mb-3">
                {principle.title}
              </h3>

              {/* Description */}
              <p className="text-body text-[var(--color-text-secondary)] leading-relaxed">
                {principle.description}
              </p>

              {/* Accent bar */}
              <div
                className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--color-accent-lime)] opacity-50"
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}