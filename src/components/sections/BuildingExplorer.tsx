import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Box,
  Compass,
  Eye,
  Footprints,
  Layers,
  MapPin,
  Moon,
  RotateCcw,
  Sun,
  X,
} from 'lucide-react';
import { COURTYARD_RESIDENCE } from '../../data/courtyardResidence';
import {
  CameraPreset,
  ExplorerMode,
  FloorKey,
  HotspotItem,
  LightingMode,
} from '../../types/project';
import { BuildingCanvas } from '../viewer/BuildingCanvas';
import { MobileWalkInput } from '../../three/cameras/CameraRig';

export const BuildingExplorer: React.FC = () => {
  const [mode, setMode] = useState<ExplorerMode>('exterior');
  const [selectedFloor, setSelectedFloor] = useState<FloorKey>('all');
  const [lightingMode, setLightingMode] = useState<LightingMode>('day');
  const [showHotspots, setShowHotspots] = useState<boolean>(true);
  const [activeHotspot, setActiveHotspot] = useState<HotspotItem | null>(
    COURTYARD_RESIDENCE.hotspots[0]
  );

  const [cameraPreset, setCameraPreset] = useState<CameraPreset>(
    COURTYARD_RESIDENCE.cameras.exterior
  );
  const [presetVersion, setPresetVersion] = useState<number>(0);

  const [walkthroughStartIndex, setWalkthroughStartIndex] = useState<number>(0);
  const [walkthroughVersion, setWalkthroughVersion] = useState<number>(0);

  const mobileInputRef = useRef<MobileWalkInput>({
    forward: 0,
    strafe: 0,
    turn: 0,
  });

  const handleModeChange = (nextMode: ExplorerMode) => {
    setMode(nextMode);
    if (nextMode === 'walkthrough') {
      setSelectedFloor('all');
      setWalkthroughVersion((v) => v + 1);
      return;
    }

    if (nextMode === 'exterior') {
      setCameraPreset(COURTYARD_RESIDENCE.cameras.exterior);
    } else if (nextMode === 'exploded') {
      setSelectedFloor('all');
      setCameraPreset(COURTYARD_RESIDENCE.cameras.exploded);
    } else if (nextMode === 'structural') {
      setCameraPreset(COURTYARD_RESIDENCE.cameras.structural);
    }
    setPresetVersion((v) => v + 1);
  };

  const handleResetCamera = () => {
    if (mode === 'walkthrough') {
      setWalkthroughVersion((v) => v + 1);
      return;
    }
    const preset =
      mode === 'exploded'
        ? COURTYARD_RESIDENCE.cameras.exploded
        : mode === 'structural'
        ? COURTYARD_RESIDENCE.cameras.structural
        : COURTYARD_RESIDENCE.cameras.exterior;
    setCameraPreset(preset);
    setPresetVersion((v) => v + 1);
  };

  const activeFloorInfo =
    COURTYARD_RESIDENCE.floors.find((f) => f.key === selectedFloor) ??
    COURTYARD_RESIDENCE.floors[0];

  const setMobileMove = (key: keyof MobileWalkInput, val: number) => {
    mobileInputRef.current[key] = val;
  };

  return (
    <section
      id="explorer"
      className="py-20 sm:py-24 bg-charcoal-950 text-ivory-50 border-t border-ivory-200/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-earth-ochre block mb-2">
              02 // Interactive 3D Building Explorer
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-ivory-50">
              Spatial &amp; Structural Inspection
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Day / Night Switch */}
            <button
              type="button"
              onClick={() => setLightingMode((m) => (m === 'day' ? 'night' : 'day'))}
              className="inline-flex items-center gap-2 px-4 py-2 border border-ivory-200/20 bg-charcoal-900 hover:border-earth-ochre text-xs font-mono uppercase tracking-wider transition-colors"
            >
              {lightingMode === 'day' ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-earth-ochre" />
                  Night Mode
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-earth-ochre" />
                  Day Mode
                </>
              )}
            </button>

            {/* Hotspots Toggle */}
            <button
              type="button"
              onClick={() => setShowHotspots((s) => !s)}
              disabled={mode === 'walkthrough'}
              className={`inline-flex items-center gap-2 px-4 py-2 border text-xs font-mono uppercase tracking-wider transition-colors disabled:opacity-40 ${
                showHotspots
                  ? 'border-earth-terracotta bg-earth-terracotta/20 text-ivory-50'
                  : 'border-ivory-200/20 bg-charcoal-900 text-concrete-300'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              Hotspots {showHotspots ? 'On' : 'Off'}
            </button>

            {/* Reset Camera */}
            <button
              type="button"
              onClick={handleResetCamera}
              className="inline-flex items-center gap-2 px-4 py-2 border border-ivory-200/20 bg-charcoal-900 hover:border-ivory-50 text-xs font-mono uppercase tracking-wider transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Camera
            </button>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
          {[
            { id: 'exterior', label: 'Exterior View', icon: Compass, desc: '360° Orbit & Zoom' },
            { id: 'exploded', label: 'Exploded View', icon: Layers, desc: 'Separate Floor Levels' },
            { id: 'structural', label: 'Structural View', icon: Box, desc: 'RCC Frame & Footings' },
            { id: 'walkthrough', label: 'Walkthrough Mode', icon: Footprints, desc: 'First-Person Interior' },
          ].map((item) => {
            const Icon = item.icon;
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleModeChange(item.id as ExplorerMode)}
                className={`flex items-center gap-3 p-3.5 text-left border transition-all ${
                  active
                    ? 'bg-ivory-50 text-charcoal-950 border-ivory-50'
                    : 'bg-charcoal-900/70 text-ivory-100 border-ivory-200/15 hover:border-ivory-200/40'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-earth-terracotta' : 'text-earth-ochre'}`} />
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider font-medium">
                    {item.label}
                  </div>
                  <div className={`text-[11px] ${active ? 'text-charcoal-600' : 'text-concrete-400'}`}>
                    {item.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Viewer Frame */}
        <div className="relative h-[540px] sm:h-[640px] w-full border border-ivory-200/15 bg-charcoal-900 overflow-hidden">
          <BuildingCanvas
            project={COURTYARD_RESIDENCE}
            selectedFloor={selectedFloor}
            exploded={mode === 'exploded'}
            structuralOnly={mode === 'structural'}
            lightingMode={lightingMode}
            cameraPreset={cameraPreset}
            presetVersion={presetVersion}
            showHotspots={showHotspots && mode !== 'structural'}
            activeHotspotId={activeHotspot?.id ?? null}
            onSelectHotspot={(hs) => setActiveHotspot(hs)}
            walkthroughActive={mode === 'walkthrough'}
            walkthroughStartIndex={walkthroughStartIndex}
            walkthroughVersion={walkthroughVersion}
            mobileInputRef={mobileInputRef}
          />

          {/* Structural View Illustrative Disclaimer */}
          {mode === 'structural' && (
            <div className="absolute top-4 left-4 right-4 sm:right-auto sm:max-w-md z-20 bg-charcoal-950/92 border border-earth-ochre/60 px-4 py-3 flex items-start gap-2.5 text-xs">
              <AlertTriangle className="w-4 h-4 text-earth-ochre shrink-0 mt-0.5" />
              <div>
                <span className="font-mono uppercase tracking-wider text-earth-ochre block text-[10px]">
                  Illustrative Structural Model
                </span>
                <p className="text-ivory-200 mt-0.5">
                  Displays conceptual footings, columns, beams, and slabs. Not a verified or stamped structural engineering design.
                </p>
              </div>
            </div>
          )}

          {/* Walkthrough HUD & Exit Controls */}
          {mode === 'walkthrough' && (
            <>
              <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
                <div className="pointer-events-auto bg-charcoal-950/90 border border-ivory-200/20 px-4 py-2.5 flex flex-wrap items-center gap-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-earth-ochre">
                    Walkthrough Active
                  </span>
                  <span className="text-xs text-ivory-200 hidden sm:inline">
                    WASD / Arrows to move • Drag mouse to look
                  </span>
                  <div className="flex items-center gap-1.5">
                    {COURTYARD_RESIDENCE.walkthrough.starts.map((st, idx) => (
                      <button
                        key={st.label}
                        type="button"
                        onClick={() => {
                          setWalkthroughStartIndex(idx);
                          setWalkthroughVersion((v) => v + 1);
                        }}
                        className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider border transition-colors ${
                          walkthroughStartIndex === idx
                            ? 'bg-earth-terracotta border-earth-terracotta text-ivory-50'
                            : 'bg-charcoal-900 border-ivory-200/20 text-ivory-200 hover:border-ivory-50'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleModeChange('exterior')}
                  className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2.5 bg-earth-terracotta text-ivory-50 text-xs font-mono uppercase tracking-wider hover:bg-earth-terracotta/90 shadow-lg"
                >
                  <X className="w-4 h-4" />
                  Exit Walkthrough
                </button>
              </div>

              {/* Touch-Friendly Mobile / On-Screen Navigation Pad */}
              <div className="absolute bottom-4 left-4 z-20 flex items-end gap-4">
                <div className="grid grid-cols-3 gap-1 bg-charcoal-950/85 p-2 border border-ivory-200/20">
                  <div />
                  <button
                    type="button"
                    aria-label="Move Forward"
                    onPointerDown={() => setMobileMove('forward', 1)}
                    onPointerUp={() => setMobileMove('forward', 0)}
                    onPointerLeave={() => setMobileMove('forward', 0)}
                    className="w-10 h-10 flex items-center justify-center bg-charcoal-800 hover:bg-earth-terracotta text-ivory-50 border border-ivory-200/15 select-none"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <div />
                  <button
                    type="button"
                    aria-label="Strafe Left"
                    onPointerDown={() => setMobileMove('strafe', -1)}
                    onPointerUp={() => setMobileMove('strafe', 0)}
                    onPointerLeave={() => setMobileMove('strafe', 0)}
                    className="w-10 h-10 flex items-center justify-center bg-charcoal-800 hover:bg-earth-terracotta text-ivory-50 border border-ivory-200/15 select-none"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move Backward"
                    onPointerDown={() => setMobileMove('forward', -1)}
                    onPointerUp={() => setMobileMove('forward', 0)}
                    onPointerLeave={() => setMobileMove('forward', 0)}
                    className="w-10 h-10 flex items-center justify-center bg-charcoal-800 hover:bg-earth-terracotta text-ivory-50 border border-ivory-200/15 select-none"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Strafe Right"
                    onPointerDown={() => setMobileMove('strafe', 1)}
                    onPointerUp={() => setMobileMove('strafe', 0)}
                    onPointerLeave={() => setMobileMove('strafe', 0)}
                    className="w-10 h-10 flex items-center justify-center bg-charcoal-800 hover:bg-earth-terracotta text-ivory-50 border border-ivory-200/15 select-none"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Selected Hotspot Detail Card */}
          {showHotspots && activeHotspot && mode !== 'walkthrough' && mode !== 'structural' && (
            <div className="absolute bottom-4 right-4 z-20 w-80 max-w-[calc(100%-2rem)] bg-charcoal-950/92 backdrop-blur-md border border-ivory-200/20 p-4 text-ivory-50">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-earth-ochre block">
                    {activeHotspot.category} • {activeHotspot.floor}
                  </span>
                  <h3 className="font-display text-xl text-ivory-50 leading-tight mt-0.5">
                    {activeHotspot.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveHotspot(null)}
                  aria-label="Close hotspot details"
                  className="text-concrete-400 hover:text-ivory-50 p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-concrete-200 leading-relaxed mb-3">
                {activeHotspot.summary}
              </p>
              <ul className="space-y-1 border-t border-ivory-200/10 pt-2.5">
                {activeHotspot.specs.map((sp, i) => (
                  <li key={i} className="text-[11px] font-mono text-concrete-300 flex items-center gap-2">
                    <span className="w-1 h-1 bg-earth-terracotta" />
                    {sp}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Floor Selection Bar */}
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 flex flex-wrap gap-2">
            {COURTYARD_RESIDENCE.floors.map((floor) => {
              const active = selectedFloor === floor.key;
              return (
                <button
                  key={floor.key}
                  type="button"
                  disabled={mode === 'exploded' || mode === 'walkthrough'}
                  onClick={() => setSelectedFloor(floor.key)}
                  className={`flex-1 min-w-[130px] px-4 py-3 text-left border transition-colors disabled:opacity-40 ${
                    active
                      ? 'bg-earth-terracotta border-earth-terracotta text-ivory-50'
                      : 'bg-charcoal-900 border-ivory-200/15 text-ivory-200 hover:border-ivory-200/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-wider font-medium">
                      {floor.label}
                    </span>
                    <Eye className="w-3.5 h-3.5 opacity-70" />
                  </div>
                  <span className="block text-[11px] font-mono opacity-80 mt-1">
                    {floor.elevation}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 bg-charcoal-900 border border-ivory-200/15 px-5 py-3 flex flex-col justify-center">
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-earth-ochre mb-1">
              <span>Active Level: {activeFloorInfo.label}</span>
              <span>{activeFloorInfo.area}</span>
            </div>
            <p className="text-xs text-concrete-300 truncate">
              Spaces: {activeFloorInfo.rooms.join(' • ')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
