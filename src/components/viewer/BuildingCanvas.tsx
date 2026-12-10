import React, { Component, ErrorInfo, ReactNode, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Html, useProgress } from '@react-three/drei';
import {
  BlueprintStage,
  CameraPreset,
  FloorKey,
  HotspotItem,
  LightingMode,
  ProjectConfig,
} from '../../types/project';
import { ProceduralHouse } from '../../three/models/ProceduralHouse';
import { GlbHouseLoader } from '../../three/models/GlbHouseLoader';
import { EnvironmentLighting } from '../../three/lighting/EnvironmentLighting';
import { CameraRig, MobileWalkInput } from '../../three/cameras/CameraRig';
import { HotspotsOverlay } from '../../three/interactions/HotspotsOverlay';

let cachedWebGLSupport: boolean | null = null;

function isWebGLAvailable(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    cachedWebGLSupport = !!gl;
    if (gl && 'getExtension' in gl) {
      (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context')?.loseContext();
    }
    return cachedWebGLSupport;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('3D Viewer Error:', error, info);
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const LoaderOverlay: React.FC = () => {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="px-4 py-3 bg-charcoal-950/90 text-ivory-50 border border-ivory-200/20 text-xs font-mono tracking-widest uppercase">
        Loading 3D Model {Math.round(progress)}%
      </div>
    </Html>
  );
};

interface BuildingCanvasProps {
  project: ProjectConfig;
  selectedFloor: FloorKey;
  exploded: boolean;
  structuralOnly: boolean;
  lightingMode: LightingMode;
  blueprintMode?: BlueprintStage;
  cameraPreset: CameraPreset;
  presetVersion: number;
  autoRotate?: boolean;
  showHotspots?: boolean;
  activeHotspotId?: string | null;
  onSelectHotspot?: (hotspot: HotspotItem) => void;
  walkthroughActive?: boolean;
  walkthroughStartIndex?: number;
  walkthroughVersion?: number;
  mobileInputRef?: React.MutableRefObject<MobileWalkInput>;
  className?: string;
}

export const BuildingCanvas: React.FC<BuildingCanvasProps> = ({
  project,
  selectedFloor,
  exploded,
  structuralOnly,
  lightingMode,
  blueprintMode = 'completed',
  cameraPreset,
  presetVersion,
  autoRotate = false,
  showHotspots = false,
  activeHotspotId = null,
  onSelectHotspot,
  walkthroughActive = false,
  walkthroughStartIndex = 0,
  walkthroughVersion = 0,
  mobileInputRef,
  className = 'w-full h-full',
}) => {
  const [webglSupported, setWebglSupported] = useState(true);
  const [inView, setInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
  }, []);

  // Only keep a WebGL context alive when this viewer is near/inside the viewport
  // so multiple 3D sections on the page never exhaust browser WebGL context limits.
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '350px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const fallbackView = (
    <div className="w-full h-full flex flex-col items-center justify-center bg-ivory-100 p-6 text-center">
      <img
        src={project.model.fallbackImagePath}
        alt={project.metadata.name}
        className="max-w-lg w-full h-auto border border-charcoal-900/15 mb-4"
      />
      <p className="text-xs font-mono uppercase tracking-widest text-charcoal-600">
        WebGL is unavailable on this device — showing static architectural illustration.
      </p>
    </div>
  );

  if (!webglSupported) {
    return fallbackView;
  }

  const startPose =
    project.walkthrough.starts[walkthroughStartIndex] ?? project.walkthrough.starts[0];

  return (
    <div ref={containerRef} className={className}>
      {inView ? (
        <CanvasErrorBoundary fallback={fallbackView}>
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{
              position: cameraPreset.position,
              fov: 44,
              near: 0.1,
              far: 120,
            }}
            gl={{ antialias: true, powerPreference: 'high-performance' }}
          >
          <EnvironmentLighting mode={lightingMode} />

          <Suspense fallback={<LoaderOverlay />}>
            {project.model.sourceType === 'glb' && project.model.glbPath ? (
              <GlbHouseLoader
                glbPath={project.model.glbPath}
                nodeMappings={project.model.nodeMappings}
                selectedFloor={selectedFloor}
                exploded={exploded}
                structuralOnly={structuralOnly}
              />
            ) : (
              <ProceduralHouse
                selectedFloor={selectedFloor}
                exploded={exploded}
                structuralOnly={structuralOnly}
                lightingMode={lightingMode}
                blueprintMode={blueprintMode}
              />
            )}

            {showHotspots && onSelectHotspot && !walkthroughActive && blueprintMode === 'completed' && (
              <HotspotsOverlay
                hotspots={project.hotspots}
                selectedFloor={selectedFloor}
                activeHotspotId={activeHotspotId}
                onSelectHotspot={onSelectHotspot}
                exploded={exploded}
              />
            )}

            {!exploded && blueprintMode !== 'plan' && (
              <ContactShadows
                position={[0, -0.02, 0]}
                opacity={lightingMode === 'night' ? 0.15 : 0.35}
                scale={24}
                blur={2.2}
                far={10}
              />
            )}
          </Suspense>

          <CameraRig
            preset={cameraPreset}
            presetVersion={presetVersion}
            autoRotate={autoRotate}
            walkthroughActive={walkthroughActive}
            walkthroughStart={startPose}
            walkthroughVersion={walkthroughVersion}
            walkableBounds={project.walkthrough.walkableBounds}
            colliders={project.walkthrough.colliders}
            moveSpeed={project.walkthrough.moveSpeed}
            mobileInputRef={mobileInputRef}
          />
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-ivory-100/60 text-xs font-mono uppercase tracking-widest text-charcoal-500">
          3D Viewport Paused (Scroll into view to resume)
        </div>
      )}
    </div>
  );
};
