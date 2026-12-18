import type { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgress } from '../effects/ScrollProgress';
import { CursorGlow } from '../effects/CursorGlow';

interface PageLayoutProps {
  children?: ReactNode;
}

/**
 * Root layout wrapper for all pages
 * Provides Navbar, Footer, ScrollProgress, and CursorGlow
 */
export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text-primary)]">
      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Cursor Spotlight Effect */}
      <CursorGlow />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main id="main-content" className="pt-16 lg:pt-20" role="main">
        {children || <Outlet />}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}