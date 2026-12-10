import * as THREE from 'three';

export interface ArchitecturalMaterialSet {
  ivoryStucco: THREE.MeshStandardMaterial;
  concreteExposed: THREE.MeshStandardMaterial;
  concreteDark: THREE.MeshStandardMaterial;
  teakWood: THREE.MeshStandardMaterial;
  charcoalMetal: THREE.MeshStandardMaterial;
  glass: THREE.MeshPhysicalMaterial;
  kotaStone: THREE.MeshStandardMaterial;
  granitePaver: THREE.MeshStandardMaterial;
  lawn: THREE.MeshStandardMaterial;
  foliage: THREE.MeshStandardMaterial;
  soilPebble: THREE.MeshStandardMaterial;
  fabricNeutral: THREE.MeshStandardMaterial;
  fabricAccent: THREE.MeshStandardMaterial;
  // Structural view materials
  structFooting: THREE.MeshStandardMaterial;
  structColumn: THREE.MeshStandardMaterial;
  structBeam: THREE.MeshStandardMaterial;
  structSlab: THREE.MeshStandardMaterial;
  // Emissive night materials
  warmGlow: THREE.MeshStandardMaterial;
  dispose: () => void;
}

export function createArchitecturalMaterials(): ArchitecturalMaterialSet {
  const ivoryStucco = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#F3EFE6'),
    roughness: 0.85,
    metalness: 0.02,
  });

  const concreteExposed = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#C8C4BC'),
    roughness: 0.78,
    metalness: 0.05,
  });

  const concreteDark = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#57534A'),
    roughness: 0.82,
    metalness: 0.08,
  });

  const teakWood = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#7C5234'),
    roughness: 0.62,
    metalness: 0.04,
  });

  const charcoalMetal = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#242320'),
    roughness: 0.35,
    metalness: 0.75,
  });

  const glass = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#9CC3D0'),
    transparent: true,
    opacity: 0.36,
    roughness: 0.08,
    metalness: 0.1,
    reflectivity: 0.9,
    ior: 1.5,
  });

  const kotaStone = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#DDD6C8'),
    roughness: 0.55,
    metalness: 0.04,
  });

  const granitePaver = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#8A867E'),
    roughness: 0.88,
    metalness: 0.05,
  });

  const lawn = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#5D6B4B'),
    roughness: 0.95,
    metalness: 0.0,
  });

  const foliage = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#4A5D3B'),
    roughness: 0.88,
    metalness: 0.0,
  });

  const soilPebble = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#A89F91'),
    roughness: 0.95,
    metalness: 0.0,
  });

  const fabricNeutral = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E2DDD2'),
    roughness: 0.9,
    metalness: 0.0,
  });

  const fabricAccent = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#A65D43'),
    roughness: 0.85,
    metalness: 0.0,
  });

  // Structural materials (distinct colors to differentiate RCC components)
  const structFooting = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#6B675F'),
    roughness: 0.7,
    metalness: 0.1,
  });

  const structColumn = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#A65D43'),
    roughness: 0.45,
    metalness: 0.15,
  });

  const structBeam = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#C4924E'),
    roughness: 0.45,
    metalness: 0.15,
  });

  const structSlab = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#B5B2AA'),
    roughness: 0.65,
    metalness: 0.08,
    transparent: true,
    opacity: 0.82,
  });

  const warmGlow = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#FFF2D6'),
    emissive: new THREE.Color('#FFBE6B'),
    emissiveIntensity: 0.15,
    roughness: 0.3,
  });

  const allMaterials = [
    ivoryStucco,
    concreteExposed,
    concreteDark,
    teakWood,
    charcoalMetal,
    glass,
    kotaStone,
    granitePaver,
    lawn,
    foliage,
    soilPebble,
    fabricNeutral,
    fabricAccent,
    structFooting,
    structColumn,
    structBeam,
    structSlab,
    warmGlow,
  ];

  return {
    ivoryStucco,
    concreteExposed,
    concreteDark,
    teakWood,
    charcoalMetal,
    glass,
    kotaStone,
    granitePaver,
    lawn,
    foliage,
    soilPebble,
    fabricNeutral,
    fabricAccent,
    structFooting,
    structColumn,
    structBeam,
    structSlab,
    warmGlow,
    dispose: () => {
      allMaterials.forEach((m) => m.dispose());
    },
  };
}
