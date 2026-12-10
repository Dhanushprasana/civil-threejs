import { ProjectConfig, StudioProfile } from '../types/project';

export const STUDIO_PROFILE: StudioProfile = {
  studioName: 'MENON STRUCTURAL',
  engineerName: 'Er. Arjun Menon',
  roleTitle: 'Civil Engineer & Architectural Execution Specialist',
  location: 'Chennai, Tamil Nadu',
  headline: 'Engineering residential spaces where structural discipline meets quiet architectural warmth.',
  bio: [
    'This portfolio prototype demonstrates how civil engineering deliverables—from soil testing and RCC framing to finished architectural handovers—can be experienced spatially rather than through flat photo galleries.',
    'Every residence is approached as an integrated structural and environmental system: passive cross-ventilation, shaded double-height courtyards suited to tropical coastal climates, and clean load-bearing geometry executed to millimeter tolerances.',
    'Note: The profile details, project metrics, and credentials presented in this proof of concept are editable placeholder content prepared for demonstration purposes.'
  ],
  philosophy: [
    {
      title: 'Structural Honesty',
      detail: 'Clear column-beam grids that eliminate awkward offsets, reduce wastage, and support generous spans.'
    },
    {
      title: 'Climate-Responsive Craft',
      detail: 'Deep overhangs, ventilated central courtyards, and thermal mass tuned for Indian summer conditions.'
    },
    {
      title: 'Site-Level Precision',
      detail: 'Rigorous bar-bending schedules, curing discipline, and stage-wise quality audits from footing to terrace.'
    }
  ],
  contact: {
    email: 'hello@menonstructural.example',
    phone: '+91 98400 00000 (Placeholder)',
    whatsappNumber: '919840000000',
    officeAddress: 'Alwarpet, Chennai — Demonstration Office Address'
  },
  isPlaceholderNotice:
    'Demonstration placeholder content: Replace with verified engineer credentials, council registration, and contact details before production launch.'
};

