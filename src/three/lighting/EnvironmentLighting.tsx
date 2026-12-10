import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { LightingMode } from '../../types/project';

interface EnvironmentLightingProps {
  mode: LightingMode;
  dayBackground?: string;
  nightBackground?: string;
}

export const EnvironmentLighting: React.FC<EnvironmentLightingProps> = ({
  mode,
  dayBackground = '#EFECE4',
  nightBackground = '#111214',
}) => {
  const { scene } = useThree();
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);

  const colors = useMemo(
    () => ({
      dayBg: new THREE.Color(dayBackground),
      nightBg: new THREE.Color(nightBackground),
      daySun: new THREE.Color('#FFF8EC'),
      nightMoon: new THREE.Color('#7C96B8'),
      daySky: new THREE.Color('#FAF9F6'),
      nightSky: new THREE.Color('#1B2230'),
      currentBg: new THREE.Color(dayBackground),
    }),
    [dayBackground, nightBackground]
  );

  useFrame((_, delta) => {
    const t = Math.min(delta * 3.5, 1);
    const isNight = mode === 'night';

    colors.currentBg.lerp(isNight ? colors.nightBg : colors.dayBg, t);
    scene.background = colors.currentBg;

    if (dirLightRef.current) {
      dirLightRef.current.intensity = THREE.MathUtils.lerp(
        dirLightRef.current.intensity,
        isNight ? 0.55 : 2.1,
        t
      );
      dirLightRef.current.color.lerp(isNight ? colors.nightMoon : colors.daySun, t);
    }

    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = THREE.MathUtils.lerp(
        hemiLightRef.current.intensity,
        isNight ? 0.25 : 0.75,
        t
      );
      hemiLightRef.current.color.lerp(isNight ? colors.nightSky : colors.daySky, t);
    }

    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        isNight ? 0.18 : 0.45,
        t
      );
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.45} />
      <hemisphereLight ref={hemiLightRef} args={['#FAF9F6', '#9C9486', 0.75]} />
      <directionalLight
        ref={dirLightRef}
        position={[14, 18, 12]}
        intensity={2.1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={55}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0004}
      />
    </>
  );
};
