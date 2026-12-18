import { motion } from 'framer-motion';
import { Code2, Hammer, BookOpen, MapPin } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';
import { profile } from '../data/profile';
import { clsx } from 'clsx';

interface Pillar {
  id: string;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  title: string;
  description: string;
  color: string;
}

const pillars: Pillar[] = [
  {
    id: 'engineering',
    icon: Code2,
    title: 'Engineering',
    description: profile.about.engineering,
    color: '#00ADD8', // Go blue
  },
  {
    id: 'building',
    icon: Hammer,
    title: 'Building',
    description: profile.about.building,
    color: '#B7F36B', // Lime
  },
  {
    id: 'learning',
    icon: BookOpen,
    title: 'Learning',
    description: profile.about.learning,
    color: '#61DAFB', // React blue
  },
  {
    id: 'exploring',
    icon: MapPin,
    title: 'Exploring',
    description: profile.about.exploring,
    color: '#FF6B6B', // Coral
  },
];

export function About() {
  return (
    <section
      id="about"
      className="section"
      aria-labelledby="about-heading"
    >
      <div className="container mx-auto px-[var(--space-container-x)]">
        <SectionHeading
          number="03"
          title="A Little About Me"
          subtitle="Curious by nature. Engineer by profession. I enjoy understanding complex problems, building reliable systems and turning ideas into products that people can use."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {pillars.map((pillar, index) => (
            <motion.article
              key={pillar.id}
              className={clsx(
                'relative p-6 lg:p-8',
                'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card-lg)]',
                'transition-all duration-[var(--transition-standard)]',
                'hover:border-[var(--color-accent-muted)] hover:shadow-[var(--shadow-card)] hover:-translate-y-1',
              )}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -8 }}
            >
              {/* Icon Wrapper */}
              <div
                className="w-12 h-12 rounded-[var(--radius-card)] flex items-center justify-center mb-5"
                style={{ backgroundColor: `${pillar.color}15` }}
                aria-hidden="true"
              >
                <pillar.icon
                  className="w-6 h-6"
                  style={{ color: pillar.color }}
                  aria-hidden="true"
                />
              </div>

              {/* Title */}
              <h3 className="text-card-heading font-heading text-[var(--color-text-primary)] mb-3">
                {pillar.title}
              </h3>

              {/* Description */}
              <p className="text-body text-[var(--color-text-secondary)] leading-relaxed">
                {pillar.description}
              </p>

              {/* Decorative accent line */}
              <div
                className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-current to-transparent opacity-30"
                style={{ backgroundColor: pillar.color }}
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}