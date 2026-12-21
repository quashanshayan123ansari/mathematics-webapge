// Scope, detailed applications and careers for the Geometry & Topology branches.
const r = String.raw;

export default {
  geometry: {
    scope: [
      ['Plane geometry', r`Points, lines, angles, triangles, polygons and circles; congruence, similarity and constructions with straightedge and compass.`],
      ['Solid geometry', r`Polyhedra, prisms, cylinders, cones and spheres; their surface areas, volumes and symmetries.`],
      ['Analytic (coordinate) geometry', r`Describing shapes with equations and coordinates, distances and slopes.`],
      ['Transformations and symmetry', r`Translations, rotations, reflections, dilations, tilings and symmetry groups.`],
      ['Measurement', r`Length, area and volume, from the Pythagorean theorem to $\pi r^2$ and $\frac43\pi r^3$.`],
      ['Axiomatic foundations', r`Euclid’s postulates and Hilbert’s axioms: how geometry is derived logically from a few assumptions.`],
    ],
    applications: [
      ['⌂', 'Architecture and construction', r`Triangles make structures rigid, domes and arches spread loads, and right angles are laid out with 3–4–5 triangles. Every floor plan and roof truss is applied geometry.`, r`Builders check a corner is square by measuring 3 m and 4 m along the walls: the diagonal must be 5 m.`],
      ['◈', 'Chemistry and biology', r`Molecular shapes determine how chemicals react and how drugs fit their targets. Many viruses are built as icosahedra and methane is a tetrahedron.`, r`The tetrahedral bond angle in methane is $\arccos(-\tfrac13) \approx 109.5^\circ$.`],
      ['📐', 'Surveying and mapping', r`Land surveyors and mapmakers measure angles and distances and compute positions by triangulation.`, r`The Great Trigonometrical Survey of India measured the height of Everest by triangulation in the 1850s.`],
      ['🖥', 'Computer-aided design and 3D printing', r`CAD software represents parts as geometric solids, and 3D printers slice them into layers of polygons.`, r`An STL file describes a 3D object as thousands of triangles.`],
      ['🎨', 'Art and design', r`Perspective, proportion, tilings and symmetry are geometric tools used by artists, designers and architects.`, r`Islamic tile patterns use rotational symmetry of orders 4, 6, 8, 10 and 12.`],
      ['📦', 'Packaging and logistics', r`Packing boxes and containers efficiently and minimising material for a given volume are geometric optimisation problems.`, r`A cylindrical can uses the least metal for its volume when its height equals its diameter.`],
    ],
    careers: ['Architects', 'Civil engineers', 'Surveyors', 'CAD designers', 'Artists', 'Teachers'],
  },

  trigonometry: {
    scope: [
      ['Right-triangle trigonometry', r`Sine, cosine and tangent as side ratios; solving for unknown sides and angles.`],
      ['The unit circle and radians', r`Extending trig functions to all angles; periodicity and symmetry.`],
      ['Identities', r`Pythagorean, angle-sum, double-angle and product-to-sum identities.`],
      ['Solving general triangles', r`The laws of sines and cosines and area formulas.`],
      ['Graphs and waves', r`Amplitude, period, phase shift and modelling periodic phenomena.`],
      ['Spherical trigonometry', r`Triangles on the surface of a sphere, used in navigation and astronomy.`],
    ],
    applications: [
      ['🛰', 'Navigation and GPS', r`Ships, aircraft and GPS receivers compute positions from angles and distances, using spherical trigonometry for routes on the curved Earth.`, r`The great-circle distance uses $\cos c = \cos a\cos b + \sin a\sin b\cos C$.`],
      ['🔊', 'Sound and music', r`A pure tone is a sine wave; musical instruments and synthesizers combine sine waves of different frequencies to create timbre.`, r`Concert A is $\sin(2\pi \cdot 440\,t)$; the A an octave higher has twice the frequency.`],
      ['⚡', 'Electrical engineering', r`Mains electricity is a sinusoidal voltage, and engineers analyse AC circuits with phase angles and phasors.`, r`UK mains is $V(t) = 325\sin(2\pi \cdot 50\,t)$ volts, which is 230 V RMS.`],
      ['🎮', 'Graphics and games', r`Rotations, orbits, aiming and camera angles in games are computed with sine and cosine.`, r`An object circling at radius $r$ is drawn at $(r\cos t, r\sin t)$.`],
      ['🏔', 'Measuring heights and distances', r`Surveyors, foresters and astronomers measure inaccessible heights and distances from angles.`, r`A tree seen at $35^\circ$ elevation from 20 m away is $20\tan 35^\circ \approx 14$ m tall.`],
      ['🌊', 'Tides, seasons and cycles', r`Periodic phenomena such as tides, daylight hours and biological rhythms are modelled with sine curves.`, r`Day length in London is roughly $12.2 + 4.3\sin\!\big(\tfrac{2\pi}{365}(d - 80)\big)$ hours.`],
    ],
    careers: ['Engineers', 'Surveyors', 'Pilots and navigators', 'Game developers', 'Audio engineers', 'Astronomers'],
  },

  'non-euclidean-geometry': {
    scope: [
      ['The parallel postulate', r`The history of attempts to prove Euclid’s fifth postulate and the discovery that it is independent.`],
      ['Hyperbolic geometry', r`Negative curvature, infinitely many parallels, triangle angle sums below $180^\circ$.`],
      ['Spherical and elliptic geometry', r`Positive curvature, great circles, no parallels, angle sums above $180^\circ$.`],
      ['Models', r`The Poincaré disk, upper half-plane, Klein and hyperboloid models.`],
      ['Curvature and Riemannian geometry', r`The general theory of curved spaces of any dimension.`],
      ['Hyperbolic manifolds and groups', r`Tilings, Fuchsian groups and the geometry of 3-manifolds.`],
    ],
    applications: [
      ['🌌', 'General relativity and cosmology', r`Gravity is the curvature of spacetime. Cosmologists measure whether the universe is flat, spherical or hyperbolic on the largest scales.`, r`Light bending around the Sun by 1.75 arcseconds, measured in 1919, confirmed curved-space geometry.`],
      ['✈', 'Flight routes and navigation', r`The surface of the Earth is spherical, so the shortest routes are great circles, not straight lines on a flat map.`, r`Flights from London to Los Angeles pass over Greenland.`],
      ['🕸', 'Networks and data science', r`Hierarchical networks such as the internet and social networks embed naturally in hyperbolic space, which grows exponentially like a tree.`, r`Hyperbolic embeddings represent the WordNet hierarchy with far fewer dimensions than Euclidean ones.`],
      ['🎨', 'Art and visualisation', r`Escher’s “Circle Limit” prints are tilings of the hyperbolic plane, and hyperbolic browsers display large trees in a small space.`, r`Escher drew his four “Circle Limit” woodcuts (1958–60) after seeing a hyperbolic tiling in a paper by H. S. M. Coxeter.`],
      ['🧶', 'Nature and materials', r`Lettuce leaves, coral and crocheted models show hyperbolic geometry, and curved materials are designed with these ideas.`, r`Daina Taimiņa’s crocheted hyperbolic planes are used to teach the subject.`],
      ['🗺', 'Map projections', r`No flat map can preserve both distances and angles of a sphere, a consequence of curvature (Gauss).`, r`The Mercator projection keeps angles but makes Greenland look as big as Africa.`],
    ],
    careers: ['Physicists and cosmologists', 'Navigators', 'Network scientists', 'Mathematicians', 'Cartographers'],
  },

  'projective-geometry': {
    scope: [
      ['Perspective and points at infinity', r`Adding a line at infinity so that parallel lines meet.`],
      ['Homogeneous coordinates', r`Representing points as $[x : y : z]$ so projective maps become matrices.`],
      ['Projective transformations', r`Maps that send lines to lines, and their invariants such as the cross-ratio.`],
      ['Conics and quadrics', r`Ellipses, parabolas and hyperbolas become one shape projectively; Pascal’s and Brianchon’s theorems.`],
      ['Duality', r`The symmetry between points and lines (and between points and planes in 3D).`],
      ['Projective spaces in algebra', r`$\mathbb{RP}^n$ and $\mathbb{CP}^n$ as the setting for algebraic geometry.`],
    ],
    applications: [
      ['📷', 'Computer vision', r`A camera is a projective map from 3D to 2D. Calibrating cameras, stitching panoramas and reconstructing 3D scenes all use homogeneous coordinates.`, r`Two photos of a flat wall are related by a $3 \times 3$ homography matrix.`],
      ['🎮', 'Computer graphics', r`Every 3D engine uses $4 \times 4$ projection matrices in homogeneous coordinates to draw scenes with perspective.`, r`Dividing by the fourth coordinate $w$ makes distant objects appear smaller.`],
      ['🎨', 'Perspective drawing', r`Renaissance artists invented perspective with vanishing points, which are points at infinity.`, r`Parallel railway tracks in a painting meet at a vanishing point on the horizon line.`],
      ['🚗', 'Self-driving cars and robots', r`Cars detect lanes and estimate distances from camera images with projective geometry, and robots locate themselves from images.`, r`A road’s vanishing point tells the car its direction of travel.`],
      ['📐', 'Architecture and photogrammetry', r`Measurements of buildings and terrain are recovered from photographs by projective methods.`, r`Drone surveys create 3D maps from hundreds of overlapping photos.`],
      ['🥽', 'Augmented reality', r`AR apps place virtual objects correctly in the camera view by estimating the projective transformation of the scene.`, r`An app detects a table’s plane and anchors a virtual object on it.`],
    ],
    careers: ['Computer vision engineers', 'Graphics programmers', 'Photogrammetrists', 'Artists', 'Robotics engineers'],
  },

  topology: {
    scope: [
      ['Point-set (general) topology', r`Open sets, continuity, compactness, connectedness and separation properties.`],
      ['Algebraic topology', r`Assigning algebraic invariants such as the fundamental group and homology to spaces.`],
      ['Differential topology', r`Smooth manifolds, maps between them and their classification.`],
      ['Geometric topology', r`Low-dimensional manifolds, knots and the Poincaré conjecture.`],
      ['Surfaces', r`Orientability, genus, Euler characteristic and the classification of surfaces.`],
      ['Applied and computational topology', r`Persistent homology and topological data analysis.`],
    ],
    applications: [
      ['📊', 'Topological data analysis', r`Persistent homology finds loops, holes and clusters in high-dimensional data and measures how robust they are.`, r`It has identified a previously unknown subgroup of breast cancers with good survival rates.`],
      ['🤖', 'Robotics and motion planning', r`The set of all positions of a robot is a topological space; planning a path means finding a route in that space that avoids obstacles.`, r`A robot arm with two rotating joints has configuration space a torus.`],
      ['🧬', 'Biology', r`DNA strands knot and link, and enzymes called topoisomerases change their topology; protein folding is studied with topological invariants.`, r`Topoisomerase II passes one DNA strand through another to untangle chromosomes.`],
      ['📡', 'Sensor networks', r`Homology can certify that a network of sensors covers a region with no gaps, using only which sensors can detect each other.`, r`Coverage holes show up as non-zero homology classes.`],
      ['⚛', 'Physics and materials', r`Topological phases of matter, such as topological insulators, have properties protected by topological invariants (Nobel Prize 2016).`, r`The quantum Hall conductance is an integer multiple of $e^2/h$ because it is a topological invariant.`],
      ['🌐', 'Networks and fixed points', r`Topological fixed-point theorems prove equilibria exist in economics and game theory.`, r`Nash used Brouwer’s fixed-point theorem to prove every game has an equilibrium.`],
    ],
    careers: ['Mathematicians', 'Data scientists', 'Robotics engineers', 'Physicists', 'Computational biologists'],
  },

  'knot-theory': {
    scope: [
      ['Knot diagrams and moves', r`Drawing knots in the plane and the Reidemeister moves that relate diagrams of the same knot.`],
      ['Knot invariants', r`Crossing number, unknotting number, tricolourability and linking number.`],
      ['Knot polynomials', r`The Alexander, Jones and HOMFLY-PT polynomials.`],
      ['Knot tables and classification', r`Prime knots, connected sums and tabulation (millions of knots up to 19 crossings).`],
      ['Braids and links', r`Braid groups and how every link is a closed braid.`],
      ['3-manifolds and quantum topology', r`Knot complements, hyperbolic knots and invariants from quantum physics.`],
    ],
    applications: [
      ['🧬', 'DNA and molecular biology', r`Long DNA molecules become knotted inside cells and viruses. Measuring these knots reveals how enzymes cut and reconnect DNA.`, r`Gel electrophoresis separates DNA knots by crossing number.`],
      ['🧪', 'Chemistry', r`Chemists synthesise knotted and linked molecules whose shape gives them special strength and properties.`, r`The tightest molecular knot, an 8-crossing knot, was made in 2017.`],
      ['⚛', 'Physics', r`Knot invariants arise in quantum field theory (Witten), and topological quantum computers would store information in braided particles.`, r`The Jones polynomial is computed by a Chern–Simons quantum field theory.`],
      ['🌀', 'Fluids and plasmas', r`Vortex lines and magnetic field lines in plasmas can knot, and their topology is conserved in ideal fluids.`, r`Physicists created knotted vortex rings in water in 2013.`],
      ['🧵', 'Materials and textiles', r`Knotting patterns in polymers and fibres affect strength; knitting and weaving are studied as knot-like structures.`, r`Knotted polymer chains break more easily at the knot.`],
      ['🎒', 'Everyday knots', r`Climbers, sailors and surgeons rely on knots chosen for strength and how easily they untie.`, r`Surgeons tie square knots, not granny knots, because the square knot holds.`],
    ],
    careers: ['Mathematicians', 'Biophysicists', 'Chemists', 'Theoretical physicists', 'Materials scientists'],
  },

  'differential-geometry': {
    scope: [
      ['Curves', r`Arc length, curvature and torsion, and the Frenet–Serret frame.`],
      ['Surfaces', r`First and second fundamental forms, Gaussian and mean curvature, geodesics.`],
      ['Manifolds', r`Smooth spaces of any dimension with tangent spaces and vector fields.`],
      ['Riemannian geometry', r`Metrics, connections, curvature tensors and comparison theorems.`],
      ['Differential forms', r`Integration on manifolds and the general Stokes theorem.`],
      ['Geometric analysis', r`Curvature flows (Ricci flow), minimal surfaces and gauge theory.`],
    ],
    applications: [
      ['🌌', 'General relativity', r`Einstein’s theory says gravity is curvature of spacetime, described by the Einstein field equations of Riemannian geometry.`, r`$G_{\mu\nu} = \frac{8\pi G}{c^4} T_{\mu\nu}$ relates curvature to matter and energy.`],
      ['🛰', 'GPS', r`GPS satellites’ clocks run faster by about 38 microseconds per day because of spacetime curvature and motion; without correcting this, positions would drift by kilometres daily.`, r`The correction combines the gravitational and velocity time dilation effects.`],
      ['🎬', 'Computer graphics and animation', r`Smooth surfaces in films and games are designed and processed with curvature, geodesics and discrete differential geometry.`, r`Mesh smoothing moves each vertex according to its mean curvature.`],
      ['🏗', 'Architecture and engineering', r`Curved shells, tensile roofs and car bodies are designed using curvature to control strength and appearance.`, r`Soap films are minimal surfaces (zero mean curvature) and inspire lightweight roofs like the Munich Olympic Stadium.`],
      ['🧠', 'Machine learning', r`Data often lies on a low-dimensional manifold; information geometry treats probability distributions as points on a curved space.`, r`Natural gradient descent uses the Fisher information metric.`],
      ['🤖', 'Robotics and control', r`Optimal paths and controls for robots and spacecraft are geodesics in configuration spaces with suitable metrics.`, r`A car-like robot’s shortest paths are Dubins and Reeds–Shepp curves.`],
    ],
    careers: ['Physicists', 'Graphics researchers', 'Aerospace engineers', 'Machine learning researchers', 'Architects'],
  },

  'algebraic-geometry': {
    scope: [
      ['Plane curves', r`Lines, conics, cubics and higher-degree curves, their singularities and intersections.`],
      ['Affine and projective varieties', r`Solution sets of polynomial systems in any dimension.`],
      ['Commutative algebra', r`Ideals, the Nullstellensatz and the dictionary between algebra and geometry.`],
      ['Elliptic curves', r`Cubic curves with a group law, central in number theory and cryptography.`],
      ['Schemes and sheaves', r`Grothendieck’s modern foundations, allowing arithmetic and geometry to merge.`],
      ['Computational algebraic geometry', r`Gröbner bases and algorithms for solving polynomial systems.`],
    ],
    applications: [
      ['🔐', 'Elliptic-curve cryptography', r`Secure messaging, cryptocurrencies and web traffic use groups of points on elliptic curves over finite fields, giving strong security with short keys.`, r`Curve25519, $y^2 = x^3 + 486662x^2 + x$ over $\mathbb F_{2^{255} - 19}$, is the most widely used key exchange on the web.`],
      ['🤖', 'Robotics and kinematics', r`The positions a robot arm can reach are solutions of polynomial equations; algebraic geometry counts and finds them.`, r`A general 6-joint robot arm has up to 16 ways to reach the same pose.`],
      ['▧', 'Error-correcting codes', r`Algebraic-geometry (Goppa) codes are built from points on curves over finite fields and can beat older codes.`, r`Reed–Solomon codes are the simplest case, using the projective line.`],
      ['🎨', 'Computer-aided design', r`Bézier and NURBS curves and surfaces are polynomial and rational varieties; intersecting them is solving polynomial systems.`, r`Font outlines are made of quadratic or cubic Bézier curves.`],
      ['🧬', 'Statistics and biology', r`Algebraic statistics studies statistical models defined by polynomial equations, for example in phylogenetics.`, r`Phylogenetic invariants are polynomials that test which evolutionary tree fits DNA data.`],
      ['⚛', 'String theory', r`Calabi–Yau manifolds, complex algebraic varieties, describe the hidden dimensions in string theory, and mirror symmetry made predictions in enumerative geometry.`, r`Physicists predicted the number of rational curves on the quintic threefold, later confirmed by mathematicians.`],
    ],
    careers: ['Cryptographers', 'Pure mathematicians', 'CAD developers', 'Robotics researchers', 'Theoretical physicists'],
  },

  'fractal-geometry': {
    scope: [
      ['Self-similarity', r`Sets made of smaller copies of themselves, such as the Cantor set and Sierpiński triangle.`],
      ['Fractal dimension', r`Box-counting and Hausdorff dimensions that can be non-integers.`],
      ['Iterated function systems', r`Generating fractals by repeatedly applying contractions.`],
      ['Complex dynamics', r`Julia sets and the Mandelbrot set from iterating $z^2 + c$.`],
      ['Random fractals', r`Brownian paths, fractional Brownian motion and percolation clusters.`],
      ['Multifractals', r`Measures whose scaling varies from place to place, used in turbulence and finance.`],
    ],
    applications: [
      ['🏔', 'Computer graphics and films', r`Realistic mountains, clouds, coastlines and plants are generated with fractal algorithms instead of being modelled by hand.`, r`Loren Carpenter’s fractal landscapes appeared in “Star Trek II” (1982).`],
      ['📶', 'Antennas', r`Fractal-shaped antennas fit long electrical lengths into small spaces and work at many frequencies, which is useful in phones.`, r`Many mobile phones use compact fractal or fractal-like antennas.`],
      ['🫁', 'Biology and medicine', r`Lungs, blood vessels and neurons branch fractally to fill space efficiently; fractal dimension helps detect disease in scans.`, r`The lungs pack about 70 m² of surface into the chest by branching about 23 times.`],
      ['📈', 'Finance', r`Mandelbrot showed price changes have fractal, heavy-tailed behaviour, which affects how risk is modelled.`, r`Cotton price charts look statistically similar at daily, monthly and yearly scales.`],
      ['🗺', 'Geography and earth science', r`Coastlines, river networks, earthquakes and rock fractures show fractal scaling.`, r`Britain’s coastline has a fractal dimension of about 1.25 (Richardson and Mandelbrot).`],
      ['🗜', 'Image compression', r`Fractal compression stores an image as a set of transformations whose attractor approximates it.`, r`Early Microsoft Encarta CD-ROMs used fractal image compression.`],
    ],
    careers: ['Graphics programmers', 'Physicists', 'Geoscientists', 'Biomedical engineers', 'Quantitative analysts'],
  },

  'higher-dimensions': {
    scope: [
      ['Euclidean n-space', r`Coordinates, distance, angles and volume in $\mathbb R^n$.`],
      ['Polytopes', r`Hypercubes, simplices, cross-polytopes and the six regular 4D polytopes.`],
      ['Projection and slicing', r`Seeing 4D objects through 3D shadows and cross-sections.`],
      ['Rotations in n dimensions', r`Rotations in planes, double rotations, and the groups $SO(n)$.`],
      ['High-dimensional phenomena', r`Concentration of measure and the curse of dimensionality.`],
      ['Spacetime', r`Four-dimensional Minkowski geometry of special relativity.`],
    ],
    applications: [
      ['🧠', 'Machine learning', r`Every data point with $n$ features is a point in $n$-dimensional space. Classifiers draw hyperplanes, and language models represent words as vectors with thousands of dimensions.`, r`In embedding space, “king” − “man” + “woman” lands near “queen”.`],
      ['🌌', 'Relativity', r`Space and time form a 4D spacetime where the “distance” is $s^2 = c^2t^2 - x^2 - y^2 - z^2$.`, r`Muons from cosmic rays reach the ground because time dilates at high speed.`],
      ['📡', 'Communications and coding', r`Signals are points in high-dimensional space, and good codes are dense packings of spheres there.`, r`The $E_8$ lattice in 8D and the Leech lattice in 24D give the densest sphere packings in those dimensions.`],
      ['🔎', 'Search and recommendations', r`Search engines and streaming services find similar items by nearest-neighbour search in high-dimensional vector spaces.`, r`A song is matched to others with the closest audio-feature vectors.`],
      ['🎛', 'Optimisation and design', r`Engineering designs with many parameters live in high-dimensional spaces, where intuition from 3D can mislead.`, r`Almost all the volume of a 100-dimensional cube is near its boundary.`],
      ['⚛', 'Physics theories', r`String theory needs 10 dimensions, and the state space of $n$ particles is $6n$-dimensional phase space.`, r`A mole of gas has a phase space with about $3.6 \times 10^{24}$ dimensions.`],
    ],
    careers: ['Data scientists', 'Machine learning engineers', 'Physicists', 'Communications engineers', 'Mathematicians'],
  },

  'computational-geometry': {
    scope: [
      ['Convex hulls', r`Algorithms such as Graham scan and gift wrapping for the smallest enclosing convex shape.`],
      ['Voronoi diagrams and Delaunay triangulations', r`Partitioning space by nearest site and building well-shaped triangle meshes.`],
      ['Intersection and search', r`Line-segment intersection, point location and range searching.`],
      ['Geometric data structures', r`k-d trees, quadtrees, BSP trees and bounding-volume hierarchies.`],
      ['Motion planning and visibility', r`Shortest paths among obstacles and art-gallery problems.`],
      ['Robust computation', r`Exact predicates and dealing with floating-point errors in geometry.`],
    ],
    applications: [
      ['🗺', 'Maps and GIS', r`Mapping software overlays regions, finds what is near a location and computes service areas with Voronoi diagrams.`, r`“Find the nearest hospital” is point location in a Voronoi diagram of hospitals.`],
      ['🎮', 'Games and physics engines', r`Collision detection uses bounding-volume hierarchies and convex hulls so that thousands of objects can be checked each frame.`, r`The GJK algorithm tests whether two convex shapes overlap.`],
      ['🏗', 'Engineering simulation', r`Finite-element analysis needs good triangle and tetrahedral meshes, usually built by Delaunay methods.`, r`Car crash simulations use meshes with millions of elements.`],
      ['🤖', 'Robotics and self-driving', r`Robots plan collision-free paths using visibility graphs, Voronoi roadmaps and sampling of configuration space.`, r`A warehouse robot plans paths that stay as far as possible from shelves using a Voronoi roadmap.`],
      ['🖨', 'Manufacturing and 3D printing', r`Slicing models, tool paths for CNC machines and nesting parts on sheets are geometric algorithms.`, r`Laser cutters arrange shapes on a sheet to minimise waste.`],
      ['📱', 'Wireless networks', r`Planning cell towers and analysing coverage uses Voronoi diagrams of tower locations.`, r`Each phone connects to the tower whose Voronoi cell contains it (roughly).`],
    ],
    careers: ['Game developers', 'GIS analysts', 'Robotics engineers', 'CAD/CAM developers', 'Simulation engineers'],
  },
};
