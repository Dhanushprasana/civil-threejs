import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { COURTYARD_RESIDENCE } from '../../data/courtyardResidence';

export const ConstructionJourney: React.FC = () => {
  const stages = COURTYARD_RESIDENCE.constructionTimeline;
  const [activeIndex, setActiveIndex] = useState(0);
  const current = stages[activeIndex];

  return (
    <section id="journey" className="py-20 sm:py-28 bg-ivory-50 border-t border-charcoal-900/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-earth-terracotta block mb-2">
              04 // Construction Journey
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-charcoal-950 tracking-tight">
              Seven Stages of Execution
            </h2>
          </div>
          <span className="text-xs font-mono uppercase tracking-wider text-charcoal-600 bg-ivory-100 px-3 py-1.5 border border-charcoal-900/10">
            Demonstration Sequence — Replace with Site Photos
          </span>
        </div>

        {/* Horizontal Stage Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-10">
          {stages.map((st, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`p-3.5 text-left border transition-all ${
                  active
                    ? 'bg-charcoal-900 text-ivory-50 border-charcoal-900'
                    : 'bg-ivory-100/70 text-charcoal-800 border-charcoal-900/15 hover:border-charcoal-900/40'
                }`}
              >
                <span
                  className={`block text-[10px] font-mono tracking-widest ${
                    active ? 'text-earth-ochre' : 'text-earth-terracotta'
                  }`}
                >
                  {st.stepNumber}
                </span>
                <span className="block text-xs font-medium mt-1 leading-snug">
                  {st.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-charcoal-900/15 bg-ivory-100/50 p-6 sm:p-8">
          <div className="lg:col-span-7 border border-charcoal-900/15 bg-ivory-50 overflow-hidden">
            <img
              src={current.imageUrl}
              alt={current.title}
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-charcoal-600">
              <span>{current.phase}</span>
              <span className="text-earth-terracotta">{current.duration}</span>
            </div>

            <h3 className="font-display text-3xl text-charcoal-950">
              {current.stepNumber}. {current.title}
            </h3>

            <p className="text-sm sm:text-base text-charcoal-700 leading-relaxed">
              {current.description}
            </p>

            <div className="pt-2 border-t border-charcoal-900/10">
              <span className="block text-[11px] font-mono uppercase tracking-[0.18em] text-charcoal-600 mb-3">
                Site Quality Checkpoints
              </span>
              <ul className="space-y-2">
                {current.keyChecks.map((check, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-sm text-charcoal-800">
                    <CheckCircle2 className="w-4 h-4 text-earth-olive shrink-0" />
                    <span>{check}</span>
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
