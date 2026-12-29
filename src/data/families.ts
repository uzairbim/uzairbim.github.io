// Revit families I built, shown on the Home page.
// Everything here is read from the family screenshots: materials, switches and sizes.
export type Family = {
  id: string;
  title: string;
  context?: string;
  text: string;
  facts: string[];
  image: string;        // model view on white
  alt: string;
  types?: string;       // Family Types dialog screenshot
  typesAlt?: string;
};

export const families: Family[] = [
  {
    id: 'lockers',
    title: 'Casework lockers',
    text: 'A bank of full-height timber lockers with the joinery framing modelled behind the panels: top and base frames, side carcasses, doors and locks, so the substructure reads correctly in sections and shop drawings.',
    facts: ['Casework', 'Framing modelled'],
    image: '/uploads/families/casework-lockers.jpg',
    alt: 'Isometric Revit view of a casework family: a row of timber locker doors with locks, framed by modelled timber top, base and side carcasses.',
  },
  {
    id: 'vanity',
    title: 'Vanity hanging type and vanity mirror',
    context: 'Four Seasons Hotel Jeddah · Level 8',
    text: 'A wall-hung vanity with three basins, a stone top, apron and cladding, and framed mirrors. Every layer has its own material, from the stone and MR-01 mirror down to the plywood, MDF backing, timber grounds, packers, Z-clips and anchors. Switches show or hide the fixings, substructure, stone, site items and the MEP wall light.',
    facts: ['17 material parameters', '5 visibility switches'],
    image: '/uploads/families/vanity-mirror.jpg',
    alt: 'Isometric Revit view of a vanity family: stone-clad wall with three framed mirrors and wall lights above a stone vanity top with three basins and taps.',
    types: '/uploads/families/vanity-mirror-family-types.jpg',
    typesAlt: 'Revit Family Types dialog for the vanity family listing material parameters such as MR-01 mirror, ST-16 stone top, timber ground and Z-clip, with dimension and visibility parameters, beside the 3D view.',
  },
  {
    id: 'amenities',
    title: 'Amenities unit',
    context: 'Four Seasons Hotel Jeddah · Level 8 gym',
    text: 'A 1700 x 720 base cabinet with a granite top, and a suspended onyx box above it with LED profiles. Finishes follow the interior design codes (LM-06 laminate, MT-03 bronze, SF-10 onyx, ST-16 granite, TB-11 veneer), with the plywood substructure modelled in both directions. Switches show or hide equipment by others, hardware, LED profiles and the substructure.',
    facts: ['13 material parameters', '4 visibility switches'],
    image: '/uploads/families/amenities-unit.jpg',
    alt: 'Isometric Revit view of an amenities unit family: a suspended box with a steel frame above a timber base cabinet with a stone top and glass door.',
    types: '/uploads/families/amenities-unit-family-types.jpg',
    typesAlt: 'Revit Family Types dialog for the amenities unit family, type "Amenities Unit 1700x720 - base 940 + suspended onyx box 1515-3250", listing finish materials and visibility switches beside the 3D view.',
  },
  {
    id: 'bench',
    title: 'Shower cubicle bench',
    context: 'Four Seasons Hotel Jeddah · Level 8 changing rooms',
    text: 'An 850 x 300 x 450 bench with ST-02 stone ends and an iroko slatted seat on a black powder-coated 20 x 40 steel frame. The plywood backing, plates and screws can be switched on for shop drawings.',
    facts: ['5 material parameters', '2 visibility switches'],
    image: '/uploads/families/shower-bench.jpg',
    alt: 'Isometric Revit view of a bench family with veined stone end panels and a slatted iroko timber seat.',
    types: '/uploads/families/shower-bench-family-types.jpg',
    typesAlt: 'Revit Family Types dialog for the shower cubicle bench family, type "Shower Cubicle Bench 850x300x450", listing ST-02 stone, TB-11 iroko, steel frame, plywood backing and screw materials, beside the 3D view.',
  },
  {
    id: 'lattice',
    title: 'Decorative lattice screen door',
    text: 'Four framed leaves, with a long vertical pull handle where the two centre leaves meet. Each leaf has a geometric star-and-hexagon lattice around a central panel of organic fretwork, with diamond lattice bands at the top and bottom and a solid base. The whole pattern is modelled as solid geometry, so it reads in 3D, elevations and sections.',
    facts: ['4 leaves', 'Lattice modelled in 3D'],
    image: '/uploads/families/lattice-screen-door.jpg',
    alt: 'Isometric Revit view of a four-leaf decorative screen door in a timber finish: geometric star and hexagon lattice frames around panels of organic fretwork, diamond lattice bands at the top and bottom, and a long vertical pull handle between the two centre leaves.',
  },
];
