// "Automation Lab" entries. Only tools I have actually built or tried.
// status: 'Used on a project' or 'Experiment'. No time savings are claimed unless measured.
// image: optional screenshot shown beside the entry.
export type LabEntry = {
  title: string;
  status: 'Used on a project' | 'Experiment';
  context?: string;
  problem?: string;
  solution: string;
  tools: string[];
  image?: string;
  alt?: string;
};

const FSJ = 'Four Seasons Hotel Jeddah';

export const lab: LabEntry[] = [
  {
    title: 'CAD to Revit wall automation',
    status: 'Used on a project',
    context: 'Developed for a 28-floor project with 90 wall types in its legend',
    solution: 'A Dynamo and Python tool for Revit 2021 that turns 2D CAD floor plans into BIM walls. It creates wall types from the project\'s CAD legend, including layers, materials, cut patterns and fire and acoustic data. It then places each wall and door opening in line with the linked drawing. A check-only mode reports drawing problems before anything is modelled.',
    tools: ['Revit 2021', 'Dynamo', 'Python', 'Revit API', 'AutoCAD DXF'],
    image: '/uploads/showcase/dynamo-cad-to-revit-walls.jpg',
    alt: 'Dynamo graph for CAD to Revit walls: input groups for the floor plan DXF file, linked CAD name, level, height to level above, door name and opening sizes, plus fixed settings for plan scale, create walls or check only, replace earlier run and stopping walls at the level above, all feeding a "CAD to Revit walls" node and a report of walls and door openings built.',
  },
  {
    title: 'Purge unused types and materials, then add the project prefix',
    status: 'Used on a project',
    context: FSJ,
    solution: 'Deletes unused wall, floor and ceiling types and materials, then renames what is left with the project prefix (for example 20105-FSJ-H01-). It runs a preview first, and any delete that would remove something still in use is rolled back and reported.',
    tools: ['Dynamo', 'Python', 'Revit API'],
    image: '/uploads/showcase/dynamo-purge-prefix.jpg',
    alt: 'Dynamo graph with an Apply switch and a Prefix input feeding a "Purge Unused + Prefix Used" Python node, with the script open beside it explaining which types and materials count as used.',
  },
  {
    title: 'Align wall tops to slab bottoms',
    status: 'Used on a project',
    context: FSJ,
    solution: 'For the chosen wall types, finds the slab or beam above, in this model or in linked models, and sets each wall top to its underside, with an optional gap. It handles stepped slabs, bridges short gaps and reports every wall it changes.',
    tools: ['Dynamo', 'Python', 'Revit API'],
    image: '/uploads/showcase/dynamo-wall-tops-to-slab.jpg',
    alt: 'Dynamo graph with input and constraint groups (wall types, slab and beam filters, linked models, gap below slab, search height, mode, run switch) feeding an "Align Wall Tops To Slab Bottoms" node and a report listing the walls checked.',
  },
  {
    title: 'Align wall bottoms to floor tops',
    status: 'Used on a project',
    context: FSJ,
    solution: 'Sits each wall of the chosen types on the screed or slab below it, with clearance and search-range settings and an option to keep the wall top fixed. It previews first and reports every wall it changes.',
    tools: ['Dynamo', 'Python', 'Revit API'],
    image: '/uploads/showcase/dynamo-wall-bottoms-to-floor.jpg',
    alt: 'Dynamo graph with input groups (wall types, floor type filters, keep wall top fixed, mode, linked models) and range settings (clearance, search height, maximum gap, run switch) feeding an "Align Wall Bottoms To Floor Tops" node.',
  },
  {
    title: 'Link multiple Revit files by shared coordinates',
    status: 'Experiment',
    solution: 'Pick files from any folder in one window and link them all into the open model "By Shared Coordinates", skipping files that are already linked. Nothing else in the model is changed.',
    tools: ['Dynamo', 'Python', 'Revit API'],
    image: '/uploads/showcase/dynamo-link-shared-coordinates.jpg',
    alt: 'Dynamo graph with a Run switch feeding a "Link Files by Shared Coordinates" Python node, with the script open showing how existing links are collected and files are picked.',
  },
  {
    title: 'Export a Revit schedule to Excel',
    status: 'Experiment',
    solution: 'Reads a schedule by name and writes it to a chosen Excel file and sheet, with options to list every element and set the number of decimal places.',
    tools: ['Dynamo', 'Python', 'Excel'],
    image: '/uploads/showcase/dynamo-schedule-to-excel.jpg',
    alt: 'Dynamo graph with inputs for schedule name, itemise, decimal places and Excel file path, a Read Schedule Python node, and an Export To Excel node with sheet name and start cell.',
  },
  {
    title: 'Scale a Google Maps image to real size',
    status: 'Experiment',
    solution: 'Select the imported map image in Revit, enter its real width from the map scale bar, and the script resizes it with proportions locked, so the site image is at true scale.',
    tools: ['Dynamo', 'Python', 'Revit API'],
    image: '/uploads/showcase/dynamo-scale-google-map.jpg',
    alt: 'Dynamo graph with an image width input feeding a "Scale Google Maps Image" Python node, with the script open showing how the selected raster image width is set.',
  },
  {
    title: 'Sheet creation and export with ISO 19650 naming',
    status: 'Used on a project',
    context: 'ILMI Science & Innovation Center, Riyadh',
    problem: 'Creating sheets one by one and exporting each to PDF and CAD by hand, then renaming every file to the project naming standard.',
    solution: 'Dynamo scripts that create the sheets and export them to PDF and CAD with ISO 19650 file names.',
    tools: ['Dynamo', 'Revit'],
  },
  {
    title: 'Parametric wave facade generator',
    status: 'Experiment',
    solution: 'A Dynamo graph with a CPython3 node that builds a wave facade in Revit from sliders: facade size, fin spacing and thickness, wave amplitude and count, panel size and joint gap. It can create vertical fins, triangular panels or both, and places them as Generic Model elements.',
    tools: ['Dynamo', 'Python (CPython3)', 'Revit API'],
    image: '/uploads/showcase/dynamo-parametric-facade.jpg',
    alt: 'Dynamo graph with sliders for facade width, height, fin spacing, wave amplitude and panel size feeding a CPython3 node that creates wave facade elements in Revit.',
  },
];

