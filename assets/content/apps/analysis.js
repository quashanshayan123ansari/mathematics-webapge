// Scope, detailed applications and careers for the Analysis branches.
const r = String.raw;

export default {
  calculus: {
    scope: [
      ['Limits and continuity', r`What it means for a function to approach a value, and functions without jumps.`],
      ['Differential calculus', r`Derivatives as rates of change and slopes; rules for differentiating; tangent lines.`],
      ['Applications of derivatives', r`Optimisation, related rates, curve sketching and linear approximation.`],
      ['Integral calculus', r`Areas, accumulation, antiderivatives and techniques of integration.`],
      ['The Fundamental Theorem', r`The link between differentiation and integration.`],
      ['Series', r`Sequences, infinite series, convergence tests, Taylor and Maclaurin series.`],
    ],
    applications: [
      ['🚀', 'Physics and motion', r`Velocity is the derivative of position and acceleration the derivative of velocity. Newton invented calculus to explain planetary orbits and falling bodies.`, r`A ball thrown up at 20 m/s has height $h = 20t - 4.9t^2$ and peaks when $h' = 20 - 9.8t = 0$, at $t \approx 2.04$ s.`],
      ['📈', 'Economics and business', r`Marginal cost and marginal revenue are derivatives, and profit is maximised where they are equal.`, r`If profit is $P(q) = -2q^2 + 120q - 500$, it peaks at $q = 30$ units.`],
      ['💊', 'Medicine and pharmacology', r`Drug concentrations rise and decay at rates described by derivatives, and total exposure is an integral (area under the curve).`, r`A drug with half-life 6 hours decays as $C(t) = C_0 e^{-0.1155 t}$.`],
      ['🏗', 'Engineering', r`Engineers integrate loads to find bending moments, compute volumes and centres of mass, and design curves for roads and roller coasters.`, r`The volume of a water tank shaped by rotating $y = f(x)$ is $\pi\int f(x)^2\,dx$.`],
      ['🧠', 'Machine learning', r`Training a model means minimising a loss function by following its derivatives (gradients) downhill.`, r`Backpropagation is the chain rule applied through millions of parameters.`],
      ['🌍', 'Population and climate models', r`Growth rates of populations, carbon in the atmosphere and spreading diseases are written as rates of change.`, r`Exponential growth $P' = kP$ gives $P = P_0e^{kt}$; at 2% per year, a population doubles in about 35 years.`],
    ],
    careers: ['Engineers', 'Physicists', 'Economists', 'Data scientists', 'Actuaries', 'Doctors and pharmacologists'],
  },

  'real-analysis': {
    scope: [
      ['The real number system', r`Constructing $\mathbb R$ from $\mathbb Q$, completeness, supremum and infimum.`],
      ['Sequences and series', r`Convergence, Cauchy sequences, limit superior and inferior, tests for series.`],
      ['Continuity', r`$\varepsilon$–$\delta$ continuity, uniform continuity and the big theorems on intervals.`],
      ['Differentiation', r`Rigorous derivatives, the mean value theorem and Taylor’s theorem with remainder.`],
      ['Integration', r`The Riemann integral, its limits, and the move to Lebesgue integration.`],
      ['Sequences of functions', r`Pointwise and uniform convergence, power series and approximation.`],
    ],
    applications: [
      ['✓', 'Correctness of numerical methods', r`Real analysis proves that algorithms for roots, integrals and differential equations actually converge, and how fast.`, r`Error bounds for Taylor polynomials tell a calculator how many terms of $\sin x$ it needs.`],
      ['🧠', 'Machine learning theory', r`Convergence of gradient descent, approximation by neural networks and generalisation bounds are theorems of analysis.`, r`The universal approximation theorem says neural networks can approximate any continuous function on a compact set.`],
      ['📈', 'Economics and finance', r`Existence of equilibria, optimal choices and continuous-time finance depend on completeness, compactness and continuity.`, r`A continuous utility on a compact budget set has a best choice (extreme value theorem).`],
      ['⚛', 'Physics', r`Rigorous foundations for quantum mechanics, statistical mechanics and PDEs need analysis to make limits and infinite sums meaningful.`, r`Showing an infinite series of energy levels converges.`],
      ['📡', 'Signal processing', r`Questions like “when does a Fourier series converge?” are analysis, and their answers shape how signals are sampled and filtered.`, r`Uniform convergence explains why smooth signals are reconstructed without ringing.`],
      ['🎓', 'Foundation for advanced mathematics', r`Measure theory, functional analysis, probability and PDEs are all built on real analysis.`, r`The Lebesgue integral fixes limitations of the Riemann integral discovered in real analysis.`],
    ],
    careers: ['Mathematicians', 'Quantitative analysts', 'Numerical analysts', 'Economists', 'Theoretical physicists'],
  },

  'multivariable-calculus': {
    scope: [
      ['Functions of several variables', r`Surfaces $z = f(x, y)$, level curves and contour plots.`],
      ['Partial derivatives and gradients', r`Rates of change in each direction, the gradient vector and directional derivatives.`],
      ['Optimisation', r`Critical points, the Hessian test, and Lagrange multipliers for constraints.`],
      ['Multiple integrals', r`Double and triple integrals for areas, volumes, mass and probability.`],
      ['Coordinate systems', r`Polar, cylindrical and spherical coordinates and the Jacobian.`],
      ['Linear approximation', r`Tangent planes, the total derivative and the implicit function theorem.`],
    ],
    applications: [
      ['🧠', 'Machine learning', r`A model’s loss depends on millions of parameters. Gradient descent steps against the gradient of this multivariable function.`, r`For $L(w_1, w_2)$, an update is $\mathbf w \leftarrow \mathbf w - \eta\nabla L(\mathbf w)$.`],
      ['🌡', 'Weather and climate', r`Temperature, pressure and wind are functions of position and time; gradients show where heat and air flow.`, r`Wind blows roughly along isobars, perpendicular to the pressure gradient (geostrophic wind).`],
      ['📦', 'Economics and operations', r`Firms maximise profit or minimise cost subject to budgets and resources using Lagrange multipliers.`, r`Maximise output $Q = K^{0.5}L^{0.5}$ subject to $rK + wL = B$.`],
      ['🏗', 'Engineering and physics', r`Centres of mass, moments of inertia and stresses in solids are computed with multiple integrals.`, r`The moment of inertia of a disk, $\iint r^2\,dm = \frac12 MR^2$.`],
      ['🎲', 'Probability', r`Joint distributions of several random variables are integrated over regions to find probabilities.`, r`$P(X + Y \le 1) = \iint_{x + y \le 1} f(x, y)\,dx\,dy$.`],
      ['🗺', 'Terrain and navigation', r`Hikers, drones and robots read slope and steepest-ascent directions from gradients of elevation maps.`, r`On a contour map, the steepest path crosses contour lines at right angles.`],
    ],
    careers: ['Engineers', 'Data scientists', 'Physicists', 'Economists', 'Meteorologists'],
  },

  'vector-calculus': {
    scope: [
      ['Vector fields', r`Assigning a vector to every point: wind, flow, force and electric fields.`],
      ['Divergence and curl', r`Local spreading out and rotation of a field.`],
      ['Line and surface integrals', r`Work along paths and flux through surfaces.`],
      ['The integral theorems', r`Gradient theorem, Green’s, Stokes’ and Gauss’s divergence theorem.`],
      ['Potential theory', r`Conservative fields, scalar and vector potentials.`],
      ['Differential forms', r`The modern language that unifies all the integral theorems.`],
    ],
    applications: [
      ['⚡', 'Electromagnetism', r`Maxwell’s equations, written with divergence and curl, describe electricity, magnetism and light, and underlie all electrical engineering.`, r`Gauss’s law $\nabla \cdot \mathbf E = \rho/\varepsilon_0$ gives the field of a charged sphere.`],
      ['🌊', 'Fluid dynamics', r`Flow of water, air and blood is described by velocity fields; divergence measures compression and curl measures spin (vorticity).`, r`For incompressible water, $\nabla \cdot \mathbf v = 0$.`],
      ['✈', 'Aerodynamics', r`Lift on a wing is related to circulation, a line integral of the velocity field around the wing (Kutta–Joukowski theorem).`, r`Lift per unit span is $L = \rho V \Gamma$, with $\Gamma = \oint \mathbf v \cdot d\mathbf r$.`],
      ['🌀', 'Weather', r`Rotating storms are regions of high vorticity (curl of wind), and convergence of air drives rising and rain.`, r`Meteorologists map vorticity to spot developing cyclones.`],
      ['🎮', 'Graphics and simulation', r`Smoke, fire and water in films and games are simulated by solving vector-field equations on grids.`, r`Fluid solvers project velocity fields to be divergence-free at each time step.`],
      ['🔋', 'Heat and diffusion', r`Heat flux is a vector field $-k\nabla T$, and the divergence theorem turns it into the heat equation.`, r`Designing a heat sink by computing the flux of heat through its surface.`],
    ],
    careers: ['Electrical engineers', 'Aerospace engineers', 'Physicists', 'Meteorologists', 'VFX simulation artists'],
  },

  'complex-analysis': {
    scope: [
      ['Complex numbers and functions', r`Arithmetic, polar form, $e^{i\theta}$ and functions of a complex variable.`],
      ['Holomorphic functions', r`Complex differentiability and the Cauchy–Riemann equations.`],
      ['Contour integration', r`Cauchy’s theorem, integral formula and the residue theorem.`],
      ['Series', r`Taylor and Laurent series, singularities and analytic continuation.`],
      ['Conformal mapping', r`Angle-preserving maps and the Riemann mapping theorem.`],
      ['Riemann surfaces and special functions', r`Multi-valued functions, the zeta and gamma functions.`],
    ],
    applications: [
      ['⚡', 'Electrical engineering', r`AC circuits are analysed with complex impedances; resistors, capacitors and inductors become complex numbers.`, r`An inductor has impedance $Z = i\omega L$, so its current lags the voltage by $90^\circ$.`],
      ['🎛', 'Control and signal processing', r`Laplace and $z$-transforms turn differential equations into algebra; poles in the complex plane decide stability and filter shapes.`, r`A filter is stable when all poles of its transfer function lie inside the unit circle.`],
      ['✈', 'Aerodynamics', r`Conformal maps turn flow around a circle into flow around an aerofoil, which gave the first theory of lift.`, r`The Joukowski map $z + 1/z$ turns circles into wing-shaped profiles.`],
      ['⚛', 'Quantum mechanics', r`Wavefunctions are complex-valued, and complex analysis evaluates the integrals of quantum field theory.`, r`A plane wave is $\psi = e^{i(kx - \omega t)}$.`],
      ['∑', 'Evaluating hard integrals', r`The residue theorem computes real integrals that are very hard by other methods.`, r`$\int_{-\infty}^{\infty} \frac{dx}{1 + x^2} = \pi$ from one residue at $z = i$.`],
      ['🔢', 'Number theory', r`The Riemann zeta function’s complex zeros control the distribution of prime numbers.`, r`The Prime Number Theorem was proved by showing $\zeta(s) \ne 0$ on the line $\operatorname{Re}s = 1$.`],
    ],
    careers: ['Electrical engineers', 'Signal processing engineers', 'Physicists', 'Aerospace engineers', 'Mathematicians'],
  },

  'measure-theory': {
    scope: [
      ['σ-algebras and measures', r`Which sets can be measured and how size behaves under countable unions.`],
      ['Lebesgue measure', r`Length, area and volume extended to very complicated sets.`],
      ['Measurable functions and integration', r`The Lebesgue integral and its convergence theorems.`],
      ['Product measures', r`Fubini–Tonelli and integration in several variables.`],
      ['Differentiation and densities', r`Radon–Nikodym derivatives and the Lebesgue differentiation theorem.`],
      ['Non-measurable sets and paradoxes', r`Vitali sets and the Banach–Tarski paradox.`],
    ],
    applications: [
      ['🎲', 'Probability theory', r`Modern probability is measure theory: events are measurable sets, probabilities are measures, and expectations are Lebesgue integrals.`, r`$\mathbb E[X] = \int_\Omega X\,dP$ works for discrete, continuous and mixed variables at once.`],
      ['📈', 'Mathematical finance', r`Option pricing changes from real-world to risk-neutral probability measures using the Radon–Nikodym derivative (Girsanov’s theorem).`, r`The Black–Scholes price is an expectation under the risk-neutral measure.`],
      ['📡', 'Signal processing', r`$L^2$ spaces of square-integrable signals, built on Lebesgue integration, are the setting for Fourier analysis and filtering.`, r`Energy of a signal $\int |f(t)|^2\,dt$ is finite for any signal in $L^2$.`],
      ['🧠', 'Machine learning theory', r`Learning theory, generative models and optimal transport compare probability measures.`, r`Wasserstein GANs minimise an optimal-transport distance between measures.`],
      ['⚛', 'Statistical and quantum physics', r`Ergodic theory and quantum measurement use measures on phase space and on spectra of operators.`, r`Liouville’s theorem: Hamiltonian flow preserves phase-space volume (measure).`],
      ['🖼', 'Image analysis', r`Area, perimeter and fractal measurements of shapes in images rely on measure-theoretic ideas.`, r`Hausdorff measure gives a size to fractal coastlines.`],
    ],
    careers: ['Probabilists', 'Quantitative analysts', 'Statisticians', 'Mathematicians', 'Machine learning researchers'],
  },

  'functional-analysis': {
    scope: [
      ['Normed and Banach spaces', r`Infinite-dimensional vector spaces with a notion of length and completeness.`],
      ['Hilbert spaces', r`Spaces with inner products such as $L^2$, orthonormal bases and projections.`],
      ['Linear operators', r`Bounded and unbounded operators, adjoints and compact operators.`],
      ['The big theorems', r`Hahn–Banach, uniform boundedness, open mapping and closed graph.`],
      ['Spectral theory', r`Eigenvalues and spectra of operators in infinite dimensions.`],
      ['Distributions and Sobolev spaces', r`Generalised functions and the function spaces for PDEs.`],
    ],
    applications: [
      ['⚛', 'Quantum mechanics', r`States are vectors in a Hilbert space and observables are self-adjoint operators; their spectra are the measurable values.`, r`The energy levels of hydrogen are the eigenvalues of the Hamiltonian operator.`],
      ['🏗', 'Finite element methods', r`Engineers solve PDEs by projecting onto finite-dimensional subspaces of Sobolev spaces; functional analysis guarantees the approximations converge.`, r`Céa’s lemma bounds the finite-element error by the best possible approximation.`],
      ['📡', 'Signal and image processing', r`Signals live in Hilbert spaces; Fourier and wavelet bases give compression and denoising.`, r`JPEG 2000 compresses images using a wavelet basis.`],
      ['🧠', 'Machine learning', r`Kernel methods work in reproducing-kernel Hilbert spaces, and neural networks are studied as operators between function spaces.`, r`Support vector machines find a separating hyperplane in an RKHS.`],
      ['🎛', 'Control theory', r`Systems with infinitely many states (flexible structures, heat flow) are controlled with operator semigroups.`, r`Controlling vibration in a long flexible bridge.`],
      ['📈', 'Optimisation and economics', r`Duality and separation theorems (Hahn–Banach) underlie convex optimisation and prices in economic equilibrium.`, r`Shadow prices in an optimisation problem are elements of a dual space.`],
    ],
    careers: ['Mathematical physicists', 'Applied mathematicians', 'Machine learning researchers', 'Simulation engineers', 'Signal processing engineers'],
  },

  'differential-equations': {
    scope: [
      ['First-order ODEs', r`Separable, linear and exact equations; growth, decay and mixing problems.`],
      ['Higher-order linear ODEs', r`Constant-coefficient equations, oscillations, resonance and damping.`],
      ['Systems and phase portraits', r`Several interacting quantities, equilibria and their stability.`],
      ['Laplace transforms', r`Solving equations with forcing terms, impulses and switches.`],
      ['Nonlinear dynamics', r`Limit cycles, bifurcations and chaos.`],
      ['Numerical solution', r`Euler, Runge–Kutta and stiff solvers.`],
    ],
    applications: [
      ['🦠', 'Epidemiology', r`The SIR model tracks susceptible, infected and recovered people. It predicts peaks, herd immunity and the effect of vaccination.`, r`$S' = -\beta SI$, $I' = \beta SI - \gamma I$, $R' = \gamma I$; an epidemic grows when $R_0 = \beta S_0/\gamma > 1$.`],
      ['🚀', 'Spaceflight', r`Rocket and satellite trajectories come from Newton’s second law, a second-order ODE, solved numerically for mission planning.`, r`$m\ddot{\mathbf r} = -\frac{GMm}{r^3}\mathbf r$ gives elliptical orbits.`],
      ['⚡', 'Electrical circuits', r`Voltages and currents in RLC circuits obey linear ODEs, which is how radios are tuned and filters designed.`, r`$L\ddot q + R\dot q + q/C = V(t)$ resonates at $\omega = 1/\sqrt{LC}$.`],
      ['🐟', 'Ecology', r`Predator–prey and competition models explain population cycles in nature.`, r`Lotka–Volterra equations reproduce the lynx–hare cycles recorded by the Hudson’s Bay Company.`],
      ['💊', 'Pharmacokinetics', r`Compartment models track drugs through blood and tissue to set safe dosing schedules.`, r`$C' = -kC$ plus repeated doses gives a steady-state concentration.`],
      ['🚗', 'Engineering and vehicles', r`Suspensions, bridges and buildings are designed to damp vibrations described by ODEs.`, r`A car suspension is tuned near critical damping $c = 2\sqrt{km}$ to stop bouncing quickly.`],
    ],
    careers: ['Engineers', 'Epidemiologists', 'Physicists', 'Ecologists', 'Control engineers', 'Pharmacologists'],
  },

  'partial-differential-equations': {
    scope: [
      ['Classification', r`Elliptic, parabolic and hyperbolic equations and their very different behaviours.`],
      ['The classical equations', r`Heat, wave, Laplace and Poisson equations.`],
      ['Solution methods', r`Separation of variables, Fourier series and transforms, Green’s functions, characteristics.`],
      ['Nonlinear PDEs', r`Navier–Stokes, shock waves, solitons and reaction–diffusion.`],
      ['Modern theory', r`Weak solutions, Sobolev spaces, regularity and well-posedness.`],
      ['Numerical PDEs', r`Finite differences, finite elements and spectral methods.`],
    ],
    applications: [
      ['🌦', 'Weather forecasting', r`Forecasts solve the equations of fluid flow and thermodynamics for the atmosphere on a global grid every few hours.`, r`The European ECMWF model solves these equations on a grid with spacing of about 9 km.`],
      ['✈', 'Aircraft and car design', r`Computational fluid dynamics solves the Navier–Stokes equations to design wings, engines and car bodies before building prototypes.`, r`Formula 1 teams run thousands of CFD simulations per car.`],
      ['📈', 'Finance', r`The Black–Scholes equation, a PDE related to the heat equation, prices options and other derivatives.`, r`$V_t + \frac12\sigma^2S^2V_{SS} + rSV_S - rV = 0$.`],
      ['🏥', 'Medical imaging', r`CT and MRI reconstruction, ultrasound and modelling heart tissue all rely on PDEs.`, r`MRI is governed by the Bloch equations; CT inverts the Radon transform.`],
      ['🌍', 'Earth science', r`Seismic waves, groundwater flow and ice-sheet dynamics are PDEs; oil exploration inverts the wave equation.`, r`Earthquake waves are modelled with the elastic wave equation.`],
      ['🐆', 'Biology and pattern formation', r`Turing’s reaction–diffusion equations explain stripes, spots and other patterns on animals.`, r`$u_t = D_u\Delta u + f(u, v)$, $v_t = D_v\Delta v + g(u, v)$ produce zebra-like stripes.`],
    ],
    careers: ['CFD engineers', 'Meteorologists', 'Quantitative analysts', 'Geophysicists', 'Biomedical engineers'],
  },

  'fourier-analysis': {
    scope: [
      ['Fourier series', r`Writing periodic functions as sums of sines and cosines.`],
      ['Fourier transform', r`Frequency content of non-periodic signals; inversion and Plancherel.`],
      ['Discrete Fourier transform and FFT', r`Fast algorithms for sampled data.`],
      ['Convolution and filtering', r`How systems modify signals, and why convolution becomes multiplication.`],
      ['Sampling theory', r`Nyquist rate, aliasing and reconstruction.`],
      ['Wavelets and harmonic analysis', r`Localised waves and analysis on groups.`],
    ],
    applications: [
      ['🎵', 'Audio and music', r`MP3 and AAC compress sound by keeping only the frequencies the ear can hear; equalisers and autotune work in the frequency domain.`, r`An MP3 at 128 kbps is about 11 times smaller than CD audio.`],
      ['🖼', 'Image compression', r`JPEG splits an image into $8 \times 8$ blocks and applies a cosine transform, throwing away fine detail you barely see.`, r`A typical photo shrinks 10× with little visible loss.`],
      ['🏥', 'Medical imaging', r`MRI scanners measure the Fourier transform of the body’s signal directly, and an inverse FFT produces the picture.`, r`The raw MRI data is called “k-space”, which is frequency space.`],
      ['📶', 'Wireless communication', r`Wi-Fi, 4G and 5G use OFDM, sending data on many frequencies at once with FFTs.`, r`Wi-Fi 6 uses up to 2048 subcarriers per channel.`],
      ['🔭', 'Science and spectroscopy', r`Chemists identify molecules, and astronomers analyse starlight, from frequency spectra.`, r`FTIR spectrometers use an interferometer and an FFT to measure infrared spectra.`],
      ['🌍', 'Earthquakes and vibrations', r`Engineers find the resonant frequencies of buildings and bridges, and seismologists analyse ground motion by frequency.`, r`Tall buildings are designed so their natural frequencies avoid typical earthquake frequencies.`],
    ],
    careers: ['Audio engineers', 'Communications engineers', 'Medical imaging scientists', 'Signal processing engineers', 'Physicists'],
  },
};
