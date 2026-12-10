import React from 'react';
import { STUDIO_PROFILE } from '../../data/courtyardResidence';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 bg-charcoal-900 text-ivory-100 border-t border-ivory-200/10 arch-grid-dark"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-earth-ochre block">
              05 // About the Engineer
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-ivory-50 leading-tight">
              {STUDIO_PROFILE.engineerName}
            </h2>
            <p className="text-xs font-mono uppercase tracking-widest text-concrete-300">
              {STUDIO_PROFILE.roleTitle} — {STUDIO_PROFILE.location}
            </p>

            <div className="bg-charcoal-950/70 border border-ivory-200/15 p-4 text-xs text-concrete-300 leading-relaxed">
              {STUDIO_PROFILE.isPlaceholderNotice}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <p className="font-display text-2xl sm:text-3xl text-ivory-50 leading-snug">
              {STUDIO_PROFILE.headline}
            </p>

            <div className="space-y-4 text-sm sm:text-base text-concrete-200 leading-relaxed">
              {STUDIO_PROFILE.bio.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-ivory-200/15">
              {STUDIO_PROFILE.philosophy.map((item) => (
                <div key={item.title} className="bg-charcoal-950/60 border border-ivory-200/10 p-5">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-earth-ochre mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-concrete-300 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
