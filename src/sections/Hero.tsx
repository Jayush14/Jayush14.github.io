import { ArrowDown, Code, Database, Server, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Reveal } from '../components/common/Reveal';
import { CursorGlow } from '../components/effects/CursorGlow';
import { useReducedMotion } from '../hooks/useReducedMotion';

const skills = [
  { name: 'Go', icon: Server, color: '#00ADD8' },
  { name: 'React.js', icon: Code, color: '#61DAFB' },
  { name: 'PostgreSQL', icon: Database, color: '#4169E1' },
  { name: 'System Design', icon: Globe, color: '#B7F36B' },
];

const statusItems = [
  { label: 'SOFTWARE ENGINEER · BENGALURU' },
  { label: '2026 / PORTFOLIO' },
];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const headlineLines = [
    'Hey, I\'m Ayush Jain.',
    'I build software',
    'that solves real problems.',
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 lg:pt-20 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid opacity-50" aria-hidden="true" />

      {/* Cursor Glow Effect */}
      <CursorGlow />

      {/* Status Bar */}
      <Reveal delay={100} direction="down">
        <div className="absolute top-12 left-[var(--space-container-x)] right-[var(--space-container-x)] flex flex-wrap items-center gap-6 text-metadata text-[var(--color-text-secondary)]">
          {statusItems.map((item, index) => (
            <span key={index} className="flex items-center gap-2">
              {item.label}
            </span>
          ))}
        </div>
      </Reveal>

      <div className="container mx-auto px-[var(--space-container-x)] relative z-10">
        <div className="max-w-4xl">
          {/* Headline */}
          <Reveal delay={300} direction="up" stagger={150}>
            <h1
              id="hero-heading"
              className="text-hero font-heading text-[var(--color-text-primary)] leading-[1.1] tracking-tight"
            >
              {headlineLines.map((line, index) => (
                <span key={index} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </Reveal>

          {/* Description */}
          <Reveal delay={800} direction="up">
            <p className="mt-8 text-body text-[var(--color-text-secondary)] max-w-2xl leading-relaxed">
              {profile.tagline}
            </p>
          </Reveal>

          {/* Skill Tags */}
          <Reveal delay={1000} direction="up" stagger={80}>
            <div className="mt-10 flex flex-wrap items-center gap-3" role="list" aria-label="Technical skills">
              {skills.map((skill) => (
                <Badge
                  key={skill.name}
                  variant="accent"
                  className="flex items-center gap-2"
                  role="listitem"
                >
                  <skill.icon className="w-4 h-4" style={{ color: skill.color }} aria-hidden="true" />
                  {skill.name}
                </Badge>
              ))}
            </div>
          </Reveal>

          {/* CTA Buttons */}
          <Reveal delay={1200} direction="up">
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                icon="arrow"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore my work
              </Button>
              <Button
                variant="secondary"
                size="lg"
                icon="download"
                onClick={() => window.open(profile.resumeUrl, '_blank')}
              >
                Get my resume
              </Button>
            </div>
          </Reveal>

          {/* Scroll Indicator */}
          <Reveal delay={1600} direction="up">
            <div className="mt-16 flex items-center gap-3 text-metadata text-[var(--color-text-secondary)]">
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:inline"
              >
                SCROLL TO DISCOVER
              </motion.span>
              <motion.div
                className="w-6 h-10 border-[var(--color-border)] rounded-full flex justify-center pt-2"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              >
                <ArrowDown className="w-3 h-3 text-[var(--color-accent-lime)]" />
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Parallax decorative elements */}
      {!prefersReducedMotion && (
        <>
          <div
            className="absolute bottom-20 left-10 w-72 h-72 rounded-full bg-[var(--color-accent-lime)]/5 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[var(--color-accent-muted)]/5 blur-3xl"
            aria-hidden="true"
          />
        </>
      )}
    </section>
  );
}