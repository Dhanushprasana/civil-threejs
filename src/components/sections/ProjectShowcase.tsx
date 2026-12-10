import React from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { COURTYARD_RESIDENCE } from '../../data/courtyardResidence';

export const ProjectShowcase: React.FC = () => {
  const { metadata, isDemonstration, demonstrationNotice } = COURTYARD_RESIDENCE;

  const specs = [
    { label: 'Project Type', value: metadata.type },
    { label: 'Configuration', value: metadata.configuration },
    { label: 'Location', value: metadata.location },
    { label: 'Built-Up Area', value: metadata.builtUpArea },
    { label: 'Plot Size', value: metadata.plotSize },
    { label: 'Status', value: metadata.status },
  ];

  return (
    <section id="showcase" className="py-20 sm:py-28 bg-ivory-50 border-t border-charcoal-900/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-charcoal-900/15">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-earth-terracotta block mb-3">
              01 // Featured Project Showcase
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-charcoal-950 tracking-tight">
              {metadata.name}
            </h2>
          </div>

          {isDemonstration && (
            <div className="flex items-start gap-2.5 max-w-md bg-ivory-100 border border-charcoal-900/15 px-4 py-3 text-xs text-charcoal-700">
              <Info className="w-4 h-4 text-earth-terracotta shrink-0 mt-0.5" />
              <span>{demonstrationNotice}</span>
            </div>
          )}
        </div>

        {/* Architectural Specs & Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-display text-2xl sm:text-3xl text-charcoal-900 leading-snug">
              {metadata.tagline}
            </p>
            <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
              {metadata.description}
            </p>

            <div className="pt-2">
              <a
                href="#explorer"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-charcoal-950 border-b border-charcoal-950 pb-1 hover:text-earth-terracotta hover:border-earth-terracotta transition-colors"
              >
                Launch Interactive 3D Explorer
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            {/* Spec Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 border-t border-l border-charcoal-900/15">
              {specs.map((item) => (
                <div
                  key={item.label}
                  className="p-5 border-r border-b border-charcoal-900/15 bg-ivory-100/50"
                >
                  <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-charcoal-600 mb-1.5">
                    {item.label}
                  </span>
                  <span className="font-sans text-sm sm:text-base font-medium text-charcoal-950">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Key Engineering Highlights */}
            <div className="bg-ivory-100 border border-charcoal-900/10 p-6">
              <h3 className="text-xs font-mono uppercase tracking-[0.18em] text-charcoal-600 mb-4">
                Architectural &amp; Structural Highlights (Demo)
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-charcoal-800">
                {metadata.architecturalNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-[11px] text-earth-terracotta mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