export const COURTYARD_RESIDENCE: ProjectConfig = {
  id: 'the-courtyard-residence',
  isDemonstration: true,
  demonstrationNotice:
    'Demonstration Project: The Courtyard Residence is a procedural architectural proof-of-concept model. Dimensions, structural members, and schedule milestones are illustrative and not a stamped engineering design.',
  metadata: {
    name: 'The Courtyard Residence',
    type: 'Residential',
    configuration: 'G+1',
    location: 'Chennai, India',
    builtUpArea: '2,400 sq. ft.',
    plotSize: '40 ft × 60 ft (2,400 sq. ft.)',
    status: 'Completed (Demo)',
    year: '2025',
    tagline: 'A contemporary tropical G+1 residence organized around a sunlit double-height courtyard.',
    description:
      'Designed for an urban Chennai plot, The Courtyard Residence balances monolithic exposed concrete planes with warm Burma teak accents and permeable indoor-outdoor living. A covered car porch leads into an open-plan living and dining volume anchored by a ventilated central courtyard and an open-riser timber-and-steel staircase.',
    architecturalNotes: [
      'G+1 RCC framed structure on isolated & combined stepped footings',
      '10.5 ft clear floor-to-floor height for passive thermal comfort',
      'Cantilevered first-floor balcony with laminated glass balustrade',
      'Accessible terrace slab with parapet wall and solar-ready pergola'
    ]
  },
  model: {
    sourceType: 'procedural',
    // To switch to a real exported Blender/Revit/SketchUp model, set sourceType to 'glb' and provide glbPath:
    // glbPath: '/models/courtyard-residence.glb',
    fallbackImagePath: '/images/fallback-building.svg',
    nodeMappings: {
      foundation: 'Foundation_Group',
      columns: 'Structural_Columns_Group',
      beams: 'Structural_Beams_Group',
      groundFloor: 'Ground_Floor_Group',
      firstFloor: 'First_Floor_Group',
      roof: 'Roof_Terrace_Group',
      exteriorWalls: 'Exterior_Walls_Group',
      interiorWalls: 'Interior_Walls_Group',
      doorsAndWindows: 'Doors_Windows_Group',
      furniture: 'Furniture_Group',
      landscaping: 'Landscaping_Group',
      lighting: 'Lighting_Group'
    }
  },
  blueprints: {
    groundFloorSvg: '/blueprints/ground-floor-plan.svg',
    firstFloorSvg: '/blueprints/first-floor-plan.svg',
    notes: 'Illustrative architectural floor plan aligned to the 3D structural grid (9.6m × 12.8m plot footprint).'
  },
  cameras: {
    hero: {
      position: [13.5, 7.2, 14.5],
      target: [0, 2.5, 0]
    },
    exterior: {
      position: [14, 8, 15],
      target: [0, 2.4, 0]
    },
    exploded: {
      position: [17, 11.5, 18],
      target: [0, 4.2, 0]
    },
    structural: {
      position: [12.5, 7.5, 13.5],
      target: [0, 2.6, 0]
    },
    blueprint: {
      position: [0.01, 18, 0.01],
      target: [0, 0, 0]
    }
  },
  walkthrough: {
    eyeHeight: 1.65,
    moveSpeed: 3.4,
    starts: [
      {
        label: 'Main Entrance & Living',
        position: [-1.2, 1.65, 4.4],
        lookAt: [-1.2, 1.65, 0],
        floor: 'ground'
      },
      {
        label: 'Central Courtyard & Dining',
        position: [1.5, 1.65, 0.5],
        lookAt: [0, 1.8, -2.5],
        floor: 'ground'
      },
      {
        label: 'First Floor Lounge & Balcony',
        position: [-1.0, 5.05, 1.8],
        lookAt: [-1.0, 4.9, 5.0],
        floor: 'first'
      }
    ],
    walkableBounds: {
      minX: -6.8,
      maxX: 6.8,
      minZ: -7.8,
      maxZ: 8.2
    },
    colliders: [
      // Perimeter compound boundaries
      { minX: -7.5, maxX: -6.9, minZ: -8.5, maxZ: 8.8, minY: 0, maxY: 3, label: 'West Compound' },
      { minX: 6.9, maxX: 7.5, minZ: -8.5, maxZ: 8.8, minY: 0, maxY: 3, label: 'East Compound' },
      { minX: -7.5, maxX: 7.5, minZ: -8.5, maxZ: -7.9, minY: 0, maxY: 3, label: 'North Compound' },
      // Ground floor core exterior walls (leaving front entrance at x: -2.2..-0.4, z: 4.9 open)
      { minX: -4.9, maxX: -4.5, minZ: -5.2, maxZ: 5.0, minY: 0, maxY: 3.5, label: 'West House Wall' },
      { minX: 4.5, maxX: 4.9, minZ: -5.2, maxZ: 5.0, minY: 0, maxY: 3.5, label: 'East House Wall' },
      { minX: -4.8, maxX: 4.8, minZ: -5.2, maxZ: -4.8, minY: 0, maxY: 3.5, label: 'North House Wall' },
      // Front living wall segments (left and right of main door)
      { minX: -4.8, maxX: -2.1, minZ: 4.7, maxZ: 5.1, minY: 0, maxY: 3.5, label: 'Front Left Wall' },
      { minX: 0.1, maxX: 4.8, minZ: 4.7, maxZ: 5.1, minY: 0, maxY: 3.5, label: 'Front Right Wall' },
      // Ground floor kitchen/bedroom divider
      { minX: -4.6, maxX: -0.6, minZ: -1.4, maxZ: -1.0, minY: 0, maxY: 3.5, label: 'Living/Bed Partition' },
      // Sofa & dining table obstacles
      { minX: -3.6, maxX: -1.6, minZ: 1.5, maxZ: 2.6, minY: 0, maxY: 1.2, label: 'Living Sofa' },
      { minX: 0.9, maxX: 2.8, minZ: -1.6, maxZ: 0.1, minY: 0, maxY: 1.2, label: 'Dining Table' }
    ]
  },
  floors: [
    {
      key: 'all',
      label: 'Complete Building',
      elevation: '0.00m – +7.95m',
      area: '2,400 sq. ft.',
      rooms: ['Car Porch', 'Living & Courtyard', 'Kitchen & Dining', '3 Bedrooms', 'Balcony & Terrace'],
      nodeNames: ['Ground_Floor_Group', 'First_Floor_Group', 'Roof_Terrace_Group']
    },
    {
      key: 'ground',
      label: 'Ground Floor',
      elevation: '+0.45m Plinth',
      area: '1,280 sq. ft.',
      rooms: ['Covered Car Porch', 'Double-Height Living', 'Central Courtyard', 'Kitchen & Dining', 'Guest Bedroom & Bath'],
      nodeNames: ['Ground_Floor_Group']
    },
    {
      key: 'first',
      label: 'First Floor',
      elevation: '+3.85m Slab',
      area: '1,120 sq. ft.',
      rooms: ['Master Bedroom + Ensuite', 'Bedroom 2', 'Family Lounge', 'Cantilevered Glass Balcony'],
      nodeNames: ['First_Floor_Group']
    },
    {
      key: 'terrace',
      label: 'Terrace & Roof',
      elevation: '+7.25m Slab',
      area: '1,120 sq. ft.',
      rooms: ['Accessible Flat Roof', 'Parapet & Pergola', 'Overhead Water Tank'],
      nodeNames: ['Roof_Terrace_Group']
    }
  ],
  hotspots: [
    {
      id: 'hs-living',
      title: 'Living & Double-Height Volume',
      category: 'Space',
      floor: 'ground',
      position: [-2.4, 1.8, 2.2],
      summary: 'Primary reception space with full-height anodized aluminium glazing opening onto the front verandah.',
      specs: ['Clear height: 3.4m (11.1 ft)', 'Flooring: Honed Kota & Italian composite', 'Cross-ventilation axis']
    },
    {
      id: 'hs-courtyard',
      title: 'Internal Tropical Courtyard',
      category: 'Space',
      floor: 'ground',
      position: [0.4, 1.4, -0.6],
      summary: 'A planted light-well acting as a thermal chimney, drawing warm air upward and bringing daylight deep into the plan.',
      specs: ['Natural stack ventilation', 'Permeable pebble & planter bed', 'Rainwater drain integration']
    },
    {
      id: 'hs-balcony',
      title: 'Cantilevered Glass Balcony',
      category: 'Material',
      floor: 'first',
      position: [-1.5, 4.6, 5.2],
      summary: '1.3m cantilevered RCC slab finished with teak soffit cladding and 12mm toughened laminated glass balustrade.',
      specs: ['12mm toughened safety glass', 'SS 304 spigot shoes', 'Weather-treated timber soffit']
    },
    {
      id: 'hs-structure',
      title: 'RCC Moment-Resisting Frame',
      category: 'Structure',
      floor: 'ground',
      position: [4.5, 2.2, 4.7],
      summary: 'Illustrative M25 concrete column-and-beam grid on stepped isolated footings.',
      specs: ['Columns: 230mm × 380mm (Illustrative)', 'Plinth beam tie grid', '150mm two-way RCC slabs']
    },
    {
      id: 'hs-carport',
      title: 'Shaded Car Porch & Entry',
      category: 'Space',
      floor: 'ground',
      position: [2.8, 1.6, 5.4],
      summary: 'Column-free 3.4m wide parking bay sheltered beneath the first-floor bedroom cantilever.',
      specs: ['Flamed granite paver finish', 'EV charging conduit provision', 'Sliding MS gate track']
    },
    {
      id: 'hs-terrace',
      title: 'Solar-Ready Terrace Pergola',
      category: 'MEP',
      floor: 'terrace',
      position: [0.8, 7.8, -1.2],
      summary: 'Weatherproofed flat terrace slab with cool-roof reflective tiles, parapet wall, and timber-steel pergola.',
      specs: ['Brick-bat coba waterproofing', 'Parapet height: 1.05m', 'Concealed rainwater downspouts']
    }
  ],
  constructionTimeline: [
    {
      id: 'stage-1',
      stepNumber: '01',
      title: 'Site Preparation & Setting Out',
      phase: 'Substructure Prep',
      duration: 'Week 1 – 2',
      description: 'Plot clearing, soil bearing verification, centerline marking with lime & burji pillars, and temporary site water/power setup.',
      keyChecks: ['Diagonal & setback verification', 'SBC soil check', 'Benchmark datum level'],
      imageUrl: '/images/construction/stage-1-site.svg',
      isDemonstration: true
    },
    {
      id: 'stage-2',
      stepNumber: '02',
      title: 'Foundation & Plinth Beams',
      phase: 'Substructure',
      duration: 'Week 3 – 7',
      description: 'Excavation to hard strata, PCC levelling bed, isolated footing reinforcement, column starter bars, backfilling, and plinth beam casting.',
      keyChecks: ['Anti-termite treatment', 'Cover block spacing (50mm)', 'Plinth damp-proof course'],
      imageUrl: '/images/construction/stage-2-foundation.svg',
      isDemonstration: true
    },
    {
      id: 'stage-3',
      stepNumber: '03',
      title: 'Column & Beam Framing',
      phase: 'Superstructure',
      duration: 'Week 8 – 13',
      description: 'Plumb-checked column shuttering, stirrup confinement zones, and monolithic beam-column junction casting across G+1 levels.',
      keyChecks: ['Verticality plumb tolerance', 'Lap length & cranked bars', 'Slump & cube strength tests'],
      imageUrl: '/images/construction/stage-3-framing.svg',
      isDemonstration: true
    },
    {
      id: 'stage-4',
      stepNumber: '04',
      title: 'Slab Shuttering & Concreting',
      phase: 'Superstructure',
      duration: 'Week 14 – 19',
      description: 'Centering props, electrical conduit laying inside slab reinforcement, two-way slab pour with needle vibrators, and 14-day pond curing.',
      keyChecks: ['Concealed conduit pressure check', 'Slab thickness & cantilever uplift', '14-day ponding cure'],
      imageUrl: '/images/construction/stage-4-slab.svg',
      isDemonstration: true
    },
    {
      id: 'stage-5',
      stepNumber: '05',
      title: 'Brickwork & MEP Rough-In',
      phase: 'Envelope',
      duration: 'Week 20 – 26',
      description: '230mm exterior & 115mm interior masonry with sill/lintel bands, followed by concealed plumbing pressure tests and electrical chasing.',
      keyChecks: ['Lintel band continuity', '24-hour plumbing pressure test', 'Plaster chicken-mesh at joints'],
      imageUrl: '/images/construction/stage-5-brickwork.svg',
      isDemonstration: true
    },
    {
      id: 'stage-6',
      stepNumber: '06',
      title: 'Interior & Exterior Finishing',
      phase: 'Finishes',
      duration: 'Week 27 – 35',
      description: 'Terrace waterproofing, sand-faced exterior plaster, teak joinery, vitrified/stone flooring, glass balustrades, and elastomeric exterior paint.',
      keyChecks: ['Terrace flood test (48 hrs)', 'Flooring slope & lippage', 'Glazing silicone weather-seal'],
      imageUrl: '/images/construction/stage-6-finishing.svg',
      isDemonstration: true
    },
    {
      id: 'stage-7',
      stepNumber: '07',
      title: 'Completed Building Handover',
      phase: 'Commissioning',
      duration: 'Week 36',
      description: 'Final snag-list rectification, electrical earthing & load balancing, rainwater harvesting commissioning, and as-built drawing handover.',
      keyChecks: ['As-built MEP drawings', 'Snag-list 100% closure', 'Client handover dossier'],
      imageUrl: '/images/construction/stage-7-completed.svg',
      isDemonstration: true
    }
  ]
};
