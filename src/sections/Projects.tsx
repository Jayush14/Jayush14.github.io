import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { Github } from '../components/common/Icons';
import { SectionHeading } from '../components/common/SectionHeading';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { ProjectModal } from '../components/common/ProjectModal';
import { projects } from '../data/projects';
import { clsx } from 'clsx';

const featuredProjects = projects.filter((p) => p.featured);
const experimentProjects = projects.filter((p) => !p.featured);

interface FeaturedProjectCardProps {
  project: typeof featuredProjects[0];
  index: number;
  onClick: () => void;
}

function FeaturedProjectCard({ project, index, onClick }: FeaturedProjectCardProps) {
  return (
    <motion.article
      className={clsx(
        'group relative bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card-lg)] overflow-hidden cursor-pointer',
        'transition-all duration-[var(--transition-standard)]',
        'hover:border-[var(--color-accent-muted)] hover:shadow-[var(--shadow-card)] hover:-translate-y-1',
      )}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1 + index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -8 }}
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); }}}
      tabIndex={0}
      role="button"
      aria-label={`View ${project.name} project details`}
    >
      {/* Image */}
      <div className="relative aspect-video overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent-lime)]/10 via-transparent to-[var(--color-accent-muted)]/10"
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex items-center justify-center text-[var(--color-text-secondary)]">
          <span className="text-metadata">Project Image</span>
        </div>
        {/* Placeholder for actual image */}
        <img
          src={project.thumbnail}
          alt={`${project.name} - ${project.category} project screenshot`}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <Badge variant="filled" className="text-xs">
            {project.category}
          </Badge>
        </div>
        {/* Year Badge */}
        <div className="absolute top-4 right-4">
          <Badge variant="accent" className="text-xs">
            {project.year}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 lg:p-8">
        {/* Title & Description */}
        <h3 className="text-card-heading font-heading text-[var(--color-text-primary)] mb-3">
          {project.name}
        </h3>
        <p className="text-body text-[var(--color-text-secondary)] mb-5 leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Metric */}
        <div className="mb-5 flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-2 rounded-[var(--radius-card)] bg-[var(--color-accent-lime)]/10 border border-[var(--color-accent-lime)]/20">
            <span className="text-metadata text-[var(--color-accent-lime)] font-mono">
              {project.metrics.label}
            </span>
            <span className="text-card-heading font-heading text-[var(--color-accent-lime)]">
              {project.metrics.value}
            </span>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-6 flex flex-wrap gap-2" role="list" aria-label="Technologies">
          {project.techStack.slice(0, 6).map((tech) => (
            <Badge key={tech} variant="accent" size="sm" >
              {tech}
            </Badge>
          ))}
          {project.techStack.length > 6 && (
            <Badge variant="default" size="sm">
              +{project.techStack.length - 6} more
            </Badge>
          )}
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--color-border)]">
          {project.links.caseStudy && (
            <Button
              variant="primary"
              size="sm"
              icon="external"
              onClick={() => window.open(project.links.caseStudy!, '_blank')}
            >
              Case Study
            </Button>
          )}
          {project.links.github && (
            <Button
              variant="secondary"
              size="sm"
              icon={<Github className="w-4 h-4" />}
              onClick={() => window.open(project.links.github!, '_blank')}
            >
              GitHub
            </Button>
          )}
          {project.links.live && (
            <Button
              variant="ghost"
              size="sm"
              icon={<ArrowUpRight className="w-4 h-4" />}
              onClick={() => window.open(project.links.live!, '_blank')}
            >
              Live Demo
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

interface ExperimentCardProps {
  project: typeof experimentProjects[0];
  index: number;
  onClick: () => void;
}

function ExperimentCard({ project, index, onClick }: ExperimentCardProps) {
  return (
    <motion.article
      className={clsx(
        'group bg-[var(--color-surface)] border border-[var(--color-border)] rounded-[var(--radius-card)] p-5 lg:p-6 cursor-pointer',
        'transition-all duration-[var(--transition-standard)]',
        'hover:border-[var(--color-accent-muted)] hover:shadow-[var(--shadow-card)] hover:-translate-y-1',
      )}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      onClick={onClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); }}}
      tabIndex={0}
      role="button"
      aria-label={`View ${project.name} project details`}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <h3 className="text-card-heading font-heading text-[var(--color-text-primary)]">
            {project.name}
          </h3>
          <p className="mt-1 text-metadata text-[var(--color-text-secondary)]">
            {project.category}
          </p>
        </div>
        <Badge variant="accent" size="sm">
          {project.year}
        </Badge>
      </div>

      <p className="text-body text-[var(--color-text-secondary)] mb-4 leading-relaxed line-clamp-2">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4" role="list" aria-label="Technologies">
        {project.techStack.slice(0, 4).map((tech) => (
          <Badge key={tech} variant="accent" size="sm" >
            {tech}
          </Badge>
        ))}
        {project.techStack.length > 4 && (
          <Badge variant="default" size="sm">
            +{project.techStack.length - 4}
          </Badge>
        )}
      </div>

      <div className="flex items-center gap-3 pt-3 border-t border-[var(--color-border)]">
        {project.links.github && (
          <Button
            variant="ghost"
            size="sm"
            icon={<Github className="w-4 h-4" />}
            onClick={() => window.open(project.links.github!, '_blank')}
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-lime)]"
          >
            GitHub
          </Button>
        )}
        {project.links.live && (
          <Button
            variant="ghost"
            size="sm"
            icon={<ArrowUpRight className="w-4 h-4" />}
            onClick={() => window.open(project.links.live!, '_blank')}
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-lime)]"
          >
            Live
          </Button>
        )}
        {project.links.caseStudy && (
          <Button
            variant="ghost"
            size="sm"
            icon={<ExternalLink className="w-4 h-4" />}
            onClick={() => window.open(project.links.caseStudy!, '_blank')}
            className="text-[var(--color-text-secondary)] hover:text-[var(--color-accent-lime)]"
          >
            Case Study
          </Button>
        )}
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const allProjects = [...featuredProjects, ...experimentProjects];

  const openModal = (project: typeof projects[0], index: number) => {
    setSelectedProject(project);
    setSelectedIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = '';
  };

  const navigateProject = (direction: 'prev' | 'next') => {
    const newIndex = direction === 'prev'
      ? (selectedIndex - 1 + allProjects.length) % allProjects.length
      : (selectedIndex + 1) % allProjects.length;
    setSelectedProject(allProjects[newIndex]);
    setSelectedIndex(newIndex);
  };

  return (
    <section
      id="projects"
      className="section"
      aria-labelledby="projects-heading"
    >
      <div className="container mx-auto px-[var(--space-container-x)]">
        <SectionHeading
          number="06"
          title="Featured Work"
          subtitle="Products I've built and engineering experiments that push boundaries. Click any card to see full details."
        />

        {/* Featured Projects - Large Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {featuredProjects.map((project, index) => (
            <FeaturedProjectCard
              key={project.id}
              project={project}
              index={index}
              onClick={() => openModal(project, index)}
            />
          ))}
        </div>

        {/* Engineering Experiments - Smaller Cards */}
        {experimentProjects.length > 0 && (
          <>
            <SectionHeading
              number="07"
              title="Engineering Experiments"
              subtitle="Side projects, learning exercises, and tools I built to scratch my own itch. Click to explore."
              className="mt-20"
            />

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {experimentProjects.map((project, index) => (
                <ExperimentCard
                  key={project.id}
                  project={project}
                  index={index}
                  onClick={() => openModal(project, featuredProjects.length + index)}
                />
              ))}
            </div>
          </>
        )}

        {/* Project Detail Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={closeModal}
          onNavigate={navigateProject}
          hasPrev={allProjects.length > 1}
          hasNext={allProjects.length > 1}
        />
      </div>
    </section>
  );
}