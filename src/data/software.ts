// ============================================================
//  Raphos — standalone software (the Raphos desktop app)
//
//  Single source of truth for the Software section, the header
//  submenu and the footer:
//    /software            -> src/pages/software/index.astro
//    /software/[product]  -> src/pages/software/[product].astro
//    /software/trial      -> src/pages/software/trial.astro (direct download, no form)
//    /software/buy        -> src/pages/software/buy.astro (the app links here when a trial ends)
//
//  These are the standalone products. The Synera add-ins live in
//  the Work section (src/data/work.ts).
// ============================================================

export interface Demo {
  /** Root-absolute .mp4 under /public. */
  video: string;
  /** Poster frame shown until the visitor presses play. */
  poster: string;
  caption: string;
}

export interface Product {
  slug: string;
  name: string;
  /** Small label above the title. */
  kicker: string;
  /** Page H1. */
  title: string;
  /** One or two sentences under the H1; also the meta description. */
  lede: string;
  /** Card text. */
  summary: string;
  /** 4:3 card picture. */
  card: string;
  cardAlt: string;
  demo: Demo;
  features: { title: string; body: string }[];
  /** A second picture or video, after the features. */
  more?: { heading: string; body: string; demo?: Demo; image?: { src: string; alt: string; ratio: string } };
  specs: { label: string; value: string }[];
  /** What the product is not for, in plain words. */
  limits: string[];
}

