// Notable people and key results for the Geometry & Topology branches.
const r = String.raw;

export default {
  geometry: {
    people: [
      ['Thales of Miletus', 'c. 624–546 BC', r`First known proofs in geometry, including that an angle inscribed in a semicircle is a right angle.`],
      ['Pythagoras', 'c. 570–495 BC', r`His school is credited with the theorem $a^2 + b^2 = c^2$ for right triangles.`],
      ['Euclid', 'c. 300 BC', r`“Elements”: derived plane and solid geometry from five postulates; the most influential textbook ever.`],
      ['Archimedes', 'c. 287–212 BC', r`Areas and volumes of circles, spheres and cylinders; bounds for $\pi$.`],
      ['Apollonius of Perga', 'c. 240–190 BC', r`“Conics”: systematic study of ellipses, parabolas and hyperbolas.`],
      ['René Descartes', '1596–1650', r`Coordinate (analytic) geometry, turning shapes into equations.`],
      ['David Hilbert', '1862–1943', r`“Foundations of Geometry” (1899): a fully rigorous set of 20 axioms for Euclidean geometry.`],
    ],
    axioms: [
      ['Common Notions (Euclid)', r`Things equal to the same thing are equal to each other; equals added to equals are equal; the whole is greater than the part.`],
      ['Hilbert’s incidence axioms', r`Through any two distinct points there is exactly one line; every line has at least two points; there are three non-collinear points.`],
    ],
    postulates: [
      ['Postulate 1', r`A straight line can be drawn between any two points.`],
      ['Postulate 2', r`A finite straight line can be extended indefinitely.`],
      ['Postulate 3', r`A circle can be drawn with any centre and any radius.`],
      ['Postulate 4', r`All right angles are equal to one another.`],
      ['Postulate 5 (Parallel Postulate)', r`Through a point not on a line there is exactly one line parallel to it (Playfair’s form).`],
    ],
    definitions: [
      ['Point and line (Euclid)', r`“A point is that which has no part. A line is breadthless length.”`],
      ['Congruence', r`Two figures are congruent if a rigid motion (rotation, reflection, translation) carries one onto the other.`],
      ['Similarity', r`Two figures are similar if one is a scaled copy of the other: equal angles, proportional sides.`],
      ['Circle', r`The set of points at a fixed distance $r$ from a centre.`],
    ],
    lemmas: [
      ['Isosceles triangle (Pons Asinorum)', r`The base angles of an isosceles triangle are equal (Elements I.5).`],
      ['Triangle inequality', r`In any triangle, each side is shorter than the sum of the other two.`],
    ],
    propositions: [
      ['Elements I.1', r`An equilateral triangle can be constructed on any given segment with straightedge and compass.`],
      ['Vertical angles', r`Opposite angles formed by two intersecting lines are equal.`],
      ['SAS, ASA and SSS', r`Two triangles are congruent if they agree in side–angle–side, angle–side–angle, or all three sides.`],
    ],
    theorems: [
      ['Pythagorean Theorem', r`In a right triangle with legs $a, b$ and hypotenuse $c$: $a^2 + b^2 = c^2$.`],
      ['Angle sum of a triangle', r`The interior angles of a triangle add up to $180^\circ$ (this depends on the Parallel Postulate).`],
      ['Thales’ Theorem', r`If $A, B, C$ lie on a circle and $AC$ is a diameter, then $\angle ABC = 90^\circ$.`],
      ['Inscribed Angle Theorem', r`An inscribed angle is half the central angle subtending the same arc.`],
      ['Euler’s polyhedron formula', r`For a convex polyhedron, $V - E + F = 2$.`],
    ],
  },

  trigonometry: {
    people: [
      ['Hipparchus', 'c. 190–120 BC', r`Built the first table of chords; regarded as the founder of trigonometry.`],
      ['Ptolemy', 'c. 100–170', r`“Almagest”: chord tables and Ptolemy’s theorem, which gives the addition formulas.`],
      ['Aryabhata', '476–550', r`Introduced the sine (jya) and computed sine tables.`],
      ['al-Battānī', 'c. 858–929', r`Used sine and cosine with modern-style identities in astronomy.`],
      ['Regiomontanus', '1436–1476', r`“De Triangulis” (1464): first European treatise treating trigonometry as its own subject.`],
      ['Leonhard Euler', '1707–1783', r`Defined sine and cosine as functions and linked them to $e^{ix}$.`],
    ],
    axioms: [
      ['Unit-circle definition', r`For an angle $\theta$, the point on the unit circle is $(\cos\theta, \sin\theta)$; all trigonometry follows from this and the geometry of the circle.`],
    ],
    postulates: [
      ['Radian measure', r`An angle is measured by the arc length it cuts from the unit circle, so a full turn is $2\pi$. This choice makes $\frac{d}{dx}\sin x = \cos x$ exact.`],
    ],
    definitions: [
      ['Sine, cosine, tangent', r`In a right triangle, $\sin\theta = \tfrac{\text{opp}}{\text{hyp}}$, $\cos\theta = \tfrac{\text{adj}}{\text{hyp}}$, $\tan\theta = \tfrac{\text{opp}}{\text{adj}}$.`],
      ['Period', r`$\sin$ and $\cos$ repeat every $2\pi$; $\tan$ every $\pi$.`],
      ['Inverse functions', r`$\arcsin, \arccos, \arctan$ return the angle in a principal range.`],
    ],
    lemmas: [
      ['Small-angle limit', r`$\displaystyle\lim_{x \to 0} \frac{\sin x}{x} = 1$.`],
    ],
    propositions: [
      ['Pythagorean identity', r`$\sin^2\theta + \cos^2\theta = 1$.`],
      ['Double-angle formulas', r`$\sin 2\theta = 2\sin\theta\cos\theta$ and $\cos 2\theta = \cos^2\theta - \sin^2\theta$.`],
    ],
    theorems: [
      ['Angle addition', r`$\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$; $\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$.`],
      ['Law of Sines', r`$\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C} = 2R$.`],
      ['Law of Cosines', r`$c^2 = a^2 + b^2 - 2ab\cos C$.`],
      ['De Moivre’s Theorem', r`$(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta$.`],
    ],
  },

  'non-euclidean-geometry': {
    people: [
      ['Girolamo Saccheri', '1667–1733', r`Tried to prove the parallel postulate by contradiction and unknowingly derived hyperbolic results.`],
      ['Carl Friedrich Gauss', '1777–1855', r`Privately developed non-Euclidean geometry and studied intrinsic curvature.`],
      ['Nikolai Lobachevsky', '1792–1856', r`Published hyperbolic geometry in 1829.`],
      ['János Bolyai', '1802–1860', r`Independently discovered hyperbolic geometry (1832).`],
      ['Bernhard Riemann', '1826–1866', r`Generalized geometry to curved spaces of any dimension; elliptic geometry.`],
      ['Eugenio Beltrami', '1835–1900', r`Built models proving hyperbolic geometry is as consistent as Euclidean geometry.`],
      ['Henri Poincaré', '1854–1912', r`The Poincaré disk and half-plane models of the hyperbolic plane.`],
    ],
    axioms: [
      ['Absolute geometry', r`Euclid’s first four postulates (or Hilbert’s axioms without the parallel axiom). Results here hold in both Euclidean and hyperbolic geometry.`],
    ],
    postulates: [
      ['Hyperbolic parallel postulate', r`Through a point not on a line there are at least two (hence infinitely many) lines that do not meet it.`],
      ['Elliptic parallel postulate', r`Any two lines meet; there are no parallels (as for great circles on a sphere).`],
    ],
    definitions: [
      ['Gaussian curvature', r`$K = 0$ for Euclidean, $K > 0$ for spherical/elliptic and $K < 0$ for hyperbolic geometry.`],
      ['Geodesic', r`The “straight line” of a geometry: the locally shortest path.`],
      ['Angle defect', r`For a hyperbolic triangle, $\delta = \pi - (\alpha + \beta + \gamma) > 0$.`],
      ['Ideal point', r`A point “at infinity” on the boundary of the Poincaré disk where parallel lines meet.`],
    ],
    lemmas: [
      ['Saccheri–Legendre theorem', r`In absolute geometry, the angle sum of a triangle is at most $180^\circ$.`],
    ],
    propositions: [
      ['No similar triangles', r`In hyperbolic geometry, triangles with equal angles are congruent: there is no scaling without distortion.`],
      ['Circumference in hyperbolic plane', r`A circle of radius $r$ (with $K = -1$) has circumference $2\pi\sinh r$, growing exponentially.`],
    ],
    theorems: [
      ['Gauss–Bonnet for triangles', r`A geodesic triangle on a surface of constant curvature $K$ has $\alpha + \beta + \gamma = \pi + K \cdot \text{Area}$.`],
      ['Independence of the Parallel Postulate', r`The fifth postulate cannot be proved from the other four, because hyperbolic models satisfy the four but not the fifth (Beltrami, Klein, Poincaré).`],
      ['Hyperbolic area bound', r`Every hyperbolic triangle (with $K = -1$) has area $\pi - (\alpha + \beta + \gamma) < \pi$.`],
    ],
  },

  'projective-geometry': {
    people: [
      ['Pappus of Alexandria', 'c. 290–350', r`Pappus’s hexagon theorem, an early projective result.`],
      ['Girard Desargues', '1591–1661', r`Founded projective geometry; points at infinity and Desargues’ theorem.`],
      ['Blaise Pascal', '1623–1662', r`Pascal’s hexagon theorem for conics, proved at age 16.`],
      ['Jean-Victor Poncelet', '1788–1867', r`Revived projective geometry; the principle of duality and the closure theorem.`],
      ['August Möbius', '1790–1868', r`Introduced homogeneous coordinates.`],
      ['Felix Klein', '1849–1925', r`Erlangen program: geometries classified by their symmetry groups, with projective geometry as the master geometry.`],
    ],
    axioms: [
      ['Projective plane axioms', r`Any two distinct points lie on exactly one line; any two distinct lines meet in exactly one point; there are four points with no three collinear.`],
    ],
    postulates: [
      ['Points at infinity', r`Parallel lines are assumed to meet at a point at infinity, and all such points form the line at infinity.`],
    ],
    definitions: [
      ['Homogeneous coordinates', r`A point of the plane is $[x : y : z]$, with $[x : y : z] = [\lambda x : \lambda y : \lambda z]$; $z = 0$ gives points at infinity.`],
      ['Projective transformation', r`A map given by an invertible $3 \times 3$ matrix on homogeneous coordinates; it sends lines to lines.`],
      ['Cross-ratio', r`For collinear $A, B, C, D$: $(A, B; C, D) = \dfrac{AC \cdot BD}{BC \cdot AD}$.`],
    ],
    lemmas: [
      ['Four-point lemma', r`Any four points in general position can be mapped to any other four by a unique projective transformation.`],
    ],
    propositions: [
      ['Invariance of cross-ratio', r`Projective transformations preserve the cross-ratio of four collinear points.`],
      ['Principle of duality', r`Swapping “point” and “line” in any theorem of plane projective geometry gives another theorem.`],
    ],
    theorems: [
      ['Desargues’ Theorem', r`Two triangles are in perspective from a point if and only if they are in perspective from a line.`],
      ['Pascal’s Theorem', r`For a hexagon inscribed in a conic, the three intersection points of opposite sides are collinear.`],
      ['Pappus’s Hexagon Theorem', r`If $A, B, C$ lie on one line and $a, b, c$ on another, then $Ab \cap aB$, $Ac \cap aC$ and $Bc \cap bC$ are collinear.`],
      ['Brianchon’s Theorem', r`For a hexagon circumscribed about a conic, the three main diagonals meet in one point (the dual of Pascal).`],
    ],
  },

  topology: {
    people: [
      ['Leonhard Euler', '1707–1783', r`Seven Bridges of Königsberg (1736) and $V - E + F = 2$, the first topological ideas.`],
      ['August Möbius', '1790–1868', r`The one-sided Möbius strip (1858).`],
      ['Bernhard Riemann', '1826–1866', r`Riemann surfaces and the idea of connectivity of surfaces.`],
      ['Henri Poincaré', '1854–1912', r`“Analysis Situs” (1895): fundamental group, homology and the Poincaré conjecture.`],
      ['Felix Hausdorff', '1868–1942', r`Defined topological spaces via neighbourhoods (1914).`],
      ['L. E. J. Brouwer', '1881–1966', r`Fixed-point theorem and invariance of dimension.`],
      ['Grigori Perelman', 'b. 1966', r`Proved the Poincaré conjecture (2003) using Ricci flow.`],
    ],
    axioms: [
      ['Open-set axioms', r`A topology on $X$ is a family of “open” subsets containing $\varnothing$ and $X$, closed under arbitrary unions and finite intersections.`],
      ['Hausdorff separation axiom (T₂)', r`Distinct points have disjoint open neighbourhoods.`],
    ],
    postulates: [
      ['Poincaré Conjecture (now theorem)', r`Every simply connected closed 3-manifold is homeomorphic to the 3-sphere. Posed in 1904 and proved by Perelman in 2003.`],
    ],
    definitions: [
      ['Continuous map', r`$f$ is continuous if $f^{-1}(U)$ is open for every open $U$.`],
      ['Homeomorphism', r`A continuous bijection with continuous inverse; a “rubber-sheet” equivalence. A mug and a doughnut are homeomorphic.`],
      ['Compact', r`Every open cover has a finite subcover.`],
      ['Connected', r`The space is not the union of two disjoint non-empty open sets.`],
      ['Fundamental group', r`$\pi_1(X, x_0)$: loops at $x_0$ up to continuous deformation, with concatenation.`],
    ],
    lemmas: [
      ['Urysohn’s Lemma', r`In a normal space, disjoint closed sets $A, B$ can be separated by a continuous $f : X \to [0, 1]$ with $f(A) = 0$, $f(B) = 1$.`],
      ['Lebesgue number lemma', r`For an open cover of a compact metric space, there is $\delta > 0$ such that every set of diameter $< \delta$ lies in one member.`],
    ],
    propositions: [
      ['Continuous image of compact', r`The continuous image of a compact space is compact.`],
      ['Closed subsets', r`A closed subset of a compact space is compact; a compact subset of a Hausdorff space is closed.`],
    ],
    theorems: [
      ['Brouwer Fixed-Point Theorem', r`Every continuous map from a closed ball to itself has a fixed point.`],
      ['Heine–Borel Theorem', r`A subset of $\mathbb R^n$ is compact if and only if it is closed and bounded.`],
      ['Classification of surfaces', r`Every closed surface is a sphere, a connected sum of tori, or a connected sum of projective planes.`],
      ['Euler characteristic', r`$\chi = V - E + F$ is a topological invariant; for an orientable surface of genus $g$, $\chi = 2 - 2g$.`],
      ['Hairy Ball Theorem', r`There is no non-vanishing continuous tangent vector field on the 2-sphere.`],
      ['Borsuk–Ulam Theorem', r`Every continuous $f : S^n \to \mathbb R^n$ sends some pair of antipodal points to the same value.`],
    ],
  },

  'knot-theory': {
    people: [
      ['Carl Friedrich Gauss', '1777–1855', r`The linking-number integral for two closed curves.`],
      ['Peter Guthrie Tait', '1831–1901', r`Made the first knot tables and the Tait conjectures.`],
      ['Kurt Reidemeister', '1893–1971', r`Proved the three Reidemeister moves suffice to relate diagrams of the same knot.`],
      ['J. W. Alexander', '1888–1971', r`Discovered the Alexander polynomial (1928).`],
      ['John Conway', '1937–2020', r`Conway notation, skein relations and tangles.`],
      ['Vaughan Jones', '1952–2020', r`Discovered the Jones polynomial (1984), Fields Medal 1990.`],
    ],
    axioms: [
      ['Reidemeister moves', r`Twist (R1), poke (R2) and slide (R3). Two diagrams represent the same knot exactly when related by these moves and planar deformations.`],
    ],
    postulates: [
      ['Tame knots', r`Knots are assumed to be polygonal or smooth, which excludes “wild” knots with infinitely many tangles.`],
    ],
    definitions: [
      ['Knot', r`An embedding of a circle $S^1$ in $\mathbb R^3$, up to continuous deformation without cutting (ambient isotopy).`],
      ['Link', r`Several disjoint knotted circles.`],
      ['Crossing number', r`The fewest crossings in any diagram of the knot.`],
      ['Knot invariant', r`A quantity that is unchanged by Reidemeister moves.`],
    ],
    lemmas: [
      ['Tricolorability', r`If one diagram of a knot can be properly 3-coloured, every diagram can; so the trefoil is not the unknot.`],
    ],
    propositions: [
      ['Skein relation (Jones)', r`$t^{-1} V(L_+) - t\,V(L_-) = (t^{1/2} - t^{-1/2}) V(L_0)$.`],
      ['Linking number', r`$\mathrm{lk}(K_1, K_2)$ is half the signed count of crossings between the two components and is an invariant.`],
    ],
    theorems: [
      ['Reidemeister’s Theorem (1927)', r`Two knot diagrams represent the same knot if and only if they are related by a finite sequence of Reidemeister moves.`],
      ['Prime decomposition (Schubert)', r`Every knot decomposes uniquely as a connected sum of prime knots.`],
      ['Gordon–Luecke Theorem', r`Knots are determined by their complements (up to mirror image).`],
      ['Tait’s conjecture (proved 1987)', r`Reduced alternating diagrams have the minimal number of crossings.`],
    ],
  },

  'differential-geometry': {
    people: [
      ['Leonhard Euler', '1707–1783', r`Principal curvatures of surfaces.`],
      ['Gaspard Monge', '1746–1818', r`Founded differential geometry of surfaces in 3D.`],
      ['Carl Friedrich Gauss', '1777–1855', r`Gaussian curvature and the Theorema Egregium (1827).`],
      ['Bernhard Riemann', '1826–1866', r`Riemannian metrics and curvature of spaces of any dimension (1854).`],
      ['Tullio Levi-Civita', '1873–1941', r`Tensor calculus and the Levi-Civita connection, used by Einstein in general relativity.`],
      ['Élie Cartan', '1869–1951', r`Differential forms, moving frames and connections.`],
      ['Shiing-Shen Chern', '1911–2004', r`Chern classes and the intrinsic proof of Gauss–Bonnet in all dimensions.`],
    ],
    axioms: [
      ['Smooth manifold', r`A space covered by charts to $\mathbb R^n$ whose transition maps are smooth (infinitely differentiable).`],
    ],
    postulates: [
      ['Equivalence principle (general relativity)', r`Physics assumes spacetime is a 4D Lorentzian manifold and free particles follow geodesics. This is the physical postulate that made differential geometry central to gravity.`],
    ],
    definitions: [
      ['Curvature of a curve', r`$\kappa = \|\mathbf T'(s)\|$, how fast the unit tangent turns per unit arc length.`],
      ['Gaussian curvature', r`$K = \kappa_1 \kappa_2$, the product of the principal curvatures at a point.`],
      ['Riemannian metric', r`An inner product $g_p$ on each tangent space, varying smoothly: $ds^2 = g_{ij}\,dx^i dx^j$.`],
      ['Geodesic', r`A curve with zero acceleration along the surface: $\ddot x^k + \Gamma^k_{ij}\dot x^i \dot x^j = 0$.`],
    ],
    lemmas: [
      ['Gauss Lemma', r`Geodesics through a point are perpendicular to the geodesic spheres centred at that point.`],
    ],
    propositions: [
      ['Frenet–Serret formulas', r`$\mathbf T' = \kappa\mathbf N$, $\mathbf N' = -\kappa\mathbf T + \tau\mathbf B$, $\mathbf B' = -\tau\mathbf N$.`],
      ['Constant curvature models', r`The sphere has $K > 0$, the plane $K = 0$, and the pseudosphere $K < 0$.`],
    ],
    theorems: [
      ['Theorema Egregium (Gauss)', r`Gaussian curvature depends only on the metric: it can be measured from within the surface. So a sphere cannot be flattened without distortion.`],
      ['Gauss–Bonnet Theorem', r`For a closed surface, $\displaystyle\int_M K\,dA = 2\pi\chi(M)$.`],
      ['Nash Embedding Theorem', r`Every Riemannian manifold can be isometrically embedded in some Euclidean space.`],
      ['Hopf–Rinow Theorem', r`For a connected Riemannian manifold, metric completeness is equivalent to geodesic completeness, and then any two points are joined by a shortest geodesic.`],
    ],
  },

  'algebraic-geometry': {
    people: [
      ['René Descartes', '1596–1650', r`Described curves by polynomial equations.`],
      ['Isaac Newton', '1643–1727', r`Classified cubic plane curves into 72 species.`],
      ['Bernhard Riemann', '1826–1866', r`Riemann surfaces and the Riemann–Roch theorem.`],
      ['David Hilbert', '1862–1943', r`Basis theorem and Nullstellensatz linking ideals and varieties.`],
      ['Oscar Zariski', '1899–1986', r`Put algebraic geometry on commutative-algebra foundations.`],
      ['Alexander Grothendieck', '1928–2014', r`Schemes and cohomology, rebuilding the subject from scratch.`],
      ['Jean-Pierre Serre', 'b. 1926', r`Coherent sheaves (FAC) and the GAGA principle.`],
    ],
    axioms: [
      ['Zariski topology', r`The closed sets of $k^n$ are defined to be the zero sets of collections of polynomials.`],
    ],
    postulates: [
      ['Working over an algebraically closed field', r`Classical algebraic geometry assumes coefficients in a field like $\mathbb C$ where every polynomial has a root, so that geometry matches algebra.`],
    ],
    definitions: [
      ['Affine variety', r`$V(S) = \{x \in k^n : f(x) = 0 \text{ for all } f \in S\}$, the common zeros of polynomials.`],
      ['Ideal of a set', r`$I(X) = \{f : f(x) = 0 \text{ for all } x \in X\}$.`],
      ['Genus of a curve', r`For a smooth plane curve of degree $d$: $g = \frac{(d-1)(d-2)}{2}$.`],
      ['Singular point', r`A point where all partial derivatives of the defining polynomial vanish too.`],
    ],
    lemmas: [
      ['Noether normalization', r`Every finitely generated $k$-algebra is a finite extension of a polynomial ring.`],
    ],
    propositions: [
      ['Varieties ↔ radical ideals', r`$V$ and $I$ give an inclusion-reversing bijection between varieties in $k^n$ and radical ideals of $k[x_1, \dots, x_n]$.`],
      ['Group law on elliptic curves', r`The points of an elliptic curve form an abelian group under the chord-and-tangent rule.`],
    ],
    theorems: [
      ['Hilbert’s Nullstellensatz', r`Over an algebraically closed field, $I(V(J)) = \sqrt J$: a polynomial vanishing on $V(J)$ has a power in $J$.`],
      ['Hilbert’s Basis Theorem', r`Every ideal of $k[x_1, \dots, x_n]$ is finitely generated, so every variety is cut out by finitely many equations.`],
      ['Bézout’s Theorem', r`Two projective plane curves of degrees $m$ and $n$ with no common component meet in exactly $mn$ points, counted with multiplicity.`],
      ['Riemann–Roch Theorem', r`For a divisor $D$ on a curve of genus $g$: $\ell(D) - \ell(K - D) = \deg D - g + 1$.`],
    ],
  },

  'fractal-geometry': {
    people: [
      ['Georg Cantor', '1845–1918', r`The Cantor set (1883), the first famous fractal.`],
      ['Helge von Koch', '1870–1924', r`The Koch snowflake (1904), infinite perimeter around finite area.`],
      ['Wacław Sierpiński', '1882–1969', r`Sierpiński triangle and carpet.`],
      ['Felix Hausdorff', '1868–1942', r`Defined Hausdorff dimension (1918), allowing non-integer dimensions.`],
      ['Gaston Julia', '1893–1978', r`Julia sets of iterated complex functions.`],
      ['Benoît Mandelbrot', '1924–2010', r`Coined “fractal” (1975) and popularised the Mandelbrot set.`],
      ['John Hutchinson', 'b. 1945', r`Iterated function systems and their attractors (1981).`],
    ],
    axioms: [
      ['Self-similarity', r`A self-similar set is defined as one equal to the union of scaled copies of itself: $A = \bigcup_i f_i(A)$.`],
    ],
    postulates: [
      ['Fractal nature of nature (Mandelbrot)', r`“Clouds are not spheres, mountains are not cones.” Mandelbrot proposed that many natural forms are best modelled as fractals.`],
    ],
    definitions: [
      ['Similarity dimension', r`A set made of $N$ copies scaled by $r$ has $D = \dfrac{\log N}{\log(1/r)}$.`],
      ['Box-counting dimension', r`$D = \lim_{\varepsilon \to 0} \dfrac{\log N(\varepsilon)}{\log(1/\varepsilon)}$, where $N(\varepsilon)$ boxes of side $\varepsilon$ cover the set.`],
      ['Mandelbrot set', r`All $c \in \mathbb C$ for which $z_{n+1} = z_n^2 + c$, $z_0 = 0$, stays bounded.`],
      ['Julia set', r`The boundary between starting points that escape and those that stay bounded under $z \mapsto z^2 + c$.`],
    ],
    lemmas: [
      ['Escape radius', r`If $|z_n| > 2$ at any step, the orbit of $z^2 + c$ (with $|c| \le 2$) escapes to infinity.`],
    ],
    propositions: [
      ['Koch snowflake', r`Its perimeter is infinite, while its area is $\frac85$ of the starting triangle.`],
      ['Cantor set', r`It has measure zero and is uncountable, with dimension $\log 2 / \log 3 \approx 0.631$.`],
    ],
    theorems: [
      ['Hutchinson’s Theorem', r`Every iterated function system of contractions has a unique non-empty compact attractor $A = \bigcup f_i(A)$.`],
      ['Moran’s Theorem', r`Under the open-set condition, the Hausdorff dimension of a self-similar set is the $s$ with $\sum r_i^s = 1$.`],
      ['Connectedness of the Mandelbrot set', r`The Mandelbrot set is connected (Douady–Hubbard, 1982).`],
      ['Shishikura’s Theorem', r`The boundary of the Mandelbrot set has Hausdorff dimension $2$.`],
    ],
  },

  'higher-dimensions': {
    people: [
      ['Ludwig Schläfli', '1814–1895', r`Discovered the regular polytopes in all dimensions (c. 1852).`],
      ['Bernhard Riemann', '1826–1866', r`Geometry of manifolds of any dimension.`],
      ['Charles Howard Hinton', '1853–1907', r`Coined “tesseract” and popularised visualising the fourth dimension.`],
      ['Alicia Boole Stott', '1860–1940', r`Visualised 4D polytopes through 3D cross-sections.`],
      ['H. S. M. Coxeter', '1907–2003', r`“Regular Polytopes” and Coxeter groups of reflections.`],
      ['Hermann Minkowski', '1864–1909', r`4D spacetime geometry for special relativity.`],
    ],
    axioms: [
      ['Euclidean n-space', r`$\mathbb R^n$ with distance $d(\mathbf x, \mathbf y) = \sqrt{\sum (x_i - y_i)^2}$; every axiom of Euclidean geometry extends to $n$ coordinates.`],
    ],
    postulates: [
      ['Projection principle', r`A 4D object is studied through its 3D shadows (projections) and slices (cross-sections), just as a 3D object casts 2D shadows.`],
    ],
    definitions: [
      ['Hypercube (tesseract)', r`$[0,1]^4$, with $16$ vertices, $32$ edges, $24$ square faces and $8$ cubic cells.`],
      ['Regular polytope', r`A polytope whose symmetry group acts transitively on its flags (vertex ⊂ edge ⊂ face ⊂ …).`],
      ['Schläfli symbol', r`$\{p, q, r\}$ describes a regular polytope, e.g. the tesseract is $\{4, 3, 3\}$.`],
    ],
    lemmas: [
      ['Counting faces of a cube', r`The $n$-cube has $\binom{n}{k} 2^{n-k}$ faces of dimension $k$.`],
    ],
    propositions: [
      ['Volume of the n-ball', r`$V_n(r) = \dfrac{\pi^{n/2}}{\Gamma(\frac n2 + 1)} r^n$; it peaks at $n = 5$ for $r = 1$ and tends to $0$.`],
      ['Rotations in 4D', r`A 4D rotation turns two perpendicular planes, and can fix only the origin (double rotation).`],
    ],
    theorems: [
      ['Classification of regular polytopes (Schläfli)', r`There are 5 Platonic solids in 3D, 6 regular polytopes in 4D, and only 3 (simplex, cube, cross-polytope) in every dimension $n \ge 5$.`],
      ['Euler–Poincaré formula', r`For a convex $n$-polytope, $\sum_{k=0}^{n-1} (-1)^k f_k = 1 - (-1)^n$; in 4D, $V - E + F - C = 0$.`],
      ['Concentration of measure', r`In high dimensions almost all the volume of a ball lies in a thin shell near its surface.`],
    ],
  },

  'computational-geometry': {
    people: [
      ['Georgy Voronoi', '1868–1908', r`Defined Voronoi diagrams in general dimension (1908).`],
      ['Boris Delaunay', '1890–1980', r`Delaunay triangulation (1934), the dual of the Voronoi diagram.`],
      ['Ronald Graham', '1935–2020', r`Graham scan convex hull algorithm (1972).`],
      ['Michael Shamos', 'b. 1947', r`Founded computational geometry as a field in his 1978 thesis.`],
      ['Franco Preparata', 'b. 1935', r`Co-wrote the first textbook on the subject with Shamos (1985).`],
      ['Steven Fortune', '—', r`Sweep-line algorithm for Voronoi diagrams in $O(n\log n)$ (1986).`],
    ],
    axioms: [
      ['General position', r`Algorithms usually assume no three points are collinear and no four are cocircular, so degenerate cases can be handled separately.`],
    ],
    postulates: [
      ['Real RAM model', r`Analysis assumes exact arithmetic on real numbers in constant time; real implementations need robust predicates.`],
    ],
    definitions: [
      ['Convex hull', r`The smallest convex set containing a set of points.`],
      ['Voronoi cell', r`$V(p) = \{x : |x - p| \le |x - q| \text{ for every site } q\}$.`],
      ['Delaunay triangulation', r`A triangulation in which no point lies inside the circumcircle of any triangle.`],
      ['Orientation predicate', r`The sign of $\det\begin{pmatrix} b - a & c - a \end{pmatrix}$ tells whether $a, b, c$ turn left or right.`],
    ],
    lemmas: [
      ['Empty circle property', r`An edge belongs to the Delaunay triangulation if and only if some circle through its endpoints contains no other points.`],
    ],
    propositions: [
      ['Euler bound for triangulations', r`A triangulation of $n$ points with $h$ on the hull has $2n - h - 2$ triangles and $3n - h - 3$ edges.`],
      ['Max-min angle', r`Among all triangulations of a point set, the Delaunay triangulation maximises the smallest angle.`],
    ],
    theorems: [
      ['Convex hull lower bound', r`Computing a convex hull needs $\Omega(n\log n)$ time in the comparison model, matched by Graham scan.`],
      ['Voronoi–Delaunay duality', r`The Delaunay triangulation is the dual graph of the Voronoi diagram.`],
      ['Art Gallery Theorem (Chvátal)', r`$\lfloor n/3 \rfloor$ guards always suffice, and are sometimes needed, to watch a simple polygon with $n$ vertices.`],
      ['Pick’s Theorem', r`For a lattice polygon, $A = I + \frac{B}{2} - 1$ ($I$ interior and $B$ boundary lattice points).`],
    ],
  },
};
