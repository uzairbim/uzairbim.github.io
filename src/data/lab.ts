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
