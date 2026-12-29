// ============================================================
//  Raphos — Work taxonomy & content
//
//  Single source of truth for the Work section. Mirrors the old
//  WordPress structure: three category "parent" pages —
//    • Synera add-ins
//    • Grasshopper / Rhino plugins
//    • Websites (data-science products)
//  — each with individual child project pages.
//
//  Pages are generated from this data via dynamic routes:
//    /work/[category]            -> src/pages/work/[category]/index.astro
//    /work/[category]/[project]  -> src/pages/work/[category]/[project].astro
//
//  To edit copy, add a project, or add a category, change it here.
// ============================================================

export interface WorkLink {
  label: string;
  href: string;
  /** Short note shown next to the link (optional). */
  note?: string;
}

export interface BodySection {
  heading: string;
  paragraphs: string[];
  /** Optional bullet list rendered after the paragraphs. */
  list?: string[];
}

/** An image (real, or a placeholder when src is absent). */
export interface ImageSlot {
  /** Describes the image (used as alt text and caption). */
  caption: string;
  /** Root-absolute path under /public, e.g. "/img/work/foo.png". Omit for a placeholder. */
  src?: string;
  /** Aspect ratio, e.g. "16 / 9", "4 / 3", "1 / 1". Defaults to 16 / 9. */
  ratio?: string;
  /** Fill mode: "cover" for screenshots/photos, "contain" for logos/diagrams. */
  fit?: 'cover' | 'contain';
  /** Optional image credit (e.g. licence attribution), shown under the caption. */
  credit?: string;
  /** Optional URL the credit links to (e.g. the source/licence page). */
  creditHref?: string;
  /** Optional looping video (root-absolute .mp4); `src` is then its poster frame. */
  video?: string;
  /** Show the hero at full container width instead of half (wide simulation renders). */
  wide?: boolean;
}

export interface Project {
  slug: string;
  category: string;
  title: string;
  /** Small label above the title. */
  kicker: string;
  /** One-line hero summary. */
  tagline: string;
  /** Card / meta summary (kept short). */
  summary: string;
  tags: string[];
  /** External + reference links — rendered as normal dofollow links. */
  links: WorkLink[];
  /** Opening paragraph(s) under the hero. */
  intro: string[];
  /** Reserved imagery (hero + inline). First entry is treated as the hero. */
  images: ImageSlot[];
  sections: BodySection[];
  /** Short "at a glance" bullets. */
  highlights: string[];
  /** Optional labelled feature thumbnails, shown as a strip on the page. */
  gallery?: GalleryItem[];
  /** Card thumbnail, when the hero (e.g. a wide video poster) crops badly in a card. */
  thumbnail?: string;
  /** Interactive 3D flow view (FlowViewer), shown full width under the hero. */
  viewer?: { data: string; poster: string; caption: string };
}

/** A small labelled image in a feature strip. */
export interface GalleryItem {
  src: string;
  label: string;
  fit?: 'cover' | 'contain';
}

export interface Category {
  slug: string;
  name: string;
  eyebrow: string;
  /** Page H1. */
  title: string;
  /** Hero lede. */
  lede: string;
  /** Intro paragraphs for the category page. */
  description: string[];
  /** External / reference links for the category. */
  links: WorkLink[];
  /** Hero image placeholder for the category. */
  image: ImageSlot;
  /** Ordered child project slugs. */
  projectSlugs: string[];
}

// ------------------------------------------------------------
//  Categories
// ------------------------------------------------------------

export const categories: Category[] = [
  {
    slug: 'synera',
    name: 'Synera Add-ins',
    eyebrow: 'Synera · Partnership',
    title: 'Add-ins for the Synera platform.',
    lede:
      'A suite of Raphos add-ins that bring physics, optimization and connectivity to Synera — the visual-programming and automation platform for engineering.',
    description: [
      'Synera (formerly ELISE) is a low-code, visual-programming platform that lets engineering teams capture their know-how as automated workflows — connecting CAD, CAE, PLM and data into a single, repeatable graph. Raphos builds and maintains a family of add-ins that extend Synera with capabilities our clients asked for: a fast physics solver, an optimizer, automatic cable and pipe routing, research-grade mesh and point-cloud processing, productivity tools, and connectors to external simulation, MATLAB and the Microsoft 365 / Power Platform stack.',
      'Each add-in is developed in close partnership with the Synera team and tuned for production use — robust, fast and engineered to slot into real automation pipelines rather than one-off scripts. Together they let designers go from geometry to a validated, optimized result without leaving the Synera canvas.',
    ],
    links: [
      { label: 'Synera platform', href: 'https://www.synera.io', note: 'synera.io' },
    ],
    image: {
      caption:
        'The Synera visual-programming platform — the automation environment the Raphos add-ins extend',
      src: '/img/work/synera-splash.png',
      ratio: '16 / 9',
      fit: 'cover',
    },
    projectSlugs: [
      'raphos-physics',
      'raphos-optimizer',
      'raphos-bundle',
      'raphos-tools',
      'raphos-geometry',
      'simscale-connector',
      'matlab-connector',
      'ms-office-connector',
      'raphos-teams-connector',
      'power-automate-connector',
      'power-bi-connector',
    ],
  },
  {
    slug: 'grasshopper-rhino',
    name: 'Grasshopper Plugins',
    eyebrow: 'Rhino · Grasshopper',
    title: 'Plugins for Rhino & Grasshopper.',
    lede:
      'Scientific tools for computational designers — machine learning, optimization, tensor fields and advanced meshing, packaged as plugins used by designers worldwide.',
    description: [
      'Grasshopper, the visual-programming environment for Rhino, is where a huge amount of computational design happens. Raphos builds plugins that put research-grade methods — machine learning, non-linear optimization, vector-field manipulation and C++-powered geometry — directly into the designer’s hands, with components that behave like native Grasshopper nodes.',
      'Our plugins are distributed free on Food4Rhino and have been downloaded and used by designers, engineers and researchers around the world. They are built on optimized, battle-tested libraries and have featured in peer-reviewed research and academic workshops.',
    ],
    links: [
      { label: 'Rhinoceros 3D', href: 'https://www.rhino3d.com', note: 'rhino3d.com' },
      { label: 'Food4Rhino', href: 'https://www.food4rhino.com', note: 'plugin marketplace' },
    ],
    image: {
      caption:
        'A doubly-curved structural shell modelled in Rhino — the kind of free-form geometry the Raphos plugins make buildable',
      src: '/img/work/rhino-shell.png',
      ratio: '16 / 9',
      fit: 'cover',
    },
    projectSlugs: ['dodo', 'capybara'],
  },
  {
    slug: 'cfd',
    name: 'CFD',
    eyebrow: 'Computational fluid dynamics',
    title: 'A state-of-the-art lattice-Boltzmann solver.',
    lede:
      'Our own GPU-accelerated CFD engine for external aerodynamics, internal flows and heat transfer — fast enough to sit inside a design loop.',
    description: [
      'Raphos LBM is a lattice-Boltzmann CFD engine written from scratch at Raphos. It uses the methods behind the current generation of high-performance LBM codes — cumulant collision on a D3Q27 lattice, in-place AA streaming, compressed FP16 storage and interpolated wall boundaries — so that transient, turbulent flows around real geometry run on a single GPU or a laptop CPU.',
      'The engine is a standalone C++ library with a plain C API, so it can be embedded in any tool. It also ships as a Synera add-in, where a virtual wind tunnel is a handful of nodes on the canvas.',
    ],
    links: [],
    image: {
      caption:
        'Raphos LBM: a dodo in a virtual wind tunnel at 10 m/s, seen from above, with vorticity on a horizontal plane through the body (rendered from the standalone engine)',
      src: '/img/work/lbm-dodo-top.jpg',
      video: '/img/work/lbm-dodo-top.mp4',
      ratio: '3 / 1',
      fit: 'cover',
      wide: true,
    },
    projectSlugs: ['raphos-lbm'],
  },
  {
    slug: 'research',
    name: 'Research',
    eyebrow: 'Papers · Open source · Experiments',
    title: 'Research we publish in the open.',
    lede:
      'Our published papers, from reciprocal frames to tall buildings in the wind, the theory behind structural design proved in the Lean theorem prover, and our experiments in machine learning for design.',
    description: [
      'Engineering software rests on theory that is usually trusted rather than checked: tensor identities, energy principles, closed-form solutions, homogenized stiffnesses. We formalise that theory in Lean 4 on top of Mathlib, so every statement is verified by a proof checker, down to the axioms.',
      'The work is public on GitHub. It started from our own research on reciprocal frames, published at IASS 2013, and grew into a general library of continuum mechanics and structural theories.',
      'Each of our papers has its own page below: structural homogenization, computational architecture, gridshell layout, machine learning for steel design, and full-scale wind monitoring of a London tower.',
      'Our experiments have pages too. The first is a model that turns text into Grasshopper graphs, with what worked and what did not.',
    ],
    links: [
      { label: 'lean-mechanics on GitHub', href: 'https://github.com/raphos-com/lean-mechanics', note: 'github.com/raphos-com' },
      { label: 'Research papers', href: 'https://www.researchgate.net/profile/Lorenzo-Greco', note: 'ResearchGate' },
    ],
    image: {
      caption: 'The lean-mechanics library: eight areas of continuum mechanics, and a published paper formalised on top of them',
      src: '/img/work/lean-modules.png',
      ratio: '2 / 1',
      fit: 'cover',
      wide: true,
    },
    projectSlugs: [
      'lean-mechanics',
      'text-to-grasshopper',
      'reciprocal-systems-homogenization',
      'scuola-normale-roof',
      'quad-gridshell-stress-curvature',
      'steel-connections-ml',
      'tall-building-wind-response',
      'tall-building-aeroelastic',
    ],
  },
  {
    slug: 'websites',
    name: 'Websites & Products',
    eyebrow: 'Data-science products',
    title: 'Data-science products we build and run.',
    lede:
      'Independent web products where we own the full stack — from the data and the models to the interface our users see.',
    description: [
      'Alongside client work, Raphos designs, builds and operates its own data-science web products. They are where we put our research into production at scale: natural-language processing, knowledge graphs, embeddings, econometric modelling and large-scale data engineering, all wrapped in fast, usable interfaces.',
      'Each product below is live and independently accessible. They share a common DNA — taking a large, messy dataset and turning it into something genuinely useful — and they double as a public showcase of how we think about data, modelling and product design.',
    ],
    links: [],
    image: {
      caption:
        'CityDataLab — one of the live Raphos data-science web products',
      src: '/img/work/web-products.png',
      ratio: '16 / 9',
      fit: 'cover',
    },
    projectSlugs: [
      'babelotheca',
      'citydatalab',
      'ariadnes-gallery',
    ],
  },
];

