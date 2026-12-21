// Catalogue of every branch on the site (metadata only; long-form text lives in assets/content/).
// slug -> /branches/<slug>/ page, /assets/viz/<slug>.js visualization, /assets/thumbs/<slug>.jpg preview.
export const CATEGORIES = [
  { id: 'foundations', name: 'Foundations', color: '#f5c46b', blurb: 'The language and logic everything else is built on.' },
  { id: 'algebra', name: 'Algebra & Number Theory', color: '#ff7ab6', blurb: 'Structure, symmetry and the integers.' },
  { id: 'geometry', name: 'Geometry & Topology', color: '#7aa2ff', blurb: 'Shape, space and what survives deformation.' },
  { id: 'analysis', name: 'Analysis', color: '#5ed3a0', blurb: 'Limits, change, and the infinite made precise.' },
  { id: 'probability', name: 'Probability & Statistics', color: '#c792ff', blurb: 'Reasoning under uncertainty.' },
  { id: 'discrete', name: 'Discrete Mathematics & Computation', color: '#6ee7ff', blurb: 'Counting, networks and computation.' },
  { id: 'applied', name: 'Applied Mathematics', color: '#ff9f5a', blurb: 'Mathematics that models and optimises the world.' },
];

const B = (slug, name, category, dim, tagline, howto, related) => ({ slug, name, category, dim, tagline, howto, related });

