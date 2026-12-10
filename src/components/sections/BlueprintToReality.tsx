import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Maximize2, X } from 'lucide-react';
import { COURTYARD_RESIDENCE } from '../../data/courtyardResidence';
import { BlueprintStage, CameraPreset } from '../../types/project';
import { BuildingCanvas } from '../viewer/BuildingCanvas';

gsap.registerPlugin(ScrollTrigger);

const STAGES: {
  id: BlueprintStage;
  step: string;
  title: string;
  description: string;
  preset: CameraPreset;
}[] = [
  {
    id: 'plan',
    step: '01',
    title: '2D Architectural Floor Plan',
    description:
      'Dimensional spatial zoning, structural column grid alignment, setbacks, and courtyard circulation established on the drawing board.',
    preset: COURTYARD_RESIDENCE.cameras.blueprint,
  },
  {
    id: 'structure',
    step: '02',
    title: '3D Structural Framework',
    description:
      'Isolated footings, plinth tie beams, RCC columns, and two-way slabs translated directly from the same 4×4 grid.',
    preset: COURTYARD_RESIDENCE.cameras.structural,
  },
  {
    id: 'completed',
    step: '03',
    title: 'Completed Textured Building',
    description:
      'Masonry infill, lime-stucco plaster, Burma teak louvers, laminated glass balustrades, and tropical landscaping bring the structure to life.',
    preset: COURTYARD_RESIDENCE.cameras.exterior,
  },
];

export const BlueprintToReality: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [stage, setStage] = useState<BlueprintStage>('plan');
  const [presetVersion, setPresetVersion] = useState(0);
  const [manualOverride, setManualOverride] = useState(false);
  const [blueprintModalOpen, setBlueprintModalOpen] = useState(false);
  const [activeSheet, setActiveSheet] = useState<'ground' | 'first'>('ground');

  useEffect(() => {
    if (!sectionRef.current || manualOverride) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top center',
        end: 'bottom center',
        onUpdate: (self) => {
          const p = self.progress;
          const nextStage: BlueprintStage =
            p < 0.33 ? 'plan' : p < 0.68 ? 'structure' : 'completed';
          setStage((prev) => {
            if (prev !== nextStage) {
              setPresetVersion((v) => v + 1);
            }
            return nextStage;
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [manualOverride]);

  const handleManualStage = (next: BlueprintStage) => {
    setManualOverride(true);
    setStage(next);
    setPresetVersion((v) => v + 1);
  };

  const activeStageObj = STAGES.find((s) => s.id === stage) ?? STAGES[0];

  return (
    <section
      ref={sectionRef}
      id="blueprint"
      className="py-20 sm:py-28 bg-ivory-100 border-t border-charcoal-900/10 arch-grid"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-earth-terracotta block mb-2">
              03 // Blueprint to Reality
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-charcoal-950 tracking-tight">
              Consistent Geometry Across Every Stage
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setBlueprintModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-charcoal-900 text-ivory-50 text-xs font-mono uppercase tracking-[0.15em] hover:bg-earth-terracotta transition-colors self-start md:self-auto"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Expand 2D Blueprint
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Stage Controls */}
          <div className="lg:col-span-5 space-y-4">
            {STAGES.map((item) => {
              const isActive = stage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleManualStage(item.id)}
                  className={`w-full text-left p-6 border transition-all ${
                    isActive
                      ? 'bg-ivory-50 border-charcoal-950 shadow-sm'
                      : 'bg-ivory-100/60 border-charcoal-900/15 hover:border-charcoal-900/40 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-earth-terracotta">
                      Stage {item.step}
                    </span>
                    {isActive && (
                      <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 bg-charcoal-950 text-ivory-50">
                        Active
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-2xl text-charcoal-950 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed">
                    {item.description}
                  </p>
                </button>
              );
            })}

            {manualOverride && (
              <button
                type="button"
                onClick={() => setManualOverride(false)}
                className="text-[11px] font-mono uppercase tracking-widest text-charcoal-600 hover:text-earth-terracotta underline"
              >
                Re-enable scroll-driven transition
              </button>
            )}
          </div>

          {/* Unified 3D Geometry Canvas */}
          <div className="lg:col-span-7 h-[460px] sm:h-[540px] border border-charcoal-900/15 bg-ivory-50 relative overflow-hidden">
            <BuildingCanvas
              project={COURTYARD_RESIDENCE}
              selectedFloor="all"
              exploded={false}
              structuralOnly={stage === 'structure'}
              lightingMode="day"
              blueprintMode={stage}
              cameraPreset={activeStageObj.preset}
              presetVersion={presetVersion}
            />
            <div className="absolute bottom-3 left-3 bg-ivory-50/90 border border-charcoal-900/15 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-charcoal-800">
              {activeStageObj.title}
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Blueprint Modal */}
      {blueprintModalOpen && (
        <div className="fixed inset-0 z-50 bg-charcoal-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8">
          <div className="bg-ivory-50 border border-charcoal-900/20 max-w-4xl w-full max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-charcoal-900/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-widest text-earth-terracotta">
                  Architectural Blueprints (Demo)
                </span>
                <div className="flex border border-charcoal-900/20">
                  <button
                    type="button"
                    onClick={() => setActiveSheet('ground')}
                    className={`px-3 py-1 text-xs font-mono uppercase ${
                      activeSheet === 'ground'
                        ? 'bg-charcoal-900 text-ivory-50'
                        : 'bg-ivory-50 text-charcoal-700'
                    }`}
                  >
                    Ground Floor (A-101)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSheet('first')}
                    className={`px-3 py-1 text-xs font-mono uppercase ${
                      activeSheet === 'first'
                        ? 'bg-charcoal-900 text-ivory-50'
                        : 'bg-ivory-50 text-charcoal-700'
                    }`}
                  >
                    First Floor (A-102)
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBlueprintModalOpen(false)}
                aria-label="Close blueprint modal"
                className="p-1.5 text-charcoal-700 hover:text-charcoal-950"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-auto flex-1 bg-ivory-100 flex flex-col items-center">
              <img
                src={
                  activeSheet === 'ground'
                    ? COURTYARD_RESIDENCE.blueprints.groundFloorSvg
                    : COURTYARD_RESIDENCE.blueprints.firstFloorSvg
                }
                alt={`${activeSheet} floor plan`}
                className="max-w-full h-auto border border-charcoal-900/15 bg-ivory-50"
              />
              <p className="mt-3 text-xs font-mono text-charcoal-600 text-center">
                {COURTYARD_RESIDENCE.blueprints.notes}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
