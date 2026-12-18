import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';
import { Badge } from '../components/common/Badge';
import { education, recognitions } from '../data/education';
import { clsx } from 'clsx';

export function Education() {
  return (
    <section
      id="education"
      className="section"
      aria-labelledby="education-heading"
    >
      <div className="container mx-auto px-[var(--space-container-x)]">
        <SectionHeading
          number="09"
          title="Education & Recognition"
          subtitle="Academic foundation and professional acknowledgments"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {/* Education Card */}
          <motion.article
            className={clsx(
              'lg:col-span-1',
              'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card-lg)] p-6 lg:p-8',
              'transition-all duration-[var(--transition-standard)]',
              'hover:border-[var(--color-accent-muted)] hover:shadow-[var(--shadow-card)]',
            )}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-12 h-12 rounded-[var(--radius-card)] flex items-center justify-center bg-[var(--color-accent-lime)]/10"
                aria-hidden="true"
              >
                <GraduationCap className="w-6 h-6 text-[var(--color-accent-lime)]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-card-heading font-heading text-[var(--color-text-primary)]">
                  {education.degree}
                </h3>
                <p className="text-body text-[var(--color-text-secondary)]">
                  {education.institution}
                </p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-body text-[var(--color-text-secondary)]">
                <span className="w-5 h-5 flex-shrink-0 text-[var(--color-accent-lime)]">📍</span>
                <span>{education.location}</span>
              </div>
              <div className="flex items-center gap-3 text-body text-[var(--color-text-secondary)]">
                <span className="w-5 h-5 flex-shrink-0 text-[var(--color-accent-lime)]">📅</span>
                <span>Graduated {education.year}</span>
              </div>
              <div className="flex items-center gap-3 text-body text-[var(--color-text-secondary)]">
                <span className="w-5 h-5 flex-shrink-0 text-[var(--color-accent-lime)]">🏆</span>
                <span className="font-medium text-[var(--color-text-primary)]">{education.honors}</span>
              </div>
            </div>

            {education.relevantCoursework && education.relevantCoursework.length > 0 && (
              <div>
                <h4 className="text-metadata text-[var(--color-text-secondary)] mb-3">
                  Relevant Coursework
                </h4>
                <div className="flex flex-wrap gap-2">
                  {education.relevantCoursework.map((course) => (
                    <Badge key={course} variant="accent" size="sm">
                      {course}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </motion.article>

          {/* Recognitions */}
          <motion.article
            className={clsx(
              'lg:col-span-1',
              'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card-lg)] p-6 lg:p-8',
              'transition-all duration-[var(--transition-standard)]',
              'hover:border-[var(--color-accent-muted)] hover:shadow-[var(--shadow-card)]',
            )}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-12 h-12 rounded-[var(--radius-card)] flex items-center justify-center bg-[var(--color-accent-lime)]/10"
                aria-hidden="true"
              >
                <Award className="w-6 h-6 text-[var(--color-accent-lime)]" aria-hidden="true" />
              </div>
              <h3 className="text-card-heading font-heading text-[var(--color-text-primary)]">
                Recognitions
              </h3>
            </div>

            <div className="space-y-5">
              {recognitions.map((recognition, index) => (
                <div
                  key={index}
                  className="p-4 rounded-[var(--radius-card)] bg-[var(--color-background)]/50 border border-[var(--color-border)]/50"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-[var(--color-accent-lime)]/10">
                      <Award className="w-4 h-4 text-[var(--color-accent-lime)]" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-body font-medium text-[var(--color-text-primary)]">
                        {recognition.title}
                      </h4>
                      <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                        {recognition.issuer} · {recognition.year}
                      </p>
                      {recognition.description && (
                        <p className="text-body text-[var(--color-text-secondary)] mt-2 leading-relaxed">
                          {recognition.description}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.article>

          {/* Certifications */}
          {/* <motion.article
            className={clsx(
              'lg:col-span-1',
              'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card-lg)] p-6 lg:p-8',
              'transition-all duration-[var(--transition-standard)]',
              'hover:border-[var(--color-accent-muted)] hover:shadow-[var(--shadow-card)]',
            )}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-12 h-12 rounded-[var(--radius-card)] flex items-center justify-center bg-[var(--color-accent-lime)]/10"
                aria-hidden="true"
              >
                <ShieldCheck className="w-6 h-6 text-[var(--color-accent-lime)]" aria-hidden="true" />
              </div>
              <h3 className="text-card-heading font-heading text-[var(--color-text-primary)]">
                Certifications
              </h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-[var(--radius-card)] bg-[var(--color-background)]/50 border border-[var(--color-border)]/50 transition-all duration-[var(--transition-standard)] hover:border-[var(--color-accent-muted)]"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-[var(--color-accent-lime)]/10">
                    <ShieldCheck className="w-4 h-4 text-[var(--color-accent-lime)]" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-body font-medium text-[var(--color-text-primary)] truncate">
                      {cert.name}
                    </h4>
                    <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                      {cert.issuer} · {cert.year}
                      {cert.credentialId && ` · ID: ${cert.credentialId}`}
                    </p>
                  </div>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 p-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent-lime)] transition-colors"
                      aria-label={`View ${cert.name} credential`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </motion.article> */}
        </div>
      </div>
    </section>
  );
}