// ------------------------------------------------------------
//  Projects
// ------------------------------------------------------------

export const projects: Project[] = [
  // ---------------- Synera ----------------
  {
    slug: 'raphos-physics',
    category: 'synera',
    title: 'Raphos Physics',
    kicker: 'Synera add-in · Solver',
    tagline:
      'A fast, robust spring-particle and dynamic-relaxation solver, built natively into Synera.',
    summary:
      'Dynamic-relaxation / spring-particle physics solver for form-finding and simulation inside Synera.',
    tags: ['Dynamic relaxation', 'Form-finding', 'Spring-particle', 'Simulation'],
    links: [
      { label: 'Synera platform', href: 'https://www.synera.io' },
    ],
    intro: [
      'Raphos Physics is a particle-spring physics engine that runs directly inside Synera. It is built for the kind of form-finding and equilibrium problems that come up constantly in engineering design — tension structures, gridshells, cable nets, membranes and relaxed meshes — where you need to find the shape that a system naturally settles into under load.',
      'Where many solvers are either fast-but-fragile or accurate-but-slow, Raphos Physics is engineered to be both: a stable integrator and well-tuned constraint handling let it converge quickly on large systems without blowing up, so it stays interactive even on demanding models.',
    ],
    images: [
      {
        caption:
          'A tensile membrane form-found by the Raphos Physics solver',
        src: '/img/work/physics-membrane.png',
        ratio: '16 / 9',
        fit: 'cover',
      },
    ],
    sections: [
      {
        heading: 'What it does',
        paragraphs: [
          'The solver models geometry as a network of particles connected by springs and constraints. You define goals — target lengths, anchors, loads, areas, planarity, smoothing — and the engine iterates the system towards equilibrium. The result is a physically meaningful shape rather than an arbitrary one.',
        ],
        list: [
          'Form-finding of tension and compression structures: membranes, cable nets, gridshells and shells.',
          'Mesh relaxation and smoothing while honouring fixed points and boundary conditions.',
          'Goal-based modelling: combine length, anchor, load, planarity and smoothing goals with individual weights.',
          'Interactive convergence that stays responsive on large meshes.',
        ],
      },
      {
        heading: 'Built for production workflows',
        paragraphs: [
          'Because it lives inside Synera, the solver is not an island. Its results flow straight into the rest of an automated workflow — geometry generation upstream, analysis, optimization and documentation downstream — so form-finding becomes one repeatable step in a larger engineering pipeline rather than a manual detour.',
          'It is built in close partnership with the Synera team and tuned for robustness: sensible defaults, predictable behaviour and graceful handling of the awkward, under-constrained cases that appear in real projects.',
        ],
      },
    ],
    highlights: [
      'Stable, fast spring-particle / dynamic-relaxation integration',
      'Goal-based form-finding with weighted constraints',
      'Native Synera add-in — composable with full workflows',
      'Interactive on large meshes',
    ],
    gallery: [
      { src: '/img/work/physics-am-channels.png', label: 'Additive manufacturing of channels', fit: 'cover' },
      { src: '/img/work/physics-packing.png', label: 'Particle packing & collisions', fit: 'contain' },
      { src: '/img/work/physics-fields.jpg', label: 'Design with fields', fit: 'cover' },
    ],
  },
  {
    slug: 'raphos-optimizer',
    category: 'synera',
    title: 'Raphos Optimizer',
    kicker: 'Synera add-in · Optimization',
    tagline:
      'Single- and multi-objective optimization for Synera workflows — from gradient methods to metaheuristics.',
    summary:
      'Optimization engine for Synera: gradient-based and heuristic solvers for engineering design problems.',
    tags: ['Optimization', 'Genetic algorithms', 'Gradient descent', 'Multi-objective'],
    links: [{ label: 'Synera platform', href: 'https://www.synera.io' }],
    intro: [
      'Raphos Optimizer turns a Synera workflow into a search problem you can solve automatically. Expose a few inputs, define one or more objectives and any constraints, and the optimizer drives the workflow towards better designs — exploring the design space far more thoroughly than a human tweaking sliders ever could.',
      'It carries across the optimization know-how Raphos uses in its consulting work: the right algorithm for the shape of the problem, robust handling of constraints, and results you can trust.',
    ],
    images: [
      {
        caption:
          'The Raphos Optimizer running a neural-network-driven optimization inside Synera',
        src: '/img/work/optimizer.gif',
        ratio: '16 / 9',
        fit: 'cover',
      },
    ],
    sections: [
      {
        heading: 'Algorithms for the problem you actually have',
        paragraphs: [
          'Not every problem wants the same solver. Raphos Optimizer offers a range of strategies so the method fits the problem rather than the other way round.',
        ],
        list: [
          'Gradient and stochastic-gradient descent for smooth, differentiable objectives.',
          'Genetic algorithms and simulated annealing for rugged, discrete or non-differentiable design spaces.',
          'Multi-objective optimization that returns a Pareto front of trade-offs instead of a single answer.',
          'Constraint handling so solutions stay feasible and buildable.',
        ],
      },
      {
        heading: 'Optimization as a workflow step',
        paragraphs: [
          'Because it runs inside Synera, the optimizer can drive a complete pipeline: generate geometry, evaluate it (in Synera or via a connected solver such as SimScale), score it and iterate — all without leaving the canvas. That makes it straightforward to optimize against real engineering metrics like mass, utilisation, stiffness or flow performance.',
        ],
      },
    ],
    highlights: [
      'Gradient, stochastic and metaheuristic solvers',
      'Single- and multi-objective (Pareto) optimization',
      'Constraint-aware, buildable results',
      'Closes the loop with geometry and simulation in Synera',
    ],
  },
  {
    slug: 'raphos-tools',
    category: 'synera',
    title: 'Raphos Tools',
    kicker: 'Synera add-in · Toolkit',
    tagline:
      'A toolkit of high-performance utilities that fill the gaps in everyday Synera workflows.',
    summary:
      'Productivity and geometry utilities for Synera — the components engineers reach for daily.',
    tags: ['Geometry', 'Data', 'Utilities', 'Productivity'],
    links: [{ label: 'Synera platform', href: 'https://www.synera.io' }],
    intro: [
      'Raphos Tools is a collection of well-engineered utility components for Synera — the small but essential operations that workflows lean on constantly: geometry helpers, data manipulation, conversions and analysis nodes that are faster and more capable than rolling them by hand.',
      'It is the quiet workhorse of the suite: nothing flashy, but the components that make every other part of a workflow cleaner, quicker and easier to maintain.',
    ],
    images: [
      {
        caption: 'A selection of Raphos Tools geometry components on the Synera canvas',
        src: '/img/work/tools-components.png',
        ratio: '16 / 9',
        fit: 'contain',
      },
    ],
    sections: [
      {
        heading: 'What is inside',
        paragraphs: [
          'The toolkit grows with the problems our clients meet, but the core covers the operations that show up in almost every project.',
        ],
        list: [
          'Geometry utilities: robust conversions, measurements and transformations.',
          'Data tools: restructuring, mapping and cleaning of workflow data.',
          'Analysis helpers that expose useful metrics from geometry and meshes.',
          'Performance-minded implementations that keep large workflows responsive.',
        ],
      },
    ],
    highlights: [
      'Everyday geometry and data utilities',
      'Faster than hand-built equivalents',
      'Keeps large Synera workflows clean and maintainable',
    ],
    gallery: [
      { src: '/img/work/tool-curvature.png', label: 'Mesh curvature & curvature lines', fit: 'cover' },
      { src: '/img/work/tool-mesh-from-points.png', label: 'Mesh from points', fit: 'cover' },
      { src: '/img/work/tool-geodesics.png', label: 'Geodesics & shortest path', fit: 'cover' },
      { src: '/img/work/tool-convex-hull.png', label: 'Convex hull', fit: 'cover' },
      { src: '/img/work/tool-split-list.png', label: 'Split list', fit: 'contain' },
      { src: '/img/work/tool-bucket-numbers.png', label: 'Bucket numbers', fit: 'contain' },
    ],
  },
  {
    slug: 'raphos-geometry',
    category: 'synera',
    title: 'Raphos Geometry',
    kicker: 'Synera add-in · Geometry processing',
    tagline:
      'Research-grade mesh, surface and point-cloud processing for Synera — the fine-grained operations a BREP kernel does not cover.',
    summary:
      '40 nodes for remeshing, repair, geodesics, curvature, UV unwrapping and point-cloud reconstruction, built on Geogram, Geometry Central and libigl.',
    tags: ['Meshing', 'Point clouds', 'Geodesics', 'UV unwrapping', 'C++'],
    links: [
      { label: 'Synera platform', href: 'https://www.synera.io' },
      { label: 'Geogram', href: 'https://github.com/BrunoLevy/geogram', note: 'geometry library' },
      { label: 'Geometry Central', href: 'https://geometry-central.net', note: 'geometry-processing library' },
      { label: 'libigl', href: 'https://libigl.github.io', note: 'geometry-processing library' },
    ],
    intro: [
      'Raphos Geometry brings research-grade triangle-mesh, surface and point-cloud processing to Synera. It covers the fine-grained operations that a Parasolid BREP kernel does not: decimation and repair, geodesic distances, curvature tensors, UV parameterization, winding numbers, marching cubes, deformation and shape detection.',
      'Under the hood is a native C++ layer built on well-respected, permissively licensed libraries — Geogram, Geometry Central, libigl and Eigen — so engineers get the speed and numerical robustness of state-of-the-art geometry code behind ordinary Synera nodes. Every node ships with a runnable example graph.',
    ],
    images: [
      {
        caption:
          'The Heat Geodesic Field example in Synera: distance along the surface from one vertex, coloured onto the dodo demo mesh',
        src: '/img/work/geometry-synera.jpg',
        ratio: '1568 / 509',
        fit: 'contain',
      },
    ],
    sections: [
      {
        heading: 'Forty nodes in three groups',
        paragraphs: [
          'The palette is organized into Mesh, Analysis and Point Cloud groups, so the step from raw scan to clean, analysed geometry stays inside one workflow.',
        ],
        list: [
          'Mesh: quadric decimation, hole filling, repair, self-intersection removal, alpha wrap, marching cubes, ARAP deformation and UV unwrapping (LSCM, ARAP, harmonic, auto atlas).',
          'Analysis: curvature tensors, heat and exact geodesics, shortest geodesic paths, vector heat, winding numbers, manifold harmonics, skeletons and Hausdorff distance.',
          'Point Cloud: normal estimation and orientation, outlier removal, denoising, simplification, Poisson and ball-pivoting reconstruction, RANSAC shape detection and region growing.',
        ],
      },
      {
        heading: 'From scan to analysis',
        paragraphs: [
          'Typical uses are the jobs that otherwise need a separate tool: sealing a noisy scan into a watertight solid for CFD or printing, checking a manufactured part against nominal CAD with a worst-case Hausdorff distance, routing a seam or cable along the shortest path over a curved surface, or reverse-engineering a scan into planes, spheres and cylinders.',
        ],
      },
    ],
    highlights: [
      '40 mesh, analysis and point-cloud nodes',
      'Native C++ on Geogram, Geometry Central and libigl',
      'Permissive licences only, no CGAL',
      'A runnable example graph for every node',
    ],
  },
  {
    slug: 'simscale-connector',
    category: 'synera',
    title: 'SimScale Connector',
    kicker: 'Synera add-in · Connector',
    tagline:
      'Drive cloud CFD and FEA from Synera — push geometry to SimScale and pull results back automatically.',
    summary:
      'Connector linking Synera workflows to SimScale’s cloud simulation (CFD / FEA).',
    tags: ['CFD', 'FEA', 'Cloud simulation', 'Automation'],
    links: [
      { label: 'Synera platform', href: 'https://www.synera.io' },
      { label: 'SimScale', href: 'https://www.simscale.com', note: 'cloud simulation' },
    ],
    intro: [
      'The SimScale Connector bridges Synera and SimScale’s cloud-native simulation platform. From inside a Synera workflow you can set up a simulation, send geometry and boundary conditions to SimScale, run it on the cloud and bring the results straight back — all programmatically.',
      'That closes one of the most valuable loops in engineering automation: generate a design, simulate it properly, and feed the numbers back into optimization or decision-making, with no manual export-import in between.',
    ],
    images: [
      {
        caption:
          'A conjugate-heat-transfer CFD result on cooling channels, run on SimScale from a Synera workflow',
        src: '/img/work/simscale.jpg',
        ratio: '16 / 9',
        fit: 'cover',
      },
    ],
    sections: [
      {
        heading: 'Simulation in the loop',
        paragraphs: [
          'Manually moving geometry into a simulation tool, meshing, running and exporting is exactly the kind of repetitive, error-prone work automation should remove. The connector makes a SimScale analysis just another node in a Synera graph.',
        ],
        list: [
          'Push parametric geometry and boundary conditions from Synera to SimScale.',
          'Launch and monitor cloud CFD / FEA runs without leaving the workflow.',
          'Retrieve results and map them back onto the originating geometry.',
          'Use those results to drive Raphos Optimizer for simulation-in-the-loop design.',
        ],
      },
    ],
    highlights: [
      'Synera ⇄ SimScale, fully automated',
      'Cloud CFD / FEA with no manual export-import',
      'Feeds simulation results into optimization',
    ],
  },
  {
    slug: 'ms-office-connector',
    category: 'synera',
    title: 'MS Office Connector',
    kicker: 'Synera add-in · Connector',
    tagline:
      'Generate Word and PowerPoint documents straight from Synera workflows — reports, slide decks and PDFs, built from your own templates.',
    summary:
      'Connector for building and reading Microsoft Word and PowerPoint documents from Synera, with PDF export.',
    tags: ['Word', 'PowerPoint', 'Reporting', 'Templates'],
    links: [{ label: 'Synera platform', href: 'https://www.synera.io' }],
    intro: [
      'Engineering results usually end up in a report or a slide deck. The MS Office Connector lets Synera workflows write those documents themselves — filling Word and PowerPoint templates with text, tables, images, charts and equations — so a run finishes with a document ready to share rather than a pile of exports.',
      'It removes the copy-paste boundary between automated engineering workflows and the reports and presentations people actually read.',
    ],
    images: [
      {
        caption:
          'A formatted report generated automatically from a Synera workflow via the MS Office Connector',
        src: '/img/work/office-report.png',
        ratio: '16 / 9',
        fit: 'cover',
      },
    ],
    sections: [
      {
        heading: 'Office in, Office out',
        paragraphs: [
          'The connector treats Word and PowerPoint files as first-class outputs and inputs within a workflow.',
        ],
        list: [
          'Write Word documents from your own templates: paragraphs, styled tables, images, captions, equations, headers and footers.',
          'Compose PowerPoint slides from layouts, with tables, charts, images, videos and 3D models.',
          'Read and deconstruct existing documents, replace text, and merge several files into one.',
          'Export the result to PDF for hand-off.',
        ],
      },
    ],
    highlights: [
      'Word and PowerPoint generation from templates',
      'Automated reporting with PDF export',
      'Bridges engineering workflows and business tools',
    ],
  },

  {
    slug: 'raphos-teams-connector',
    category: 'synera',
    title: 'Raphos Teams Connector',
    kicker: 'Synera add-in · Connector',
    tagline:
      'Send and receive Microsoft Teams messages directly from Synera workflows.',
    summary:
      'Connector linking Synera to Microsoft Teams — notify people and channels, share reports, and trigger runs from messages.',
    tags: ['Microsoft Teams', 'Notifications', 'Automation', 'Reporting'],
    links: [{ label: 'Synera platform', href: 'https://www.synera.io' }],
    intro: [
      'The Raphos Teams Connector plugs Synera straight into Microsoft Teams. From inside a workflow you can send and receive messages — to individual chats or to channels — so the people who care about a run are kept in the loop automatically, with no one having to watch the canvas.',
      'It turns Teams into both an output and an input for automation: push notifications and reports out as work completes, and let incoming messages or newly-ready files trigger the next run.',
    ],
    images: [
      {
        caption:
          'Synera streaming live Microsoft Teams messages — simulation-complete notifications from the Raphos Teams add-in',
        src: '/img/work/teams.gif',
        ratio: '16 / 9',
        fit: 'cover',
      },
    ],
    sections: [
      {
        heading: 'Teams in your workflow',
        paragraphs: [
          'Authenticate once, then read and write Teams messages as ordinary workflow steps. Messages can stream in live, so a workflow can react the moment something is posted.',
        ],
        list: [
          'Send messages to user chats or Teams channels.',
          'Read and stream incoming messages without polling or refreshing.',
          'Read and write files to a shared drive, and reply to existing posts.',
          'Trigger a new run when a chat or channel message arrives.',
        ],
      },
      {
        heading: 'Keep people and pipelines in sync',
        paragraphs: [
          'Long-running engineering tasks shouldn’t need babysitting. The connector lets a workflow tell the right people what’s happening — and react to what they send back.',
        ],
        list: [
          'Get notified the moment a simulation or analysis completes.',
          'Share reports and results with stakeholders automatically.',
          'Notify your team on the progress of an analysis.',
          'Trigger a new run when upstream files are ready.',
        ],
      },
    ],
    highlights: [
      'Send & receive Teams messages from Synera',
      'Live message streaming — no polling',
      'Automatic completion alerts and report sharing',
      'Incoming messages and ready files trigger runs',
    ],
  },

  {
    slug: 'raphos-bundle',
    category: 'synera',
    title: 'Raphos Bundle',
    kicker: 'Synera add-in · Routing',
    tagline:
      'Constraint-driven cable and pipe routing — every route provably meets its bend, clearance and length limits, with nothing to tune.',
    summary:
      'Automatic cable and pipe-harness routing for Synera: A* corridor search plus constrained optimization, with hard requirements instead of tuned weights.',
    tags: ['Cable routing', 'Path planning', 'Optimization', 'Constraints'],
    links: [{ label: 'Synera platform', href: 'https://www.synera.io' }],
    intro: [
      'Raphos Bundle routes cables and pipes automatically inside Synera. Harness and pipe routing is normally done by hand-tuning a spring-particle simulation until it looks right — slow to learn and slow to converge, because real requirements like maximum bend, minimum length and no intersections end up expressed as competing weights instead of the hard limits they actually are.',
      'Raphos Bundle treats them as requirements. A route either satisfies every limit, or the report tells you exactly which one it could not meet and by how much. There are no goal weights, time steps, damping factors or iteration counts to tune.',
    ],
    images: [
      {
        caption:
          'The Route Cable node in Synera bundling two cables past a bracket, bending around the obstacle within their limits',
        src: '/img/work/bundle-route-cable.jpg',
        ratio: '1616 / 620',
        fit: 'contain',
      },
    ],
    sections: [
      {
        heading: 'Two phases, no tuning',
        paragraphs: [
          'The solver splits routing into a fast global search and a precise local refinement, so it is both robust and deterministic.',
        ],
        list: [
          'Corridor search: the scene is voxelised and A* finds a collision-free corridor — if none exists, that is the answer, delivered in a fraction of a second.',
          'Constrained refinement: NLopt SLSQP smooths the route while holding hard limits on curvature, clearance, separation and length.',
          'Cables bundle and follow surfaces naturally, coming out as long straight runs joined by discrete bends — the shape a real harness takes.',
          'Requirements are met; preferences are optimized — the two are never traded off against each other.',
        ],
      },
    ],
    highlights: [
      'Automatic cable and pipe-harness routing',
      'Hard requirements, not tuned weights',
      'A* corridor search + NLopt constrained refinement',
      'A clear, actionable report when a limit cannot be met',
    ],
  },
  {
    slug: 'matlab-connector',
    category: 'synera',
    title: 'MATLAB Connector',
    kicker: 'Synera add-in · Connector',
    tagline:
      'Run MATLAB scripts from a Synera workflow and pull the resulting workspace variables straight back as node outputs.',
    summary:
      'Connector running MATLAB scripts via the Automation Server (COM) and exposing workspace variables as Synera node outputs.',
    tags: ['MATLAB', 'Scripting', 'Data exchange', 'Automation'],
    links: [
      { label: 'Synera platform', href: 'https://www.synera.io' },
      { label: 'MATLAB', href: 'https://www.mathworks.com/products/matlab.html', note: 'MathWorks' },
    ],
    intro: [
      'The MATLAB Connector lets a Synera workflow run MATLAB. Point a node at inline MATLAB code or a `.m` file, push inputs into the MATLAB workspace, and the script’s results come back as ordinary node outputs — so engineering maths already written in MATLAB becomes just another step in an automated Synera pipeline.',
      'It drives MATLAB through its Automation Server, so the real MATLAB engine does the work and everything it can compute is available inside Synera.',
    ],
    images: [
      {
        caption:
          'The Raphos MATLAB node running a linear fit: typed inputs go in, workspace variables come back as outputs and feed a chart',
        src: '/img/work/matlab-node.jpg',
        ratio: '1784 / 542',
        fit: 'contain',
      },
    ],
    sections: [
      {
        heading: 'MATLAB as a workflow node',
        paragraphs: [
          'Each input port is named after a MATLAB variable and carries its own type, the script runs, and the connector reads the assigned variables back out — one output per result.',
        ],
        list: [
          'Run inline MATLAB code or an external `.m` script from a Synera node.',
          'Add one typed input port per variable (number, integer, boolean, text, or lists of them) and push it into the MATLAB workspace before the run.',
          'Scan a script to expose one output per variable it assigns.',
          'Bring existing MATLAB analyses into automated Synera workflows without a rewrite.',
        ],
      },
    ],
    highlights: [
      'Run MATLAB scripts inside Synera',
      'Workspace variables returned as node outputs',
      'Reuse existing MATLAB code — no rewrite',
      'Driven through the MATLAB Automation Server',
    ],
  },
  {
    slug: 'power-automate-connector',
    category: 'synera',
    title: 'Power Automate Connector',
    kicker: 'Synera add-in · Connector',
    tagline:
      'Trigger Microsoft Power Automate cloud flows from a Synera workflow — and react when new runs appear.',
    summary:
      'Connector linking Synera to Microsoft Power Automate: fire cloud flows via webhook or the management API, and watch run history.',
    tags: ['Power Automate', 'Cloud flows', 'Automation', 'Integration'],
    links: [
      { label: 'Synera platform', href: 'https://www.synera.io' },
      {
        label: 'Microsoft Power Automate',
        href: 'https://www.microsoft.com/power-platform/products/power-automate',
        note: 'cloud flows',
      },
    ],
    intro: [
      'The Power Automate Connector plugs Synera into Microsoft Power Automate. From inside a workflow you can trigger a cloud flow — the simplest path is a single webhook call — and, with an Azure AD sign-in, discover your environments, flows and run history through the Power Automate API.',
      'That lets a Synera run reach into the whole Microsoft ecosystem Power Automate already connects to — approvals, notifications, SharePoint, Outlook and hundreds of other services — without leaving the canvas.',
    ],
    images: [
      {
        caption:
          'Microsoft Power Automate — the cloud-flow service the connector triggers straight from a Synera workflow',
        src: '/img/work/power-automate-logo.svg',
        ratio: '16 / 9',
        fit: 'contain',
        credit: 'Power Automate logo (public domain), via Wikimedia Commons',
        creditHref: 'https://commons.wikimedia.org/wiki/File:Microsoft_Power_Automate.svg',
      },
    ],
    sections: [
      {
        heading: 'Two ways in',
        paragraphs: [
          'The connector ships a no-sign-in webhook path for the common case and a full authenticated management surface for teams that need discovery and control.',
        ],
        list: [
          'Webhook: build a JSON payload and POST it to a flow’s HTTP trigger — no sign-in needed.',
          'Authenticated: sign in as a service principal or an unattended service user for Synera Run.',
          'List environments, flows and run history, and run instant flows via the API.',
          'Watch a flow’s runs and fire the next Synera step when a new run appears — optionally only on failures.',
        ],
      },
    ],
    highlights: [
      'Trigger Power Automate cloud flows from Synera',
      'Simple webhook path with no sign-in',
      'Discover environments, flows and run history',
      'React automatically when new runs appear',
    ],
  },
  {
    slug: 'power-bi-connector',
    category: 'synera',
    title: 'Power BI Connector',
    kicker: 'Synera add-in · Connector',
    tagline:
      'Push simulation and optimization results from Synera straight into Microsoft Power BI — feeding live dashboards.',
    summary:
      'Connector pushing Synera-generated data into Microsoft Power BI datasets, so engineering workflows feed live dashboards.',
    tags: ['Power BI', 'Dashboards', 'Reporting', 'Data exchange'],
    links: [
      { label: 'Synera platform', href: 'https://www.synera.io' },
      {
        label: 'Microsoft Power BI',
        href: 'https://www.microsoft.com/power-platform/products/power-bi',
        note: 'dashboards',
      },
    ],
    intro: [
      'The Power BI Connector sends Synera-generated data — simulation and optimization results — into Microsoft Power BI, so engineering workflows can feed live dashboards instead of stale, exported spreadsheets.',
      'It builds push-dataset schemas, creates the datasets and streams rows to them through the official Power BI REST API, on the same Azure AD authentication used by the Raphos Teams Connector.',
    ],
    images: [
      {
        caption:
          'A Synera graph that signs in to Power BI, builds a table schema, creates a push dataset and appends result rows',
        src: '/img/work/power-bi-nodes.jpg',
        ratio: '1800 / 1216',
        fit: 'contain',
      },
    ],
    sections: [
      {
        heading: 'From workflow to dashboard',
        paragraphs: [
          'The connector treats a Power BI push dataset as a live sink for workflow results — define the table once, then append rows as runs complete.',
        ],
        list: [
          'Define a push-dataset table schema with typed columns and create the dataset from Synera.',
          'Append result rows to a table as a workflow runs; clear or refresh when needed.',
          'List the workspaces and datasets available to you.',
          'Sign in interactively, or as a service principal / service user for unattended Synera Run hosts.',
        ],
      },
    ],
    highlights: [
      'Push Synera results into Power BI',
      'Live dashboards fed straight from workflows',
      'Create push datasets and append rows via the REST API',
      'Interactive or unattended (service-principal) auth',
    ],
  },

  // ---------------- Grasshopper / Rhino ----------------
  {
    slug: 'dodo',
    category: 'grasshopper-rhino',
    title: 'Dodo',
    kicker: 'Rhino / Grasshopper plugin · Free',
    tagline:
      'A free collection of scientific tools for computational designers — machine learning, optimization, tensor fields and more.',
    summary:
      'Free Grasshopper plugin: ML, non-linear optimization, tensor-field manipulation, isosurfaces and linear algebra.',
    tags: ['Machine learning', 'Optimization', 'Tensor fields', 'Isosurfaces', 'Linear algebra'],
    links: [
      { label: 'Dodo on Food4Rhino', href: 'https://www.food4rhino.com/en/app/dodo' },
      { label: 'Grasshopper', href: 'https://www.grasshopper3d.com' },
    ],
    intro: [
      'Dodo is a free Grasshopper plugin that gathers a broad set of scientific tools under one roof. It grew out of a simple frustration: the methods computational designers need — neural networks, optimization, tensor fields, isosurfaces, linear algebra — were scattered, hard to use, or missing from Grasshopper entirely. Dodo brings them together as native components.',
      'It has been downloaded and used by designers, students and researchers around the world, and remains one of the go-to plugins for putting machine learning and advanced maths inside a Grasshopper definition.',
    ],
    images: [
      {
        caption:
          'A direction field generated and visualised across a surface with Dodo',
        src: '/img/work/dodo-field.png',
        ratio: '16 / 9',
        fit: 'cover',
      },
      {
        caption: "An isosurface extracted with Dodo's marching-tetrahedra components",
        src: '/img/work/dodo-isosurface.jpeg',
        ratio: '4 / 3',
        fit: 'cover',
      },
    ],
    sections: [
      {
        heading: 'What is inside',
        paragraphs: [
          'Dodo is intentionally broad. It is less a single tool than a scientific toolbox for the computational designer.',
        ],
        list: [
          'Machine learning: neural networks and learning tools that run inside Grasshopper.',
          'Non-linear optimization: solvers for design problems that resist closed-form answers.',
          'Tensor-field manipulation: generate, blend and follow direction fields across geometry.',
          'Isosurfaces via marching tetrahedra for clean extraction of implicit geometry.',
          'Linear algebra: the matrix and vector operations that underpin everything else.',
        ],
      },
      {
        heading: 'Free and widely used',
        paragraphs: [
          'Dodo is free to download on Food4Rhino. It is used in practice and in teaching, and it pairs naturally with our other geometry work — for example using Capybara for meshing and Dodo for the optimization or learning step.',
        ],
      },
    ],
    highlights: [
      'Free on Food4Rhino',
      'Neural networks and ML inside Grasshopper',
      'Non-linear optimization and tensor fields',
      'Isosurfaces and linear-algebra toolkit',
    ],
  },
  {
    slug: 'capybara',
    category: 'grasshopper-rhino',
    title: 'Capybara',
    kicker: 'Rhino / Grasshopper plugin · IASS 2018 @ MIT',
    tagline:
      'Advanced mesh editing and analysis built on optimized C++ libraries — including quad remeshing aligned to stress and curvature fields.',
    summary:
      'Grasshopper plugin for advanced meshing built on CGAL and libigl; quad remeshing from conjugated vector fields.',
    tags: ['CGAL', 'libigl', 'Quad remeshing', 'Vector fields', 'C++'],
    links: [
      { label: 'Capybara on Food4Rhino', href: 'https://www.food4rhino.com/en/app/capybara' },
      { label: 'CGAL', href: 'https://www.cgal.org', note: 'computational geometry library' },
      { label: 'libigl', href: 'https://libigl.github.io', note: 'geometry-processing library' },
    ],
    intro: [
      'Capybara brings research-grade mesh processing to Grasshopper. It is built on top of optimized, well-respected C++ libraries — CGAL and libigl — so designers get the speed and numerical robustness of state-of-the-art geometry code behind familiar Grasshopper components.',
      'Its headline capability is field-aligned quad remeshing: Capybara can re-mesh any triangle mesh into a clean, quad-only mesh by integrating conjugated stress- and curvature-aligned vector fields — turning an arbitrary surface into one rationalised along its principal directions.',
    ],
    images: [
      {
        caption:
          'A surface remeshed into a quad-dominant mesh aligned to an integrated vector field with Capybara',
        src: '/img/work/capybara-remesh.png',
        ratio: '16 / 9',
        fit: 'cover',
      },
      {
        caption: 'Principal-stress directions sampled across a doubly-curved surface',
        src: '/img/work/capybara-stress.png',
        ratio: '4 / 3',
        fit: 'cover',
      },
    ],
    sections: [
      {
        heading: 'Field-aligned quad remeshing',
        paragraphs: [
          'Triangle meshes are easy to produce but awkward to build from. Quad meshes aligned to a surface’s natural directions are far more useful for fabrication, panelling and structural layout. Capybara computes conjugated vector fields — from curvature, from stress, or blended — and integrates them into a quad-dominant mesh that follows those directions.',
        ],
        list: [
          'Remesh any tri-mesh into a quad-only mesh.',
          'Align the result to stress fields, curvature fields, or a user-weighted blend.',
          'Advanced mesh editing and analysis built on CGAL and libigl.',
          'Robust, optimized C++ under familiar Grasshopper components.',
        ],
      },
      {
        heading: 'Presented at IASS 2018, MIT',
        paragraphs: [
          'Capybara’s methods were presented at the IASS Symposium 2018 at MIT — part of Raphos’ ongoing engagement with the computational-geometry and shell-structures research community. It pairs well with Dodo, which adds the optimization and machine-learning side of the same toolkit.',
        ],
      },
    ],
    highlights: [
      'Quad-only remeshing from any triangle mesh',
      'Alignment to stress and curvature vector fields',
      'Built on CGAL and libigl',
      'Presented at IASS 2018 @ MIT',
    ],
  },

  // ---------------- CFD ----------------
  {
    slug: 'raphos-lbm',
    category: 'cfd',
    title: 'Raphos LBM',
    kicker: 'CFD engine · Standalone & Synera add-in',
    thumbnail: '/img/work/lbm-dodo-streamlines.jpg',
    viewer: {
      data: '/img/work/lbm-dodo-flow.bin',
      poster: '/img/work/lbm-dodo-streamlines.jpg',
      caption:
        'Interactive: time-averaged streamlines around the dodo, with particles travelling at the simulated mean speed (slowed down). Drag to look around.',
    },
    tagline:
      'A state-of-the-art lattice-Boltzmann solver for wind tunnels, internal flows and heat transfer, on GPU or CPU.',
    summary:
      'Lattice-Boltzmann CFD engine: cumulant D3Q27, LES, FP16 storage, conjugate heat transfer. CUDA or AVX2, standalone or in Synera.',
    tags: ['Lattice Boltzmann', 'Cumulant D3Q27', 'LES', 'CUDA', 'AVX2', 'Conjugate heat transfer', 'C++20'],
    links: [],
    intro: [
      'Raphos LBM is our own computational fluid dynamics engine. It solves the lattice-Boltzmann equations on a uniform grid around any mesh, giving transient flow fields, forces and surface pressure without a meshing step: drop in an STL, set the wind speed and run.',
      'The video and the 3D view above were produced with the standalone engine, outside Synera: a dodo standing on a moving ground plane in a 10 m/s wind, 6.6 million cells with the LES turbulence model. The whole run took about 11 minutes on four CPU cores, at around 60 million lattice updates per second.',
    ],
    images: [
      {
        caption:
          'Side view: vorticity on the centre plane as the wake sheds behind the body',
        src: '/img/work/lbm-dodo-side.jpg',
        video: '/img/work/lbm-dodo-side.mp4',
        ratio: '3 / 1',
        fit: 'cover',
        wide: true,
      },
      {
        caption: 'Time-averaged streamlines traced through the mean flow; amber marks the air caught in the recirculating wake',
        src: '/img/work/lbm-dodo-streamlines.jpg',
        ratio: '16 / 9',
        fit: 'cover',
      },
      {
        caption: 'Top view: vorticity on a horizontal plane through the body',
        src: '/img/work/lbm-dodo-top.jpg',
        video: '/img/work/lbm-dodo-top.mp4',
        ratio: '3 / 1',
        fit: 'cover',
      },
      {
        caption: 'Time-averaged pressure on the centre plane: stagnation in front of the body (amber), suction over the head and in the wake (blue)',
        src: '/img/work/lbm-dodo-pressure.jpg',
        ratio: '3 / 1',
        fit: 'cover',
      },
    ],
    sections: [
      {
        heading: 'State-of-the-art numerics',
        paragraphs: [
          'The engine implements the methods used by today’s fastest lattice-Boltzmann codes, and every one of them is checked against analytic solutions and published benchmarks.',
        ],
        list: [
          'Cumulant collision on D3Q27 by default, stable and plausible even on under-resolved flows at Re = 10⁶; regularized, TRT and BGK operators for moderate Reynolds numbers.',
          'Smagorinsky large-eddy simulation for turbulent flows.',
          'In-place AA streaming with populations stored in FP32 or compressed FP16, halving memory traffic.',
          'Interpolated (Bouzidi) bounce-back with wall distances from the mesh, moving walls and slip walls.',
          'Galilean-invariant momentum exchange for forces on each body, every step.',
        ],
      },
      {
        heading: 'Heat transfer',
        paragraphs: [
          'A coupled energy lattice adds natural and forced convection: Boussinesq buoyancy, turbulent diffusivity from the LES model, and conjugate conduction through solids with per-body heat generation. That makes it suitable for electronics cooling, heated enclosures and thermal comfort studies as well as aerodynamics.',
        ],
      },
      {
        heading: 'GPU or CPU, standalone or in Synera',
        paragraphs: [
          'The physics is written once and compiled both for NVIDIA GPUs (CUDA) and for AVX2 CPUs, which process eight cells at a time; the CPU backend is the reference the GPU is tested against. The core is a C++20 library with a C API, so it embeds in any pipeline. In Synera it becomes a set of nodes: build a case, run it, and read back forces, flow fields and surface pressure.',
          'A validation gate of 24 cases runs on every change, including Poiseuille flow, Taylor–Green vortices, the lid-driven cavity against Ghia et al. and natural convection against de Vahl Davis.',
        ],
      },
    ],
    highlights: [
      'Cumulant D3Q27 lattice-Boltzmann with LES',
      'NVIDIA GPU (CUDA) or AVX2 CPU backend',
      'Conjugate heat transfer and buoyancy',
      'Forces, flow fields and surface pressure',
      '24-case validation suite',
      'Standalone C API or Synera add-in',
    ],
  },
  // ---------------- Research ----------------
  {
    slug: 'lean-mechanics',
    category: 'research',
    title: 'lean-mechanics',
    kicker: 'Open source · Lean 4 + Mathlib',
    tagline:
      'Continuum mechanics and structural theories, formally verified in Lean 4, with a published paper on reciprocal frames proved result by result.',
    summary:
      'Open-source Lean 4 library: tensors, kinematics, stress, constitutive laws, elastostatics, beams and plates, plus a formalised 2013 paper. No sorry, no axioms.',
    tags: ['Lean 4', 'Mathlib', 'Formal verification', 'Continuum mechanics', 'Beams & plates', 'Homogenization'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/raphos-com/lean-mechanics' },
      { label: 'The 2013 paper', href: '/research/reciprocal-systems-homogenization', note: 'Greco, Lebée, Douthe · IASS 2013' },
      { label: 'Its formalisation', href: 'https://github.com/raphos-com/lean-mechanics/tree/main/papers/Nexorade', note: 'papers/Nexorade on GitHub' },
    ],
    intro: [
      'lean-mechanics is an open-source library of continuum mechanics and structural theories written in Lean 4, the programming language and proof assistant, on top of the Mathlib mathematics library. Every definition is stated precisely and every theorem carries a proof that Lean checks mechanically: the main branch contains no sorry (unfinished proofs) and declares no axioms beyond Lean’s standard three.',
      'Alongside the library sits a formalisation of our own paper on reciprocal frames: Greco, Lebée and Douthe (2013), which homogenizes the square nexorade as a plate. Each closed-form result in the paper is now a Lean theorem.',
    ],
    images: [
      {
        caption: 'Two theorems from the paper’s formalisation: the bending moment in the members is never below 2√2 − 2 of its reference value, and reaches that bound at a/l = 1 − √2/2',
        src: '/img/work/lean-proof.png',
        ratio: '2 / 1',
        fit: 'contain',
        wide: true,
      },
      {
        caption: 'The library’s modules, from tensor algebra to plates, and the paper built on them',
        src: '/img/work/lean-modules.png',
        ratio: '2 / 1',
        fit: 'contain',
      },
      {
        caption: 'The design trade-off the formalisation proves: the stress optimum and the stiffness optimum sit at different cell ratios, and choosing one means 7% more deflection or 21% more bending moment',
        src: '/img/work/lean-nexorade-optima.png',
        ratio: '5 / 2',
        fit: 'contain',
      },
    ],
    sections: [
      {
        heading: 'What the library covers',
        paragraphs: [
          'About 9,000 lines of Lean and nearly 500 theorems, organised the way a continuum-mechanics textbook is. Results are stated coordinate-free and, where the dimension does not matter, in any finite dimension.',
        ],
        list: [
          'Tensor algebra: symmetric and skew parts, invariants and Cayley–Hamilton, the spectral theorem, polar decomposition F = RU = VR, and the representation of isotropic fourth-order tensors.',
          'Kinematics and stress: strain measures, objectivity, Saint-Venant compatibility, Cauchy’s theorem by the tetrahedron argument, and the balance laws giving div σ + b = 0 and σ = σᵀ.',
          'Constitutive theory: frame indifference, the Rivlin–Ericksen representation theorem, and Saint Venant–Kirchhoff, neo-Hookean and Mooney–Rivlin materials with their linearisations.',
          'Linear elastostatics: Clapeyron, Betti reciprocity, Kirchhoff uniqueness, minimum potential energy and Lax–Milgram well-posedness.',
          'Beams and plates: Euler–Bernoulli and Timoshenko beams with the limit between them, the Euler buckling load, and Kirchhoff–Love and Mindlin–Reissner plates with Navier solutions.',
        ],
      },
      {
        heading: 'Assumptions written down, not hidden',
        paragraphs: [
          'Where Mathlib does not yet have the analysis a result needs, such as the divergence theorem on general domains or Korn’s inequality, the library states the missing fact as an explicit hypothesis, lists it in a public GAPS file, and proves the hypothesis can be met by a concrete example. A reader always knows exactly what has been proved and from what.',
        ],
      },
      {
        heading: 'A paper, checked line by line',
        paragraphs: [
          'The Nexorade folder formalises the 2013 homogenization of reciprocal frames: the four-point-bending stress field of the unit cell, the degenerate plate it produces, its compliance and stiffness, the optimal cell geometry and the Navier solution.',
        ],
      },
    ],
    highlights: [
      'Lean 4 on Mathlib, open source on GitHub',
      'About 9,000 lines and nearly 500 theorems',
      'No sorry, no extra axioms, enforced in CI',
      'Tensors to beams and plates',
      'A published paper formalised end to end',
    ],
  },
  {
    slug: 'text-to-grasshopper',
    category: 'research',
    title: 'Text to CAD through Grasshopper graphs',
    kicker: 'Experiments · Machine learning for design',
    tagline:
      'Can a model read a sentence and build the Grasshopper definition that draws it? Our experiments, with what worked and what did not.',
    summary:
      'A graph-native model turns text into a typed Grasshopper node graph, and Rhino runs the graph to make the geometry. Trained, scored against human judges and compared with a frontier language model.',
    tags: ['Program synthesis', 'Graph transformers', 'Grasshopper', 'Rhino.Inside', 'Expert iteration', 'Evaluation'],
    links: [],
    intro: [
      'Most text-to-CAD tools ask a language model to write code. We tried a different route. Our model writes a Grasshopper definition directly: a typed graph of components and wires. Rhino then runs the graph and produces the geometry.',
      'The graph is a program, and the geometry is what it means. Many different graphs draw the same shape. So we score what a graph draws, not how it is built.',
    ],
    images: [
      {
        caption: 'The pipeline: data and type system, the model, the learning loop and the cloud orchestration',
        src: '/img/work/text-to-cad-pipeline.png',
        ratio: '1840 / 771',
        fit: 'contain',
        wide: true,
      },
      {
        caption: 'The model: a graph-transformer encoder and a pointer decoder that adds one component at a time and wires it through a type mask',
        src: '/img/work/text-to-cad-model.png',
        ratio: '1920 / 862',
        fit: 'contain',
      },
    ],
    sections: [
      {
        heading: 'Data and the type system',
        paragraphs: [
          'We started from 1,523 Grasshopper definitions. We read the port types of about 2,500 components by reflection from a running Rhino. This gives one rule for every wire: an output can feed an input only if the types match, or if Grasshopper casts one to the other in one step.',
          'A data engine runs every graph in Rhino.Inside and keeps only the graphs that make geometry. A vision model writes captions from renders of each result. Parametric generators for trusses, frames, vaults, domes, gears and space frames grew the training set to 50,000 text and graph pairs, over about 10,000 distinct graphs.',
        ],
      },
      {
        heading: 'The model',
        paragraphs: [
          'A graph-transformer encoder reads the graph built so far. A pointer decoder adds one component at a time and connects each input port to an existing output port. The type rule masks illegal wires. So every sampled graph is acyclic and type-valid by construction.',
          'The model does not predict numbers such as spans and radii. An evolution strategy (CMA-ES) fits them to the prompt at inference time. We also tested a decoder that generates the whole graph at once by diffusion.',
        ],
      },
      {
        heading: 'Measuring quality honestly',
        paragraphs: [
          'Our first reward rated bad graphs too highly. Five easy hygiene checks put a floor under every score, and the critic did not agree with people. Against a blind panel of human judges, its rank correlation was 0.45.',
          'We rebuilt the critic from graded damage to good graphs, such as dropped members and tangled wires. Its correlation with the human panel rose to 0.93. We then measured every earlier result again with the new critic.',
        ],
      },
      {
        heading: 'What we found',
        paragraphs: [
          'On a board of 19 prompts, scored from 0 to 1 by the aligned critic:',
        ],
        list: [
          'Hand-written parametric templates score highest, at about 0.62.',
          'A frontier language model (Claude) writing graphs, with no training, scores about 0.39.',
          'Our best trained model scores 0.25 to 0.31.',
          'The model improves only on families where it trains on examples better than its own output. On the other families it gets worse.',
          'A larger model overfit our first dataset after one epoch. 50,000 examples fixed the overfitting, but not the quality of new graphs.',
          'At a fixed model size, more families in training made the model forget families it already knew.',
        ],
      },
      {
        heading: 'What comes next',
        paragraphs: [
          'Search against the evaluator can find graphs better than our templates. The next step is a loop. Search finds better graphs, the model learns from them, and the better model starts the next search.',
          'Agents propose and run the experiments. Three rules keep the results honest: a sealed holdout board, a selection rule written before each run, and an audit of the raw scores rather than of the summary.',
        ],
      },
    ],
    highlights: [
      'Text to a native Grasshopper graph, no code generation',
      'Acyclic, type-valid graphs by construction',
      'Scored on the geometry Rhino produces',
      'Critic aligned with human judges: 0.45 to 0.93',
      'Compared with hand templates and a frontier LLM',
    ],
  },
  {
    slug: 'reciprocal-systems-homogenization',
    category: 'research',
    title: 'Elastic behaviour of reciprocal systems by homogenization',
    kicker: 'Paper · IASS 2013, Wrocław',
    tagline:
      'How stiff is a reciprocal frame? A homogenization model that turns the square nexorade into an equivalent plate, now formally verified in Lean.',
    summary:
      'Greco, Lebée and Douthe (IASS 2013): the square nexorade homogenized as a plate, with closed-form stiffness and an optimal cell geometry. Every result is now a Lean theorem.',
    tags: ['Reciprocal frames', 'Nexorades', 'Homogenization', 'Plates', 'Lean 4'],
    links: [
      { label: 'Lean formalisation', href: 'https://github.com/raphos-com/lean-mechanics/tree/main/papers/Nexorade', note: 'lean-mechanics/papers/Nexorade' },
      {
        label: 'Read the paper',
        href: 'https://www.researchgate.net/publication/270451899_Investigation_of_the_elastic_behavior_of_reciprocal_systems_using_homogenization_techniques',
        note: 'Greco, Lebée, Douthe · ResearchGate',
      },
      { label: 'The lean-mechanics library', href: '/research/lean-mechanics', note: 'Project page' },
    ],
    intro: [
      'Investigation of the elastic behavior of reciprocal systems using homogenization techniques, by Lorenzo Greco, Arthur Lebée and Cyril Douthe, presented at the IASS Symposium 2013 in Wrocław.',
      'A reciprocal frame, or nexorade, is built from short members that rest on one another in closed loops, so that no member spans the whole structure. The idea goes back to sketches by Villard de Honnecourt and Leonardo, and it is used today for shelters and pavilions. Such frames are easy to build from short pieces but hard to analyse, because every member is loaded in bending by its neighbours.',
      'The paper replaces the square nexorade with an equivalent continuous plate. It solves the repeating unit cell, derives the plate’s stiffness in closed form, finds the cell geometry that minimises bending in the members, and checks the homogenized plate against full finite-element models in ABAQUS.',
    ],
    images: [
      {
        caption: 'A nexorade surface: short bars that rest on one another in loops. Figure from the paper’s presentation',
        src: '/img/work/paper-nexorade-3d.png',
        ratio: '8 / 7',
        fit: 'contain',
      },
      {
        caption: 'The reciprocal roof sheltering the archaeological site at Bibracte, by RFR and TESS, one of the built examples the paper starts from',
        src: '/img/work/paper-nexorade-bibracte.jpg',
        ratio: '14 / 9',
        fit: 'cover',
      },
      {
        caption: 'Illustration: plan of a square nexorade, where every bar rests on its neighbours and the repeating unit cell is what the homogenization solves',
        src: '/img/work/paper-nexorade-plan.png',
        ratio: '2 / 1',
        fit: 'contain',
      },
      {
        caption: 'The stress optimum and the stiffness optimum of the square nexorade sit at different cell ratios, both proved in Lean',
        src: '/img/work/lean-nexorade-optima.png',
        ratio: '5 / 2',
        fit: 'contain',
      },
    ],
    sections: [
      {
        heading: 'Shelters built from short bars',
        paragraphs: [
          'Reciprocal systems have a long history, from medieval timber floors to the shelter over the archaeological site at Bibracte in France. Their appeal is practical: a large span is covered with short, identical members and simple joints. The price is that the structure works in bending everywhere, so a designer needs a quick way to know how stiff it will be.',
        ],
      },
      {
        heading: 'From a frame to a plate',
        paragraphs: [
          'Homogenization treats a repeating structure as a continuum whose properties come from one representative cell. For the square nexorade, the result is a plate that carries bending very differently from a solid slab, and the paper gives its stiffness in terms of the member geometry. The analytical plate matches the ABAQUS models within a few per cent once the frame has enough cells.',
        ],
        list: [
          'Unit-cell solution in four-point bending.',
          'Equivalent plate compliance and stiffness in closed form.',
          'The cell ratio that minimises member bending: a/l = 1 − √2/2.',
          'Navier solution of the homogenized plate under load, checked against ABAQUS.',
        ],
      },
      {
        heading: 'Checked line by line in Lean',
        paragraphs: [
          'The full paper is now formalised in Lean 4, in the papers/Nexorade folder of our open-source lean-mechanics library. Each closed-form result is restated and proved from first principles, with no unfinished proofs and no extra axioms.',
        ],
      },
    ],
    highlights: [
      'IASS Symposium 2013, Wrocław',
      'With Arthur Lebée and Cyril Douthe',
      'Square nexorade homogenized as a plate',
      'Formalised in Lean: papers/Nexorade',
    ],
  },
  {
    slug: 'scuola-normale-roof',
    category: 'research',
    title: 'A free-form roof for the Scuola Normale Superiore',
    kicker: 'Poster · AAG 2014',
    tagline:
      'Form finding, glass panelization and structural optimisation for a glass and steel roof over a historic courtyard in Pisa.',
    summary:
      'Greco, Bevilacqua and Croce (AAG 2014): a funnel-shaped glass and steel roof for the Scuola Normale Superiore courtyard, from form finding to panel moulds and sized beams.',
    tags: ['Computational architecture', 'Free-form roofs', 'Glass panelization', 'Structural optimisation', 'Grasshopper', 'ABAQUS'],
    links: [
      {
        label: 'Read the paper',
        href: 'https://www.researchgate.net/publication/270452004_Computational_Architecture_Development_Optimization_and_Design_Case_study_of_a_glass_and_steel_roof_for_the_Scuola_Normale_Superiore%27s_courtyard',
        note: 'Greco, Bevilacqua, Croce · ResearchGate',
      },
      { label: 'University of Pisa record', href: 'https://hdl.handle.net/11568/639863', note: 'arpi.unipi.it' },
    ],
    intro: [
      'Computational Architecture: Development, Optimization and Design. Case study of a glass and steel roof for the Scuola Normale Superiore’s courtyard, by Lorenzo Greco with Marco Giorgio Bevilacqua and Pietro Croce, presented as a poster at Advances in Architectural Geometry 2014.',
      'The project covers the courtyard of the Scuola Normale Superiore in Pisa with a free-form roof that rises from a single funnel. One parametric model, built in Grasshopper, carries the design through three steps: finding the form, cutting the glass into panels that are cheap to make, and sizing every steel beam against the results of a finite-element analysis.',
    ],
    images: [
      {
        caption: 'The roof over the Scuola Normale courtyard, shown in section through the surrounding buildings. Render: Claudio Campanile',
        src: '/img/work/paper-sns-render.jpg',
        ratio: '2000 / 773',
        fit: 'cover',
        wide: true,
      },
      {
        caption: 'The beam layout: logarithmic spirals projected onto the relaxed surface, coloured by beam torsion',
        src: '/img/work/paper-sns-beams.jpg',
        ratio: '4 / 3',
        fit: 'contain',
      },
      {
        caption: 'Mould map after rationalisation: each glass panel assigned a planar, cylindrical or toroidal mould',
        src: '/img/work/paper-sns-moulds.jpg',
        ratio: '1 / 1',
        fit: 'contain',
      },
      {
        caption: 'One of the roughly 600 steel nodes, analysed automatically in ABAQUS',
        src: '/img/work/paper-sns-node.jpg',
        ratio: '1 / 1',
        fit: 'contain',
      },
    ],
    sections: [
      {
        heading: 'Form finding',
        paragraphs: [
          'The surface comes from relaxing a simple mesh with a Grasshopper script. A family of logarithmic spirals is then projected onto it to form the beam centrelines, chosen for structural behaviour, fabrication and geometry together. Because the mesh is not conical, the nodes have to absorb torsion, so the beam pattern was revised with the torsion in view.',
        ],
      },
      {
        heading: 'Cheaper glass',
        paragraphs: [
          'Doubly curved glass is expensive because every curved panel needs a mould. The panelization algorithm fits each panel to the nearest planar, cylindrical or toroidal shape and moves the panel corners to reduce curvature. With the roof’s four symmetries, the study estimated a saving of about 50% on the glass.',
        ],
      },
      {
        heading: 'Sizing every beam',
        paragraphs: [
          'A loop exports the model from Grasshopper to ABAQUS through Python, runs the analysis, computes each beam’s utilisation factor and updates the section thicknesses until every beam is below 1. The sections are then made consistent with the roof’s symmetries, and the roughly 600 nodes are checked in the same automated way.',
        ],
      },
    ],
    highlights: [
      'Advances in Architectural Geometry 2014',
      'Glass and steel roof for a historic courtyard',
      'About 50% saving estimated on the glass',
      'Grasshopper to ABAQUS, fully automated',
    ],
  },
  {
    slug: 'quad-gridshell-stress-curvature',
    category: 'research',
    title: 'Optimized quad gridshells from stress and curvature fields',
    kicker: 'Paper · IASS 2018, MIT',
    tagline:
      'Remeshing a free-form surface into a quad gridshell whose members follow the forces and the shape at the same time.',
    summary:
      'Greco (IASS 2018): quad-only gridshells whose edges follow principal stresses and principal curvatures at once, built on CGAL and libigl in the Capybara plugin.',
    tags: ['Gridshells', 'Quad remeshing', 'Stress fields', 'Curvature', 'CGAL', 'libigl', 'Grasshopper'],
    links: [
      {
        label: 'Read the paper',
        href: 'https://www.researchgate.net/publication/326540880_Optimized_Quad_Gridshell_from_Stress_Field_and_Curvature_Field',
        note: 'ResearchGate',
      },
      { label: 'Capybara', href: '/work/grasshopper-rhino/capybara', note: 'The plugin built for this paper' },
    ],
    intro: [
      'Optimized Quad Gridshell from Stress Field and Curvature Field, by Lorenzo Greco, presented at the IASS Symposium 2018 “Creativity in Structural Design” at MIT.',
      'A gridshell turns a free-form surface into a lattice of members, and the layout of that lattice decides how well it carries load and how easy it is to clad. Quad grids are preferred because they use less steel and simpler nodes than triangles. The usual approach builds a grid along one set of directions, often the principal curvatures, and only then optimises it for stresses. The paper does both at once.',
    ],
    images: [
      {
        caption: 'The final quad gridshell, generated from a global smooth parameterization of the surface',
        src: '/img/work/paper-gridshell-quad.png',
        ratio: '911 / 470',
        fit: 'contain',
        wide: true,
      },
      {
        caption: 'Principal stress directions under load, computed by finite-element analysis on the surface',
        src: '/img/work/paper-gridshell-crosses.png',
        ratio: '923 / 478',
        fit: 'contain',
      },
      {
        caption: 'The grid with the vectors chosen to guide it, shown in the black boxes',
        src: '/img/work/paper-gridshell-final.png',
        ratio: '885 / 619',
        fit: 'contain',
      },
    ],
    sections: [
      {
        heading: 'Two fields at once',
        paragraphs: [
          'The method cleans the surface, then computes two direction fields on it: the principal curvatures, and the principal stresses from a finite-element analysis. A subset of these vectors is turned into a smooth field, combined into a conjugate field that favours planar panels, and integrated into a quad-only mesh that follows the original surface exactly.',
        ],
      },
      {
        heading: 'Real time, in Grasshopper',
        paragraphs: [
          'The algorithms come from the computer-graphics libraries CGAL and libigl, wrapped into a new Rhino and Grasshopper plugin called Capybara. Every parameter is exposed, so a designer can remesh a surface in real time and trade structural efficiency against geometry, with smoother and more stable results than particle-system methods.',
        ],
      },
    ],
    highlights: [
      'IASS Symposium 2018, MIT',
      'Quad gridshells from stress and curvature fields',
      'CGAL and libigl in Grasshopper',
      'Led to the Capybara plugin',
    ],
  },
  {
    slug: 'steel-connections-ml',
    category: 'research',
    title: 'Machine learning and optimization for steel connections',
    kicker: 'Paper · IASS 2018, MIT',
    tagline:
      'Teaching a model to design steel end-plates from thousands of connections designed before.',
    summary:
      'Greco (IASS 2018): machine-learning models trained on Eurocode 3 designs that predict steel end-plate connections, tested on a real London project.',
    tags: ['Machine learning', 'Optimization', 'Steel connections', 'Eurocode 3', 'scikit-learn'],
    links: [
      {
        label: 'Read the paper',
        href: 'https://www.researchgate.net/publication/326540711_Machine_Learning_and_Optimization_techniques_for_Steel_Connections',
        note: 'ResearchGate',
      },
    ],
    intro: [
      'Machine Learning and Optimization techniques for Steel Connections, by Lorenzo Greco, presented at the IASS Symposium 2018 “Creativity in Structural Design” at MIT.',
      'Engineers design the same structural elements again and again without learning from what has been done before. The paper takes one such task, the design of steel end-plate connections, and trains machine-learning models on data sets of connections designed to Eurocode 3, so that a new joint can be designed by prediction instead of by search.',
    ],
    images: [
      {
        caption: 'A steel end-plate connection, the element the models learn to design',
        src: '/img/work/paper-steel-endplate.png',
        ratio: '485 / 404',
        fit: 'contain',
      },
      {
        caption: 'Choosing the algorithm: test error against the share of data used for training, for seven regressors',
        src: '/img/work/paper-steel-benchmark.png',
        ratio: '541 / 373',
        fit: 'contain',
      },
      {
        caption: 'Utilisation factor of the 24 connections on the real project: as designed (blue) and as predicted by the model (red)',
        src: '/img/work/paper-steel-white-city.png',
        ratio: '756 / 310',
        fit: 'contain',
      },
    ],
    sections: [
      {
        heading: 'Learning from Eurocode designs',
        paragraphs: [
          'The training data came from a custom Eurocode 3 designer and from the connection checker in Autodesk Robot, covering forces, bolt layout and plate thickness. A benchmark of seven regressors, from linear models to a neural network, showed K-nearest neighbours with three neighbours to be the most accurate, and once trained it scales far better than running an optimization for every joint.',
        ],
      },
      {
        heading: 'Tested on a real building',
        paragraphs: [
          'The model was then applied to 24 end-plate connections from a seven-storey commercial building in London. Its predictions differed from the joints actually used, but closely matched the same joints once they were optimized in Robot. The predicted connections were almost always more highly utilised than the ones built, which suggests material could have been saved.',
        ],
      },
    ],
    highlights: [
      'IASS Symposium 2018, MIT',
      'Steel end-plates designed by prediction',
      'K-nearest neighbours chosen from seven models',
      'Tested on a seven-storey London building',
    ],
  },
  {
    slug: 'tall-building-wind-response',
    category: 'research',
    title: 'Wind-induced response of a slender tall building in London',
    kicker: 'Paper · UK Wind Engineering 2018',
    tagline:
      'Nine months of measurements on a 150-metre London tower, to see how it really moves in the wind.',
    summary:
      'Margnelli, Greco, Gkoktsi et al. (2018): nine months of full-scale monitoring on a slender 47-storey tower in London, with damping and response identified from the data.',
    tags: ['Wind engineering', 'Tall buildings', 'Structural monitoring', 'System identification', 'Signal processing'],
    links: [
      {
        label: 'Read the paper',
        href: 'https://www.researchgate.net/publication/326708987_Wind-induced_response_of_tall_buildings_Case_study_of_a_slender_tall_building_in_London',
        note: 'Margnelli, Greco, Gkoktsi et al. · ResearchGate',
      },
      { label: 'The 2019 follow-up', href: '/research/tall-building-aeroelastic', note: 'Aeroelastic effects at full scale' },
    ],
    intro: [
      'Wind-induced response of tall buildings: Case study of a slender tall building in London, by Alessandro Margnelli, Lorenzo Greco, Kyriaki Gkoktsi, Matthew Leeks, Jeroen Janssen, John Macdonald and Marc Zanchetta, presented at the 13th UK Conference on Wind Engineering in Leeds, 2018.',
      'Wind is a main design driver for tall buildings, and as towers get more slender, how they sway matters for the comfort of the people inside. The team installed accelerometers, an ultrasonic anemometer and facade pressure sensors at the top of a newly built 47-storey, 150-metre tower in south central London, and recorded continuously from October 2017 to June 2018.',
    ],
    images: [
      {
        caption: 'The ultrasonic anemometer on the roof of the tower, above the London skyline',
        src: '/img/work/paper-wind-anemometer.jpg',
        ratio: '1 / 1',
        fit: 'cover',
      },
      {
        caption: 'One of the accelerometers installed on the 45th-floor slab',
        src: '/img/work/paper-wind-accelerometer.jpg',
        ratio: '4 / 3',
        fit: 'cover',
      },
      {
        caption: 'Damping ratio identified from each hour of data against the hourly mean wind speed: it rises as the wind gets stronger',
        src: '/img/work/paper-wind-damping.png',
        ratio: '652 / 438',
        fit: 'contain',
      },
      {
        caption: 'RMS acceleration against hourly mean wind speed on log axes, growing roughly with the cube of the wind speed',
        src: '/img/work/paper-wind-rms.png',
        ratio: '809 / 362',
        fit: 'contain',
      },
    ],
    sections: [
      {
        heading: 'Instrumenting a real building',
        paragraphs: [
          'Three accelerometers on the 45th floor measured the tower’s motion in two directions, offset so that both sway and twist could be separated. For the first month, four more on the 19th and 39th floors captured higher modes. The anemometer recorded wind speed and direction above the roof, and pressure taps on the facade recorded the loads.',
        ],
      },
      {
        heading: 'Damping grows with the wind',
        paragraphs: [
          'Using operational modal analysis, the team fitted the response spectrum around the first natural frequency for each hour of data and identified the damping ratio. The damping rises with the mean wind speed, the signature of aerodynamic damping acting on the full-scale structure.',
        ],
      },
      {
        heading: 'Response against wind speed',
        paragraphs: [
          'Over about 2,160 hours of data with wind above 6 m/s, the RMS acceleration grows steadily with the mean wind speed, almost in proportion to its cube. Comparing these measurements with the finite-element models and wind-tunnel tests was left as the next step of the work.',
        ],
      },
    ],
    highlights: [
      '13th UK Conference on Wind Engineering, Leeds',
      '47 storeys, 150 m, monitored for nine months',
      'Aerodynamic damping seen at full scale',
      'With AKT II, University of Bristol and Gas Dynamics',
    ],
  },
  {
    slug: 'tall-building-aeroelastic',
    category: 'research',
    title: 'Full-scale identification of aeroelastic effects on a tall building',
    kicker: 'Paper · 2019',
    tagline:
      'Finding, in real measurements, where the wind and the moving building start to interact.',
    summary:
      'Gonzalez-Fernandez, Macdonald, Titurus, Greco, Zanchetta et al. (2019): identifying aeroelastic effects on a tall building from full-scale data.',
    tags: ['Wind engineering', 'Aeroelasticity', 'System identification', 'Tall buildings'],
    links: [
      {
        label: 'Read the paper',
        href: 'https://www.researchgate.net/publication/335653099_Full-scale_identification_of_aeroelastic_effects_on_a_tall_building',
        note: 'Gonzalez-Fernandez, Macdonald, Titurus et al. · ResearchGate',
      },
      { label: 'The 2018 case study', href: '/research/tall-building-wind-response', note: 'Wind-induced response' },
    ],
    intro: [
      'Full-scale identification of aeroelastic effects on a tall building, by Daniel Gonzalez-Fernandez, John Macdonald, Branislav Titurus, Lorenzo Greco, Marc Zanchetta and co-authors, 2019.',
      'When a tall building moves, its motion changes the wind forces acting on it. These aeroelastic effects alter the effective damping and stiffness of the structure, and are usually studied only in wind tunnels. The paper follows the 2018 London monitoring campaign and identifies them from measurements on the real tower.',
    ],
    images: [
      {
        caption: 'Illustration: the aeroelastic loop, where wind moves the building and the motion feeds back into the wind forces',
        src: '/img/work/paper-aeroelastic-loop.png',
        ratio: '16 / 7',
        fit: 'contain',
        wide: true,
      },
      {
        caption: 'The starting point, from the 2018 paper: damping identified on the tower rises with wind speed',
        src: '/img/work/paper-wind-damping.png',
        ratio: '652 / 438',
        fit: 'contain',
      },
    ],
    sections: [
      {
        heading: 'Why full scale',
        paragraphs: [
          'Wind-tunnel models capture a lot, but not everything about a real building: its actual damping, its surroundings, and the turbulence it really sees. The 2018 study had already found the tower’s damping rising with wind speed. This paper goes further, looking for the part of that change that comes from the interaction between the wind and the moving building.',
        ],
      },
      {
        heading: 'From records to parameters',
        paragraphs: [
          'The study applies system-identification techniques to the measured wind and acceleration records to estimate how the building’s dynamic properties change with the wind, the signature of aeroelastic interaction.',
        ],
      },
    ],
    highlights: [
      'Aeroelastic effects identified at full scale',
      'With the University of Bristol',
      'Builds on the London monitoring campaign',
    ],
  },
  // ---------------- Websites ----------------
  {
    slug: 'babelotheca',
    category: 'websites',
    title: 'Babelotheca',
    kicker: 'Language · Reading · NLP',
    tagline:
      'Read the world’s classics in two languages at once — aligned sentence by sentence, with tap-to-explain grammar and idiom.',
    summary:
      'Bilingual aligned reading: classics side by side in two languages, with grammar help and BYO-PDF conversion.',
    tags: ['NLP', 'Sentence alignment', 'Web', 'EPUB / PDF'],
    links: [{ label: 'Visit Babelotheca', href: 'https://babelotheca.com' }],
    intro: [
      'Babelotheca is a bilingual reading platform for language learners. It presents the world’s great books in two languages at once — aligned sentence by sentence, side by side — so you can read something you genuinely want to read while never losing the thread in your target language.',
      'Tap any sentence for grammar and idiom explanations, and bring your own PDF to get a bilingual version back in seconds. It turns real literature into comprehensible input, which is how people actually acquire a language.',
    ],
    images: [
      {
        caption:
          'The Babelotheca library — classic literature ready to read in two languages, sentence by sentence',
        src: '/img/work/babelotheca.png',
        ratio: '16 / 10',
        fit: 'cover',
      },
    ],
    sections: [
      {
        heading: 'How it works',
        paragraphs: [
          'Behind the simple reading experience is a natural-language-processing pipeline that aligns two language versions of a text at the sentence level, handling the fact that translations rarely map one-to-one. The result is a clean parallel text you can read fluidly.',
        ],
        list: [
          'Sentence-level alignment of source and translated text.',
          'Tap-to-explain grammar and idiom on demand.',
          'Bring your own PDF and get a bilingual version back in seconds.',
          'Built around comprehensible input — read real books, not exercises.',
        ],
      },
    ],
    highlights: [
      'Classics aligned sentence-by-sentence in two languages',
      'Tap-to-explain grammar and idiom',
      'BYO-PDF → bilingual in seconds',
      'NLP-powered alignment',
    ],
  },
  {
    slug: 'citydatalab',
    category: 'websites',
    title: 'CityDataLab',
    kicker: 'Real estate · Econometrics',
    tagline:
      'Hedonic factor models that separate genuine price growth from changes in what is being sold.',
    summary:
      'Hedonic models isolating the true return on floor area, freehold, energy rating and location across major cities.',
    tags: ['Hedonic models', 'Regression', 'Open data', 'Econometrics'],
    links: [{ label: 'Visit CityDataLab', href: 'https://citydatalab.com' }],
    intro: [
      'CityDataLab applies econometrics to the property market. Headline price indices are misleading because the mix of what sells changes over time — a market can look like it is rising simply because larger or better homes happened to trade. CityDataLab’s hedonic factor models strip that out.',
      'By modelling price as a function of a property’s attributes, it isolates the true, like-for-like return on each characteristic — floor area, freehold versus leasehold, energy rating and location — across London, New York, Paris and more.',
    ],
    images: [
      {
        caption:
          'A CityDataLab hedonic decomposition — like-for-like returns on each property attribute, 1995–2025',
        src: '/img/work/citydatalab.png',
        ratio: '16 / 9',
        fit: 'cover',
      },
    ],
    sections: [
      {
        heading: 'Genuine growth, not composition',
        paragraphs: [
          'The core idea is to separate price growth that is real from price growth that is just a change in composition. Hedonic regression does exactly this, and CityDataLab makes the results legible across cities and time.',
        ],
        list: [
          'Hedonic regression on large open-property datasets.',
          'Like-for-like return on floor area, tenure, energy rating and location.',
          'Cross-city coverage — London, New York, Paris and beyond.',
          'A clear separation of true growth from changes in the mix of sales.',
        ],
      },
    ],
    highlights: [
      'Hedonic factor models for real estate',
      'Isolates true return on each property attribute',
      'Multi-city coverage',
      'Built on large open datasets',
    ],
  },
  {
    slug: 'ariadnes-gallery',
    category: 'websites',
    title: "Ariadne's Gallery",
    kicker: 'Art · Knowledge graphs',
    tagline:
      'Art exploration without dead ends: 116,000+ works connected into a living knowledge graph.',
    summary:
      'A knowledge graph of 116,000+ artworks with a “Stendhal Score” rating each piece across ten emotional dimensions.',
    tags: ['Knowledge graph', 'Embeddings', 'Search', 'Recommendation'],
    links: [{ label: "Visit Ariadne's Gallery", href: 'https://ariadnesgallery.com' }],
    intro: [
      'Ariadne’s Gallery is a new way to explore art. Instead of static galleries and dead-end pages, it connects more than 116,000 works into a living knowledge graph — so every piece is a doorway to related artists, movements, themes and moods.',
      'Its signature feature is the “Stendhal Score”, which rates every work across ten emotional dimensions, letting you search and wander art by how it feels rather than only by who made it or when.',
    ],
    images: [
      {
        caption:
          'Ariadne’s Gallery — exploring 116,000 artworks by emotion and connection',
        src: '/img/work/ariadnes.png',
        ratio: '16 / 10',
        fit: 'cover',
      },
    ],
    sections: [
      {
        heading: 'A living graph of art',
        paragraphs: [
          'Embeddings and a knowledge graph turn a flat catalogue into something you can explore by association. Follow a thread from one work to the next and you never hit a dead end.',
        ],
        list: [
          '116,000+ works connected into a single knowledge graph.',
          'Embeddings that surface genuinely related pieces.',
          'The “Stendhal Score”: ten emotional dimensions per work.',
          'Search by how art feels, not just by metadata.',
        ],
      },
    ],
    highlights: [
      '116,000+ works in one knowledge graph',
      'Stendhal Score across ten emotional dimensions',
      'Embedding-based related-work discovery',
      'Explore art by feeling',
    ],
  },
];

