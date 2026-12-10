# Interactive 3D Civil Engineering Portfolio — Proof of Concept

An interactive 3D architectural visualization and civil engineering portfolio website built with React, TypeScript, Vite, Three.js (`@react-three/fiber`, `@react-three/drei`), Tailwind CSS, and GSAP.

> **Demonstration Notice:** All project metrics, structural representations, blueprints, construction illustrations, and engineer profile details in this proof of concept are illustrative demonstration data.

---

## 1. Local Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build
```

---

## 2. Architecture Overview

```text
src/
  components/
    layout/       # Navbar, Footer
    sections/     # Hero, Showcase, BuildingExplorer, BlueprintToReality, ConstructionJourney, About, Contact
    viewer/       # Reusable BuildingCanvas (WebGL detection, Suspense loader, ErrorBoundary, fallback)
  three/
    models/       # ProceduralHouse (modular G+1 residence) & GlbHouseLoader (external GLB/GLTF)
    materials/    # Shared PBR architectural & structural materials + disposal
    lighting/     # Day/Night environment lighting transitions
    cameras/      # CameraRig (OrbitControls, smooth presets, Walkthrough WASD/touch + collision)
    interactions/ # 3D HotspotsOverlay
  data/           # Project & studio configuration (courtyardResidence.ts)
  types/          # TypeScript interfaces for config-driven architecture
  styles/         # Tailwind & architectural grid styling
```

---

## 3. Integrating a Real Civil Engineering Project (GLB/GLTF)

The application is designed to be configuration-driven (`src/data/courtyardResidence.ts`). You do **not** need to rewrite UI components to swap the procedural demonstration building for a real exported model from **Blender**, **SketchUp**, or **Revit**.

### Step 1: Export & Place Assets
1. Export your 3D building to `.glb` (or `.gltf`) and place it in `public/models/` (e.g., `public/models/my-residence.glb`).
2. Place your 2D floor plans in `public/blueprints/` and site construction photographs in `public/images/construction/`.

### Step 2: Follow Node Naming Conventions
For **Floor Selection**, **Exploded View**, and **Structural View** to work automatically on an external GLB model, name your top-level groups in Blender/Revit/SketchUp to match `model.nodeMappings` in `src/data/courtyardResidence.ts`:

| Config Key | Default Node Name | Purpose |
| :--- | :--- | :--- |
| `foundation` | `Foundation_Group` | Footings, plinth beams, plinth slab |
| `columns` | `Structural_Columns_Group` | RCC columns |
| `beams` | `Structural_Beams_Group` | Tie & roof beams |
| `groundFloor` | `Ground_Floor_Group` | Ground floor structure & finishes |
| `firstFloor` | `First_Floor_Group` | First floor structure & finishes |
| `roof` | `Roof_Terrace_Group` | Roof slab, parapet, pergola |
| `exteriorWalls` | `Exterior_Walls_Group` | Hidden in Structural View |
| `interiorWalls` | `Interior_Walls_Group` | Hidden in Structural View |
| `doorsAndWindows` | `Doors_Windows_Group` | Hidden in Structural View |
| `furniture` | `Furniture_Group` | Hidden in Structural View |
| `landscaping` | `Landscaping_Group` | Compound wall, gate, plants |
| `lighting` | `Lighting_Group` | Night fixtures |

*(Note: This application does not automatically convert raw DWG/DXF/PDF blueprints or photographs into 3D models; real projects should be modeled in Blender, SketchUp, or Revit and exported as GLB/GLTF.)*

### Step 3: Update Configuration
In `src/data/courtyardResidence.ts`, update:
- `model.sourceType`: change `'procedural'` to `'glb'`
- `model.glbPath`: set to `'/models/my-residence.glb'`
- `metadata`, `floors`, `hotspots`, `walkthrough.colliders`, and `constructionTimeline` to match your real project.
