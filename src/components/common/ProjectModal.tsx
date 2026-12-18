import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Github } from './Icons';
import { clsx } from 'clsx';
import type { Project } from '../../data/projects';
import { Button } from './Button';
import { Badge } from './Badge';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

export function ProjectModal({
  project,
  onClose,
  onNavigate,
  hasPrev = false,
  hasNext = false,
}: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-[var(--color-background)]/90 backdrop-blur-sm"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className={clsx(
            'relative w-full max-w-4xl max-h-[90vh] overflow-y-auto',
            'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card-lg)]'
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-accent-lime)] hover:border-[var(--color-accent-lime)] transition-all duration-[var(--transition-standard)] focus-visible:outline-[2px] focus-visible:outline-[var(--color-accent-lime)] focus-visible:outline-offset-2"
            aria-label="Close project details"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Navigation Arrows */}
          {(hasPrev || hasNext) && (
            <>
              {hasPrev && (
                <button
                  onClick={() => onNavigate?.('prev')}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-accent-lime)] hover:border-[var(--color-accent-lime)] transition-all duration-[var(--transition-standard)] focus-visible:outline-[2px] focus-visible:outline-[var(--color-accent-lime)] focus-visible:outline-offset-2"
                  aria-label="Previous project"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
              )}
              {hasNext && (
                <button
                  onClick={() => onNavigate?.('next')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[var(--color-surface-elevated)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-accent-lime)] hover:border-[var(--color-accent-lime)] transition-all duration-[var(--transition-standard)] focus-visible:outline-[2px] focus-visible:outline-[var(--color-accent-lime)] focus-visible:outline-offset-2"
                  aria-label="Next project"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              )}
            </>
          )}

          <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <Badge variant="filled" className="text-xs">
                  {project.category}
                </Badge>
                <Badge variant="accent" className="text-xs">
                  {project.year}
                </Badge>
              </div>
            </div>

            {/* Title & Full Description */}
            <h2 id="modal-title" className="text-section-heading font-heading text-[var(--color-text-primary)] mb-4">
              {project.name}
            </h2>

            {/* Full Description - No Truncation */}
            <div className="prose prose-invert max-w-none mb-8">
              <p className="text-body text-[var(--color-text-secondary)] leading-relaxed whitespace-pre-wrap">
                {project.longDescription}
              </p>
            </div>

            {/* Metric */}
            <div className="mb-8 flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-3 rounded-[var(--radius-card)] bg-[var(--color-accent-lime)]/10 border border-[var(--color-accent-lime)]/20">
                <span className="text-metadata text-[var(--color-accent-lime)] font-mono">
                  {project.metrics.label}
                </span>
                <span className="text-section-heading font-heading text-[var(--color-accent-lime)]">
                  {project.metrics.value}
                </span>
              </div>
            </div>

            {/* Tech Stack - All Technologies */}
            <div className="mb-8">
              <h3 className="text-metadata text-[var(--color-text-secondary)] mb-3">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2" role="list" aria-label="All technologies used">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="accent" >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Project Images Gallery */}
            {project.images.length > 0 && (
              <div className="mb-8">
                <h3 className="text-metadata text-[var(--color-text-secondary)] mb-3">
                  Screenshots
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.images.map((image, index) => (
                    <div key={index} className="relative aspect-video rounded-[var(--radius-card)] overflow-hidden border border-[var(--color-border)]">
                      <img
                        src={image}
                        alt={`${project.name} screenshot ${index + 1}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Links */}
            <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-[var(--color-border)]">
              {project.links.caseStudy && (
                <Button
                  variant="primary"
                  icon="external"
                  onClick={() => window.open(project.links.caseStudy!, '_blank')}
                >
                  Case Study
                </Button>
              )}
              {project.links.github && (
                <Button
                  variant="secondary"
                  icon={<Github className="w-4 h-4" />}
                  onClick={() => window.open(project.links.github!, '_blank')}
                >
                  GitHub
                </Button>
              )}
              {project.links.live && (
                <Button
                  variant="ghost"
                  icon={<ArrowUpRight className="w-4 h-4" />}
                  onClick={() => window.open(project.links.live!, '_blank')}
                >
                  Live Demo
                </Button>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}