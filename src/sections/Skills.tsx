import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Code2 } from 'lucide-react';
import { SectionHeading } from '../components/common/SectionHeading';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { skills } from '../data/skills';
import { projects } from '../data/projects';
import { clsx } from 'clsx';

interface SkillClusterProps {
  cluster: typeof skills[0];
  index: number;
}

function SkillCluster({ cluster, index }: SkillClusterProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const relatedProjects = projects.filter((p) => cluster.relatedProjects.includes(p.id));

  // Split label into number prefix and title (e.g., "01 / Backend engineering" -> "01", "Backend engineering")
  const [labelNumber, labelTitle] = cluster.label.split(' / ');

  return (
    <motion.div
      className={clsx(
        'bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card-lg)] overflow-hidden',
        'transition-all duration-[var(--transition-standard)]',
        isExpanded
          ? 'border-[var(--color-accent-muted)] shadow-[var(--shadow-glow-sm)]'
          : 'hover:border-[var(--color-accent-muted)] hover:shadow-[var(--shadow-card)]',
      )}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Cluster Header - Always Visible */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 lg:p-8 flex items-center justify-between gap-4 text-left focus-visible:outline-[2px] focus-visible:outline-[var(--color-accent-lime)] focus-visible:outline-offset-2"
        aria-expanded={isExpanded}
        aria-controls={`skill-cluster-${cluster.id}`}
      >
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div
            className="w-12 h-12 rounded-[var(--radius-card)] flex items-center justify-center flex-shrink-0 bg-[var(--color-accent-lime)]/10"
            aria-hidden="true"
          >
            <Code2 className="w-6 h-6 text-[var(--color-accent-lime)]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="flex items-baseline gap-2 mb-1">
              {labelNumber && (
                <span className="text-metadata font-mono text-[var(--color-accent-lime)]">
                  {labelNumber}
                </span>
              )}
              <h3 className="text-card-heading font-heading text-[var(--color-text-primary)] truncate">
                {labelTitle || cluster.label}
              </h3>
            </div>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)] truncate">
              {cluster.technologies.length} technologies
            </p>
          </div>
        </div>

        <motion.div
          className="flex items-center justify-center w-10 h-10 rounded-[var(--radius-button)] bg-[var(--color-accent-lime)]/10 flex-shrink-0"
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          aria-hidden="true"
        >
          <ChevronDown className="w-5 h-5 text-[var(--color-accent-lime)]" aria-hidden="true" />
        </motion.div>
      </button>

      {/* Expandable Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            id={`skill-cluster-${cluster.id}`}
            className="border-t border-[var(--color-border)] bg-[var(--color-surface-elevated)]"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="p-6 lg:p-8 pt-0">
              {/* Description */}
              <p className="text-body text-[var(--color-text-secondary)] mb-6 leading-relaxed">
                {cluster.description}
              </p>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-metadata text-[var(--color-text-secondary)] mb-3">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies">
                  {cluster.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="accent"
                     
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Related Projects */}
              {relatedProjects.length > 0 && (
                <div>
                  <h4 className="text-metadata text-[var(--color-text-secondary)] mb-3">
                    Related Projects
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {relatedProjects.map((project) => (
                      <Button
                        key={project.id}
                        variant="ghost"
                        size="sm"
                        icon="external"
                        onClick={() => window.open(project.links.caseStudy || project.links.github || '#', '_blank')}
                        className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-lime)]"
                      >
                        {project.name}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="section"
      aria-labelledby="skills-heading"
    >
      <div className="container mx-auto px-[var(--space-container-x)]">
        <SectionHeading
          number="04"
          title="Technical Expertise"
          subtitle="Rather than static skill percentages, I organize my expertise into four interactive clusters. Click any cluster to explore the technologies and related projects."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mt-12">
          {skills.map((cluster, index) => (
            <SkillCluster key={cluster.id} cluster={cluster} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}