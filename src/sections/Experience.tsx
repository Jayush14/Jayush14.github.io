import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Building2, Award, Zap } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';
import { Badge } from '../components/common/Badge';
import { experience } from '../data/experience';
import { clsx } from 'clsx';

interface ExperienceCardProps {
  item: typeof experience[0];
  index: number;
}

function ExperienceCard({ item, index }: ExperienceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Timeline Line & Dot */}
      <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[var(--color-border)] to-transparent" aria-hidden="true">
        {index < experience.length - 1 && (
          <motion.div
            className="absolute top-full h-full w-full"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.8, delay: 0.3 + index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ transformOrigin: 'top' }}
          />
        )}
      </div>

      <div className="relative pl-16 pb-12 lg:pb-16 last:pb-0">
        {/* Timeline Dot */}
        <div
          className={clsx(
            'absolute left-6 top-2 w-3 h-3 rounded-full border-4 transition-all duration-[var(--transition-standard)]',
            item.current
              ? 'bg-[var(--color-accent-lime)] border-[var(--color-background)] shadow-[var(--shadow-glow)]'
              : 'bg-[var(--color-surface)] border-[var(--color-border)]',
          )}
          aria-hidden="true"
        >
          {item.current && (
            <motion.span
              className="absolute -inset-1 rounded-full bg-[var(--color-accent-lime)]/30"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            />
          )}
        </div>

        {/* Card */}
        <motion.div
          className={clsx(
            'bg-[var(--color-surface)] border rounded-[var(--radius-card-lg)] p-6 lg:p-8 transition-all duration-[var(--transition-standard)]',
            item.current
              ? 'border-[var(--color-accent-muted)] shadow-[var(--shadow-glow-sm)]'
              : 'border-[var(--color-border)] hover:border-[var(--color-accent-muted)] hover:shadow-[var(--shadow-card)]',
          )}
          whileHover={{ y: -4 }}
        >
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-[var(--radius-card)] flex items-center justify-center bg-[var(--color-accent-lime)]/10"
                aria-hidden="true"
              >
                <Building2 className="w-5 h-5 text-[var(--color-accent-lime)]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-card-heading font-heading text-[var(--color-text-primary)]">
                  {item.role}
                </h3>
                <p className="text-body font-medium text-[var(--color-accent-lime)]">
                  {item.company}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <span className="text-metadata text-[var(--color-text-secondary)] whitespace-nowrap hidden sm:inline">
                {item.duration}
              </span>
              {item.current && (
                <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--color-accent-lime)]/10 text-[var(--color-accent-lime)] text-metadata font-medium">
                  <Zap className="w-3 h-3" aria-hidden="true" />
                  Current
                </span>
              )}
            </div>
          </div>

          {/* Location */}
          <p className="text-sm text-[var(--color-text-secondary)] mb-5 flex items-center gap-1.5">
            <span className="w-3 h-3" aria-hidden="true">📍</span>
            {item.location}
          </p>

          {/* Achievements - Always visible (top 3) */}
          <div className="space-y-3 mb-5">
            {item.achievements.slice(0, 3).map((achievement, idx) => (
              <motion.div
                key={idx}
                className="flex items-start gap-3 p-3 rounded-[var(--radius-card)] bg-[var(--color-background)]/50 border border-[var(--color-border)]/50"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + idx * 0.08 }}
              >
                <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center text-[var(--color-accent-lime)]">
                  <Award className="w-4 h-4" aria-hidden="true" />
                </span>
                <p className="text-body text-[var(--color-text-primary)] leading-relaxed">
                  {achievement}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="mb-5">
            <p className="text-metadata text-[var(--color-text-secondary)] mb-3">Tech Stack</p>
            <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies used">
              {item.techStack.map((tech) => (
                <Badge key={tech} variant="accent" role="listitem">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Expand/Collapse Trigger */}
          {item.achievements.length > 3 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-body font-body font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-accent-lime)] transition-colors focus-visible:outline-[2px] focus-visible:outline-[var(--color-accent-lime)] focus-visible:outline-offset-2 rounded-[var(--radius-button)] bg-transparent border border-[var(--color-border)]"
              aria-expanded={isExpanded}
              aria-controls={`experience-${item.id}-details`}
            >
              <motion.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
              </motion.span>
              {isExpanded ? 'Show Less' : `Show ${item.achievements.length - 3} More Achievements`}
            </button>
          )}

          {/* Expanded Content */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                id={`experience-${item.id}-details`}
                className="mt-5 pt-5 border-t border-[var(--color-border)] animate-in slide-in-from-top-4 fade-in duration-300"
              >
                <p className="text-body text-[var(--color-text-secondary)] leading-relaxed mb-5">
                  {item.description}
                </p>

                {item.achievements.length > 3 && (
                  <div className="space-y-3">
                    <p className="text-metadata text-[var(--color-text-secondary)]">
                      Additional Achievements
                    </p>
                    {item.achievements.slice(3).map((achievement, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-3 rounded-[var(--radius-card)] bg-[var(--color-background)]/50 border border-[var(--color-border)]/50"
                      >
                        <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center text-[var(--color-accent-lime)]">
                          <Award className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <p className="text-body text-[var(--color-text-primary)] leading-relaxed">
                          {achievement}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Experience() {
  return (
    <section
      id="experience"
      className="section"
      aria-labelledby="experience-heading"
    >
      <div className="container mx-auto px-[var(--space-container-x)]">
        <SectionHeading
          number="05"
          title="Experience Timeline"
          subtitle="From startup pace to enterprise scale — building products that serve millions"
        />

        <div className="mt-12">
          {experience.map((item, index) => (
            <ExperienceCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}