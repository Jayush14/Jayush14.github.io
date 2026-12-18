import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { Github, Linkedin } from '../common/Icons';
import { clsx } from 'clsx';
import { profile } from '../../data/profile';

interface SocialLink {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  external?: boolean;
}

const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: profile.social.github, icon: Github, external: true },
  { label: 'LinkedIn', href: profile.social.linkedin, icon: Linkedin, external: true },
  { label: 'Email', href: `mailto:${profile.social.email}`, icon: Mail, external: false },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]" role="contentinfo">
      <div className="container mx-auto px-[var(--space-container-x)] py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link
              to="/"
              className="flex items-center gap-2 text-[var(--color-text-primary)] hover:opacity-80 transition-opacity focus-visible:outline-none"
              aria-label={`${profile.name} - Home`}
            >
              <span className="font-heading text-xl font-bold tracking-tight">AJ</span>
            </Link>
            <p className="mt-4 text-body text-[var(--color-text-secondary)] max-w-xs">
              {profile.introduction} Building reliable software, useful products and better engineering experiences.
            </p>
          </div>

          {/* Quick Links */}
          <nav className="lg:col-span-1" aria-label="Footer navigation">
            <h3 className="font-heading text-lg font-semibold text-[var(--color-text-primary)] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3" role="list">
              {[
                { label: 'About', href: '#about' },
                { label: 'Experience', href: '#experience' },
                { label: 'Projects', href: '#projects' },
                { label: 'Contact', href: '#contact' },
                { label: 'Resume', href: profile.resumeUrl, external: true },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="font-body text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-accent-lime)] transition-colors focus-visible:outline-[2px] focus-visible:outline-[var(--color-accent-lime)] focus-visible:outline-offset-2 rounded"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="lg:col-span-1">
            <h3 className="font-heading text-lg font-semibold text-[var(--color-text-primary)] mb-4">
              Connect
            </h3>
            <div className="flex flex-wrap gap-3" role="list" aria-label="Social links">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noopener noreferrer' : undefined}
                  className={clsx(
                    'inline-flex items-center gap-2 px-4 py-2.5 text-sm font-body font-medium text-[var(--color-text-secondary)] border border-[var(--color-border)] rounded-[var(--radius-button)] transition-all duration-[var(--transition-standard)] hover:text-[var(--color-accent-lime)] hover:border-[var(--color-accent-lime)] focus-visible:outline-[2px] focus-visible:outline-[var(--color-accent-lime)] focus-visible:outline-offset-2',
                  )}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                  {social.label}
                </a>
              ))}
            </div>

            <p className="mt-6 text-metadata text-[var(--color-text-secondary)]">
              Built with React, TypeScript &amp; Framer Motion
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-[var(--color-border)] flex flex-col lg:flex-row justify-between items-center gap-4">
          <p className="text-metadata text-[var(--color-text-secondary)]">
            © {currentYear} {profile.name}. All rights reserved.
          </p>
          <p className="text-metadata text-[var(--color-text-secondary)]">
            Designed &amp; built by me
          </p>
        </div>
      </div>
    </footer>
  );
}