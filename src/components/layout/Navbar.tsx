import React, { useState } from 'react';
import { Box, Menu, X } from 'lucide-react';
import { STUDIO_PROFILE } from '../../data/courtyardResidence';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Projects', href: '#showcase' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-ivory-50/88 backdrop-blur-md border-b border-charcoal-900/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Studio / Engineer Name */}
        <a href="#hero" className="flex items-center gap-3 group">
          <span className="w-2.5 h-2.5 bg-earth-terracotta inline-block transition-transform group-hover:rotate-45" />
          <div className="leading-none">
            <span className="font-mono text-xs tracking-[0.22em] uppercase text-charcoal-900 font-medium block">
              {STUDIO_PROFILE.studioName}
            </span>
            <span className="font-sans text-[10px] tracking-wider text-charcoal-600 hidden sm:block">
              {STUDIO_PROFILE.engineerName}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-mono uppercase tracking-[0.16em] text-charcoal-700 hover:text-earth-terracotta transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#explorer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-charcoal-900 text-ivory-50 text-xs font-mono uppercase tracking-[0.14em] hover:bg-earth-terracotta transition-colors"
          >
            <Box className="w-3.5 h-3.5" />
            Explore 3D
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 text-charcoal-900 hover:text-earth-terracotta"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-ivory-50 border-b border-charcoal-900/10 px-6 py-5 space-y-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-xs font-mono uppercase tracking-[0.18em] text-charcoal-800 hover:text-earth-terracotta"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#explorer"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-charcoal-900 text-ivory-50 text-xs font-mono uppercase tracking-[0.14em]"
          >
            <Box className="w-3.5 h-3.5" />
            Explore 3D
          </a>
        </div>
      )}
    </header>
  );
};