export const BRANCHES = [
  // ---------------- Foundations ----------------
  B('set-theory', 'Set Theory', 'foundations', '2D', 'Collections of objects and the rules for combining them.',
    'Pick a set expression to shade it on the Venn diagram. Drag the circles around.', ['mathematical-logic', 'category-theory', 'measure-theory', 'combinatorics']),
  B('mathematical-logic', 'Mathematical Logic', 'foundations', '3D', 'Truth, proof and the limits of formal reasoning.',
    'Type or pick a formula in p, q, r. Corners of the cube where it is true light up; the truth table is in the panel.', ['set-theory', 'cellular-automata', 'category-theory', 'abstract-algebra']),
  B('category-theory', 'Category Theory', 'foundations', '2D', 'The mathematics of mathematics: objects and arrows.',
    'Generate new functions f, g, h between the sets. Toggle the composites to check that composition is associative.', ['set-theory', 'abstract-algebra', 'mathematical-logic', 'topology']),
  B('arithmetic', 'Arithmetic', 'foundations', '2D', 'Numbers and the four operations, seen as areas.',
    'Use the sliders to change a and b. The grid splits b into tens and ones to show the distributive law.', ['number-theory', 'algebra', 'combinatorics', 'cryptography']),

  // ---------------- Algebra & Number Theory ----------------
  B('algebra', 'Algebra', 'algebra', '2D', 'Solving equations by finding where curves cross zero.',
    'Move the coefficient sliders of the cubic ax³ + bx² + cx + d. Real roots are marked in red.', ['linear-algebra', 'abstract-algebra', 'algebraic-geometry', 'numerical-analysis']),
  B('linear-algebra', 'Linear Algebra', 'algebra', '2D', 'Matrices as transformations of space.',
    'Edit the matrix entries or pick a preset. The unit square turns into the shaded parallelogram; green arrows are eigenvectors.', ['algebra', 'functional-analysis', 'lie-theory', 'statistics']),
  B('abstract-algebra', 'Abstract Algebra', 'algebra', '2D', 'Groups, rings and fields: the mathematics of symmetry.',
    'Apply rotations and reflections to the polygon. The labelled vertices show the current symmetry.', ['lie-theory', 'category-theory', 'cryptography', 'geometry']),
  B('lie-theory', 'Lie Groups & Quaternions', 'algebra', '3D', 'Continuous symmetry: rotations as points on a sphere.',
    'Set a rotation axis and angle, or let the object glide between random orientations with quaternion SLERP. The trail is the path of the nose.', ['abstract-algebra', 'linear-algebra', 'differential-geometry', 'higher-dimensions']),
  B('number-theory', 'Number Theory', 'algebra', '2D', 'The hidden structure of the whole numbers.',
    'Zoom with the slider. Switch between primes, twin primes and numbers with many divisors.', ['cryptography', 'arithmetic', 'algebraic-geometry', 'complex-analysis']),
  B('cryptography', 'Cryptography', 'algebra', '2D', 'Secrets protected by modular arithmetic.',
    'Change the modulus n and multiplier k: each point j is joined to k·j mod n. Below, a toy RSA key encrypts and decrypts your message.', ['number-theory', 'abstract-algebra', 'information-theory', 'algebraic-geometry']),

  // ---------------- Geometry & Topology ----------------
  B('geometry', 'Euclidean Geometry', 'geometry', '3D', 'Shapes, lengths and angles in flat space.',
    'Drag to rotate, scroll to zoom. Pick a solid to see its vertex, edge and face counts and its dual.', ['trigonometry', 'non-euclidean-geometry', 'projective-geometry', 'higher-dimensions']),
  B('trigonometry', 'Trigonometry', 'geometry', '2D', 'Circles turned into waves.',
    'Watch the point travel around the circle, or pause and drag the angle slider.', ['geometry', 'fourier-analysis', 'complex-analysis', 'calculus']),
  B('non-euclidean-geometry', 'Non-Euclidean Geometry', 'geometry', '2D', 'Geometry where parallel lines behave differently.',
    'Drag the three vertices of the triangle. Its hyperbolic angles and angle sum update live.', ['geometry', 'differential-geometry', 'complex-analysis', 'projective-geometry']),
  B('projective-geometry', 'Projective Geometry', 'geometry', '2D', 'Perspective, vanishing points and lines that meet at infinity.',
    'Drag the six points around the conic: the three red intersection points always stay on one line (Pascal’s theorem). Switch to the perspective grid and drag the horizon.', ['geometry', 'algebraic-geometry', 'non-euclidean-geometry', 'linear-algebra']),
  B('topology', 'Topology', 'geometry', '3D', 'Rubber-sheet geometry: what survives stretching.',
    'Choose a surface and drag to rotate it. The ant walks the centre line: on the Möbius strip it returns on the “other” side.', ['knot-theory', 'differential-geometry', 'category-theory', 'real-analysis']),
  B('knot-theory', 'Knot Theory', 'geometry', '3D', 'Closed loops in space and when they can be untangled.',
    'Choose p and q to wind a torus knot, or pick a classic knot. Drag to rotate.', ['topology', 'abstract-algebra', 'differential-geometry', 'graph-theory']),
  B('differential-geometry', 'Differential Geometry', 'geometry', '3D', 'Curvature of curves and surfaces.',
    'Choose a surface. Colour shows Gaussian curvature: red positive, blue negative, white zero.', ['multivariable-calculus', 'non-euclidean-geometry', 'topology', 'lie-theory']),
  B('algebraic-geometry', 'Algebraic Geometry', 'geometry', '2D', 'Shapes cut out by polynomial equations.',
    'Drag P and Q along the elliptic curve to see the chord-and-tangent sum P + Q. Change a and b, or view the same curve over a finite field.', ['algebra', 'number-theory', 'projective-geometry', 'cryptography']),
  B('fractal-geometry', 'Fractal Geometry', 'geometry', '2D', 'Infinite detail from a simple rule.',
    'Click to zoom in, right-click (or shift-click) to zoom out. Raise the iterations for deeper zooms.', ['chaos-theory', 'complex-analysis', 'measure-theory', 'combinatorics']),
  B('higher-dimensions', 'Higher-Dimensional Geometry', 'geometry', '4D', 'Seeing shapes that live in four dimensions.',
    'Toggle the 4D rotation planes. Drag to orbit the 3D shadow.', ['geometry', 'linear-algebra', 'lie-theory', 'topology']),
  B('computational-geometry', 'Computational Geometry', 'geometry', '2D', 'Algorithms for points, polygons and meshes.',
    'Drag points or click to add them. Toggle the Voronoi regions, Delaunay triangulation and convex hull.', ['graph-theory', 'geometry', 'optimization', 'numerical-analysis']),

  // ---------------- Analysis ----------------
  B('calculus', 'Calculus', 'analysis', '2D', 'Rates of change and accumulated area.',
    'Drag on the plot (or use the slider) to move the tangent point. Change n to refine the Riemann sum.', ['real-analysis', 'multivariable-calculus', 'differential-equations', 'numerical-analysis']),
  B('real-analysis', 'Real Analysis', 'analysis', '2D', 'The rigorous theory of limits, continuity and convergence.',
    'Pick a sequence and shrink ε: the panel finds the N after which every term stays inside the band.', ['calculus', 'measure-theory', 'functional-analysis', 'topology']),
  B('multivariable-calculus', 'Multivariable Calculus', 'analysis', '3D', 'Functions of two variables as landscapes.',
    'Pick a function and drag to rotate. Contours show level sets; yellow arrows show the gradient.', ['calculus', 'vector-calculus', 'optimization', 'differential-geometry']),
  B('vector-calculus', 'Vector Calculus', 'analysis', '2D', 'Flows, divergence and curl.',
    'Pick a field. Particles are carried along; click to drop a blob of dye.', ['multivariable-calculus', 'partial-differential-equations', 'differential-equations', 'complex-analysis']),
  B('complex-analysis', 'Complex Analysis', 'analysis', '2D', 'Functions of a complex variable, painted in colour.',
    'Choose a function. Drag to pan; move the mouse to read off f(z).', ['real-analysis', 'fractal-geometry', 'fourier-analysis', 'number-theory']),
  B('measure-theory', 'Measure Theory', 'analysis', '2D', 'How to measure length, area and probability for wild sets.',
    'Step through the Cantor set construction, or compare Riemann (vertical) and Lebesgue (horizontal) slicing of an integral.', ['real-analysis', 'probability', 'fractal-geometry', 'functional-analysis']),
  B('functional-analysis', 'Functional Analysis', 'analysis', '2D', 'Linear algebra in infinitely many dimensions.',
    'Watch the unit ball of the p-norm morph as p changes, or approximate a function by projecting it onto more and more basis functions.', ['linear-algebra', 'real-analysis', 'fourier-analysis', 'partial-differential-equations']),
  B('differential-equations', 'Differential Equations', 'analysis', '3D', 'Laws of change, from pendulums to chaos.',
    'Watch two trajectories that start almost together drift apart. Drag to rotate; adjust ρ.', ['chaos-theory', 'partial-differential-equations', 'calculus', 'vector-calculus']),
  B('partial-differential-equations', 'Partial Differential Equations', 'analysis', '3D', 'Heat, waves and fields spreading through space.',
    'Choose the wave or heat equation and an initial shape, then watch the surface evolve. Click “Pluck” to disturb it again.', ['differential-equations', 'fourier-analysis', 'vector-calculus', 'functional-analysis']),
  B('fourier-analysis', 'Fourier Analysis', 'analysis', '2D', 'Any wave is a sum of circles.',
    'Choose a wave and the number of circles. The tip of the last circle draws the wave.', ['trigonometry', 'complex-analysis', 'partial-differential-equations', 'functional-analysis']),

  // ---------------- Probability & Statistics ----------------
  B('probability', 'Probability', 'probability', '2D', 'Randomness that becomes predictable.',
    'Balls drop continuously. Change the bias p to tilt the distribution.', ['statistics', 'stochastic-processes', 'combinatorics', 'measure-theory']),
  B('statistics', 'Statistics', 'probability', '2D', 'Finding signal in noisy data.',
    'Click to add points, drag to move them. The squares show the squared errors being minimised.', ['probability', 'linear-algebra', 'optimization', 'information-theory']),
  B('stochastic-processes', 'Stochastic Processes', 'probability', '3D', 'Randomness unfolding in time: random walks and Brownian motion.',
    'Watch many random walkers spread from the origin. The sphere shows the expected distance √(3t).', ['probability', 'partial-differential-equations', 'statistics', 'chaos-theory']),
  B('information-theory', 'Information Theory', 'probability', '2D', 'Measuring information, compressing it and sending it reliably.',
    'Drag the bars to change the probabilities. The Huffman tree and the entropy update live.', ['probability', 'cryptography', 'statistics', 'combinatorics']),

  // ---------------- Discrete & Computation ----------------
  B('combinatorics', 'Combinatorics', 'discrete', '2D', 'Counting, and the patterns in Pascal’s triangle.',
    'Change the modulus and the number of rows.', ['probability', 'graph-theory', 'number-theory', 'fractal-geometry']),
  B('graph-theory', 'Graph Theory', 'discrete', '3D', 'Dots and the lines that connect them.',
    'Pick a graph. It settles in 3D; drag to rotate.', ['combinatorics', 'computational-geometry', 'knot-theory', 'optimization']),
  B('cellular-automata', 'Theory of Computation', 'discrete', '2D', 'Simple rules that compute: automata and the Game of Life.',
    'Draw cells with the mouse, then press play. Switch to the 1D rules (Rule 30, Rule 110) to see a whole history at once.', ['mathematical-logic', 'chaos-theory', 'combinatorics', 'fractal-geometry']),

  // ---------------- Applied ----------------
  B('chaos-theory', 'Dynamical Systems & Chaos', 'applied', '2D', 'Order, period doubling and chaos from one equation.',
    'Move r (or click the diagram) to see the cobweb plot and where it sits on the bifurcation diagram.', ['differential-equations', 'fractal-geometry', 'stochastic-processes', 'cellular-automata']),
  B('numerical-analysis', 'Numerical Analysis', 'applied', '2D', 'Algorithms that approximate answers.',
    'Drag the starting point x₀ along the axis. Each tangent step is drawn.', ['calculus', 'optimization', 'algebra', 'partial-differential-equations']),
  B('optimization', 'Optimization', 'applied', '3D', 'Rolling downhill to find the best answer.',
    'Watch several balls descend the surface. Change the learning rate and momentum and drop new balls.', ['multivariable-calculus', 'numerical-analysis', 'game-theory', 'statistics']),
  B('game-theory', 'Game Theory', 'applied', '2D', 'Strategy, conflict and cooperation as mathematics.',
    'Pick a classic game. The best-response curves cross at the Nash equilibria; particles follow learning dynamics.', ['optimization', 'probability', 'chaos-theory', 'linear-algebra']),
];

export const bySlug = Object.fromEntries(BRANCHES.map(b => [b.slug, b]));
export const catById = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));