export const products: Product[] = [
  {
    slug: 'mesh-to-cad',
    name: 'Mesh to CAD',
    kicker: 'Scans, STL files and topology results',
    title: 'Turn a mesh into solid CAD.',
    lede:
      'Raphos Mesh to CAD rebuilds a triangle mesh as a closed solid with real planes, cylinders and fillets, checks it against the mesh and exports STEP.',
    summary: 'Rebuild scans, STL files and topology-optimisation results as solid CAD, and export STEP.',
    card: '/img/software/mesh-to-cad-card.jpg',
    cardAlt: 'A bracket rebuilt from a mesh as solid CAD',
    demo: {
      video: '/video/software/mesh-to-cad.mp4',
      poster: '/img/software/mesh-to-cad.jpg',
      caption: 'From a bracket mesh to a checked STEP file. Demo part, 50 seconds, no sound.',
    },
    features: [
      { title: 'Automatic fit', body: 'Open a mesh and run. The software finds the sketches, extrusions, revolves and cuts that describe the part.' },
      { title: 'Real CAD faces', body: 'Holes are cylinders and flat faces are planes, so you can edit the part in your CAD system.' },
      { title: 'Deviation map', body: 'A colour map and the mean, 95th percentile and maximum distance show how close the solid is to the mesh.' },
      { title: 'Checked STEP', body: 'Every STEP file is read back and compared with the fit before you use it.' },
      { title: 'Feature list', body: 'Holes, counterbores, pockets, slots, patterns and fillets are listed with their dimensions.' },
      { title: 'Mesh repair', body: 'Small holes, flipped faces and duplicate triangles are fixed before the fit.' },
    ],
    more: {
      heading: 'From topology optimisation to CAD',
      body: 'Open the finite element model with its element densities, choose the threshold, and fit the result. The software reads OptiStruct, Nastran, Abaqus and Ansys mesh files.',
      demo: {
        video: '/video/software/topology-to-cad.mp4',
        poster: '/img/software/topology-to-cad.jpg',
        caption: 'A topology-optimised bracket, rebuilt and exported. Demo model, 66 seconds, no sound.',
      },
    },
    specs: [
      { label: 'Reads', value: 'STL, OBJ, PLY, OFF, 3MF; OptiStruct .fem, Nastran .bdf, Abaqus .inp and Ansys .cdb meshes' },
      { label: 'Writes', value: 'STEP AP214 and AP242, IGES, STL, 3MF' },
      { label: 'Test result', value: 'On 48 public test meshes, 47 solids overlapped the input mesh by 90 % or more (intersection over union), and 38 also gave a STEP file that passed the check' },
      { label: 'Runs on', value: 'Windows 10 and 11, 64-bit' },
    ],
    limits: [
      'It works best on plates, brackets, housings, shafts and other parts made of flat and round faces. For fully freeform shapes, an interactive surfacing tool gives a better result.',
      'Some complex parts do not give a valid STEP file. The software tells you when that happens.',
    ],
  },
  {
    slug: 'reporting',
    name: 'Reporting',
    kicker: 'Finite element results to Office',
    title: 'Solver results to finished reports.',
    lede:
      'Raphos Reporting reads Nastran, Ansys and Abaqus result files and writes Word, PowerPoint and Excel reports in your own template, with tables and contour plots.',
    summary: 'Turn Nastran, Ansys and Abaqus results into Word, PowerPoint and Excel reports in your own template.',
    card: '/img/software/reporting-card.jpg',
    cardAlt: 'A Word report and a PowerPoint slide with stress plots',
    demo: {
      video: '/video/software/reporting.mp4',
      poster: '/img/software/reporting.jpg',
      caption: 'From two result files to a Word report and a slide deck. Demo models, 43 seconds, no sound.',
    },
    features: [
      { title: 'No solver needed', body: 'The software reads the result files directly, without a solver licence or a post-processor.' },
      { title: 'Your template', body: 'Styles, table formats, cover page, headers and footers come from your own Word and PowerPoint files.' },
      { title: 'Ready tables', body: 'Model summary, materials, parts, loads and boundary conditions, and result extremes per load case and per part.' },
      { title: 'Contour plots', body: 'Stress and displacement in seven views, with banded or smooth colours and an optional deformed shape.' },
      { title: 'One report, several solvers', body: 'Nastran, Ansys and Abaqus models can go into the same document, in the same layout.' },
      { title: 'Run it again', body: 'When the design changes, run the same report on the new results. The numbers and pictures update.' },
    ],
    more: {
      heading: 'Ordinary Office files',
      body: 'The report and the slides stay fully editable. Check them, add your conclusions and send them.',
      image: { src: '/img/software/reporting-output.jpg', alt: 'A Word report page and a PowerPoint slide written by Raphos Reporting', ratio: '1600 / 875' },
    },
    specs: [
      { label: 'Reads', value: 'Nastran .bdf with .op2 (32-bit), Ansys .rst, Abaqus .inp with binary .fil' },
      { label: 'Writes', value: 'Word, PowerPoint, Excel, CSV and VTK; PDF through Microsoft Office or LibreOffice' },
      { label: 'Tested against', value: 'Reference readers on public sample files: maximum stress and displacement agree within 0.01 %' },
      { label: 'Runs on', value: 'Windows 10 and 11, 64-bit' },
    ],
    limits: [
      'Abaqus .odb files are not read. Ask Abaqus to write a .fil file as well.',
      'The software reports the results. It does not check the design against a standard.',
    ],
  },
  {
    slug: 'optimiser',
    name: 'Optimiser',
    kicker: 'Design optimisation',
    title: 'Good designs from few simulation runs.',
    lede:
      'Raphos Optimiser drives your own solver or script. It learns from every run and picks the next design to try, so an expensive simulation is used where it helps most.',
    summary: 'Drive your own solver or script, and find good designs in tens of runs instead of thousands.',
    card: '/img/software/optimiser-card.jpg',
    cardAlt: 'Convergence plot: the best mass falls over 40 runs',
    demo: {
      video: '/video/software/optimiser.mp4',
      poster: '/img/software/optimiser.jpg',
      caption: 'A steel beam sized for minimum mass in 40 runs. Demo study, 31 seconds, no sound.',
    },
    features: [
      { title: 'Works with your solver', body: 'Any program or script that starts from a command line can evaluate a design. You can also fill in a table by hand.' },
      { title: 'Learns from each run', body: 'A statistical model of your results predicts where the next improvement is most likely.' },
      { title: 'Real constraints', body: 'Limits on stress, deflection or frequency each get their own model, so fewer runs are wasted.' },
      { title: 'Several objectives', body: 'Trade mass against stiffness, or drag against lift, and see the best compromises on one chart.' },
      { title: 'Choice of algorithms', body: 'Surrogate models for costly simulations, genetic and multi-objective algorithms for cheap ones.' },
      { title: 'Safe to interrupt', body: 'Pause, stop, save and continue. A failed simulation is recorded and the study goes on.' },
    ],
    specs: [
      { label: 'Evaluates designs with', value: 'A command or script on your computer, or a table you import' },
      { label: 'Variables', value: 'Continuous and whole-number, with limits' },
      { label: 'Exports', value: 'CSV, Excel and a study file with every design' },
      { label: 'Test result', value: 'On a constrained steel beam, a median of 12.511 kg after 60 runs. The known optimum is 12.51 kg.' },
      { label: 'Runs on', value: 'Windows 10 and 11, 64-bit' },
    ],
    limits: [
      'You bring the simulation. The Optimiser chooses the designs and your solver calculates them.',
      'It does not include sensitivity or robustness studies.',
    ],
  },
  {
    slug: 'cfd',
    name: 'LBM CFD',
    kicker: 'Virtual wind tunnel',
    title: 'Compare designs in a virtual wind tunnel.',
    lede:
      'Raphos LBM CFD runs your STL files through the same wind tunnel and ranks them by drag, lift or side force. There is no mesh to build.',
    summary: 'Run design variants through the same wind tunnel and rank them early, with no meshing.',
    card: '/img/work/lbm-dodo-streamlines.jpg',
    cardAlt: 'Streamlines around a dodo in the Raphos wind tunnel',
    demo: {
      video: '/video/software/cfd.mp4',
      poster: '/img/software/cfd.jpg',
      caption: 'Three car shapes ranked by drag. Demo shapes on a coarse grid, 54 seconds, no sound.',
    },
    features: [
      { title: 'No meshing', body: 'Add STL or OBJ files. The software builds the grid and refines it around the part.' },
      { title: 'Side-by-side ranking', body: 'Every variant runs in the same tunnel and is compared with your baseline.' },
      { title: 'Forces over time', body: 'Drag, lift, downforce and side force, with a plot that shows if the run has settled.' },
      { title: 'Flow pictures', body: 'Slices of speed and pressure in the app, and a flow file for ParaView.' },
      { title: 'Ground and wind', body: 'Fixed or moving floor, air or water, and any of four wind directions.' },
      { title: 'Turbulence model', body: 'Large-eddy simulation follows the large swirls in the wake over time.' },
    ],
    more: {
      heading: 'The engine behind it',
      body: 'The solver is our own lattice-Boltzmann code. It is checked on 59 test cases, including flow past a cylinder and a sphere, a driven cavity and natural convection.',
      image: { src: '/img/work/lbm-dodo-streamlines.jpg', alt: 'Time-averaged streamlines around a dodo, calculated with the Raphos LBM engine', ratio: '16 / 9' },
    },
    specs: [
      { label: 'Reads', value: 'STL and OBJ' },
      { label: 'Writes', value: 'Ranking as CSV, flow and surface fields as VTK' },
      { label: 'Test result', value: 'On six simple shapes, 14 of 15 pairs came out in the same drag order as the handbook values' },
      { label: 'Runs on', value: 'Windows 10 and 11, 64-bit, on the processor. NVIDIA GPU runs are available on Linux; ask us.' },
    ],
    limits: [
      'Use it to choose between variants, not for final drag figures. On car-like bodies, the absolute drag comes out too high.',
      'Differences of a few per cent, and rounded shapes where the flow separates from a smooth surface, need a check in a validated tool.',
    ],
  },
  {
    slug: 'packing',
    name: 'Packing',
    kicker: '3D printing and luggage volume',
    title: 'Fit more parts in every build.',
    lede:
      'Raphos Packing nests parts in the build volume of a 3D printer and checks that every part can be taken out. It also measures luggage volume in litres with standard blocks.',
    summary: 'Nest parts for powder-bed 3D printing, and measure luggage volume in litres.',
    card: '/img/software/packing-card.jpg',
    cardAlt: '256 parts nested in a 3D printer build volume',
    demo: {
      video: '/video/software/packing-nesting.mp4',
      poster: '/img/software/packing-nesting.jpg',
      caption: 'Filling a build volume with a mix of parts. Demo parts, 36 seconds, no sound.',
    },
    features: [
      { title: 'True 3D nesting', body: 'Parts sit inside and between each other, not in boxes, with the gap you set.' },
      { title: 'No trapped parts', body: 'Parts that could not be taken out of the finished build are left out.' },
      { title: 'Fill or fewest builds', body: 'Pack the copies you need, fill the volume, or spread an order over as few builds as possible.' },
      { title: 'Control per part', body: 'Set the copies, the priority and the turns each part may take.' },
      { title: 'Printer sizes included', body: 'Common powder-bed build volumes are built in, and you can type your own.' },
      { title: 'Ready to print', body: 'Export 3MF with one object per part, or STL and a CSV list of positions.' },
    ],
    more: {
      heading: 'Luggage volume in litres',
      body: 'Open the boot cavity, set the height of the boundary plane and pack it with the 200 × 100 × 50 mm blocks of ISO 3832, or with your own boxes. You get the litres and the position of every block.',
      demo: {
        video: '/video/software/packing-luggage.mp4',
        poster: '/img/software/packing-luggage.jpg',
        caption: 'A car boot filled with one-litre blocks. Demo cavity, 35 seconds, no sound.',
      },
    },
    specs: [
      { label: 'Reads', value: 'STL, OBJ, 3MF, PLY and OFF' },
      { label: 'Writes', value: '3MF, STL and CSV' },
      { label: 'Runs on', value: 'Windows 10 and 11, 64-bit' },
    ],
    limits: [
      'The luggage volume is an estimate. A certified ISO 3832 measurement is made by hand in the vehicle.',
      'It does not generate supports or slices. Your printer software does that.',
    ],
  },
];

export const trialHref = () => '/software/trial/';

/** The licence request page. The app opens it as /software/buy#product=cfd,packing&code=<machine code>. */
export const buyHref = (slug?: string) => `/software/buy/${slug ? `#product=${slug}` : ''}`;

/** The installer behind the download button. Update all four together for each release. */
export const download = {
  version: '0.9.3',
  size: '308 MB',
  url: 'https://pub-9f08d8f7113e4760a5f684e09087159c.r2.dev/0.9.3/Raphos-0.9.3-x64.msi',
  sha256: 'a94e5456f2767fc7eecd9f5ee8efaf731f30b7d4c2ab8c7ed8e710babf6f5140',
};

export const productHref = (slug: string) => `/software/${slug}`;
