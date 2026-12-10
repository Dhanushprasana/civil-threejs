import React, { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { FloorKey, ModelNodeMappings } from '../../types/project';

interface GlbHouseLoaderProps {
  glbPath: string;
  nodeMappings: ModelNodeMappings;
  selectedFloor: FloorKey;
  exploded: boolean;
  structuralOnly: boolean;
}

/**
 * Reusable GLB/GLTF loader that maps exported Blender/Revit/SketchUp node names
 * to interactive floor selection, exploded views, and structural visibility.
 */
export const GlbHouseLoader: React.FC<GlbHouseLoaderProps> = ({
  glbPath,
  nodeMappings,
  selectedFloor,
  exploded,
  structuralOnly,
}) => {
  const gltf = useGLTF(glbPath);

  // Clone scene so multiple viewers can mount independently without mutating cache
  const scene = useMemo(() => gltf.scene.clone(true), [gltf.scene]);

  useEffect(() => {
    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });

    return () => {
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
    };
  }, [scene]);

  useEffect(() => {
    const setVisible = (name: string, visible: boolean) => {
      const node = scene.getObjectByName(name);
      if (node) node.visible = visible;
    };

    const showAll = selectedFloor === 'all';
    setVisible(nodeMappings.foundation, showAll || selectedFloor === 'ground' || structuralOnly);
    setVisible(nodeMappings.groundFloor, showAll || selectedFloor === 'ground' || structuralOnly);
    setVisible(nodeMappings.firstFloor, showAll || selectedFloor === 'first' || structuralOnly);
    setVisible(nodeMappings.roof, showAll || selectedFloor === 'terrace' || structuralOnly);

    setVisible(nodeMappings.columns, true);
    setVisible(nodeMappings.beams, true);

    const showFinishes = !structuralOnly;
    setVisible(nodeMappings.exteriorWalls, showFinishes);
    setVisible(nodeMappings.interiorWalls, showFinishes);
    setVisible(nodeMappings.doorsAndWindows, showFinishes);
    setVisible(nodeMappings.furniture, showFinishes);
    setVisible(nodeMappings.landscaping, showFinishes && (showAll || selectedFloor === 'ground'));
  }, [scene, nodeMappings, selectedFloor, structuralOnly]);

  useFrame((_, delta) => {
    const t = Math.min(delta * 5, 1);
    const applyY = (name: string, targetY: number) => {
      const node = scene.getObjectByName(name);
      if (node) {
        node.position.y = THREE.MathUtils.lerp(node.position.y, targetY, t);
      }
    };
    applyY(nodeMappings.foundation, exploded ? -1.7 : 0);
    applyY(nodeMappings.groundFloor, 0);
    applyY(nodeMappings.firstFloor, exploded ? 2.4 : 0);
    applyY(nodeMappings.roof, exploded ? 4.8 : 0);
  });

  return <primitive object={scene} />;
};
