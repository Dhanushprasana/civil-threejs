export type FloorKey = 'all' | 'ground' | 'first' | 'terrace';

export type ExplorerMode = 'exterior' | 'exploded' | 'structural' | 'walkthrough';

export type LightingMode = 'day' | 'night';

export type BlueprintStage = 'plan' | 'structure' | 'completed';

export interface CameraPreset {
  position: [number, number, number];
  target: [number, number, number];
}

export interface WalkthroughStart {
  label: string;
  position: [number, number, number];
  lookAt: [number, number, number];
  floor: 'ground' | 'first';
}

export interface CollisionBox {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  minY: number;
  maxY: number;
  label?: string;
}

export interface HotspotItem {
  id: string;
  title: string;
  category: 'Space' | 'Structure' | 'Material' | 'MEP';
  floor: 'ground' | 'first' | 'terrace';
  position: [number, number, number];
  summary: string;
  specs: string[];
}

export interface FloorDefinition {
  key: FloorKey;
  label: string;
  elevation: string;
  area: string;
  rooms: string[];
  nodeNames: string[];
}

export interface ConstructionStage {
  id: string;
  stepNumber: string;
  title: string;
  phase: string;
  duration: string;
  description: string;
  keyChecks: string[];
  imageUrl: string;
  isDemonstration: boolean;
}

export interface ModelNodeMappings {
  foundation: string;
  columns: string;
  beams: string;
  groundFloor: string;
  firstFloor: string;
  roof: string;
  exteriorWalls: string;
  interiorWalls: string;
  doorsAndWindows: string;
  furniture: string;
  landscaping: string;
  lighting: string;
}

export interface ProjectConfig {
  id: string;
  isDemonstration: boolean;
  demonstrationNotice: string;
  metadata: {
    name: string;
    type: string;
    configuration: string;
    location: string;
    builtUpArea: string;
    plotSize: string;
    status: string;
    year: string;
    tagline: string;
    description: string;
    architecturalNotes: string[];
  };
  model: {
    sourceType: 'procedural' | 'glb';
    glbPath?: string;
    fallbackImagePath: string;
    nodeMappings: ModelNodeMappings;
  };
  blueprints: {
    groundFloorSvg: string;
    firstFloorSvg: string;
    notes: string;
  };
  cameras: {
    hero: CameraPreset;
    exterior: CameraPreset;
    exploded: CameraPreset;
    structural: CameraPreset;
    blueprint: CameraPreset;
  };
  walkthrough: {
    eyeHeight: number;
    moveSpeed: number;
    starts: WalkthroughStart[];
    walkableBounds: {
      minX: number;
      maxX: number;
      minZ: number;
      maxZ: number;
    };
    colliders: CollisionBox[];
  };
  floors: FloorDefinition[];
  hotspots: HotspotItem[];
  constructionTimeline: ConstructionStage[];
}

export interface StudioProfile {
  studioName: string;
  engineerName: string;
  roleTitle: string;
  location: string;
  headline: string;
  bio: string[];
  philosophy: { title: string; detail: string }[];
  contact: {
    email: string;
    phone: string;
    whatsappNumber: string;
    officeAddress: string;
  };
  isPlaceholderNotice: string;
}
