import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import { Download, Menu, X, FileText } from 'lucide-react';
import { profile } from '../../data/profile';
import { useDownload } from '../../hooks/useDownload';

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const { downloadFile, openFile } = useDownload();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();

  // Scroll handler for background change
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active section tracking via IntersectionObserver
  useEffect(() => {
    const sections = ['hero', 'about', 'experience', 'projects', 'philosophy', 'education', 'beyond-code', 'contact'];
    const observers: IntersectionObserver[] = [];

    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(sectionId);
          }
        },
        { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={clsx(
        'fixed top-0 left-0 right-0 z-[200] transition-all duration-[var(--transition-standard)]',
        isScrolled
          ? 'bg-[var(--color-surface)]/95 backdrop-blur-md border-b border-[var(--color-border)]'
          : 'bg-transparent',
      )}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-[var(--space-container-x)]">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 text-[var(--color-text-primary)] hover:opacity-80 transition-opacity focus-visible:outline-none"
            aria-label={`${profile.name} - Home`}
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="font-heading text-xl lg:text-2xl font-bold tracking-tight">
              AJ
            </span>
            <span className="hidden lg:block font-mono text-xs text-[var(--color-text-secondary)] uppercase tracking-wider">
              Portfolio
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            <div className="flex items-center gap-6">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={clsx(
                    'font-body text-sm font-medium transition-colors relative py-2',
                    activeSection === item.href.replace('#', '')
                      ? 'text-[var(--color-accent-lime)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
                  )}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                >
                  {item.label}
                  {activeSection === item.href.replace('#', '') && (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--color-accent-lime)]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Resume Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => downloadFile(profile.resumeUrl, 'Ayush_Jain_Resume.pdf')}
                className={clsx(
                  'inline-flex items-center gap-2 px-4 py-2.5 text-xs font-body font-medium',
                  'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
                  'border border-[var(--color-border)] rounded-[var(--radius-button)]',
                  'transition-all duration-[var(--transition-standard)]',
                  'hover:bg-[var(--color-surface-elevated)] focus-visible:outline-[2px] focus-visible:outline-[var(--color-accent-lime)] focus-visible:outline-offset-2'
                )}
                aria-label="Download Resume"
              >
                <Download className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                Resume
              </button>
              <button
                onClick={() => openFile(profile.resumeUrl)}
                className={clsx(
                  'inline-flex items-center gap-2 px-4 py-2.5 text-xs font-body font-medium',
                  'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
                  'border border-[var(--color-border)] rounded-[var(--radius-button)]',
                  'transition-all duration-[var(--transition-standard)]',
                  'hover:bg-[var(--color-surface-elevated)] focus-visible:outline-[2px] focus-visible:outline-[var(--color-accent-lime)] focus-visible:outline-offset-2'
                )}
                aria-label="Preview Resume"
              >
                <FileText className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                Preview
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-[var(--color-text-primary)] hover:text-[var(--color-accent-lime)] transition-colors focus-visible:outline-[2px] focus-visible:outline-[var(--color-accent-lime)] focus-visible:outline-offset-2 rounded"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={clsx(
            'lg:hidden overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] border-t border-[var(--color-border)] bg-[var(--color-surface)]',
            isMobileMenuOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0',
          )}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-2 pt-4 px-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={clsx(
                  'font-body text-base font-medium py-3 px-4 rounded-[var(--radius-button)] transition-colors',
                  activeSection === item.href.replace('#', '')
                    ? 'bg-[var(--color-accent-lime)] text-[var(--color-background)]'
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-elevated)]',
                )}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-4 border-t border-[var(--color-border)] space-y-2">
              <button
                onClick={() => downloadFile(profile.resumeUrl, 'Ayush_Jain_Resume.pdf')}
                className={clsx(
                  'inline-flex items-center justify-center gap-2 px-6 py-4 text-base font-body font-medium',
                  'bg-[var(--color-accent-lime)] text-[var(--color-background)] border border-[var(--color-accent-lime)]',
                  'rounded-[var(--radius-button-lg)] hover:bg-[#a0d958] hover:border-[#a0d958]',
                  'hover:shadow-[var(--shadow-glow)] transition-all duration-[var(--transition-standard)]',
                  'focus-visible:outline-[2px] focus-visible:outline-[var(--color-accent-lime)] focus-visible:outline-offset-2',
                  'w-full'
                )}
                aria-label="Download Resume"
              >
                <Download className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                Download Resume
              </button>
              <button
                onClick={() => openFile(profile.resumeUrl)}
                className={clsx(
                  'inline-flex items-center justify-center gap-2 px-6 py-4 text-base font-body font-medium',
                  'bg-transparent text-[var(--color-text-primary)] border border-[var(--color-border)]',
                  'rounded-[var(--radius-button-lg)] hover:bg-[var(--color-surface-elevated)]',
                  'hover:border-[var(--color-text-secondary)] transition-all duration-[var(--transition-standard)]',
                  'focus-visible:outline-[2px] focus-visible:outline-[var(--color-accent-lime)] focus-visible:outline-offset-2',
                  'w-full'
                )}
                aria-label="Preview Resume"
              >
                <FileText className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                Preview Resume
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}