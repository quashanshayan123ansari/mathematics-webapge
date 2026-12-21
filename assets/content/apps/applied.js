// Scope, detailed applications and careers for the Applied Mathematics branches.
const r = String.raw;

export default {
  'chaos-theory': {
    scope: [
      ['Discrete dynamical systems', r`Iterated maps such as the logistic map, orbits, fixed points and cycles.`],
      ['Continuous dynamical systems', r`Flows from differential equations, phase space and attractors.`],
      ['Stability and bifurcations', r`How behaviour changes as parameters vary; period doubling and routes to chaos.`],
      ['Chaos and sensitivity', r`Lyapunov exponents, the butterfly effect and strange attractors.`],
      ['Ergodic theory', r`Long-run statistical behaviour of dynamical systems.`],
      ['Hamiltonian dynamics', r`Conservative systems, KAM theory and celestial mechanics.`],
    ],
    applications: [
      ['🌦', 'Weather and climate', r`The atmosphere is chaotic, which limits detailed forecasts to about two weeks. Forecasters run ensembles to measure the uncertainty.`, r`Lorenz found that rounding 0.506127 to 0.506 in his model gave a completely different forecast.`],
      ['🪐', 'Celestial mechanics', r`The solar system is chaotic over millions of years, and spacecraft use chaotic dynamics to travel on very little fuel.`, r`Japan’s Hiten probe reached the Moon in 1991 using a low-energy chaotic transfer.`],
      ['❤', 'Medicine', r`Heart rhythms and brain activity show chaotic dynamics; changes in this behaviour can signal arrhythmias or seizures.`, r`Defibrillators and pacemaker research use nonlinear dynamics to control irregular heartbeats.`],
      ['🐟', 'Ecology', r`Simple population models like the logistic map show that animal populations can fluctuate chaotically without outside causes.`, r`Robert May’s 1976 paper showed $x_{n+1} = rx_n(1 - x_n)$ becomes chaotic for $r$ above about 3.57.`],
      ['🔐', 'Secure communication and random numbers', r`Chaotic circuits can generate random-looking signals for encryption and random numbers.`, r`Chua’s circuit is a simple electronic circuit that behaves chaotically.`],
      ['⚙', 'Engineering', r`Engineers analyse when machines, structures and lasers become unstable and chaotic, and design control to prevent it.`, r`The OGY method stabilises a chaotic system with tiny, well-timed nudges.`],
    ],
    careers: ['Meteorologists', 'Physicists', 'Aerospace engineers', 'Ecologists', 'Biomedical researchers'],
  },

  'numerical-analysis': {
    scope: [
      ['Floating-point arithmetic', r`How computers represent real numbers and how rounding errors grow.`],
      ['Root finding', r`Bisection, Newton’s method, secant method and their convergence.`],
      ['Interpolation and approximation', r`Polynomials, splines, least squares and Chebyshev approximation.`],
      ['Numerical integration and differentiation', r`Trapezoidal, Simpson and Gaussian quadrature; finite differences.`],
      ['Numerical linear algebra', r`Solving large linear systems, eigenvalue algorithms, iterative methods.`],
      ['ODE and PDE solvers', r`Runge–Kutta, multistep, finite-difference and finite-element methods; stability.`],
    ],
    applications: [
      ['🌦', 'Weather and climate prediction', r`Supercomputers solve the equations of the atmosphere and oceans numerically. The choice of method decides accuracy and stability.`, r`Climate models run for weeks on thousands of processors to simulate a century.`],
      ['🚗', 'Car and aircraft engineering', r`Crash tests, aerodynamics and engine design are simulated with finite-element and finite-volume methods before anything is built.`, r`A virtual crash test simulates millions of elements in a few milliseconds of impact.`],
      ['🎬', 'Films and games', r`Cloth, hair, water and explosions are produced by numerical solvers that must be fast and stable.`, r`Physics engines often use the semi-implicit Euler method because it stays stable.`],
      ['📈', 'Finance', r`Option prices and risk measures are computed with finite differences, Monte Carlo simulation and numerical optimisation.`, r`Banks run millions of Monte Carlo paths overnight to estimate risk.`],
      ['🧠', 'Machine learning', r`Training uses numerical optimisation and linear algebra, and low-precision arithmetic makes it faster.`, r`Many models are trained in 16-bit or 8-bit floating point to save memory.`],
      ['🚀', 'Space missions', r`Trajectories are found by integrating orbits numerically with very high accuracy.`, r`The first Ariane 5 rocket was lost in 1996 when converting a 64-bit floating-point number to a 16-bit integer overflowed.`],
    ],
    careers: ['Simulation engineers', 'Scientific programmers', 'Quantitative analysts', 'Climate scientists', 'HPC engineers'],
  },

  optimization: {
    scope: [
      ['Unconstrained optimisation', r`Finding minima with derivatives, gradient descent and Newton’s method.`],
      ['Constrained optimisation', r`Lagrange multipliers, KKT conditions and penalty methods.`],
      ['Linear programming', r`Optimising linear objectives over polytopes; the simplex and interior-point methods.`],
      ['Convex optimisation', r`Problems where every local optimum is global, with efficient algorithms.`],
      ['Integer and combinatorial optimisation', r`Choosing among discrete options: scheduling, routing, knapsack.`],
      ['Stochastic and heuristic methods', r`Stochastic gradient descent, simulated annealing, genetic algorithms.`],
    ],
    applications: [
      ['🧠', 'Training AI models', r`Every neural network is trained by minimising a loss function with stochastic gradient descent or variants like Adam.`, r`Large language models are trained by optimising billions of parameters over trillions of words.`],
      ['✈', 'Airlines and transport', r`Airlines use integer programming to schedule flights, aircraft and crews, saving hundreds of millions each year.`, r`Crew scheduling assigns thousands of pilots to flights while respecting rest rules.`],
      ['🏭', 'Manufacturing and supply chains', r`Linear programming decides what to produce, where to store it and how to ship it at lowest cost.`, r`Oil refineries use linear programs to choose the best mix of products.`],
      ['📈', 'Finance', r`Portfolio optimisation chooses investments to balance expected return against risk.`, r`Markowitz minimises $\mathbf w^{\mathsf T}\Sigma\mathbf w$ subject to a target return $\boldsymbol\mu^{\mathsf T}\mathbf w = R$.`],
      ['⚡', 'Energy grids', r`Grid operators solve optimisation problems every few minutes to decide which power stations run and how much they produce.`, r`Economic dispatch minimises fuel cost while meeting demand.`],
      ['🏗', 'Engineering design', r`Topology optimisation designs lightweight parts by removing material that carries no load.`, r`Aircraft brackets designed this way are often lighter yet just as strong.`],
    ],
    careers: ['Operations researchers', 'Machine learning engineers', 'Supply-chain analysts', 'Quantitative analysts', 'Design engineers'],
  },

  'game-theory': {
    scope: [
      ['Strategic-form games', r`Players, strategies, payoffs and Nash equilibrium.`],
      ['Zero-sum games', r`Pure conflict, mixed strategies and the minimax theorem.`],
      ['Extensive-form games', r`Sequential moves, game trees, backward induction and subgame perfection.`],
      ['Cooperative games', r`Coalitions, the core and the Shapley value.`],
      ['Evolutionary game theory', r`Strategies spreading in populations; evolutionarily stable strategies.`],
      ['Mechanism design', r`Designing rules (auctions, voting, markets) so that self-interest gives good outcomes.`],
    ],
    applications: [
      ['💰', 'Auctions', r`Governments sell radio spectrum with auctions designed by game theorists, raising tens of billions.`, r`Milgrom and Wilson won the 2020 Nobel Prize for designing spectrum auctions.`],
      ['🏥', 'Matching markets', r`Stable-matching algorithms assign doctors to hospitals, students to schools and kidney donors to patients.`, r`The US National Resident Matching Program uses a variant of the Gale–Shapley algorithm.`],
      ['🏢', 'Economics and business', r`Firms use game theory to set prices, decide whether to enter markets and negotiate.`, r`Two petrol stations on the same road face a Bertrand price-competition game.`],
      ['🌍', 'Politics and international relations', r`Arms races, climate agreements and voting are analysed as strategic games.`, r`Nuclear deterrence was studied as a game of “mutually assured destruction”.`],
      ['🦌', 'Biology and evolution', r`Animal conflicts, cooperation and signalling evolve as if animals play games; evolutionarily stable strategies predict outcomes.`, r`The Hawk–Dove game explains why most animal contests are settled by display, not fighting.`],
      ['🤖', 'AI and computer science', r`Poker and Go programs, online advertising auctions and network routing are designed with game theory.`, r`The poker AI Libratus beat top professionals in 2017 by approximating a Nash equilibrium.`],
    ],
    careers: ['Economists', 'Policy analysts', 'Auction and market designers', 'AI researchers', 'Evolutionary biologists'],
  },
};
