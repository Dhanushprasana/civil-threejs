import React from 'react';
import { ArrowDown, Compass } from 'lucide-react';
import { COURTYARD_RESIDENCE } from '../../data/courtyardResidence';
import { BuildingCanvas } from '../viewer/BuildingCanvas';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-16 flex flex-col justify-between overflow-hidden bg-ivory-100 arch-grid"
    >
      {/* Full-Screen Interactive 3D Building Canvas */}
      <div className="absolute inset-0 top-16 z-0">
        <BuildingCanvas
          project={COURTYARD_RESIDENCE}
          selectedFloor="all"
          exploded={false}
          structuralOnly={false}
          lightingMode="day"
          cameraPreset={COURTYARD_RESIDENCE.cameras.hero}
          presetVersion={0}
          autoRotate={true}
        />
      </div>

      {/* Subtle top-left editorial overlay (pointer-events-none so 3D canvas stays draggable) */}
      <div className="relative z-10 pointer-events-none max-w-7xl w-full mx-auto px-5 sm:px-8 pt-8 sm:pt-14">
        <div className="max-w-xl bg-ivory-50/82 backdrop-blur-sm p-6 sm:p-8 border border-charcoal-900/10 pointer-events-auto">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 bg-earth-terracotta" />
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-charcoal-600">
              Interactive Architectural Proof of Concept
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-medium tracking-tight text-charcoal-950 leading-[1.03]">
            From Blueprint to Reality.
          </h1>

          <p className="mt-4 text-sm sm:text-base text-charcoal-700 leading-relaxed">
            Precision RCC framing, climate-responsive residential planning, and transparent site
            execution. Orbit the building below or launch the full structural explorer.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href="#explorer"
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-charcoal-900 text-ivory-50 text-xs font-mono uppercase tracking-[0.16em] hover:bg-earth-terracotta transition-colors"
            >
              <Compass className="w-4 h-4" />
              Explore Project
            </a>
            <span className="text-[11px] font-mono text-charcoal-600 uppercase tracking-wider">
              Drag to orbit • Scroll to zoom
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 pointer-events-none max-w-7xl w-full mx-auto px-5 sm:px-8 pb-6 flex items-end justify-between">
        <div className="bg-ivory-50/85 backdrop-blur-sm px-3.5 py-2 border border-charcoal-900/10 text-[11px] font-mono uppercase tracking-widest text-charcoal-700">
          Featured Demo: {COURTYARD_RESIDENCE.metadata.name} ({COURTYARD_RESIDENCE.metadata.configuration})
        </div>

        <a
          href="#showcase"
          className="pointer-events-auto inline-flex items-center gap-2 px-3.5 py-2 bg-ivory-50/85 backdrop-blur-sm border border-charcoal-900/10 text-[11px] font-mono uppercase tracking-widest text-charcoal-800 hover:text-earth-terracotta transition-colors"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
