// Raphos software: the standalone Windows app and its modules.
//
// Copy comes from the Raphos marketing master documents and the RaphosApp
// README. Rules: plain English, no prices (not set yet), no customer names,
// no claims the source documents list as "must not make".
// Each product renders at /software/<slug> through src/pages/software/[product].astro.

export interface SoftwareFigure {
  /** Root-absolute path under /public. */
  src: string;
  /** Caption, also used as alt text. */
  caption: string;
  ratio?: string;
}

export interface SoftwareVideo {
  /** Root-absolute .mp4 path under /public. */
  src: string;
  /** Root-absolute poster image path under /public. */
  poster: string;
  /** Caption shown under the video and used as its accessible name. */
  caption: string;
  /** Length shown next to the caption, e.g. "0:50". */
  length: string;
}

export interface SoftwareProduct {
  slug: string;
  name: string;
  /** Short mono label above the title. */
  kicker: string;
  /** One line: what it does. */
  tagline: string;
  /** Card text on /software (one or two short sentences). */
  summary: string;
  /** Who it is for: one line per audience. */
  audience: string[];
  /** Three to six key capabilities. */
  capabilities: { title: string; body: string }[];
  /** Optional extra section, e.g. honest limits or a second tool. */
  notes?: { heading: string; paragraphs: string[] };
  video: SoftwareVideo;
  figures: SoftwareFigure[];
  /** Supported formats and solvers, as label / value rows. */
  formats: { label: string; value: string }[];
  /** System requirements, one line each. */
  requirements: string[];
  /** What the free trial limits, where the app documents it. */
  trial?: string;
}

