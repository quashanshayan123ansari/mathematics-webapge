// Catalogue of every branch shown on the site.
// slug  -> folder under /branches/ and module under /assets/viz/
// dim   -> the dimension the visualization lives in
export const CATEGORIES = [
  { id: 'foundations', name: 'Foundations' },
  { id: 'algebra', name: 'Algebra & Number Theory' },
  { id: 'geometry', name: 'Geometry & Topology' },
  { id: 'analysis', name: 'Analysis' },
  { id: 'applied', name: 'Probability, Discrete & Applied' },
];

export const BRANCHES = [
  // Foundations
  {
    slug: 'set-theory', name: 'Set Theory & Logic', category: 'foundations', dim: '2D',
    tagline: 'Collections of objects and the rules for combining them.',
    about: 'Set theory is the language almost all of mathematics is written in. A set is a collection of objects; union, intersection and complement build new sets from old ones. Boolean logic follows the same laws: AND is intersection, OR is union, NOT is complement.',
    ideas: ['A ∪ B contains everything in A or B', 'A ∩ B contains everything in both', 'De Morgan: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ', 'Inclusion–exclusion: |A ∪ B| = |A| + |B| − |A ∩ B|'],
    howto: 'Pick a set expression to shade it on the Venn diagram. Drag the circles around.',
  },
  {
    slug: 'arithmetic', name: 'Arithmetic', category: 'foundations', dim: '2D',
    tagline: 'Numbers and the four operations, seen as areas.',
    about: 'Arithmetic studies numbers and the operations on them. Multiplication is easiest to see as area: a × b is the number of unit squares in an a by b rectangle. The same picture explains why multiplication is commutative and how the distributive law works.',
    ideas: ['a × b = b × a (rotate the rectangle)', 'a × (b + c) = a × b + a × c', 'Division asks how many rows fit', 'Remainders are the leftover partial row'],
    howto: 'Use the sliders to change a and b. The grid splits b into tens and ones to show the distributive law.',
  },
  // Algebra & Number Theory
  {
    slug: 'number-theory', name: 'Number Theory', category: 'algebra', dim: '2D',
    tagline: 'The hidden structure of the whole numbers.',
    about: 'Number theory studies the integers, especially the primes. Writing 1, 2, 3, … in a square spiral (the Ulam spiral) and lighting up the primes reveals surprising diagonal lines, tied to quadratic polynomials that produce many primes.',
    ideas: ['Every integer > 1 factors uniquely into primes', 'There are infinitely many primes (Euclid)', 'Primes thin out like 1 / ln n', 'Diagonals in the spiral are quadratics like 4n² + bn + c'],
    howto: 'Zoom with the slider. Switch between primes, twin primes and numbers with many divisors.',
  },
  {
    slug: 'algebra', name: 'Algebra', category: 'algebra', dim: '2D',
    tagline: 'Solving equations by finding where curves cross zero.',
    about: 'Elementary algebra manipulates symbols to solve equations. A polynomial equation p(x) = 0 has its real solutions exactly where the graph of y = p(x) crosses the x-axis. Changing coefficients moves, bends and stretches the graph.',
    ideas: ['A degree-n polynomial has at most n real roots', 'Quadratic formula: x = (−b ± √(b² − 4ac)) / 2a', 'The discriminant b² − 4ac counts the real roots', 'Roots can merge and vanish into the complex plane'],
    howto: 'Move the coefficient sliders of the cubic ax³ + bx² + cx + d. Roots are marked in red.',
  },
  {
    slug: 'linear-algebra', name: 'Linear Algebra', category: 'algebra', dim: '2D',
    tagline: 'Matrices as transformations of space.',
    about: 'Linear algebra studies vectors and the linear maps between them. A 2×2 matrix sends the grid of the plane to a new grid, keeping lines straight and the origin fixed. The determinant is how much area is scaled; eigenvectors are directions that only stretch.',
    ideas: ['Columns of the matrix are where î and ĵ land', 'det(M) = area scale factor (negative = flip)', 'Eigenvectors stay on their own line', 'Matrix product = doing one transformation after another'],
    howto: 'Edit the matrix entries or pick a preset. The unit square turns into the shaded parallelogram.',
  },
  {
    slug: 'abstract-algebra', name: 'Abstract Algebra (Groups)', category: 'algebra', dim: '2D',
    tagline: 'The mathematics of symmetry.',
    about: 'Group theory studies symmetry. The symmetries of a regular n-gon form the dihedral group Dₙ with 2n elements: n rotations and n reflections. Combining two symmetries always gives another symmetry, but order matters: rotating then reflecting is not the same as reflecting then rotating.',
    ideas: ['Closure, associativity, identity, inverses', 'Dₙ has 2n elements', 'r·s = s·r⁻¹ (non-commutative)', 'Every finite group is a group of symmetries of something'],
    howto: 'Apply rotations and reflections to the polygon. The labelled vertices show the current symmetry.',
  },
  // Geometry & Topology
  {
    slug: 'geometry', name: 'Euclidean Geometry', category: 'geometry', dim: '3D',
    tagline: 'Shapes, lengths and angles in flat space.',
    about: 'Euclidean geometry is the study of shape in flat space. In three dimensions there are exactly five Platonic solids: convex shapes whose faces are identical regular polygons. Euler’s formula V − E + F = 2 holds for every one of them.',
    ideas: ['Only five Platonic solids exist', 'Euler: V − E + F = 2', 'Duals swap faces and vertices', 'Tetrahedron, cube, octahedron, dodecahedron, icosahedron'],
    howto: 'Drag to rotate, scroll to zoom. Pick a solid to see its vertex, edge and face counts.',
  },
  {
    slug: 'trigonometry', name: 'Trigonometry', category: 'geometry', dim: '2D',
    tagline: 'Circles turned into waves.',
    about: 'Trigonometry links angles to lengths. A point moving around the unit circle has x-coordinate cos θ and y-coordinate sin θ. Unrolling that motion over time traces out the sine and cosine waves.',
    ideas: ['sin²θ + cos²θ = 1', 'tan θ = sin θ / cos θ', 'Radians: a full turn is 2π', 'sin(θ + π/2) = cos θ'],
    howto: 'Watch the point travel around the circle, or pause and drag the angle slider.',
  },
  {
    slug: 'non-euclidean-geometry', name: 'Non-Euclidean Geometry', category: 'geometry', dim: '2D',
    tagline: 'Geometry where parallel lines behave differently.',
    about: 'Drop Euclid’s parallel postulate and you get hyperbolic geometry. In the Poincaré disk model the whole infinite plane fits inside a circle, and straight lines are arcs that meet the boundary at right angles. Through a point off a line there are infinitely many parallels, and triangle angles add up to less than 180°.',
    ideas: ['Lines are arcs perpendicular to the boundary', 'Triangle angle sum < 180°', 'Area of a triangle = π − (sum of angles)', 'Infinitely many parallels through a point'],
    howto: 'Drag the three vertices of the triangle. Its hyperbolic angles and angle sum update live.',
  },
  {
    slug: 'topology', name: 'Topology', category: 'geometry', dim: '3D',
    tagline: 'Rubber-sheet geometry: what survives stretching.',
    about: 'Topology studies properties that do not change under continuous stretching, like the number of holes. A Möbius strip has only one side and one edge; a Klein bottle has no inside or outside; a torus is a doughnut with one hole.',
    ideas: ['A coffee mug and a doughnut are the same (genus 1)', 'The Möbius strip is non-orientable', 'Euler characteristic: sphere 2, torus 0', 'The Klein bottle cannot be built in 3D without crossing itself'],
    howto: 'Choose a surface and drag to rotate it. The colour follows the surface so you can trace its single side.',
  },
  {
    slug: 'fractal-geometry', name: 'Fractal Geometry', category: 'geometry', dim: '2D',
    tagline: 'Infinite detail from a simple rule.',
    about: 'Fractals are shapes with structure at every scale. The Mandelbrot set is the set of complex numbers c for which zₙ₊₁ = zₙ² + c stays bounded. Its boundary is infinitely intricate and contains tiny copies of the whole set.',
    ideas: ['Self-similarity across scales', 'Fractional (Hausdorff) dimension', 'Mandelbrot set: bounded orbits of z² + c', 'Julia sets: one for each c'],
    howto: 'Click to zoom in, right-click (or shift-click) to zoom out. Raise the iterations for deeper zooms.',
  },
  {
    slug: 'higher-dimensions', name: 'Higher-Dimensional Geometry', category: 'geometry', dim: '4D',
    tagline: 'Seeing a four-dimensional cube.',
    about: 'Geometry works in any number of dimensions. A tesseract (4D hypercube) has 16 vertices, 32 edges, 24 square faces and 8 cubic cells. We can rotate it in 4D and project the shadow down to 3D, just as a cube casts a 2D shadow.',
    ideas: ['n-cube has 2ⁿ vertices', 'Rotation in 4D happens in a plane (e.g. XW)', 'Perspective projection divides by the w-distance', 'The inner cube is the far cell, not a smaller one'],
    howto: 'Toggle the 4D rotation planes. Drag to orbit the 3D shadow.',
  },
  {
    slug: 'differential-geometry', name: 'Differential Geometry', category: 'geometry', dim: '3D',
    tagline: 'Curvature of curves and surfaces.',
    about: 'Differential geometry uses calculus to study curved spaces. Gaussian curvature measures how a surface bends: positive like a sphere, zero like a cylinder, negative like a saddle. It is intrinsic: an ant on the surface could measure it without leaving.',
    ideas: ['Gaussian curvature K = k₁ · k₂', 'Sphere K > 0, saddle K < 0, plane K = 0', 'Gauss’s Theorema Egregium: K is intrinsic', 'Geodesics are the straightest possible paths'],
    howto: 'Choose a surface. Colour shows Gaussian curvature: red positive, blue negative, white zero.',
  },
  // Analysis
  {
    slug: 'calculus', name: 'Calculus', category: 'analysis', dim: '2D',
    tagline: 'Rates of change and accumulated area.',
    about: 'Calculus has two halves. The derivative is the slope of the tangent line, the instantaneous rate of change. The integral is the area under a curve, approximated by rectangles that get thinner and thinner. The Fundamental Theorem says these are inverse operations.',
    ideas: ['f′(x) = lim (f(x+h) − f(x)) / h', '∫ f dx = limit of Riemann sums', 'Fundamental Theorem of Calculus', 'More rectangles → better approximation'],
    howto: 'Move x to slide the tangent line. Change n to refine the Riemann sum.',
  },
  {
    slug: 'multivariable-calculus', name: 'Multivariable Calculus', category: 'analysis', dim: '3D',
    tagline: 'Functions of two variables as landscapes.',
    about: 'A function f(x, y) can be drawn as a surface z = f(x, y). Partial derivatives are slopes in the x and y directions; the gradient points uphill; critical points are peaks, valleys and saddles.',
    ideas: ['∂f/∂x: slope along x', '∇f points in the steepest uphill direction', 'Saddle points: up one way, down another', 'Double integrals measure volume under the surface'],
    howto: 'Pick a function and drag to rotate. Contour lines show level sets.',
  },
  {
    slug: 'vector-calculus', name: 'Vector Calculus', category: 'analysis', dim: '2D',
    tagline: 'Flows, divergence and curl.',
    about: 'A vector field assigns an arrow to every point, like wind on a map. Divergence measures how much the flow spreads out from a point; curl measures how much it swirls. Particles dropped in the field follow its flow lines.',
    ideas: ['div F > 0: source, < 0: sink', 'curl F measures local rotation', 'Green’s theorem links curl to circulation', 'Gradient fields have zero curl'],
    howto: 'Pick a field. Particles are carried along; click to drop more.',
  },
  {
    slug: 'complex-analysis', name: 'Complex Analysis', category: 'analysis', dim: '2D',
    tagline: 'Functions of a complex variable, painted in colour.',
    about: 'Complex functions map the plane to itself, so their graphs would need four dimensions. Domain colouring paints each input point by the output: hue for the angle (argument), brightness for the size (modulus). Zeros show every colour around them; poles do too, in reverse order.',
    ideas: ['Hue = arg f(z), brightness = |f(z)|', 'A zero of order n: colours cycle n times', 'Poles cycle the opposite way', 'Analytic functions preserve angles (conformal)'],
    howto: 'Choose a function. Drag to pan; the grid lines show how the function warps space.',
  },
  {
    slug: 'differential-equations', name: 'Differential Equations', category: 'analysis', dim: '3D',
    tagline: 'Laws of change, from pendulums to chaos.',
    about: 'A differential equation says how a quantity changes. The Lorenz system, a simplified model of convection, is three coupled equations whose solutions never settle and never repeat: a strange attractor. Nearby starting points diverge exponentially fast, the butterfly effect.',
    ideas: ['dx/dt = σ(y − x)', 'dy/dt = x(ρ − z) − y', 'dz/dt = xy − βz', 'Sensitive dependence on initial conditions'],
    howto: 'Watch two trajectories that start almost together drift apart. Drag to rotate; adjust ρ.',
  },
  {
    slug: 'fourier-analysis', name: 'Fourier Analysis', category: 'analysis', dim: '2D',
    tagline: 'Any wave is a sum of circles.',
    about: 'Fourier analysis breaks signals into pure sine waves. Each sine wave is a rotating circle; chaining circles end to end (epicycles) can draw any periodic shape. More circles give a closer approximation.',
    ideas: ['f(t) = Σ cₙ e^{int}', 'Square wave = sin t + sin 3t / 3 + sin 5t / 5 + …', 'Gibbs phenomenon: overshoot near jumps', 'Used in audio, images and quantum physics'],
    howto: 'Choose a wave and the number of circles. The tip of the last circle draws the wave.',
  },
  // Applied
  {
    slug: 'probability', name: 'Probability', category: 'applied', dim: '2D',
    tagline: 'Randomness that becomes predictable.',
    about: 'Probability measures uncertainty. In a Galton board, each ball bounces left or right at random on every peg. The final position is a sum of independent coin flips, so the piles form a binomial distribution that approaches the bell curve.',
    ideas: ['P(k of n) = C(n,k) pᵏ (1−p)ⁿ⁻ᵏ', 'Central limit theorem', 'Law of large numbers', 'Expected value = n·p'],
    howto: 'Balls drop continuously. Change the bias p to tilt the distribution.',
  },
  {
    slug: 'statistics', name: 'Statistics', category: 'applied', dim: '2D',
    tagline: 'Finding lines through noisy data.',
    about: 'Statistics extracts patterns from data. Least-squares regression finds the line that minimises the sum of squared vertical distances to the points. The correlation coefficient r measures how well a line fits.',
    ideas: ['Minimise Σ (yᵢ − (mxᵢ + b))²', 'r ranges from −1 to 1', 'Residuals: what the model misses', 'Outliers can pull the line a lot'],
    howto: 'Click to add points, drag to move them. The squares show the squared errors being minimised.',
  },
  {
    slug: 'combinatorics', name: 'Combinatorics', category: 'applied', dim: '2D',
    tagline: 'Counting, and the patterns in Pascal’s triangle.',
    about: 'Combinatorics is the art of counting. Pascal’s triangle lists the binomial coefficients C(n, k), the number of ways to choose k things from n. Colouring entries by their remainder mod a number reveals fractal patterns like the Sierpiński triangle.',
    ideas: ['C(n, k) = C(n−1, k−1) + C(n−1, k)', 'Row n sums to 2ⁿ', 'Mod 2 gives the Sierpiński triangle', 'Lucas’ theorem explains the mod-p patterns'],
    howto: 'Change the modulus and the number of rows.',
  },
  {
    slug: 'graph-theory', name: 'Graph Theory', category: 'applied', dim: '3D',
    tagline: 'Dots and the lines that connect them.',
    about: 'A graph is a set of vertices joined by edges: road maps, social networks, molecules. Graph theory asks about paths, colourings and connectivity. Here famous graphs are laid out by a physics simulation: edges are springs, vertices repel.',
    ideas: ['Sum of degrees = 2 × edges', 'Euler paths exist iff ≤ 2 odd-degree vertices', 'Four colours suffice for planar maps', 'The Petersen graph is a classic counter-example'],
    howto: 'Pick a graph. It settles in 3D; drag to rotate.',
  },
  {
    slug: 'chaos-theory', name: 'Dynamical Systems & Chaos', category: 'applied', dim: '2D',
    tagline: 'Order, period doubling and chaos from one equation.',
    about: 'The logistic map xₙ₊₁ = r xₙ (1 − xₙ) models population growth. As r increases the long-run behaviour goes from a fixed point to cycles of 2, 4, 8, … and then to chaos. The bifurcation diagram plots all long-run values against r.',
    ideas: ['Period-doubling route to chaos', 'Feigenbaum constant δ ≈ 4.669', 'Windows of order inside chaos (period 3 at r ≈ 3.83)', 'Cobweb plots trace each iteration'],
    howto: 'Move r to see the cobweb plot on the right and where it sits on the bifurcation diagram.',
  },
  {
    slug: 'numerical-analysis', name: 'Numerical Analysis', category: 'applied', dim: '2D',
    tagline: 'Algorithms that approximate answers.',
    about: 'Numerical analysis designs algorithms to compute answers approximately. Newton’s method finds roots by repeatedly following the tangent line to the x-axis. Near a root it converges extremely fast, doubling the correct digits each step.',
    ideas: ['xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ)', 'Quadratic convergence near simple roots', 'Bad starting points can diverge or cycle', 'Error analysis bounds how wrong we are'],
    howto: 'Drag the starting point x₀ along the axis. Each tangent step is drawn.',
  },
  {
    slug: 'optimization', name: 'Optimization', category: 'applied', dim: '3D',
    tagline: 'Rolling downhill to find the best answer.',
    about: 'Optimization finds the inputs that minimise (or maximise) a function. Gradient descent takes repeated steps opposite the gradient, like a ball rolling downhill. The learning rate controls step size: too small is slow, too large overshoots.',
    ideas: ['xₙ₊₁ = xₙ − η ∇f(xₙ)', 'Local vs global minima', 'Learning rate trade-off', 'Powers the training of neural networks'],
    howto: 'Watch several balls descend the surface. Change the learning rate and restart.',
  },
];

export const bySlug = Object.fromEntries(BRANCHES.map(b => [b.slug, b]));
