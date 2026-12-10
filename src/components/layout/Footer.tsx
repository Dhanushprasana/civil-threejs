import React from 'react';
import { COURTYARD_RESIDENCE, STUDIO_PROFILE } from '../../data/courtyardResidence';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal-950 text-ivory-200 border-t border-ivory-200/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row justify-between gap-8">
        <div className="max-w-md space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 bg-earth-terracotta inline-block" />
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-ivory-50">
              {STUDIO_PROFILE.studioName}
            </span>
          </div>
          <p className="text-xs text-concrete-300 leading-relaxed">
            {COURTYARD_RESIDENCE.demonstrationNotice}
          </p>
        </div>

        <div className="flex flex-wrap gap-8 text-xs font-mono uppercase tracking-wider text-concrete-300">
          <div className="space-y-2">
            <p className="text-ivory-50">Navigation</p>
            <a href="#hero" className="block hover:text-earth-terracotta transition-colors">
              Home
            </a>
            <a href="#showcase" className="block hover:text-earth-terracotta transition-colors">
              Projects
            </a>
            <a href="#explorer" className="block hover:text-earth-terracotta transition-colors">
              3D Explorer
            </a>
            <a href="#blueprint" className="block hover:text-earth-terracotta transition-colors">
              Blueprint to Reality
            </a>
          </div>
          <div className="space-y-2">
            <p className="text-ivory-50">Studio</p>
            <a href="#journey" className="block hover:text-earth-terracotta transition-colors">
              Construction Journey
            </a>
            <a href="#about" className="block hover:text-earth-terracotta transition-colors">
              About Engineer
            </a>
            <a href="#contact" className="block hover:text-earth-terracotta transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-ivory-200/10 py-4 px-5 sm:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] font-mono text-concrete-400">
        <span>Proof of Concept — Interactive 3D Civil Engineering Portfolio</span>
        <span>{STUDIO_PROFILE.location}</span>
      </div>
    </footer>
  );
};
