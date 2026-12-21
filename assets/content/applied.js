const r = String.raw;

export default {
  'chaos-theory': {
    era: '1880s – today',
    figures: 'Poincaré, Lorenz, May, Feigenbaum, Li & Yorke, Smale',
    overview: [
      r`Dynamical systems study how things evolve under a fixed rule. Chaos theory discovered that even **deterministic** rules with no randomness can produce behaviour that is unpredictable in practice, because tiny differences in the starting point grow exponentially.`,
      r`The **logistic map** $x_{n+1} = r x_n(1 - x_n)$, a toy model of population growth, shows the whole story with one parameter. For $r < 3$ the population settles to a fixed value. At $r = 3$ it starts alternating between two values, then four, eight, sixteen: a **period-doubling cascade**. Beyond $r \approx 3.5699$ it becomes chaotic, though windows of order such as period 3 near $r = 3.83$ reappear. The **bifurcation diagram** in the demo plots all long-run values against $r$; the **cobweb plot** traces individual iterations.`,
      r`Remarkably, the ratios between successive period-doubling points converge to the **Feigenbaum constant** $\delta \approx 4.669$, the same for a huge class of systems. Chaos appears in weather, dripping taps, heart rhythms, planetary orbits and electronic circuits, and the attractors of chaotic systems are often fractals.`,
    ],
    ideas: ['Fixed points and stability', 'Bifurcations', 'Period-doubling route to chaos', 'Sensitive dependence on initial conditions', 'Feigenbaum universality', 'Period three implies chaos'],
    formulas: [
      [r`x_{n+1} = r\,x_n(1 - x_n)`, 'Logistic map', 'Population as a fraction of its maximum.'],
      [r`x^* = 1 - \frac1r,\qquad \text{stable iff } |f'(x^*)| = |2 - r| < 1`, 'Fixed point', 'Stable for 1 < r < 3.'],
      [r`\delta = \lim_{n\to\infty}\frac{r_n - r_{n-1}}{r_{n+1} - r_n} = 4.6692\ldots`, 'Feigenbaum constant', 'Universal ratio of period-doubling intervals.'],
      [r`\lambda = \lim_{n\to\infty}\frac1n\sum_{k=0}^{n-1}\ln|f'(x_k)|`, 'Lyapunov exponent', 'Positive λ means chaos.'],
      [r`r_\infty \approx 3.56995`, 'Onset of chaos', 'Where the cascade of period doublings accumulates.'],
    ],
    example: {
      title: 'Finding the 2-cycle',
      problem: r`For $r = 3.2$, find the two values the logistic map alternates between.`,
      steps: [
        r`A 2-cycle satisfies $f(f(x)) = x$ but $f(x) \ne x$.`,
        r`Removing the fixed points from $f(f(x)) - x = 0$ leaves $r^2x^2 - r(r+1)x + (r+1) = 0$.`,
        r`With $r = 3.2$: $10.24x^2 - 13.44x + 4.2 = 0$, so $x = \frac{13.44 \pm\sqrt{180.63 - 172.03}}{20.48}$.`,
        r`$x \approx 0.5130$ or $x \approx 0.7995$.`,
      ],
      answer: r`The population alternates between about 0.513 and 0.799, exactly the values the demo reports at r = 3.2.`,
    },
    history: r`Henri Poincaré discovered chaotic behaviour in the three-body problem in the 1880s. Edward Lorenz rediscovered sensitivity to initial conditions in a weather model in 1961. Robert May’s 1976 paper popularised the logistic map, Li and Yorke proved “period three implies chaos” (1975), and Mitchell Feigenbaum found universal scaling constants in 1975–78.`,
    timeline: [
      ['1890', 'Henri Poincaré', 'Chaos in celestial mechanics.'],
      ['1963', 'Edward Lorenz', 'The butterfly effect.'],
      ['1967', 'Stephen Smale', 'The horseshoe map.'],
      ['1975', 'Li & Yorke', '“Period Three Implies Chaos”.'],
      ['1976', 'Robert May', '“Simple mathematical models with very complicated dynamics”.'],
      ['1978', 'Mitchell Feigenbaum', 'Universal constants of period doubling.'],
    ],
    applications: [
      ['🌦', 'Weather', 'Chaos limits forecasts to about two weeks; ensembles quantify the uncertainty.'],
      ['❤', 'Cardiology', 'Some heart arrhythmias are transitions into chaotic dynamics.'],
      ['🪐', 'Astronomy', 'The orbits of planets and asteroids are chaotic over millions of years.'],
      ['🔐', 'Secure communication', 'Synchronised chaotic circuits can mask signals.'],
    ],
  },

  'numerical-analysis': {
    era: 'c. 1700 BC – today',
    figures: 'Babylonians, Newton, Raphson, Gauss, Runge, von Neumann',
    overview: [
      r`Most equations in science cannot be solved with a formula, so we compute approximate answers. Numerical analysis designs these algorithms and proves how accurate, stable and fast they are.`,
      r`**Newton’s method** for solving $f(x) = 0$ is a classic: start with a guess, follow the tangent line down to the $x$-axis, and repeat. Near a simple root it converges **quadratically**: the number of correct digits roughly doubles at every step, as the demo’s table shows. But a bad starting point can send it far away or trap it in a cycle; try the “cycles from 0” function.`,
      r`The field covers solving linear systems, finding eigenvalues, interpolation, numerical integration, differential equation solvers and optimisation. A central concern is **error**: rounding errors from finite-precision arithmetic, truncation errors from approximating infinite processes, and the **conditioning** of a problem, which measures how much errors can be amplified.`,
    ],
    ideas: ['Iterative methods', 'Newton’s method and quadratic convergence', 'Floating-point arithmetic', 'Conditioning and stability', 'Numerical integration', 'Interpolation'],
    formulas: [
      [r`x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}`, 'Newton’s method', 'Follow the tangent line to the axis.'],
      [r`|e_{n+1}| \approx \frac{|f''(r)|}{2|f'(r)|}\,|e_n|^2`, 'Quadratic convergence', 'The error is squared each step near a simple root.'],
      [r`\int_a^b f \approx \frac{h}{3}\big(f_0 + 4f_1 + 2f_2 + \cdots + 4f_{n-1} + f_n\big)`, 'Simpson’s rule', 'Error shrinks like h⁴.'],
      [r`\kappa(A) = \|A\|\,\|A^{-1}\|`, 'Condition number', 'How much relative errors can grow when solving Ax = b.'],
      [r`\varepsilon_{\text{mach}} = 2^{-52} \approx 2.2\times10^{-16}`, 'Machine epsilon', 'Precision of double-precision floating point.'],
    ],
    example: {
      title: 'Computing √2 with Newton’s method',
      problem: r`Apply Newton’s method to $f(x) = x^2 - 2$ starting at $x_0 = 1$.`,
      steps: [
        r`The update is $x_{n+1} = x_n - \frac{x_n^2 - 2}{2x_n} = \frac12\Big(x_n + \frac{2}{x_n}\Big)$.`,
        r`$x_1 = 1.5$, $x_2 = 1.41\overline{6}$.`,
        r`$x_3 = 1.414215686\ldots$ (5 correct decimals).`,
        r`$x_4 = 1.41421356237469\ldots$ (11 correct decimals).`,
      ],
      answer: r`Correct digits roughly double each step. This is the Babylonian method, used for nearly 4000 years.`,
    },
    history: r`Babylonian tablets (c. 1700 BC) compute √2 to six decimal places. Newton described his method in 1669 and Raphson simplified it in 1690. Gauss developed elimination and quadrature, and Runge and Kutta created ODE solvers around 1900. With electronic computers, von Neumann and Goldstine (1947) and Wilkinson analysed rounding errors, founding modern numerical analysis.`,
    timeline: [
      ['c. 1700 BC', 'Babylonians', 'YBC 7289 tablet: √2 ≈ 1.414213.'],
      ['1669', 'Isaac Newton', 'Newton’s method.'],
      ['1814', 'Carl Friedrich Gauss', 'Gaussian quadrature.'],
      ['1947', 'von Neumann & Goldstine', 'Error analysis of matrix inversion.'],
      ['1985', 'IEEE 754', 'Floating-point arithmetic standard.'],
    ],
    applications: [
      ['🌍', 'Climate models', 'Trillions of operations solve discretised physics equations.'],
      ['🚗', 'Engineering', 'Crash tests and bridge designs are simulated with finite elements.'],
      ['🎮', 'Graphics and games', 'Physics engines integrate motion numerically every frame.'],
      ['🧠', 'AI', 'Training neural networks is large-scale numerical optimisation in floating point.'],
    ],
  },

  optimization: {
    era: '1600s – today',
    figures: 'Fermat, Lagrange, Cauchy, Kantorovich, Dantzig, Karmarkar',
    overview: [
      r`Optimisation finds the best choice among many: the cheapest route, the strongest design, the model that best fits the data. Mathematically, we minimise an **objective function** $f(\mathbf x)$, possibly subject to constraints.`,
      r`**Gradient descent** is the workhorse: from the current point, take a step downhill, opposite to the gradient: $\mathbf x_{n+1} = \mathbf x_n - \eta\nabla f(\mathbf x_n)$. The **learning rate** $\eta$ matters: too small and progress crawls; too large and the steps overshoot and oscillate. **Momentum** lets the ball build up speed through flat regions. In the demo, balls dropped on a bumpy landscape often get stuck in **local minima** instead of the global one.`,
      r`**Convex** problems, shaped like a single bowl, have no false minima and can be solved reliably even with millions of variables; linear programming is the most famous case. Non-convex problems, like training neural networks, are harder, yet gradient methods with momentum work astonishingly well in practice.`,
    ],
    ideas: ['Objective functions and constraints', 'Gradient descent', 'Learning rate and momentum', 'Local vs global minima', 'Convexity', 'Linear programming'],
    formulas: [
      [r`\mathbf x_{n+1} = \mathbf x_n - \eta\,\nabla f(\mathbf x_n)`, 'Gradient descent', 'Step downhill with learning rate η.'],
      [r`\mathbf v_{n+1} = \beta\mathbf v_n - \eta\nabla f(\mathbf x_n),\quad \mathbf x_{n+1} = \mathbf x_n + \mathbf v_{n+1}`, 'Momentum', 'Accumulates velocity like a heavy ball.'],
      [r`\nabla f(\mathbf x^*) = \mathbf 0,\quad \nabla^2 f(\mathbf x^*) \succ 0`, 'Optimality conditions', 'Zero gradient and positive-definite Hessian at a strict local minimum.'],
      [r`f(\lambda\mathbf x + (1-\lambda)\mathbf y) \le \lambda f(\mathbf x) + (1-\lambda)f(\mathbf y)`, 'Convexity', 'Every local minimum of a convex function is global.'],
      [r`\min\ \mathbf c^{\mathsf T}\mathbf x\ \ \text{s.t.}\ A\mathbf x \le \mathbf b,\ \mathbf x \ge 0`, 'Linear program', 'Solved by the simplex or interior-point methods.'],
      [r`f(x, y) = (1 - x)^2 + 100(y - x^2)^2`, 'Rosenbrock function', 'A curved valley that is easy to find and slow to follow.'],
    ],
    example: {
      title: 'Gradient descent on a parabola',
      problem: r`Minimise $f(x) = x^2$ starting at $x_0 = 10$ with learning rate $\eta$.`,
      steps: [
        r`$f'(x) = 2x$, so $x_{n+1} = x_n - 2\eta x_n = (1 - 2\eta)x_n$.`,
        r`With $\eta = 0.1$: $x_n = 10\cdot 0.8^n$, which converges to 0.`,
        r`With $\eta = 0.9$: factor $-0.8$; it overshoots back and forth but still converges.`,
        r`With $\eta = 1.1$: factor $-1.2$; it diverges. Convergence needs $0 < \eta < 1$.`,
      ],
      answer: r`The learning rate must be below $2/L$ where $L$ is the curvature (here $L = 2$). Try large η in the demo.`,
    },
    history: r`Fermat found extrema by setting derivatives to zero (1630s), Lagrange handled constraints (1788) and Cauchy proposed gradient descent in 1847. Kantorovich (1939) and Dantzig (1947, simplex method) created linear programming for planning and logistics. Karmarkar’s 1984 interior-point method and Nesterov’s accelerated gradients (1983) shaped modern optimisation, now central to machine learning.`,
    timeline: [
      ['1636', 'Pierre de Fermat', 'Maxima and minima via tangents.'],
      ['1847', 'Augustin-Louis Cauchy', 'Method of steepest descent.'],
      ['1947', 'George Dantzig', 'Simplex method for linear programming.'],
      ['1983', 'Yurii Nesterov', 'Accelerated gradient method.'],
      ['2014', 'Kingma & Ba', 'Adam optimiser for deep learning.'],
    ],
    applications: [
      ['🧠', 'Deep learning', 'Every neural network is trained by gradient-based optimisation.'],
      ['🚚', 'Logistics', 'Airlines and delivery companies solve huge linear and integer programs.'],
      ['💼', 'Finance', 'Portfolio optimisation balances return against risk.'],
      ['🏗', 'Engineering design', 'Shape and topology optimisation produce lighter, stronger structures.'],
    ],
  },

  'game-theory': {
    era: '1928 – today',
    figures: 'von Neumann, Morgenstern, Nash, Maynard Smith, Shapley, Schelling',
    overview: [
      r`Game theory studies strategic decisions, where each player’s best choice depends on what the others do. A **game** specifies the players, their possible strategies and their **payoffs** for every combination of choices.`,
      r`A **Nash equilibrium** is a set of strategies where nobody can gain by changing only their own choice. In the demo, a 2×2 game is shown as a square of **mixed strategies**: $p$ is the probability the row player picks the first option and $q$ the column player’s. The pink and green lines are each player’s **best responses**, and where they cross (gold) are the equilibria. In the **Prisoner’s Dilemma**, both players defecting is the only equilibrium, even though both would be better off cooperating. **Matching Pennies** has no pure equilibrium, only a mixed one at 50/50.`,
      r`Nash proved in 1950 that every finite game has at least one equilibrium, possibly in mixed strategies. The purple particles follow **replicator dynamics**, a model of learning or evolution in which strategies that do better than average spread. In the Stag Hunt they flow to one of two equilibria depending on where they start.`,
    ],
    ideas: ['Players, strategies, payoffs', 'Dominant strategies', 'Nash equilibrium', 'Mixed strategies', 'Zero-sum games and minimax', 'Evolutionary game theory'],
    formulas: [
      [r`u_i(s_i^*, s_{-i}^*) \ge u_i(s_i, s_{-i}^*)\quad \forall s_i`, 'Nash equilibrium', 'No player gains by deviating alone.'],
      [r`\max_{x}\min_{y} x^{\mathsf T}Ay = \min_{y}\max_{x} x^{\mathsf T}Ay`, 'Minimax theorem', 'Zero-sum games have a value (von Neumann, 1928).'],
      [r`\dot p = p(1-p)\big(u(\text{A}) - u(\text{B})\big)`, 'Replicator dynamics', 'Strategies grow in proportion to how much they beat the alternative.'],
      [r`q^* = \frac{a_{22} - a_{12}}{a_{11} - a_{12} - a_{21} + a_{22}}`, 'Mixed equilibrium (2×2)', 'The column mix that makes the row player indifferent.'],
      [r`\phi_i = \sum_{S \not\ni i}\frac{|S|!\,(n - |S| - 1)!}{n!}\big(v(S\cup\{i\}) - v(S)\big)`, 'Shapley value', 'A fair division of a coalition’s gains.'],
    ],
    example: {
      title: 'The Prisoner’s Dilemma',
      problem: r`Payoffs (row, column): both cooperate (3, 3); you defect while they cooperate (5, 0); both defect (1, 1). What will rational players do?`,
      steps: [
        r`If the other cooperates, defecting gives 5 instead of 3.`,
        r`If the other defects, defecting gives 1 instead of 0.`,
        r`So defecting is better whatever the other does: it is a **dominant strategy** for both.`,
        r`The unique Nash equilibrium is (Defect, Defect) with payoffs (1, 1), worse for both than (3, 3).`,
      ],
      answer: r`Individually rational choices lead to a collectively bad outcome. Repetition can restore cooperation (tit-for-tat).`,
    },
    history: r`John von Neumann proved the minimax theorem in 1928, and with Oskar Morgenstern published “Theory of Games and Economic Behavior” in 1944. John Nash introduced his equilibrium in 1950. The Prisoner’s Dilemma was devised at RAND the same year. John Maynard Smith applied game theory to evolution in the 1970s, and Robert Axelrod’s tournaments showed how cooperation can evolve. Several Nobel Prizes in economics have gone to game theorists.`,
    timeline: [
      ['1928', 'John von Neumann', 'Minimax theorem.'],
      ['1944', 'von Neumann & Morgenstern', '“Theory of Games and Economic Behavior”.'],
      ['1950', 'John Nash', 'Nash equilibrium (Nobel Prize 1994).'],
      ['1973', 'Maynard Smith & Price', 'Evolutionarily stable strategies.'],
      ['1984', 'Robert Axelrod', '“The Evolution of Cooperation”.'],
    ],
    applications: [
      ['🏛', 'Economics and auctions', 'Spectrum auctions and online ad auctions are designed with game theory.'],
      ['🧬', 'Evolutionary biology', 'Animal conflicts, altruism and signalling are modelled as games.'],
      ['🌐', 'Networks and security', 'Routing, congestion and cyber-defence involve strategic agents.'],
      ['🤝', 'Matching markets', 'The Gale–Shapley algorithm assigns doctors to hospitals and students to schools.'],
    ],
  },
};