export const products: SoftwareProduct[] = [
  {
    slug: 'mesh-to-cad',
    name: 'Mesh to CAD',
    kicker: 'Reverse engineering',
    tagline: 'Turns triangle meshes into closed, editable solid CAD, exported as STEP.',
    summary:
      'Rebuilds a scan, an STL file or a topology-optimisation result as one closed solid with planes, cylinders and fillets.',
    audience: [
      'Reverse-engineering and scan teams with legacy, spare or supplier parts that have no CAD.',
      'Topology-optimisation and CAE engineers who need geometry they can edit and mesh again.',
      'Tooling and manufacturing engineers who make fixtures, jigs and replacement parts.',
    ],
    capabilities: [
      {
        title: 'Automatic fit',
        body: 'You give it a mesh. It returns one closed, valid solid. There is no manual surfacing and no feature-by-feature rebuild.',
      },
      {
        title: 'Real CAD faces',
        body: 'The faces are planes, cylinders, cones and fillets, not thousands of flat triangles. You can edit them in any CAD system that reads STEP.',
      },
      {
        title: 'Mesh repair first',
        body: 'It welds vertices, orients the surface, moves spikes back and closes holes before the fit.',
      },
      {
        title: 'Every result is checked',
        body: 'A deviation colour map and report show where the CAD differs from the mesh, and by how much. Each STEP file is read back and checked against the fit.',
      },
      {
        title: 'Features and standard sizes',
        body: 'It finds holes, counterbores, countersinks, hole patterns, pockets, slots, fillets, chamfers and symmetry. It snaps to standard ISO hole sizes when the fit agrees.',
      },
      {
        title: 'From FE models too',
        body: 'Open an OptiStruct, Nastran, Abaqus or Ansys model with topology densities. Elements above a density threshold become a smoothed surface for the fit.',
      },
    ],
    notes: {
      heading: 'Where it works best',
      paragraphs: [
        'Prismatic and turned engineering parts: brackets, housings, plates, flanges, shafts and fasteners. A typical part takes seconds. On 48 public test meshes the median fit took 4.1 seconds on a 4-core laptop.',
        'Fully organic, freeform shapes are still better rebuilt in an interactive surfacing tool.',
      ],
    },
    video: {
      src: '/video/software/mesh-to-cad.mp4',
      poster: '/img/software/mesh-to-cad-poster.webp',
      caption:
        'A bracket mesh of 142,000 triangles: the fit, the deviation map and a STEP AP214 export that passes the STEP check. Demo data.',
      length: '0:50',
    },
    figures: [
      {
        src: '/img/software/mesh-to-cad-anchor.webp',
        caption: 'A public test mesh of 1,050 triangles rebuilt as a solid with 48 planes and 16 cylinders.',
        ratio: '16 / 10',
      },
      {
        src: '/img/software/mesh-to-cad-topology.webp',
        caption: 'An OptiStruct topology result turned into a solid, with the deviation map and STEP AP242 export.',
        ratio: '16 / 9',
      },
    ],
    formats: [
      { label: 'Meshes in', value: 'STL, OBJ, PLY, OFF, 3MF' },
      { label: 'FE models in', value: 'OptiStruct .fem with densities, Nastran .bdf, Abaqus .inp, Ansys .cdb' },
      { label: 'CAD out', value: 'STEP AP214, STEP AP242, IGES, STL, 3MF' },
    ],
    requirements: [
      'Windows 10 or 11, 64-bit.',
      'Uses all CPU cores. No graphics card needed.',
      'No internet connection needed. Nothing is uploaded.',
    ],
    trial: 'STEP files written in the trial carry a trial mark in their header.',
  },
  {
    slug: 'reporting',
    name: 'Reporting',
    kicker: 'FE results to reports',
    tagline:
      'Turns Nastran, OptiStruct, Ansys and Abaqus results into Word, PowerPoint, Excel and PDF reports in your own template.',
    summary:
      'Reads your solver result files and writes the calculation report, the slide deck and the workbook, with tables and contour plots.',
    audience: [
      'CAE analysts who write a calculation report for each load case or design loop.',
      'Test and validation engineers who need the same tables for every run.',
      'Engineering managers who want every report in one house style.',
      'Quality teams who need every number to trace back to a result file.',
    ],
    capabilities: [
      {
        title: 'Reads result files directly',
        body: 'The readers are our own code. They need no solver installation, no solver licence and no Python.',
      },
      {
        title: 'Six ready tables',
        body: 'Model summary, materials, parts and properties, loads and boundary conditions, result extremes per load case, and extremes per part.',
      },
      {
        title: 'Contour plots',
        body: 'Von Mises stress and displacement on the mesh, in seven views, banded or smooth, with the deformed shape if you want it. The plots render on the CPU.',
      },
      {
        title: 'Your own templates',
        body: 'Your Word and PowerPoint templates keep their styles, headers, footers and slide layouts. Captions are numbered.',
      },
      {
        title: 'Run it again after each change',
        body: 'When the design changes, add the new result files and generate again. The template stays the same. The numbers and pictures update.',
      },
    ],
    notes: {
      heading: 'The analyst stays in charge',
      paragraphs: [
        'Reporting fills the tables and plots. The analyst reviews the report and adds the conclusions before it goes out.',
      ],
    },
    video: {
      src: '/video/software/reporting.mp4',
      poster: '/img/software/reporting-poster.webp',
      caption:
        'Two Nastran models: the preview, the choice of outputs, then a generated Word report and slide deck. Public pyNastran example files.',
      length: '0:43',
    },
    figures: [
      {
        src: '/img/software/reporting-word.webp',
        caption: 'Pages of a sample Word report built from public Nastran test files. The template is a placeholder.',
        ratio: '16 / 10',
      },
    ],
    formats: [
      { label: 'Nastran, OptiStruct', value: '.op2 results with .bdf or .fem' },
      { label: 'Ansys', value: 'Mechanical APDL .rst' },
      { label: 'Abaqus', value: '.inp with binary .fil' },
      { label: 'Out', value: 'Word, PowerPoint, Excel, PDF, VTK, CSV' },
    ],
    requirements: [
      'Windows 10 or 11, 64-bit.',
      'PDF output needs Microsoft Office or LibreOffice.',
      'No solver installation or licence needed. Nothing is uploaded.',
    ],
  },
  {
    slug: 'optimiser',
    name: 'Optimiser',
    kicker: 'Design optimisation',
    tagline: 'Finds good designs in few runs of expensive simulations.',
    summary:
      'Picks each next design where improvement is most likely, so a budget of tens of simulation runs goes a long way.',
    audience: [
      'CAE and design engineers who can afford tens of simulation runs, not thousands.',
      'Teams with a solver, a design question and a deadline, but no optimisation platform.',
    ],
    capabilities: [
      {
        title: 'Surrogate-based search',
        body: 'A Gaussian-process model learns from the runs you have. It picks the next design where an improvement is most likely.',
      },
      {
        title: 'Constraints and whole numbers',
        body: 'Each constraint gets its own model, not just a penalty. Variables can be whole numbers, such as a number of ribs.',
      },
      {
        title: 'Several objectives',
        body: 'With two or more objectives you get a Pareto front of trade-off designs.',
      },
      {
        title: 'Works with any solver',
        body: 'Each design runs a command, such as a script that runs your solver. Or export a table of designs, run them elsewhere and import the results. Failed runs are recorded and the search goes on.',
      },
      {
        title: 'Save, continue, export',
        body: 'Save a study and reopen it later. Raise the budget and continue. Start from earlier results. Export CSV or Excel.',
      },
    ],
    notes: {
      heading: 'In our tests',
      paragraphs: [
        'On a constrained steel-beam sizing problem the median best design after 60 runs was 12.511 kg. The known optimum is 12.51 kg.',
        'Every run takes a seed. The same seed gives the same run on the same computer.',
      ],
    },
    video: {
      src: '/video/software/optimiser.mp4',
      poster: '/img/software/optimiser-poster.webp',
      caption: 'The beam example: 40 designs with live convergence and the best design, then an export to Excel.',
      length: '0:31',
    },
    figures: [
      {
        src: '/img/software/optimiser-how-it-works.webp',
        caption: 'How it works: define, sample, simulate, learn, choose, and repeat until the budget is spent.',
        ratio: '16 / 10',
      },
    ],
    formats: [
      { label: 'Each design', value: 'A command you choose, with the design as JSON' },
      { label: 'Results back', value: 'JSON, or a CSV table of designs' },
      { label: 'Export', value: 'CSV, Excel' },
      { label: 'Algorithms', value: 'Gaussian-process surrogate, genetic, multi-objective (HypE), or Auto' },
    ],
    requirements: [
      'Windows 10 or 11, 64-bit.',
      'Your simulations run with your own solver and licences.',
      'Nothing is uploaded.',
    ],
  },
  {
    slug: 'lbm-cfd',
    name: 'LBM CFD',
    kicker: 'Virtual wind tunnel',
    tagline: 'A virtual wind tunnel for comparing and ranking design variants.',
    summary:
      'Runs lattice Boltzmann flow simulations on your design variants and ranks them by drag, lift or side force.',
    audience: [
      'Design and concept engineers who need to compare shapes early, and are not CFD specialists.',
      'CFD engineers who want a fast screening step before their full runs.',
    ],
    capabilities: [
      {
        title: 'No hand meshing',
        body: 'Add your variants as STL or OBJ files. The grid is built automatically, with finer cells around the part.',
      },
      {
        title: 'Simple set-up',
        body: 'Set the speed, air or water, the floor and the wind direction. The page estimates cells, memory and run time before you start.',
      },
      {
        title: 'Ranking against a baseline',
        body: 'Rank the variants by drag force, Cd, lift, downforce or side force. Each one shows its change against the baseline.',
      },
      {
        title: 'See the flow',
        body: 'Side and top slices of speed or pressure, and a drag-coefficient convergence plot. Export the results as CSV and the flow field as VTK.',
      },
      {
        title: 'Tested solver',
        body: 'A D3Q27 cumulant lattice Boltzmann solver with large-eddy simulation and a wall model. It passes our validation suite on standard cases such as cylinder shedding, sphere drag and the lid-driven cavity.',
      },
    ],
    notes: {
      heading: 'What it is for',
      paragraphs: [
        'Use it to compare and rank variants of the same kind while the design can still change.',
        'It is not for absolute drag. Use your validated CFD or a wind tunnel for final values.',
      ],
    },
    video: {
      src: '/video/software/lbm-cfd.mp4',
      poster: '/img/software/lbm-cfd-poster.webp',
      caption:
        'Three body variants on a moving floor, run on the CPU in about 23 minutes (shown 90 times faster), then ranked by drag with flow slices.',
      length: '0:54',
    },
    figures: [
      {
        src: '/img/software/lbm-cfd-ranking.webp',
        caption: 'Four variants ranked by drag force, with the convergence plot and a speed slice.',
        ratio: '16 / 9.7',
      },
    ],
    formats: [
      { label: 'Geometry in', value: 'STL, OBJ (mm, cm, m or in; Z or Y up)' },
      { label: 'Results out', value: 'CSV ranking, VTK flow field' },
    ],
    requirements: [
      'Windows 10 or 11, 64-bit.',
      'x86-64 CPU with AVX2. Runs use all cores.',
      'On Windows, runs use the CPU today. CPU runs are slower than GPU runs, so keep the grid small. GPU support on Windows is still being tested.',
    ],
  },
  {
    slug: 'packing',
    name: 'Packing',
    kicker: 'Nesting and luggage volume',
    tagline:
      "Packs parts densely into a 3D printer's build volume, and measures luggage volume with standard blocks.",
    summary:
      "Nests many parts into a printer's build volume so every part can be taken out, and counts luggage volume in standard blocks.",
    audience: [
      'Additive-manufacturing teams who print many parts in one build.',
      'Vehicle engineers who need the luggage volume of a boot.',
    ],
    capabilities: [
      {
        title: 'Parts and copies',
        body: 'Add parts as STL, OBJ, 3MF, PLY or OFF. Set the copies, a priority and the turns allowed for each part.',
      },
      {
        title: 'Build volumes',
        body: 'Pick a preset for common industrial printers, a generic size or your own. Set the gap between parts and the voxel size.',
      },
      {
        title: 'Three ways to pack',
        body: 'Pack the copies you asked for, fill the build, or place every copy in the fewest builds. You can also pack on the build plate only.',
      },
      {
        title: 'Every part can be taken out',
        body: 'Parts are lowered into place from above, so no part locks another in.',
      },
      {
        title: 'Clear results',
        body: 'Density, build height, the parts not placed and why, and a 3D view of each build. Export 3MF (one object per part), STL or CSV.',
      },
    ],
    notes: {
      heading: 'Luggage volume',
      paragraphs: [
        'Open the boot cavity and set the boundary plane. The tool packs ISO 3832 blocks (200 × 100 × 50 mm, 1 litre each) or your own boxes.',
        'You read the volume in litres of blocks, next to the raw cavity volume. It is an estimate that follows the method, not a certified measurement.',
      ],
    },
    video: {
      src: '/video/software/packing.mp4',
      poster: '/img/software/packing-poster.webp',
      caption: 'Seven parts packed as 256 copies in one build, then exported as 3MF.',
      length: '0:36',
    },
    figures: [
      {
        src: '/img/software/packing-luggage.webp',
        caption: 'Luggage volume: ISO 3832 blocks packed below the boundary plane of a boot cavity. Demo data.',
        ratio: '16 / 9',
      },
    ],
    formats: [
      { label: 'Parts in', value: 'STL, OBJ, 3MF, PLY, OFF' },
      { label: 'Builds out', value: '3MF, STL, CSV' },
      { label: 'Luggage blocks', value: 'ISO 3832 block, or your own boxes' },
    ],
    requirements: [
      'Windows 10 or 11, 64-bit.',
      'Runs on the CPU, on all cores. No graphics card needed.',
      'Nothing is uploaded.',
    ],
    trial: '3MF files exported in the trial carry a trial note in their metadata.',
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