// Featured tool shown above the list: a Claude skill I built that turns
// CAD shop-drawing DXFs into LOD 400 Revit families.
export const labFeature = {
  title: 'DXF shop drawings to an LOD 400 Revit family, with a Claude skill I built',
  status: 'Sample' as const,
  context: 'Sample: lift door jambs, elevation E1',
  download: { href: '/downloads/dxf-to-revit-family-skill.zip', label: 'Download the skill (.zip, 135 KB)', note: 'Free to try. Includes the engine, the checking scripts, a small test drawing and its spec. Example drawings from real jobs are left out. Needs Python 3 with ezdxf, numpy, scipy, shapely, matplotlib and opencv-python; the script it writes targets Revit 2021 with Dynamo 2.6.' },
  problem: 'Fit-out shop drawings are produced from the Revit family, so every plan, section and elevation has to match the CAD shop drawing exactly: the same dimensions, joints, profiles, fixings and hatches. Modelling that by hand means reading every note, dimension and hidden fixing, and small details are easy to miss.',
  steps: [
    { k: 'DXF', t: 'Shop drawing' },
    { k: 'Claude skill', t: 'Reads every line' },
    { k: 'Dynamo', t: 'Script written' },
    { k: 'Revit', t: 'LOD 400 family' },
    { k: 'Check', t: 'Back against the DXF' },
  ],
  points: [
    'Reads the whole DXF: blocks at any depth, dimensions, multileader notes, hatches, revision clouds and paper-space layouts, and lists anything it could not read.',
    'Writes a Dynamo 2.6 script (IronPython) that builds the family in Revit 2021 as Casework, with every finish, substructure part and fixing as its own solid and material. The lift jamb example builds 916 solids.',
    'Checks the model before delivery: every written dimension is measured in the model, every note is matched to the part under its arrow, and the drawn lines are compared with the model edges.',
    'Closes the loop: DXF exports of the finished Revit views are compared line by line with the source drawing.',
  ],
  note: 'Each script is tested against a mock of the Revit 2021 API first; its first run in Revit, with the report it prints, is the final check.',
  tools: ['Claude skill', 'Python', 'ezdxf', 'Dynamo', 'IronPython', 'Revit API'],
  before: { src: '/uploads/showcase/dxf-skill-cad-elevation.png', alt: 'CAD shop drawing of three lift door surrounds: elevation E1 with jambs, head panels and skirting, and sections S and S2 through the jamb build-up.', label: 'In: DXF shop drawing' },
  after: { src: '/uploads/showcase/dxf-skill-revit-dynamo.jpg', alt: 'Revit family editor with a 3D view of the three lift door surrounds, showing jambs, dark head panels, timber substructure and skirting, beside Dynamo with LIFT-JAMBS-E1_LOD400_R2021.dyn open: Run, Clear previous and origin shift inputs feed a "Build LIFT-JAMBS-E1 LOD 400 (916 solids)" Python node whose code lists each part with its material.', label: 'Out: Revit family built by the Dynamo script' },
};
