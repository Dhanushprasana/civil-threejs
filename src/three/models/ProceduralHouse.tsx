import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { createArchitecturalMaterials } from '../materials/architecturalMaterials';
import { FloorKey, LightingMode } from '../../types/project';

interface ProceduralHouseProps {
  selectedFloor: FloorKey;
  exploded: boolean;
  structuralOnly: boolean;
  lightingMode: LightingMode;
  blueprintMode?: 'plan' | 'structure' | 'completed';
}

const COLUMN_X = [-4.55, -0.4, 1.4, 4.55];
const COLUMN_Z = [-4.85, -1.1, 1.8, 4.85];

export const ProceduralHouse: React.FC<ProceduralHouseProps> = ({
  selectedFloor,
  exploded,
  structuralOnly,
  lightingMode,
  blueprintMode = 'completed',
}) => {
  const mats = useMemo(() => createArchitecturalMaterials(), []);

  useEffect(() => {
    return () => {
      mats.dispose();
    };
  }, [mats]);

  const foundationRef = useRef<THREE.Group>(null);
  const groundRef = useRef<THREE.Group>(null);
  const firstRef = useRef<THREE.Group>(null);
  const roofRef = useRef<THREE.Group>(null);

  const isStructural = structuralOnly || blueprintMode === 'structure';
  const isPlanOnly = blueprintMode === 'plan';

  const showFoundation =
    !isPlanOnly && (selectedFloor === 'all' || selectedFloor === 'ground' || isStructural);
  const showGround =
    !isPlanOnly && (selectedFloor === 'all' || selectedFloor === 'ground' || isStructural);
  const showFirst =
    !isPlanOnly && (selectedFloor === 'all' || selectedFloor === 'first' || isStructural);
  const showRoof =
    !isPlanOnly && (selectedFloor === 'all' || selectedFloor === 'terrace' || isStructural);
  const showLandscaping = !isPlanOnly && !isStructural && (selectedFloor === 'all' || selectedFloor === 'ground');

  // Smooth exploded-view Y offsets and night emissive intensity
  useFrame((_, delta) => {
    const t = Math.min(delta * 5, 1);
    const targetFoundY = exploded ? -1.7 : 0;
    const targetGroundY = 0;
    const targetFirstY = exploded ? 2.4 : 0;
    const targetRoofY = exploded ? 4.8 : 0;

    if (foundationRef.current) {
      foundationRef.current.position.y = THREE.MathUtils.lerp(foundationRef.current.position.y, targetFoundY, t);
    }
    if (groundRef.current) {
      groundRef.current.position.y = THREE.MathUtils.lerp(groundRef.current.position.y, targetGroundY, t);
    }
    if (firstRef.current) {
      firstRef.current.position.y = THREE.MathUtils.lerp(firstRef.current.position.y, targetFirstY, t);
    }
    if (roofRef.current) {
      roofRef.current.position.y = THREE.MathUtils.lerp(roofRef.current.position.y, targetRoofY, t);
    }

    const targetGlow = lightingMode === 'night' ? 2.2 : 0.08;
    mats.warmGlow.emissiveIntensity = THREE.MathUtils.lerp(mats.warmGlow.emissiveIntensity, targetGlow, t);
  });

  const colMat = isStructural ? mats.structColumn : mats.concreteExposed;
  const beamMat = isStructural ? mats.structBeam : mats.concreteExposed;
  const slabMat = isStructural ? mats.structSlab : mats.concreteExposed;
  const footMat = isStructural ? mats.structFooting : mats.concreteDark;

  return (
    <group name="The_Courtyard_Residence">
      {/* 2D Blueprint Plan Plane (shown in Blueprint-to-Reality 'plan' stage) */}
      {isPlanOnly && (
        <group position={[0, 0.05, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[14.4, 16.8]} />
            <meshStandardMaterial color="#FAF9F6" roughness={0.95} />
          </mesh>
          {/* Architectural footprint outline */}
          <lineSegments position={[0, 0.02, 0]}>
            <edgesGeometry args={[new THREE.BoxGeometry(9.4, 0.01, 10.0)]} />
            <lineBasicMaterial color="#1C1B18" />
          </lineSegments>
          {/* Inner room partitions in 2D */}
          {[
            { pos: [-2.5, 0.03, 3.3], size: [4.1, 0.02, 3.0] },
            { pos: [2.95, 0.03, 3.3], size: [3.1, 0.02, 3.0] },
            { pos: [0.5, 0.03, 0.35], size: [1.8, 0.02, 2.9] },
            { pos: [-2.5, 0.03, -3.0], size: [4.1, 0.02, 3.7] },
            { pos: [2.95, 0.03, -3.0], size: [3.1, 0.02, 3.7] },
          ].map((room, i) => (
            <lineSegments key={i} position={room.pos as [number, number, number]}>
              <edgesGeometry args={[new THREE.BoxGeometry(...(room.size as [number, number, number]))]} />
              <lineBasicMaterial color={i === 2 ? '#5A614A' : '#A65D43'} />
            </lineSegments>
          ))}
          {/* Column grid markers */}
          {COLUMN_X.map((cx) =>
            COLUMN_Z.map((cz) => (
              <mesh key={`pcol-${cx}-${cz}`} position={[cx, 0.04, cz]}>
                <boxGeometry args={[0.28, 0.04, 0.38]} />
                <meshBasicMaterial color="#1C1B18" />
              </mesh>
            ))
          )}
        </group>
      )}

      {/* ===================== FOUNDATION GROUP ===================== */}
      <group ref={foundationRef} name="Foundation_Group" visible={showFoundation}>
        {/* Isolated Stepped Footings at every column */}
        {COLUMN_X.map((cx) =>
          COLUMN_Z.map((cz) => (
            <group key={`foot-${cx}-${cz}`} position={[cx, -0.45, cz]}>
              {/* PCC Bed */}
              <mesh position={[0, -0.35, 0]} material={mats.concreteDark} receiveShadow>
                <boxGeometry args={[1.3, 0.1, 1.3]} />
              </mesh>
              {/* Lower Footing Pad */}
              <mesh position={[0, -0.18, 0]} material={footMat} castShadow receiveShadow>
                <boxGeometry args={[1.1, 0.24, 1.1]} />
              </mesh>
              {/* Upper Pedestal */}
              <mesh position={[0, 0.12, 0]} material={footMat} castShadow receiveShadow>
                <boxGeometry args={[0.45, 0.38, 0.45]} />
              </mesh>
            </group>
          ))
        )}

        {/* Plinth Tie Beams */}
        <group name="Plinth_Beams">
          {COLUMN_Z.map((cz) => (
            <mesh key={`pbx-${cz}`} position={[0, 0.15, cz]} material={beamMat} castShadow receiveShadow>
              <boxGeometry args={[9.4, 0.3, 0.26]} />
            </mesh>
          ))}
          {COLUMN_X.map((cx) => (
            <mesh key={`pbz-${cx}`} position={[cx, 0.15, 0]} material={beamMat} castShadow receiveShadow>
              <boxGeometry args={[0.26, 0.3, 9.95]} />
            </mesh>
          ))}
        </group>

        {/* Plinth Slab */}
        <mesh position={[0, 0.37, 0]} material={slabMat} receiveShadow castShadow>
          <boxGeometry args={[9.5, 0.16, 10.1]} />
        </mesh>

        {exploded && (
          <Html position={[-5.8, -0.2, 4.5]} center distanceFactor={18}>
            <div className="px-2.5 py-1 bg-charcoal-950/90 text-ivory-50 text-[10px] font-mono tracking-widest uppercase whitespace-nowrap border border-ivory-200/20">
              01 // Foundation &amp; Plinth
            </div>
          </Html>
        )}
      </group>

      {/* ===================== GROUND FLOOR GROUP ===================== */}
      <group ref={groundRef} name="Ground_Floor_Group" visible={showGround}>
        {/* Ground Floor Columns */}
        <group name="Structural_Columns_Group">
          {COLUMN_X.map((cx) =>
            COLUMN_Z.map((cz) => (
              <mesh key={`gcol-${cx}-${cz}`} position={[cx, 2.15, cz]} material={colMat} castShadow receiveShadow>
                <boxGeometry args={[0.26, 3.4, 0.34]} />
              </mesh>
            ))
          )}
        </group>

        {/* Ground Floor Roof Beams */}
        <group name="Structural_Beams_Group">
          {COLUMN_Z.map((cz) => (
            <mesh key={`gbx-${cz}`} position={[0, 3.72, cz]} material={beamMat} castShadow receiveShadow>
              <boxGeometry args={[9.4, 0.32, 0.26]} />
            </mesh>
          ))}
          {COLUMN_X.map((cx) => (
            <mesh key={`gbz-${cx}`} position={[cx, 3.72, 0]} material={beamMat} castShadow receiveShadow>
              <boxGeometry args={[0.26, 0.32, 9.95]} />
            </mesh>
          ))}
        </group>

        {/* Architectural Finishes, Walls, Doors, Furniture (hidden in Structural Only mode) */}
        {!isStructural && (
          <>
            {/* Kota Stone Ground Flooring (excluding courtyard planter) */}
            <mesh position={[0, 0.46, 0]} material={mats.kotaStone} receiveShadow>
              <boxGeometry args={[9.2, 0.03, 9.8]} />
            </mesh>

            {/* Car Porch Flamed Granite Paving */}
            <mesh position={[3.0, 0.47, 3.4]} material={mats.granitePaver} receiveShadow>
              <boxGeometry args={[3.1, 0.03, 3.2]} />
            </mesh>

            {/* Exterior Walls Group */}
            <group name="Exterior_Walls_Group">
              {/* West Wall (with large living window opening) */}
              <mesh position={[-4.65, 2.15, -2.5]} material={mats.ivoryStucco} castShadow receiveShadow>
                <boxGeometry args={[0.23, 3.4, 5.0]} />
              </mesh>
              <mesh position={[-4.65, 1.0, 2.5]} material={mats.ivoryStucco} castShadow receiveShadow>
                <boxGeometry args={[0.23, 1.1, 5.0]} />
              </mesh>
              <mesh position={[-4.65, 3.45, 2.5]} material={mats.ivoryStucco} castShadow receiveShadow>
                <boxGeometry args={[0.23, 0.8, 5.0]} />
              </mesh>
              <mesh position={[-4.65, 2.15, 4.55]} material={mats.ivoryStucco} castShadow receiveShadow>
                <boxGeometry args={[0.23, 3.4, 0.9]} />
              </mesh>

              {/* North (Rear) Wall */}
              <mesh position={[0, 2.15, -4.9]} material={mats.ivoryStucco} castShadow receiveShadow>
                <boxGeometry args={[9.3, 3.4, 0.23]} />
              </mesh>

              {/* East Wall */}
              <mesh position={[4.65, 2.15, -1.6]} material={mats.ivoryStucco} castShadow receiveShadow>
                <boxGeometry args={[0.23, 3.4, 6.6]} />
              </mesh>

              {/* South (Front) Living Wall around Main Door (door opening X: -1.8 to -0.6) */}
              <mesh position={[-3.25, 2.15, 4.88]} material={mats.ivoryStucco} castShadow receiveShadow>
                <boxGeometry args={[2.9, 3.4, 0.23]} />
              </mesh>
              <mesh position={[-1.2, 3.35, 4.88]} material={mats.ivoryStucco} castShadow receiveShadow>
                <boxGeometry args={[1.2, 1.0, 0.23]} />
              </mesh>
              <mesh position={[0.4, 2.15, 4.88]} material={mats.concreteExposed} castShadow receiveShadow>
                <boxGeometry args={[2.0, 3.4, 0.23]} />
              </mesh>
            </group>

            {/* Interior Walls Group */}
            <group name="Interior_Walls_Group">
              {/* Guest Bedroom Partition */}
              <mesh position={[-2.6, 2.15, -1.15]} material={mats.ivoryStucco} castShadow receiveShadow>
                <boxGeometry args={[4.0, 3.4, 0.14]} />
              </mesh>
              {/* Kitchen Rear Partition */}
              <mesh position={[2.95, 2.15, -1.8]} material={mats.ivoryStucco} castShadow receiveShadow>
                <boxGeometry args={[3.1, 3.4, 0.14]} />
              </mesh>
            </group>

            {/* Doors & Windows Group */}
            <group name="Doors_Windows_Group">
              {/* Teak Main Entrance Door */}
              <mesh position={[-1.2, 1.65, 4.88]} material={mats.teakWood} castShadow>
                <boxGeometry args={[1.15, 2.4, 0.08]} />
              </mesh>
              {/* Door Handle */}
              <mesh position={[-0.75, 1.55, 4.94]} material={mats.charcoalMetal}>
                <boxGeometry args={[0.04, 0.35, 0.04]} />
              </mesh>

              {/* Living Room West Glazing */}
              <mesh position={[-4.65, 2.3, 2.05]} material={mats.glass}>
                <boxGeometry args={[0.04, 1.5, 4.1]} />
              </mesh>
              {/* Mullions */}
              {[0.5, 2.05, 3.6].map((mz, idx) => (
                <mesh key={`mull-${idx}`} position={[-4.65, 2.3, mz]} material={mats.charcoalMetal}>
                  <boxGeometry args={[0.08, 1.5, 0.05]} />
                </mesh>
              ))}
            </group>

            {/* Central Tropical Courtyard */}
            <group position={[0.5, 0.48, 0.35]}>
              <mesh position={[0, 0.06, 0]} material={mats.soilPebble} receiveShadow>
                <boxGeometry args={[1.6, 0.12, 2.6]} />
              </mesh>
              <mesh position={[0, 0.12, 0]} material={mats.charcoalMetal}>
                <boxGeometry args={[1.68, 0.04, 2.68]} />
              </mesh>
              {/* Courtyard Tree */}
              <mesh position={[0, 1.3, 0]} material={mats.teakWood} castShadow>
                <cylinderGeometry args={[0.06, 0.09, 2.4, 8]} />
              </mesh>
              <mesh position={[0, 2.6, 0]} material={mats.foliage} castShadow>
                <icosahedronGeometry args={[0.75, 1]} />
              </mesh>
              <mesh position={[0.35, 2.2, 0.25]} material={mats.foliage} castShadow>
                <icosahedronGeometry args={[0.48, 1]} />
              </mesh>
            </group>

            {/* Staircase Connecting Ground & First Floor */}
            <group name="Staircase" position={[-1.0, 0.48, -0.3]}>
              {Array.from({ length: 12 }).map((_, i) => (
                <mesh
                  key={`step-${i}`}
                  position={[0, 0.14 + i * 0.28, -0.7 + i * 0.26]}
                  material={mats.teakWood}
                  castShadow
                  receiveShadow
                >
                  <boxGeometry args={[0.95, 0.06, 0.26]} />
                </mesh>
              ))}
              {/* Steel Stringers */}
              <mesh position={[-0.45, 1.75, 0.7]} rotation={[0.82, 0, 0]} material={mats.charcoalMetal}>
                <boxGeometry args={[0.05, 0.12, 4.4]} />
              </mesh>
              <mesh position={[0.45, 1.75, 0.7]} rotation={[0.82, 0, 0]} material={mats.charcoalMetal}>
                <boxGeometry args={[0.05, 0.12, 4.4]} />
              </mesh>
            </group>

            {/* Interior Furniture Group */}
            <group name="Furniture_Group">
              {/* Living Room Sofa */}
              <group position={[-2.6, 0.48, 2.05]}>
                <mesh position={[0, 0.22, 0]} material={mats.fabricNeutral} castShadow receiveShadow>
                  <boxGeometry args={[2.1, 0.42, 0.9]} />
                </mesh>
                <mesh position={[0, 0.5, -0.35]} material={mats.fabricNeutral} castShadow>
                  <boxGeometry args={[2.1, 0.45, 0.2]} />
                </mesh>
                {/* Accent Cushion */}
                <mesh position={[-0.65, 0.5, -0.15]} material={mats.fabricAccent} castShadow>
                  <boxGeometry args={[0.38, 0.35, 0.14]} />
                </mesh>
                {/* Coffee Table */}
                <mesh position={[0, 0.2, 1.1]} material={mats.teakWood} castShadow>
                  <boxGeometry args={[1.1, 0.08, 0.65]} />
                </mesh>
              </group>

              {/* Dining Table & Chairs */}
              <group position={[2.3, 0.48, -0.6]}>
                <mesh position={[0, 0.72, 0]} material={mats.teakWood} castShadow>
                  <boxGeometry args={[1.7, 0.07, 0.95]} />
                </mesh>
                {[-0.7, 0.7].map((lx) =>
                  [-0.35, 0.35].map((lz) => (
                    <mesh key={`dleg-${lx}-${lz}`} position={[lx, 0.36, lz]} material={mats.charcoalMetal}>
                      <boxGeometry args={[0.06, 0.72, 0.06]} />
                    </mesh>
                  ))
                )}
                {/* Chairs */}
                {[-0.45, 0.45].map((cx) => (
                  <React.Fragment key={`ch-${cx}`}>
                    <mesh position={[cx, 0.42, -0.68]} material={mats.fabricNeutral} castShadow>
                      <boxGeometry args={[0.42, 0.45, 0.42]} />
                    </mesh>
                    <mesh position={[cx, 0.42, 0.68]} material={mats.fabricNeutral} castShadow>
                      <boxGeometry args={[0.42, 0.45, 0.42]} />
                    </mesh>
                  </React.Fragment>
                ))}
              </group>

              {/* Kitchen Counter */}
              <mesh position={[3.0, 0.9, -4.3]} material={mats.concreteDark} castShadow receiveShadow>
                <boxGeometry args={[2.8, 0.85, 0.7]} />
              </mesh>

              {/* Guest Bed */}
              <group position={[-2.8, 0.48, -3.4]}>
                <mesh position={[0, 0.22, 0]} material={mats.teakWood} castShadow>
                  <boxGeometry args={[1.7, 0.35, 2.0]} />
                </mesh>
                <mesh position={[0, 0.45, 0.05]} material={mats.fabricNeutral} castShadow>
                  <boxGeometry args={[1.6, 0.22, 1.85]} />
                </mesh>
              </group>

              {/* Architectural Sedan Silhouette in Car Porch */}
              <group position={[3.0, 0.49, 3.3]}>
                <mesh position={[0, 0.42, 0]} material={mats.concreteDark} castShadow>
                  <boxGeometry args={[1.75, 0.55, 3.9]} />
                </mesh>
                <mesh position={[0, 0.86, -0.15]} material={mats.charcoalMetal} castShadow>
                  <boxGeometry args={[1.45, 0.45, 2.0]} />
                </mesh>
                {[
                  [-0.85, 0.25, 1.2],
                  [0.85, 0.25, 1.2],
                  [-0.85, 0.25, -1.2],
                  [0.85, 0.25, -1.2],
                ].map((wp, wi) => (
                  <mesh key={`wh-${wi}`} position={wp as [number, number, number]} rotation={[0, 0, Math.PI / 2]} material={mats.charcoalMetal}>
                    <cylinderGeometry args={[0.28, 0.28, 0.18, 16]} />
                  </mesh>
                ))}
              </group>
            </group>
          </>
        )}

        {exploded && (
          <Html position={[-5.8, 2.2, 4.5]} center distanceFactor={18}>
            <div className="px-2.5 py-1 bg-charcoal-950/90 text-ivory-50 text-[10px] font-mono tracking-widest uppercase whitespace-nowrap border border-ivory-200/20">
              02 // Ground Floor (+0.45m)
            </div>
          </Html>
        )}
      </group>

      {/* ===================== FIRST FLOOR GROUP ===================== */}
      <group ref={firstRef} name="First_Floor_Group" visible={showFirst}>
        {/* First Floor Slab (segmented to leave Courtyard & Stairwell open) */}
        <group name="First_Floor_Slab">
          {/* Rear Strip */}
          <mesh position={[0, 3.92, -3.0]} material={slabMat} castShadow receiveShadow>
            <boxGeometry args={[9.5, 0.16, 3.9]} />
          </mesh>
          {/* Front Living/Master Strip + Cantilever Balcony */}
          <mesh position={[-1.7, 3.92, 4.0]} material={slabMat} castShadow receiveShadow>
            <boxGeometry args={[6.1, 0.16, 4.3]} />
          </mesh>
          <mesh position={[3.0, 3.92, 3.4]} material={slabMat} castShadow receiveShadow>
            <boxGeometry args={[3.4, 0.16, 3.2]} />
          </mesh>
          {/* East Side Dining Strip */}
          <mesh position={[3.05, 3.92, 0.35]} material={slabMat} castShadow receiveShadow>
            <boxGeometry args={[3.3, 0.16, 2.9]} />
          </mesh>
          {/* West Side Corridor Strip */}
          <mesh position={[-3.05, 3.92, 0.35]} material={slabMat} castShadow receiveShadow>
            <boxGeometry args={[3.3, 0.16, 2.9]} />
          </mesh>
        </group>

        {/* First Floor Columns */}
        <group name="First_Floor_Columns">
          {COLUMN_X.map((cx) =>
            COLUMN_Z.map((cz) => (
              <mesh key={`fcol-${cx}-${cz}`} position={[cx, 5.62, cz]} material={colMat} castShadow receiveShadow>
                <boxGeometry args={[0.24, 3.25, 0.32]} />
              </mesh>
            ))
          )}
        </group>

        {/* First Floor Roof Beams */}
        <group name="First_Floor_Beams">
          {COLUMN_Z.map((cz) => (
            <mesh key={`fbx-${cz}`} position={[0, 7.12, cz]} material={beamMat} castShadow receiveShadow>
              <boxGeometry args={[9.4, 0.3, 0.24]} />
            </mesh>
          ))}
          {COLUMN_X.map((cx) => (
            <mesh key={`fbz-${cx}`} position={[cx, 7.12, 0]} material={beamMat} castShadow receiveShadow>
              <boxGeometry args={[0.24, 0.3, 9.95]} />
            </mesh>
          ))}
        </group>

        {/* First Floor Architecture & Finishes */}
        {!isStructural && (
          <>
            {/* Exterior Walls */}
            <mesh position={[-4.65, 5.62, 0]} material={mats.ivoryStucco} castShadow receiveShadow>
              <boxGeometry args={[0.23, 3.25, 9.9]} />
            </mesh>
            <mesh position={[0, 5.62, -4.9]} material={mats.ivoryStucco} castShadow receiveShadow>
              <boxGeometry args={[9.3, 3.25, 0.23]} />
            </mesh>
            <mesh position={[4.65, 5.62, 0]} material={mats.ivoryStucco} castShadow receiveShadow>
              <boxGeometry args={[0.23, 3.25, 9.9]} />
            </mesh>

            {/* Front Master Bedroom Mass (Right) */}
            <mesh position={[2.95, 5.62, 4.88]} material={mats.concreteExposed} castShadow receiveShadow>
              <boxGeometry args={[3.2, 3.25, 0.23]} />
            </mesh>
            {/* Front Master Corner Window */}
            <mesh position={[2.95, 5.65, 4.9]} material={mats.glass}>
              <boxGeometry args={[2.2, 1.8, 0.06]} />
            </mesh>

            {/* Front Family Lounge Glazing onto Balcony */}
            <mesh position={[-1.7, 5.62, 4.75]} material={mats.glass}>
              <boxGeometry args={[5.4, 2.9, 0.06]} />
            </mesh>

            {/* Teak Louver Brise-Soleil Screen on Front Facade */}
            <group position={[0.4, 5.62, 5.15]}>
              {Array.from({ length: 8 }).map((_, i) => (
                <mesh key={`louver-${i}`} position={[-0.7 + i * 0.22, 0, 0]} material={mats.teakWood} castShadow>
                  <boxGeometry args={[0.06, 3.2, 0.18]} />
                </mesh>
              ))}
            </group>

            {/* Cantilevered Balcony Glass Balustrade */}
            <group position={[-1.7, 4.5, 6.1]}>
              <mesh position={[0, 0, 0]} material={mats.glass}>
                <boxGeometry args={[5.9, 1.0, 0.04]} />
              </mesh>
              <mesh position={[-2.95, 0, -0.65]} material={mats.glass}>
                <boxGeometry args={[0.04, 1.0, 1.3]} />
              </mesh>
              <mesh position={[2.95, 0, -0.65]} material={mats.glass}>
                <boxGeometry args={[0.04, 1.0, 1.3]} />
              </mesh>
              {/* Top Handrail */}
              <mesh position={[0, 0.52, 0]} material={mats.charcoalMetal}>
                <boxGeometry args={[5.95, 0.04, 0.06]} />
              </mesh>
            </group>

            {/* Master Bed */}
            <group position={[3.0, 4.02, 3.1]}>
              <mesh position={[0, 0.24, 0]} material={mats.teakWood} castShadow>
                <boxGeometry args={[1.9, 0.35, 2.1]} />
              </mesh>
              <mesh position={[0, 0.46, 0.05]} material={mats.fabricNeutral} castShadow>
                <boxGeometry args={[1.8, 0.22, 1.95]} />
              </mesh>
            </group>
          </>
        )}

        {exploded && (
          <Html position={[-5.8, 5.6, 4.5]} center distanceFactor={18}>
            <div className="px-2.5 py-1 bg-charcoal-950/90 text-ivory-50 text-[10px] font-mono tracking-widest uppercase whitespace-nowrap border border-ivory-200/20">
              03 // First Floor (+3.85m)
            </div>
          </Html>
        )}
      </group>

      {/* ===================== ROOF & TERRACE GROUP ===================== */}
      <group ref={roofRef} name="Roof_Terrace_Group" visible={showRoof}>
        {/* Main Terrace Slab (leaving small skylight over courtyard) */}
        <mesh position={[0, 7.34, -3.0]} material={slabMat} castShadow receiveShadow>
          <boxGeometry args={[9.7, 0.18, 4.1]} />
        </mesh>
        <mesh position={[0, 7.34, 3.5]} material={slabMat} castShadow receiveShadow>
          <boxGeometry args={[9.7, 0.18, 3.3]} />
        </mesh>
        <mesh position={[-2.65, 7.34, 0.45]} material={slabMat} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.18, 2.9]} />
        </mesh>
        <mesh position={[3.15, 7.34, 0.45]} material={slabMat} castShadow receiveShadow>
          <boxGeometry args={[3.4, 0.18, 2.9]} />
        </mesh>

        {!isStructural && (
          <>
            {/* Parapet Walls */}
            <mesh position={[0, 7.9, 5.05]} material={mats.ivoryStucco} castShadow receiveShadow>
              <boxGeometry args={[9.7, 1.0, 0.2]} />
            </mesh>
            <mesh position={[0, 7.9, -4.95]} material={mats.ivoryStucco} castShadow receiveShadow>
              <boxGeometry args={[9.7, 1.0, 0.2]} />
            </mesh>
            <mesh position={[-4.75, 7.9, 0.05]} material={mats.ivoryStucco} castShadow receiveShadow>
              <boxGeometry args={[0.2, 1.0, 10.2]} />
            </mesh>
            <mesh position={[4.75, 7.9, 0.05]} material={mats.ivoryStucco} castShadow receiveShadow>
              <boxGeometry args={[0.2, 1.0, 10.2]} />
            </mesh>

            {/* Courtyard Skylight Pergola */}
            <group position={[0.5, 7.5, 0.35]}>
              {Array.from({ length: 6 }).map((_, i) => (
                <mesh key={`perg-${i}`} position={[0, 0.05, -1.2 + i * 0.48]} material={mats.teakWood} castShadow>
                  <boxGeometry args={[2.1, 0.14, 0.08]} />
                </mesh>
              ))}
              <mesh position={[0, 0.15, 0]} material={mats.glass}>
                <boxGeometry args={[2.1, 0.03, 2.8]} />
              </mesh>
            </group>

            {/* Overhead Water Tank & Solar Array */}
            <mesh position={[3.2, 8.1, -3.5]} material={mats.concreteExposed} castShadow>
              <boxGeometry args={[1.6, 1.3, 1.6]} />
            </mesh>
            <mesh position={[-2.5, 7.65, -2.5]} rotation={[0.22, 0, 0]} material={mats.charcoalMetal} castShadow>
              <boxGeometry args={[2.4, 0.05, 1.4]} />
            </mesh>
          </>
        )}

        {exploded && (
          <Html position={[-5.8, 7.8, 4.5]} center distanceFactor={18}>
            <div className="px-2.5 py-1 bg-charcoal-950/90 text-ivory-50 text-[10px] font-mono tracking-widest uppercase whitespace-nowrap border border-ivory-200/20">
              04 // Terrace &amp; Pergola (+7.25m)
            </div>
          </Html>
        )}
      </group>

      {/* ===================== LANDSCAPING & COMPOUND GROUP ===================== */}
      <group name="Landscaping_Group" visible={showLandscaping}>
        {/* Plot Ground Plane */}
        <mesh position={[0, -0.04, 0.2]} material={mats.lawn} receiveShadow>
          <boxGeometry args={[14.4, 0.08, 16.8]} />
        </mesh>

        {/* Driveway & Entry Walkway */}
        <mesh position={[3.0, 0.02, 6.7]} material={mats.granitePaver} receiveShadow>
          <boxGeometry args={[3.3, 0.04, 3.6]} />
        </mesh>
        {[-1.2, -1.2, -1.2].map((px, i) => (
          <mesh key={`steppad-${i}`} position={[px, 0.03, 5.7 + i * 0.9]} material={mats.kotaStone} receiveShadow>
            <boxGeometry args={[1.4, 0.05, 0.65]} />
          </mesh>
        ))}

        {/* Perimeter Compound Wall */}
        <mesh position={[-7.15, 0.85, 0.2]} material={mats.concreteExposed} castShadow receiveShadow>
          <boxGeometry args={[0.2, 1.7, 16.8]} />
        </mesh>
        <mesh position={[7.15, 0.85, 0.2]} material={mats.concreteExposed} castShadow receiveShadow>
          <boxGeometry args={[0.2, 1.7, 16.8]} />
        </mesh>
        <mesh position={[0, 0.85, -8.15]} material={mats.concreteExposed} castShadow receiveShadow>
          <boxGeometry args={[14.5, 1.7, 0.2]} />
        </mesh>
        {/* Front Compound Wall + Sliding Gate */}
        <mesh position={[-4.5, 0.75, 8.5]} material={mats.concreteExposed} castShadow receiveShadow>
          <boxGeometry args={[5.4, 1.5, 0.22]} />
        </mesh>
        <mesh position={[5.9, 0.75, 8.5]} material={mats.concreteExposed} castShadow receiveShadow>
          <boxGeometry args={[2.5, 1.5, 0.22]} />
        </mesh>
        {/* Teak & MS Sliding Gate */}
        <mesh position={[2.9, 0.75, 8.5]} material={mats.teakWood} castShadow>
          <boxGeometry args={[3.4, 1.4, 0.08]} />
        </mesh>

        {/* Architectural Trees */}
        {[
          [-5.9, 0, 6.8],
          [5.8, 0, -5.8],
          [-5.8, 0, -6.2],
        ].map((pos, idx) => (
          <group key={`tree-${idx}`} position={pos as [number, number, number]}>
            <mesh position={[0, 1.3, 0]} material={mats.teakWood} castShadow>
              <cylinderGeometry args={[0.09, 0.14, 2.6, 8]} />
            </mesh>
            <mesh position={[0, 2.8, 0]} material={mats.foliage} castShadow>
              <icosahedronGeometry args={[1.05, 1]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ===================== LIGHTING GROUP ===================== */}
      <group name="Lighting_Group">
        {/* Exterior Bollard & Facade Fixtures */}
        {[
          [-1.9, 0.4, 5.4],
          [-0.5, 0.4, 5.4],
          [1.6, 0.4, 5.4],
        ].map((lp, i) => (
          <mesh key={`bol-${i}`} position={lp as [number, number, number]} material={mats.warmGlow}>
            <boxGeometry args={[0.1, 0.5, 0.1]} />
          </mesh>
        ))}

        {/* Night Interior & Exterior Point Lights */}
        {lightingMode === 'night' && (
          <>
            <pointLight position={[-2.2, 2.9, 2.2]} color="#FFCA7A" intensity={18} distance={10} decay={2} />
            <pointLight position={[1.2, 2.8, 0.2]} color="#FFD699" intensity={14} distance={9} decay={2} />
            <pointLight position={[2.8, 5.8, 3.2]} color="#FFBE6B" intensity={14} distance={8} decay={2} />
            <pointLight position={[-1.5, 5.4, 5.5]} color="#FFD699" intensity={10} distance={7} decay={2} />
            <pointLight position={[2.8, 2.8, 4.8]} color="#FFE2B5" intensity={10} distance={8} decay={2} />
          </>
        )}
      </group>
    </group>
  );
};
