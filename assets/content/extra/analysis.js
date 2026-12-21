// Notable people and key results for the Analysis branches.
const r = String.raw;

export default {
  calculus: {
    people: [
      ['Archimedes', 'c. 287–212 BC', r`Method of exhaustion: areas and volumes by limits of approximations.`],
      ['Isaac Newton', '1643–1727', r`Invented calculus (“fluxions”) and used it for the laws of motion and gravity.`],
      ['Gottfried Leibniz', '1646–1716', r`Independently invented calculus, with the $\frac{dy}{dx}$ and $\int$ notation still used today.`],
      ['Leonhard Euler', '1707–1783', r`Made the function the central object of calculus; standardised much of its notation.`],
      ['Augustin-Louis Cauchy', '1789–1857', r`Rigorous definitions of limit, continuity and the integral.`],
      ['Karl Weierstrass', '1815–1897', r`The $\varepsilon$–$\delta$ definition of a limit.`],
      ['Maria Gaetana Agnesi', '1718–1799', r`Wrote one of the first comprehensive calculus textbooks (1748).`],
    ],
    axioms: [
      ['Completeness of ℝ', r`Every non-empty set of reals that is bounded above has a least upper bound. Calculus depends on it.`],
    ],
    postulates: [
      ['Infinitesimals (historical)', r`Newton and Leibniz assumed quantities “smaller than any given amount” exist. Cauchy and Weierstrass replaced them with limits; non-standard analysis (Robinson, 1960s) made them rigorous.`],
    ],
    definitions: [
      ['Limit', r`$\lim_{x \to a} f(x) = L$ if for every $\varepsilon > 0$ there is $\delta > 0$ with $0 < |x - a| < \delta \Rightarrow |f(x) - L| < \varepsilon$.`],
      ['Derivative', r`$f'(x) = \displaystyle\lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$, the slope of the tangent line.`],
      ['Definite integral', r`$\displaystyle\int_a^b f(x)\,dx = \lim_{n \to \infty} \sum_{i=1}^n f(x_i^*)\,\Delta x$, the signed area under the curve.`],
      ['Continuity', r`$f$ is continuous at $a$ if $\lim_{x \to a} f(x) = f(a)$.`],
    ],
    lemmas: [
      ['Squeeze Lemma', r`If $g \le f \le h$ near $a$ and $g, h \to L$, then $f \to L$.`],
      ['Fermat’s Lemma', r`If $f$ has a local maximum or minimum at an interior point $c$ and is differentiable there, then $f'(c) = 0$.`],
    ],
    propositions: [
      ['Product rule', r`$(fg)' = f'g + fg'$.`],
      ['Chain rule', r`$(f \circ g)'(x) = f'(g(x))\,g'(x)$.`],
      ['Differentiable ⇒ continuous', r`If $f$ is differentiable at $a$, it is continuous at $a$ (the converse fails, e.g. $|x|$).`],
    ],
    theorems: [
      ['Fundamental Theorem of Calculus', r`If $F' = f$ and $f$ is continuous, then $\int_a^b f(x)\,dx = F(b) - F(a)$, and $\frac{d}{dx}\int_a^x f(t)\,dt = f(x)$.`],
      ['Mean Value Theorem', r`If $f$ is continuous on $[a, b]$ and differentiable inside, some $c$ has $f'(c) = \frac{f(b) - f(a)}{b - a}$.`],
      ['Rolle’s Theorem', r`If also $f(a) = f(b)$, then $f'(c) = 0$ for some $c \in (a, b)$.`],
      ['Intermediate Value Theorem', r`A continuous function on $[a, b]$ takes every value between $f(a)$ and $f(b)$.`],
      ['Taylor’s Theorem', r`$f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x - a)^k + R_n(x)$ with a controllable remainder.`],
    ],
  },

  'real-analysis': {
    people: [
      ['Augustin-Louis Cauchy', '1789–1857', r`Cauchy sequences and a rigorous theory of convergence.`],
      ['Bernard Bolzano', '1781–1848', r`Early rigorous proofs of the intermediate value theorem; Bolzano–Weierstrass.`],
      ['Bernhard Riemann', '1826–1866', r`The Riemann integral and the rearrangement theorem.`],
      ['Karl Weierstrass', '1815–1897', r`$\varepsilon$–$\delta$ rigour and a continuous nowhere-differentiable function.`],
      ['Richard Dedekind', '1831–1916', r`Constructed the real numbers from rationals via Dedekind cuts.`],
      ['Henri Lebesgue', '1875–1941', r`The Lebesgue integral, which fixed the limitations of Riemann’s.`],
    ],
    axioms: [
      ['Completeness (Least Upper Bound) Axiom', r`Every non-empty subset of $\mathbb R$ that is bounded above has a supremum.`],
      ['Ordered field axioms', r`$\mathbb R$ is a field with a total order compatible with $+$ and $\times$.`],
    ],
    postulates: [
      ['Archimedean property', r`For every real $x$ there is a natural number $n > x$. In $\mathbb R$ it follows from completeness.`],
    ],
    definitions: [
      ['Convergent sequence', r`$a_n \to L$ if for every $\varepsilon > 0$ there is $N$ with $|a_n - L| < \varepsilon$ for all $n \ge N$.`],
      ['Cauchy sequence', r`For every $\varepsilon > 0$ there is $N$ with $|a_m - a_n| < \varepsilon$ for all $m, n \ge N$.`],
      ['Uniform continuity', r`$\forall \varepsilon\, \exists \delta$ such that $|x - y| < \delta \Rightarrow |f(x) - f(y)| < \varepsilon$ for all $x, y$, with one $\delta$ for every point.`],
      ['Uniform convergence', r`$f_n \to f$ uniformly if $\sup_x |f_n(x) - f(x)| \to 0$.`],
    ],
    lemmas: [
      ['Monotone convergence (sequences)', r`A bounded monotone sequence of reals converges.`],
      ['Nested Interval Lemma', r`A decreasing sequence of closed bounded intervals has non-empty intersection.`],
    ],
    propositions: [
      ['Cauchy ⇔ convergent', r`In $\mathbb R$, a sequence converges if and only if it is Cauchy.`],
      ['Absolute convergence', r`If $\sum |a_n|$ converges, then $\sum a_n$ converges.`],
    ],
    theorems: [
      ['Bolzano–Weierstrass Theorem', r`Every bounded sequence in $\mathbb R^n$ has a convergent subsequence.`],
      ['Extreme Value Theorem', r`A continuous function on a closed bounded interval attains a maximum and a minimum.`],
      ['Heine–Cantor Theorem', r`A continuous function on a compact set is uniformly continuous.`],
      ['Uniform limit theorem', r`A uniform limit of continuous functions is continuous.`],
      ['Riemann Rearrangement Theorem', r`A conditionally convergent series can be rearranged to sum to any real number, or to diverge.`],
      ['Weierstrass Approximation Theorem', r`Every continuous function on $[a, b]$ is a uniform limit of polynomials.`],
    ],
  },

  'multivariable-calculus': {
    people: [
      ['Alexis Clairaut', '1713–1765', r`Early work on partial derivatives and the symmetry of mixed partials.`],
      ['Leonhard Euler', '1707–1783', r`Partial derivatives, double integrals and Euler’s theorem on homogeneous functions.`],
      ['Joseph-Louis Lagrange', '1736–1813', r`Lagrange multipliers for constrained optimisation.`],
      ['Carl Gustav Jacobi', '1804–1851', r`The Jacobian determinant for change of variables.`],
      ['Guido Fubini', '1879–1943', r`Fubini’s theorem on swapping the order of integration.`],
      ['Ludwig Otto Hesse', '1811–1874', r`The Hessian matrix of second derivatives.`],
    ],
    axioms: [
      ['Euclidean structure of ℝⁿ', r`Points are $n$-tuples with distance $\|\mathbf x - \mathbf y\|$; limits, continuity and derivatives are defined from this norm.`],
    ],
    postulates: [
      ['Local linearity', r`A differentiable function is assumed to look linear when zoomed in: $f(\mathbf a + \mathbf h) \approx f(\mathbf a) + Df(\mathbf a)\mathbf h$.`],
    ],
    definitions: [
      ['Partial derivative', r`$\partial f / \partial x_i$: the rate of change along one coordinate with the others held fixed.`],
      ['Gradient', r`$\nabla f = (\partial_1 f, \dots, \partial_n f)$, pointing in the direction of steepest increase.`],
      ['Directional derivative', r`$D_{\mathbf u} f = \nabla f \cdot \mathbf u$ for a unit vector $\mathbf u$.`],
      ['Hessian', r`The matrix $H_{ij} = \partial^2 f / \partial x_i \partial x_j$ of second partial derivatives.`],
    ],
    lemmas: [
      ['Gradient ⟂ level sets', r`The gradient at a point is perpendicular to the level curve (or surface) through that point.`],
    ],
    propositions: [
      ['Second derivative test', r`At a critical point: $H$ positive definite ⇒ local min; negative definite ⇒ local max; indefinite ⇒ saddle.`],
      ['Multivariable chain rule', r`$D(f \circ g)(\mathbf a) = Df(g(\mathbf a))\,Dg(\mathbf a)$.`],
    ],
    theorems: [
      ['Clairaut–Schwarz Theorem', r`If the mixed partials are continuous, $\dfrac{\partial^2 f}{\partial x\,\partial y} = \dfrac{\partial^2 f}{\partial y\,\partial x}$.`],
      ['Fubini’s Theorem', r`$\iint_R f\,dA = \int_a^b \!\int_c^d f(x, y)\,dy\,dx$, and the order can be swapped for integrable $f$.`],
      ['Change of Variables', r`$\int_{T(D)} f\,d\mathbf y = \int_D f(T(\mathbf x))\,|\det DT(\mathbf x)|\,d\mathbf x$.`],
      ['Implicit Function Theorem', r`If $F(\mathbf a, b) = 0$ and $\partial F/\partial y \ne 0$, then near $\mathbf a$ the equation defines $y$ as a smooth function of $\mathbf x$.`],
      ['Lagrange Multiplier Theorem', r`At an extremum of $f$ on $g = 0$ (with $\nabla g \ne 0$): $\nabla f = \lambda\nabla g$.`],
    ],
  },

  'vector-calculus': {
    people: [
      ['George Green', '1793–1841', r`Green’s theorem and Green’s functions, self-taught miller’s son.`],
      ['Mikhail Ostrogradsky', '1801–1862', r`First general proof of the divergence theorem (1826).`],
      ['George Stokes', '1819–1903', r`Stokes’ theorem (from Kelvin’s letter) and fluid dynamics.`],
      ['James Clerk Maxwell', '1831–1879', r`Wrote electromagnetism as equations in div and curl.`],
      ['Josiah Willard Gibbs', '1839–1903', r`Created modern vector notation (dot, cross, ∇).`],
      ['Oliver Heaviside', '1850–1925', r`Independently developed vector analysis and condensed Maxwell’s equations to four.`],
    ],
    axioms: [
      ['Vector field', r`A rule assigning a vector $\mathbf F(\mathbf x)$ to each point; all operations are defined component-wise from partial derivatives.`],
    ],
    postulates: [
      ['Orientation convention (right-hand rule)', r`A surface’s normal and its boundary curve are oriented so that, with the right-hand thumb along the normal, fingers curl along the boundary.`],
    ],
    definitions: [
      ['Divergence', r`$\nabla \cdot \mathbf F = \partial_x F_1 + \partial_y F_2 + \partial_z F_3$: net outflow per unit volume.`],
      ['Curl', r`$\nabla \times \mathbf F$: the axis and strength of local rotation.`],
      ['Line integral', r`$\int_C \mathbf F \cdot d\mathbf r$: work done by $\mathbf F$ along $C$.`],
      ['Flux', r`$\iint_S \mathbf F \cdot \mathbf n\,dS$: flow through a surface.`],
      ['Conservative field', r`$\mathbf F = \nabla\varphi$ for some potential $\varphi$.`],
    ],
    lemmas: [
      ['Poincaré Lemma', r`On a star-shaped (e.g. convex) region, a curl-free field is a gradient and a divergence-free field is a curl.`],
    ],
    propositions: [
      ['Curl of gradient', r`$\nabla \times (\nabla\varphi) = \mathbf 0$.`],
      ['Divergence of curl', r`$\nabla \cdot (\nabla \times \mathbf F) = 0$.`],
      ['Path independence', r`$\mathbf F$ is conservative ⇔ $\oint_C \mathbf F \cdot d\mathbf r = 0$ for every closed curve.`],
    ],
    theorems: [
      ['Gradient Theorem', r`$\int_C \nabla\varphi \cdot d\mathbf r = \varphi(\mathbf b) - \varphi(\mathbf a)$.`],
      ['Green’s Theorem', r`$\oint_{\partial D} (P\,dx + Q\,dy) = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA$.`],
      ['Stokes’ Theorem', r`$\oint_{\partial S} \mathbf F \cdot d\mathbf r = \iint_S (\nabla \times \mathbf F) \cdot d\mathbf S$.`],
      ['Divergence (Gauss) Theorem', r`$\oiint_{\partial V} \mathbf F \cdot d\mathbf S = \iiint_V \nabla \cdot \mathbf F\,dV$.`],
      ['Helmholtz Decomposition', r`A suitably decaying field splits as $\mathbf F = -\nabla\varphi + \nabla \times \mathbf A$ (curl-free plus divergence-free).`],
    ],
  },

  'complex-analysis': {
    people: [
      ['Gerolamo Cardano', '1501–1576', r`First calculations with square roots of negatives while solving cubics.`],
      ['Leonhard Euler', '1707–1783', r`$e^{i\theta} = \cos\theta + i\sin\theta$ and the notation $i$.`],
      ['Augustin-Louis Cauchy', '1789–1857', r`Cauchy’s integral theorem and formula; the residue theorem.`],
      ['Bernhard Riemann', '1826–1866', r`Riemann surfaces, the mapping theorem and analytic continuation of $\zeta$.`],
      ['Karl Weierstrass', '1815–1897', r`Built complex analysis on power series.`],
      ['Joseph Liouville', '1809–1882', r`Liouville’s theorem on bounded entire functions.`],
    ],
    axioms: [
      ['Complex numbers', r`$\mathbb C = \{a + bi\}$ with $i^2 = -1$, forming an algebraically closed field.`],
    ],
    postulates: [
      ['Principle of analytic continuation', r`A function analytic on a region is determined everywhere by its values on any small disk or curve, so it extends in at most one way.`],
    ],
    definitions: [
      ['Holomorphic', r`$f$ is complex-differentiable: $f'(z) = \lim_{h \to 0} \frac{f(z + h) - f(z)}{h}$ exists with $h \in \mathbb C$.`],
      ['Cauchy–Riemann equations', r`For $f = u + iv$: $u_x = v_y$ and $u_y = -v_x$.`],
      ['Residue', r`The coefficient $a_{-1}$ of $(z - z_0)^{-1}$ in the Laurent series at an isolated singularity.`],
      ['Conformal map', r`A map that preserves angles; holomorphic maps with $f' \ne 0$ are conformal.`],
    ],
    lemmas: [
      ['Schwarz Lemma', r`If $f$ maps the unit disk to itself with $f(0) = 0$, then $|f(z)| \le |z|$ and $|f'(0)| \le 1$.`],
      ['Jordan’s Lemma', r`Integrals of $e^{iaz}g(z)$ over large upper semicircles vanish when $g \to 0$, used for Fourier-type integrals.`],
    ],
    propositions: [
      ['Holomorphic ⇒ analytic', r`A holomorphic function has derivatives of all orders and equals its Taylor series near each point.`],
      ['Euler’s identity', r`$e^{i\pi} + 1 = 0$.`],
    ],
    theorems: [
      ['Cauchy’s Integral Theorem', r`If $f$ is holomorphic inside and on a closed curve $\gamma$, then $\oint_\gamma f(z)\,dz = 0$.`],
      ['Cauchy’s Integral Formula', r`$f(a) = \dfrac{1}{2\pi i}\oint_\gamma \dfrac{f(z)}{z - a}\,dz$.`],
      ['Residue Theorem', r`$\oint_\gamma f(z)\,dz = 2\pi i \sum \operatorname{Res}(f, z_k)$ over poles inside $\gamma$.`],
      ['Liouville’s Theorem', r`A bounded entire function is constant (which gives a quick proof of the Fundamental Theorem of Algebra).`],
      ['Riemann Mapping Theorem', r`Every simply connected proper open subset of $\mathbb C$ is conformally equivalent to the unit disk.`],
      ['Maximum Modulus Principle', r`A non-constant holomorphic function has no maximum of $|f|$ inside its domain.`],
    ],
  },

  'measure-theory': {
    people: [
      ['Émile Borel', '1871–1956', r`Borel sets and the first measure on the line.`],
      ['Henri Lebesgue', '1875–1941', r`Lebesgue measure and integral (1902).`],
      ['Giuseppe Vitali', '1875–1932', r`Constructed the first non-measurable set (1905).`],
      ['Constantin Carathéodory', '1873–1950', r`Outer measures and the extension theorem.`],
      ['Johann Radon & Otto Nikodym', '1887–1956 / 1887–1974', r`The Radon–Nikodym theorem on densities between measures.`],
      ['Andrey Kolmogorov', '1903–1987', r`Founded probability on measure theory (1933).`],
    ],
    axioms: [
      ['σ-algebra', r`A family $\Sigma$ of subsets containing $X$, closed under complements and countable unions.`],
      ['Measure axioms', r`$\mu(\varnothing) = 0$, $\mu \ge 0$, and countable additivity: $\mu(\bigsqcup A_i) = \sum \mu(A_i)$ for disjoint $A_i$.`],
    ],
    postulates: [
      ['Translation invariance', r`Lebesgue measure is required to give $\mu(A + x) = \mu(A)$ and $\mu([a, b]) = b - a$. With the Axiom of Choice, this forces some sets to be non-measurable.`],
    ],
    definitions: [
      ['Measurable function', r`$f$ is measurable if $f^{-1}((a, \infty)) \in \Sigma$ for all $a$.`],
      ['Lebesgue integral', r`Defined via simple functions: $\int f\,d\mu = \sup\{\int s\,d\mu : 0 \le s \le f,\ s \text{ simple}\}$.`],
      ['Almost everywhere', r`A property holds a.e. if it fails only on a set of measure zero.`],
      ['Null set', r`A set of measure $0$, such as $\mathbb Q$ or the Cantor set.`],
    ],
    lemmas: [
      ['Fatou’s Lemma', r`For non-negative measurable $f_n$: $\int \liminf f_n \le \liminf \int f_n$.`],
      ['Borel–Cantelli Lemma', r`If $\sum \mu(A_n) < \infty$, then almost every point lies in only finitely many $A_n$.`],
    ],
    propositions: [
      ['Continuity of measure', r`If $A_1 \subseteq A_2 \subseteq \cdots$, then $\mu(\bigcup A_n) = \lim \mu(A_n)$.`],
      ['Countable sets are null', r`Every countable subset of $\mathbb R$ has Lebesgue measure zero.`],
    ],
    theorems: [
      ['Monotone Convergence Theorem', r`If $0 \le f_n \uparrow f$, then $\int f_n \to \int f$.`],
      ['Dominated Convergence Theorem', r`If $f_n \to f$ a.e. and $|f_n| \le g$ with $\int g < \infty$, then $\int f_n \to \int f$.`],
      ['Carathéodory Extension Theorem', r`A countably additive pre-measure on an algebra extends to a measure on the generated σ-algebra.`],
      ['Radon–Nikodym Theorem', r`If $\nu \ll \mu$ (σ-finite), then $\nu(A) = \int_A f\,d\mu$ for some density $f = d\nu/d\mu$.`],
      ['Vitali’s Theorem', r`There exists a subset of $\mathbb R$ that is not Lebesgue measurable (assuming the Axiom of Choice).`],
    ],
  },

  'functional-analysis': {
    people: [
      ['Vito Volterra', '1860–1940', r`“Functions of lines”: early calculus on spaces of functions.`],
      ['David Hilbert', '1862–1943', r`Hilbert spaces from his work on integral equations.`],
      ['Frigyes Riesz', '1880–1956', r`Riesz representation theorem and $L^p$ spaces.`],
      ['Stefan Banach', '1892–1945', r`Banach spaces and the foundational theorems (1932 book).`],
      ['John von Neumann', '1903–1957', r`Axiomatised Hilbert space for quantum mechanics; operator algebras.`],
      ['Israel Gelfand', '1913–2009', r`Gelfand–Naimark theorem and the theory of C*-algebras.`],
    ],
    axioms: [
      ['Norm axioms', r`$\|x\| \ge 0$ with equality only for $x = 0$; $\|\lambda x\| = |\lambda|\,\|x\|$; $\|x + y\| \le \|x\| + \|y\|$.`],
      ['Inner product axioms', r`Linear in one slot, conjugate-symmetric, and positive definite.`],
    ],
    postulates: [
      ['Quantum-mechanics postulate (von Neumann)', r`States of a physical system are unit vectors in a Hilbert space and observables are self-adjoint operators.`],
    ],
    definitions: [
      ['Banach space', r`A complete normed vector space.`],
      ['Hilbert space', r`A complete inner-product space, e.g. $L^2$ or $\ell^2$.`],
      ['Bounded operator', r`A linear $T$ with $\|Tx\| \le C\|x\|$; bounded ⇔ continuous.`],
      ['Dual space', r`$X^*$: all continuous linear functionals on $X$.`],
    ],
    lemmas: [
      ['Riesz’s Lemma', r`In an infinite-dimensional normed space, the closed unit ball is not compact.`],
      ['Zorn’s Lemma (used)', r`The key tool behind Hahn–Banach and the existence of bases.`],
    ],
    propositions: [
      ['Parallelogram law', r`A norm comes from an inner product iff $\|x + y\|^2 + \|x - y\|^2 = 2\|x\|^2 + 2\|y\|^2$.`],
      ['Bessel’s inequality', r`For an orthonormal set $(e_n)$: $\sum |\langle x, e_n \rangle|^2 \le \|x\|^2$.`],
    ],
    theorems: [
      ['Hahn–Banach Theorem', r`A bounded linear functional on a subspace extends to the whole space with the same norm.`],
      ['Uniform Boundedness (Banach–Steinhaus)', r`A family of bounded operators on a Banach space that is pointwise bounded is uniformly bounded.`],
      ['Open Mapping Theorem', r`A surjective bounded operator between Banach spaces is an open map.`],
      ['Riesz Representation Theorem', r`Every bounded functional on a Hilbert space is $\varphi(x) = \langle x, y \rangle$ for a unique $y$.`],
      ['Spectral Theorem (compact self-adjoint)', r`A compact self-adjoint operator has an orthonormal basis of eigenvectors with eigenvalues tending to $0$.`],
    ],
  },

  'differential-equations': {
    people: [
      ['Isaac Newton', '1643–1727', r`Formulated the laws of motion as differential equations.`],
      ['Jacob & Johann Bernoulli', '1654–1705 / 1667–1748', r`Solved the Bernoulli equation and the brachistochrone problem.`],
      ['Leonhard Euler', '1707–1783', r`Linear ODEs with constant coefficients and Euler’s numerical method.`],
      ['Joseph-Louis Lagrange', '1736–1813', r`Variation of parameters and Lagrangian mechanics.`],
      ['Henri Poincaré', '1854–1912', r`Qualitative (geometric) theory of ODEs and the three-body problem.`],
      ['Aleksandr Lyapunov', '1857–1918', r`Stability theory and Lyapunov functions.`],
      ['Edward Lorenz', '1917–2008', r`Lorenz equations (1963) and sensitive dependence on initial conditions.`],
    ],
    axioms: [
      ['Initial value problem', r`An ODE $\dot{\mathbf x} = \mathbf f(t, \mathbf x)$ together with a starting state $\mathbf x(t_0) = \mathbf x_0$; its solution is a curve through phase space.`],
    ],
    postulates: [
      ['Determinism', r`Classical mechanics assumes the present state determines the whole future through an ODE. The existence and uniqueness theorem confirms this for Lipschitz systems.`],
    ],
    definitions: [
      ['Order', r`The highest derivative appearing in the equation.`],
      ['Linear ODE', r`$a_n(t)y^{(n)} + \dots + a_0(t)y = g(t)$; homogeneous if $g = 0$.`],
      ['Equilibrium', r`A point $\mathbf x^*$ with $\mathbf f(\mathbf x^*) = 0$.`],
      ['Lyapunov stability', r`Solutions that start near $\mathbf x^*$ stay near it for all time.`],
    ],
    lemmas: [
      ['Grönwall’s Inequality', r`If $u' \le \beta u$, then $u(t) \le u(0)e^{\beta t}$. It bounds how fast solutions can separate.`],
    ],
    propositions: [
      ['Superposition principle', r`Any linear combination of solutions of a homogeneous linear ODE is again a solution.`],
      ['Linear stability', r`An equilibrium is asymptotically stable if every eigenvalue of the Jacobian there has negative real part.`],
    ],
    theorems: [
      ['Picard–Lindelöf Theorem', r`If $\mathbf f$ is continuous and Lipschitz in $\mathbf x$, the IVP has a unique local solution.`],
      ['Peano Existence Theorem', r`Continuity of $\mathbf f$ alone guarantees a solution exists (possibly not unique).`],
      ['Poincaré–Bendixson Theorem', r`A bounded trajectory of a planar system that avoids equilibria approaches a periodic orbit; so chaos needs at least three dimensions.`],
      ['Hartman–Grobman Theorem', r`Near a hyperbolic equilibrium, a nonlinear system behaves like its linearisation.`],
      ['Lyapunov’s Theorem', r`If $V > 0$ and $\dot V < 0$ away from $\mathbf x^*$, then $\mathbf x^*$ is asymptotically stable.`],
    ],
  },

  'partial-differential-equations': {
    people: [
      ['Jean le Rond d’Alembert', '1717–1783', r`Derived and solved the 1D wave equation (1747).`],
      ['Pierre-Simon Laplace', '1749–1827', r`Laplace’s equation for gravitational potentials.`],
      ['Joseph Fourier', '1768–1830', r`Derived the heat equation and solved it with Fourier series (1822).`],
      ['Siméon Denis Poisson', '1781–1840', r`Poisson’s equation $\Delta u = f$.`],
      ['Sofia Kovalevskaya', '1850–1891', r`The Cauchy–Kovalevskaya existence theorem.`],
      ['John Nash', '1928–2015', r`Regularity of elliptic and parabolic equations (De Giorgi–Nash–Moser).`],
      ['Laurent Schwartz', '1915–2002', r`Distributions (generalised functions), Fields Medal 1950.`],
    ],
    axioms: [
      ['Well-posedness (Hadamard)', r`A sensible PDE problem should have a solution, it should be unique, and it should depend continuously on the data.`],
    ],
    postulates: [
      ['Conservation laws', r`Physical PDEs come from assuming a quantity is conserved: $\partial_t u + \nabla \cdot \mathbf J = 0$, plus a law for the flux $\mathbf J$ (e.g. Fourier’s law $\mathbf J = -k\nabla u$).`],
    ],
    definitions: [
      ['Heat equation', r`$u_t = \alpha\,\Delta u$ (parabolic).`],
      ['Wave equation', r`$u_{tt} = c^2\,\Delta u$ (hyperbolic).`],
      ['Laplace equation', r`$\Delta u = 0$ (elliptic); solutions are harmonic functions.`],
      ['Weak solution', r`$u$ satisfies the equation after multiplying by test functions and integrating by parts.`],
    ],
    lemmas: [
      ['Energy estimate', r`For the wave equation, $E(t) = \frac12\int (u_t^2 + c^2|\nabla u|^2)\,dx$ is constant, which proves uniqueness.`],
      ['Lax–Milgram Lemma', r`A bounded coercive bilinear form on a Hilbert space gives a unique weak solution.`],
    ],
    propositions: [
      ['d’Alembert’s formula', r`$u(x, t) = \frac12[f(x - ct) + f(x + ct)] + \frac1{2c}\int_{x - ct}^{x + ct} g(s)\,ds$.`],
      ['Mean value property', r`A harmonic function equals its average over any sphere centred at a point.`],
    ],
    theorems: [
      ['Maximum Principle', r`A solution of the heat or Laplace equation attains its maximum on the boundary (or at the initial time).`],
      ['Cauchy–Kovalevskaya Theorem', r`An analytic PDE with analytic initial data on a non-characteristic surface has a unique local analytic solution.`],
      ['Separation of variables', r`For linear PDEs on simple domains, solutions are series of products $X(x)T(t)$ of eigenfunctions.`],
      ['Sobolev Embedding Theorem', r`Functions with enough weak derivatives in $L^p$ are continuous: $W^{k,p} \hookrightarrow C^0$ when $kp > n$.`],
    ],
  },

  'fourier-analysis': {
    people: [
      ['Joseph Fourier', '1768–1830', r`Claimed any function is a sum of sines and cosines, while solving the heat equation.`],
      ['Peter Gustav Lejeune Dirichlet', '1805–1859', r`First rigorous convergence proof for Fourier series (1829).`],
      ['Bernhard Riemann', '1826–1866', r`Riemann–Lebesgue lemma and integrability for Fourier series.`],
      ['Michel Plancherel', '1885–1967', r`Plancherel theorem: the Fourier transform preserves energy.`],
      ['Lennart Carleson', 'b. 1928', r`Proved Fourier series of $L^2$ functions converge almost everywhere (1966).`],
      ['Cooley & Tukey', '1965', r`James Cooley and John Tukey popularised the Fast Fourier Transform.`],
    ],
    axioms: [
      ['Orthogonality of trigonometric functions', r`$\int_{-\pi}^{\pi} e^{imx}\overline{e^{inx}}\,dx = 2\pi\,\delta_{mn}$; the whole theory rests on this.`],
    ],
    postulates: [
      ['Superposition of waves', r`Fourier’s assumption that complicated signals are sums of pure frequencies, each evolving independently in linear systems.`],
    ],
    definitions: [
      ['Fourier series', r`$f(x) \sim \sum_{n \in \mathbb Z} c_n e^{inx}$ with $c_n = \frac1{2\pi}\int_{-\pi}^{\pi} f(x)e^{-inx}\,dx$.`],
      ['Fourier transform', r`$\hat f(\xi) = \int_{-\infty}^{\infty} f(x)\,e^{-2\pi i x \xi}\,dx$.`],
      ['Convolution', r`$(f * g)(x) = \int f(y)\,g(x - y)\,dy$.`],
    ],
    lemmas: [
      ['Riemann–Lebesgue Lemma', r`If $f \in L^1$, then $\hat f(\xi) \to 0$ as $|\xi| \to \infty$.`],
    ],
    propositions: [
      ['Gibbs phenomenon', r`Near a jump, partial Fourier sums overshoot by about $9\%$ of the jump, no matter how many terms are used.`],
      ['Derivatives become multiplication', r`$\widehat{f'}(\xi) = 2\pi i\xi\,\hat f(\xi)$.`],
    ],
    theorems: [
      ['Dirichlet’s Theorem', r`For piecewise smooth $f$, the Fourier series converges to $\frac12[f(x^+) + f(x^-)]$ at every point.`],
      ['Parseval / Plancherel Theorem', r`$\sum |c_n|^2 = \frac1{2\pi}\int |f|^2$, and $\|\hat f\|_2 = \|f\|_2$.`],
      ['Convolution Theorem', r`$\widehat{f * g} = \hat f\cdot\hat g$.`],
      ['Nyquist–Shannon Sampling Theorem', r`A signal with no frequencies above $B$ is fully determined by samples taken $2B$ times per second.`],
      ['Heisenberg Uncertainty Principle', r`$\left(\int x^2|f|^2\right)\left(\int \xi^2|\hat f|^2\right) \ge \frac{\|f\|_2^4}{16\pi^2}$: a signal cannot be sharply localised in both time and frequency.`],
    ],
  },
};