// ------------------------------------------------------------
//  Helpers
// ------------------------------------------------------------

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectsInCategory(categorySlug: string): Project[] {
  const cat = getCategory(categorySlug);
  if (!cat) return [];
  // Preserve the category's declared order.
  return cat.projectSlugs
    .map((s) => getProject(s))
    .filter((p): p is Project => Boolean(p));
}

/** Slug of the category that has its own top-level tab at /research. */
export const RESEARCH = 'research';

/** Categories shown under Work (everything except Research). */
export const workCategories: Category[] = categories.filter((c) => c.slug !== RESEARCH);

/** Root-absolute path of a category page: /research, or /work/{slug}. */
export function categoryHref(slug: string): string {
  return slug === RESEARCH ? '/research' : `/work/${slug}`;
}

/** Root-absolute path of a project page: /research/{slug}, or /work/{category}/{slug}. */
export function projectHref(project: Pick<Project, 'category' | 'slug'>): string {
  return `${categoryHref(project.category)}/${project.slug}`;
}

/** Breadcrumb trail down to a category: Work sits above every category but Research. */
export function categoryCrumbs(slug: string): { label: string; href: string }[] {
  return slug === RESEARCH ? [{ label: 'Home', href: '/' }] : [{ label: 'Home', href: '/' }, { label: 'Work', href: '/work' }];
}

/** Sibling projects in the same category, excluding the given slug. */
export function siblingProjects(project: Project): Project[] {
  return projectsInCategory(project.category).filter((p) => p.slug !== project.slug);
}
