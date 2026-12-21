// Notable people and key results for the Applied Mathematics branches.
const r = String.raw;

export default {
  'chaos-theory': {
    people: [
      ['Henri Poincaré', '1854–1912', r`Discovered chaotic behaviour in the three-body problem (1890).`],
      ['Aleksandr Lyapunov', '1857–1918', r`Lyapunov exponents measuring how fast nearby orbits separate.`],
      ['Edward Lorenz', '1917–2008', r`The Lorenz attractor and the “butterfly effect” (1963).`],
      ['Stephen Smale', 'b. 1930', r`The horseshoe map, the geometric mechanism of chaos.`],
      ['Robert May', '1936–2020', r`Showed the logistic map produces chaos in population models (1976).`],
      ['Mitchell Feigenbaum', '1944–2019', r`Universal constants of period-doubling.`],
      ['Li & Yorke', '1975', r`Tien-Yien Li and James Yorke coined “chaos” in “Period Three Implies Chaos”.`],
    ],
    axioms: [
      ['Dynamical system', r`A state space $X$ with an evolution rule: a map $x_{n+1} = f(x_n)$ (discrete) or a flow $\dot x = F(x)$ (continuous).`],
    ],
    postulates: [
      ['Deterministic but unpredictable', r`Chaotic systems follow exact rules with no randomness, yet any tiny error in the initial state grows exponentially, making long-range prediction impossible.`],
    ],
    definitions: [
      ['Chaos (Devaney)', r`A map is chaotic if it has sensitive dependence on initial conditions, is topologically transitive, and has dense periodic orbits.`],
      ['Lyapunov exponent', r`$\lambda = \lim_{n \to \infty} \frac1n \sum_{k=0}^{n-1} \ln|f'(x_k)|$; chaos when $\lambda > 0$.`],
      ['Attractor', r`A set that nearby orbits approach; a strange attractor has fractal structure.`],
      ['Bifurcation', r`A qualitative change in behaviour as a parameter crosses a critical value.`],
    ],
    lemmas: [
      ['Fixed-point stability', r`A fixed point $x^*$ of $f$ is attracting if $|f'(x^*)| < 1$ and repelling if $|f'(x^*)| > 1$.`],
    ],
    propositions: [
      ['Logistic map route to chaos', r`For $x_{n+1} = rx_n(1 - x_n)$, the fixed point loses stability at $r = 3$, periods double repeatedly, and chaos begins near $r \approx 3.5699$.`],
      ['Lorenz system', r`$\dot x = \sigma(y - x)$, $\dot y = x(\rho - z) - y$, $\dot z = xy - \beta z$ is chaotic for $\sigma = 10$, $\rho = 28$, $\beta = 8/3$.`],
    ],
    theorems: [
      ['Period Three Implies Chaos (Li–Yorke)', r`If a continuous map of an interval has a point of period 3, it has points of every period.`],
      ['Sharkovskii’s Theorem', r`In the ordering $3 \rhd 5 \rhd 7 \rhd \cdots \rhd 2\cdot3 \rhd \cdots \rhd 4 \rhd 2 \rhd 1$, period $m$ implies every period after $m$.`],
      ['Feigenbaum universality', r`For a broad class of unimodal maps, period-doubling intervals shrink by the same ratio $\delta \approx 4.6692$.`],
      ['KAM Theorem', r`Most quasi-periodic orbits of an integrable Hamiltonian system survive small perturbations.`],
    ],
  },

  'numerical-analysis': {
    people: [
      ['Isaac Newton', '1643–1727', r`Newton’s method and interpolation formulas.`],
      ['Carl Friedrich Gauss', '1777–1855', r`Gaussian elimination and Gaussian quadrature.`],
      ['Carl Runge & Martin Kutta', '1856–1927 / 1867–1944', r`The Runge–Kutta methods for ODEs (1895–1901).`],
      ['John von Neumann', '1903–1957', r`Stability analysis of numerical schemes and the first digital computations.`],
      ['Alan Turing', '1912–1954', r`Condition numbers and rounding-error analysis of matrix computations.`],
      ['James Wilkinson', '1919–1986', r`Backward error analysis of floating-point algorithms.`],
      ['Courant, Friedrichs & Lewy', '1928', r`The CFL stability condition for PDE schemes.`],
    ],
    axioms: [
      ['Floating-point model', r`Every arithmetic operation is assumed exact up to a relative error: $\mathrm{fl}(x \circ y) = (x \circ y)(1 + \delta)$, $|\delta| \le \varepsilon_{\text{mach}}$.`],
    ],
    postulates: [
      ['Discretisation', r`Continuous problems are replaced by finite ones (grids, steps $h$, finitely many terms) on the assumption that the error vanishes as $h \to 0$.`],
    ],
    definitions: [
      ['Order of convergence', r`A method has order $p$ if the error behaves like $O(h^p)$.`],
      ['Condition number', r`$\kappa(A) = \|A\|\,\|A^{-1}\|$: how much relative input errors can be amplified.`],
      ['Stability', r`An algorithm is stable if small perturbations of the data give small changes in the result.`],
      ['Truncation vs round-off error', r`Error from cutting off an infinite process versus error from finite-precision arithmetic.`],
    ],
    lemmas: [
      ['Interpolation error', r`$f(x) - p_n(x) = \dfrac{f^{(n+1)}(\xi)}{(n + 1)!}\prod_{i=0}^{n}(x - x_i)$.`],
    ],
    propositions: [
      ['Newton’s method converges quadratically', r`Near a simple root, $|e_{n+1}| \approx C|e_n|^2$: the number of correct digits roughly doubles each step.`],
      ['Bisection', r`Each step halves the bracket, so after $n$ steps the error is at most $(b - a)/2^{n+1}$.`],
      ['Trapezoidal and Simpson errors', r`The composite trapezoidal rule has error $O(h^2)$; Simpson’s rule has $O(h^4)$.`],
    ],
    theorems: [
      ['Lax Equivalence Theorem', r`For a consistent linear scheme for a well-posed problem, stability is equivalent to convergence.`],
      ['Banach Fixed-Point Theorem', r`A contraction on a complete metric space has a unique fixed point, and iteration converges to it.`],
      ['Runge’s phenomenon', r`High-degree interpolation at equally spaced points can diverge near the ends; Chebyshev points avoid this.`],
      ['Dahlquist barriers', r`An A-stable linear multistep method has order at most 2.`],
    ],
  },

  optimization: {
    people: [
      ['Pierre de Fermat', '1607–1665', r`Found extrema by setting the derivative to zero (“adequality”).`],
      ['Joseph-Louis Lagrange', '1736–1813', r`Lagrange multipliers for constrained problems.`],
      ['Augustin-Louis Cauchy', '1789–1857', r`Gradient descent (1847).`],
      ['Leonid Kantorovich', '1912–1986', r`Linear programming (1939); Nobel Prize in Economics 1975.`],
      ['George Dantzig', '1914–2005', r`The simplex method (1947).`],
      ['Kuhn & Tucker (and Karush)', '1951 / 1939', r`Harold Kuhn, Albert Tucker and William Karush gave the KKT optimality conditions.`],
      ['Narendra Karmarkar', 'b. 1956', r`Polynomial-time interior-point method for linear programming (1984).`],
    ],
    axioms: [
      ['Optimisation problem', r`Minimise $f(\mathbf x)$ subject to $g_i(\mathbf x) \le 0$ and $h_j(\mathbf x) = 0$; the feasible set is all $\mathbf x$ meeting the constraints.`],
    ],
    postulates: [
      ['Convexity assumption', r`Many guarantees assume the objective and feasible set are convex, so that every local minimum is a global minimum.`],
    ],
    definitions: [
      ['Convex function', r`$f(t\mathbf x + (1 - t)\mathbf y) \le tf(\mathbf x) + (1 - t)f(\mathbf y)$ for $t \in [0, 1]$.`],
      ['Gradient descent', r`$\mathbf x_{k+1} = \mathbf x_k - \eta\,\nabla f(\mathbf x_k)$.`],
      ['Linear program', r`Minimise $\mathbf c^{\mathsf T}\mathbf x$ subject to $A\mathbf x \le \mathbf b$, $\mathbf x \ge 0$.`],
      ['Lagrangian', r`$\mathcal L(\mathbf x, \boldsymbol\lambda, \boldsymbol\mu) = f + \sum \lambda_i g_i + \sum \mu_j h_j$.`],
    ],
    lemmas: [
      ['Farkas’ Lemma', r`Exactly one holds: $A\mathbf x = \mathbf b$ has a solution $\mathbf x \ge 0$, or some $\mathbf y$ has $A^{\mathsf T}\mathbf y \ge 0$ and $\mathbf b^{\mathsf T}\mathbf y < 0$.`],
      ['Descent lemma', r`If $\nabla f$ is $L$-Lipschitz, $f(\mathbf y) \le f(\mathbf x) + \nabla f(\mathbf x)^{\mathsf T}(\mathbf y - \mathbf x) + \frac L2\|\mathbf y - \mathbf x\|^2$.`],
    ],
    propositions: [
      ['First-order condition', r`At an interior local minimum of a differentiable $f$: $\nabla f(\mathbf x^*) = 0$.`],
      ['LP vertices', r`If a linear program has an optimum, some vertex of the feasible polytope is optimal, which is why the simplex method walks along vertices.`],
    ],
    theorems: [
      ['Karush–Kuhn–Tucker Theorem', r`At a regular constrained optimum: $\nabla f + \sum \lambda_i\nabla g_i + \sum \mu_j\nabla h_j = 0$, $\lambda_i \ge 0$, $\lambda_i g_i = 0$.`],
      ['Strong LP Duality', r`If a linear program has an optimal solution, so does its dual, with the same optimal value.`],
      ['Local = global for convex problems', r`Every local minimum of a convex function on a convex set is a global minimum.`],
      ['Convergence of gradient descent', r`For convex $f$ with $L$-Lipschitz gradient and step $1/L$: $f(\mathbf x_k) - f^* \le \dfrac{L\|\mathbf x_0 - \mathbf x^*\|^2}{2k}$.`],
    ],
  },

  'game-theory': {
    people: [
      ['Antoine Augustin Cournot', '1801–1877', r`Duopoly model (1838), an early equilibrium concept.`],
      ['Ernst Zermelo', '1871–1953', r`Proved chess is determined (1913).`],
      ['John von Neumann', '1903–1957', r`Minimax theorem (1928); “Theory of Games and Economic Behavior” with Morgenstern (1944).`],
      ['John Nash', '1928–2015', r`Nash equilibrium (1950); Nobel Prize in Economics 1994.`],
      ['Lloyd Shapley', '1923–2016', r`Shapley value and stable matching (Gale–Shapley); Nobel 2012.`],
      ['John Maynard Smith', '1920–2004', r`Evolutionary game theory and evolutionarily stable strategies.`],
      ['Thomas Schelling', '1921–2016', r`Focal points and the strategy of conflict; Nobel 2005.`],
    ],
    axioms: [
      ['Von Neumann–Morgenstern axioms', r`Completeness, transitivity, continuity and independence of preferences. Together they imply players act to maximise expected utility.`],
    ],
    postulates: [
      ['Rationality and common knowledge', r`Each player is assumed rational, knows the others are rational, knows that they know, and so on.`],
    ],
    definitions: [
      ['Normal-form game', r`Players, a strategy set for each, and payoff functions $u_i(s_1, \dots, s_n)$.`],
      ['Nash equilibrium', r`A strategy profile where no player can gain by changing only their own strategy.`],
      ['Dominant strategy', r`A strategy that is best whatever the others do.`],
      ['Mixed strategy', r`A probability distribution over a player’s pure strategies.`],
      ['Pareto optimal', r`No outcome makes someone better off without making someone worse off.`],
    ],
    lemmas: [
      ['Indifference principle', r`In a mixed equilibrium, each pure strategy played with positive probability earns the same expected payoff.`],
    ],
    propositions: [
      ['Prisoner’s Dilemma', r`Mutual defection is the unique Nash equilibrium although mutual cooperation is better for both: individual and collective rationality differ.`],
      ['Backward induction', r`In a finite game of perfect information, solving from the end gives a subgame-perfect equilibrium.`],
    ],
    theorems: [
      ['Minimax Theorem (von Neumann)', r`In a finite two-player zero-sum game, $\max_x\min_y x^{\mathsf T}Ay = \min_y\max_x x^{\mathsf T}Ay$.`],
      ['Nash’s Existence Theorem', r`Every finite game has at least one Nash equilibrium in mixed strategies.`],
      ['Zermelo’s Theorem', r`In a finite two-player game of perfect information (like chess), one player can force a win or both can force a draw.`],
      ['Gale–Shapley Theorem', r`Every stable-marriage instance has a stable matching, found by the deferred-acceptance algorithm.`],
      ['Arrow’s Impossibility Theorem', r`With three or more options, no ranked voting rule satisfies unanimity, independence of irrelevant alternatives and non-dictatorship together.`],
    ],
  },
};
