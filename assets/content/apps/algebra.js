// Scope, detailed applications and careers for the Algebra & Number Theory branches.
const r = String.raw;

export default {
  algebra: {
    scope: [
      ['Expressions and identities', r`Manipulating symbols: expanding, factoring, simplifying and recognising identities such as $(a + b)^2 = a^2 + 2ab + b^2$.`],
      ['Equations and inequalities', r`Solving linear, quadratic and higher-degree equations, simultaneous equations and inequalities.`],
      ['Functions and graphs', r`Linear, quadratic, polynomial, rational, exponential and logarithmic functions and how their graphs behave.`],
      ['Polynomials', r`Roots, factorisation, division, the remainder and factor theorems, and the relation between roots and coefficients.`],
      ['Sequences and series', r`Arithmetic and geometric progressions and their sums, and an introduction to recursion.`],
      ['Bridge to abstract algebra', r`Why the quintic has no formula, leading to groups, rings and fields.`],
    ],
    applications: [
      ['ƒ', 'Physics and every science', r`Natural laws are written as equations, and algebra rearranges them to find the unknown quantity. Scientists solve for time, mass, speed or concentration every day.`, r`From $d = vt$, the time to travel 150 km at 60 km/h is $t = d/v = 2.5$ hours.`],
      ['⚙', 'Engineering and control', r`Polynomials model curves, beams and circuits. In control systems, the roots of a characteristic polynomial decide whether a drone, car or reactor is stable.`, r`A feedback loop is stable when all roots of $s^3 + 4s^2 + 6s + 4$ have negative real parts.`],
      ['▣', 'Computer graphics', r`Ray tracers find where a light ray hits a surface by solving a polynomial equation for the distance along the ray.`, r`A ray meets a sphere where a quadratic $at^2 + bt + c = 0$ has a positive root $t$.`],
      ['¤', 'Economics and business', r`Cost, revenue and profit are algebraic functions of quantity. Break-even points and market equilibria are the solutions of equations.`, r`If cost is $C = 500 + 3q$ and revenue $R = 8q$, break-even is at $q = 100$ units.`],
      ['💊', 'Medicine and chemistry', r`Dosages, dilutions and reaction rates are found by solving proportional and exponential equations.`, r`To dilute a 10% solution to 2%, solve $0.10 \times V_1 = 0.02 \times 500$ for $V_1 = 100$ ml.`],
      ['📱', 'Computer science', r`Algorithms are analysed by solving recurrences, and spreadsheets and programs are algebra with variables.`, r`A binary search on $n$ items needs about $\log_2 n$ steps; for a million items that is 20.`],
    ],
    careers: ['Engineers', 'Economists', 'Programmers', 'Scientists', 'Financial analysts', 'Teachers'],
  },

  'linear-algebra': {
    scope: [
      ['Vectors and vector spaces', r`Vectors, linear combinations, span, linear independence, basis and dimension, in $\mathbb R^n$ and abstract spaces.`],
      ['Matrices and linear maps', r`Matrix arithmetic, transformations, composition, inverses, rank and the four fundamental subspaces.`],
      ['Systems of linear equations', r`Gaussian elimination, row reduction, LU decomposition and when solutions exist or are unique.`],
      ['Determinants', r`Signed volume scaling, invertibility tests and Cramer’s rule.`],
      ['Eigenvalues and eigenvectors', r`Diagonalisation, the spectral theorem, Jordan form and powers of matrices.`],
      ['Inner products and decompositions', r`Orthogonality, projections, least squares, Gram–Schmidt, QR and the singular value decomposition.`],
    ],
    applications: [
      ['▦', '3D graphics and games', r`Every vertex in a game is moved, rotated, scaled and projected onto the screen by $4 \times 4$ matrix multiplications running in parallel on the GPU.`, r`Rotating a point by $\theta$ in the plane multiplies it by $\left(\begin{smallmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{smallmatrix}\right)$.`],
      ['◉', 'Machine learning and AI', r`Neural network layers are matrix multiplications followed by simple non-linear functions. Training and running large language models is mostly linear algebra on enormous matrices.`, r`A layer with 4096 inputs and 4096 outputs is a $4096 \times 4096$ matrix with about 16.8 million weights.`],
      ['⌕', 'Search and ranking', r`Google’s PageRank models a random web surfer and ranks pages by the dominant eigenvector of the link matrix.`, r`The rank vector $\mathbf r$ satisfies $M\mathbf r = \mathbf r$, an eigenvector with eigenvalue 1.`],
      ['ψ', 'Quantum mechanics', r`Quantum states are vectors in a complex vector space and observables are Hermitian matrices whose eigenvalues are the possible measurement results.`, r`A qubit is a unit vector $\alpha|0\rangle + \beta|1\rangle$ with $|\alpha|^2 + |\beta|^2 = 1$.`],
      ['🗜', 'Data compression and analysis', r`The SVD and principal component analysis find the few directions that capture most of the variation in data, used for compression, face recognition and recommendation.`, r`Keeping the top 50 singular values of a $1000 \times 1000$ image stores it with about 10% of the numbers.`],
      ['🏗', 'Engineering simulation', r`Finite-element models of bridges, aircraft and circuits produce systems of millions of linear equations solved by numerical linear algebra.`, r`Kirchhoff’s laws for an electrical network give $A\mathbf x = \mathbf b$ with currents as unknowns.`],
    ],
    careers: ['Machine learning engineers', 'Game and graphics developers', 'Data scientists', 'Physicists', 'Structural engineers', 'Quantitative analysts'],
  },

  'abstract-algebra': {
    scope: [
      ['Group theory', r`Symmetry in the abstract: subgroups, cosets, homomorphisms, quotient groups, group actions and the classification of finite simple groups.`],
      ['Ring theory', r`Structures with addition and multiplication such as $\mathbb Z$, polynomials and matrices; ideals, factorisation and quotient rings.`],
      ['Field theory', r`Fields like $\mathbb Q$, $\mathbb R$, $\mathbb C$ and finite fields $\mathbb F_q$; field extensions and constructibility.`],
      ['Galois theory', r`The symmetry group of a polynomial’s roots, which decides whether the equation can be solved by radicals.`],
      ['Modules and representation theory', r`Groups acting on vector spaces, used throughout physics and chemistry.`],
      ['Universal algebra and lattices', r`Common patterns shared by all algebraic structures.`],
    ],
    applications: [
      ['❖', 'Crystallography and materials', r`Group theory classifies all possible symmetric arrangements of atoms. There are exactly 230 space groups, and every crystal belongs to one.`, r`Table salt has cubic symmetry, space group $Fm\bar3m$.`],
      ['⚛', 'Particle physics', r`Conservation laws come from symmetries, and the Standard Model is built on the symmetry group $SU(3) \times SU(2) \times U(1)$. New particles were predicted from group representations.`, r`Gell-Mann predicted the $\Omega^-$ particle in 1962 from the representations of $SU(3)$.`],
      ['🔒', 'Cryptography', r`RSA works in the group of units modulo $N$; Diffie–Hellman and elliptic-curve cryptography work in cyclic groups where discrete logarithms are hard.`, r`Elliptic-curve signatures in every smartphone use the group of points on a curve over $\mathbb F_p$.`],
      ['▧', 'Error-correcting codes', r`Reed–Solomon and BCH codes are built from polynomials over finite fields. They let QR codes, CDs, satellites and hard drives recover from damage.`, r`A QR code can still be read with up to 30% of it covered.`],
      ['🧪', 'Chemistry and spectroscopy', r`The symmetry group of a molecule predicts which vibrations show up in infrared and Raman spectra, and which orbitals can bond.`, r`Water has symmetry group $C_{2v}$, and all three of its vibrations are infrared active.`],
      ['🧩', 'Puzzles and games', r`The Rubik’s cube is a group with about $4.3 \times 10^{19}$ elements; group theory proved any position can be solved in at most 20 moves.`, r`A move sequence like $R U R^{-1} U^{-1}$ is a commutator, the basic tool of cube solving.`],
    ],
    careers: ['Cryptographers', 'Coding theorists', 'Theoretical physicists', 'Chemists', 'Pure mathematicians'],
  },

  'lie-theory': {
    scope: [
      ['Matrix Lie groups', r`Continuous groups of matrices such as rotations $SO(n)$, unitary groups $U(n)$, $SU(n)$ and rigid motions $SE(3)$.`],
      ['Lie algebras', r`The linearised “infinitesimal” versions of Lie groups, with the bracket $[X, Y] = XY - YX$.`],
      ['Exponential map', r`Passing between the Lie algebra and the group, $e^{X}$, and one-parameter subgroups.`],
      ['Quaternions and spin', r`Unit quaternions as rotations of 3D space and the double cover $SU(2) \to SO(3)$.`],
      ['Classification', r`Root systems, Dynkin diagrams and the complete list of simple Lie algebras.`],
      ['Representation theory', r`How Lie groups act on vector spaces, with applications to quantum mechanics and harmonic analysis.`],
    ],
    applications: [
      ['✈', 'Aerospace and drones', r`Spacecraft, aircraft and drones track their orientation with quaternions, which avoid the “gimbal lock” of Euler angles and are cheap to renormalise.`, r`Apollo’s guidance system had a warning light for approaching gimbal lock; modern flight software uses quaternions instead.`],
      ['🎮', 'Games and animation', r`Character joints and cameras are rotated with quaternions, and smooth in-between frames are computed by spherical linear interpolation (SLERP).`, r`$\operatorname{slerp}(q_0, q_1; t) = q_0(q_0^{-1}q_1)^t$ blends two orientations at constant speed.`],
      ['⚛', 'Physics', r`Spin, angular momentum, the Standard Model and relativity are organised by Lie groups. Particles are classified by representations of these groups.`, r`Electron spin is the 2-dimensional representation of $SU(2)$.`],
      ['🤖', 'Robotics and computer vision', r`Robot poses live in the Lie group $SE(3)$, and optimisation on this group is the standard way to estimate motion from camera and sensor data.`, r`Self-driving cars run SLAM algorithms that optimise trajectories in $SE(3)$.`],
      ['📱', 'Phones and VR headsets', r`Inertial sensors integrate angular velocity through the exponential map to track where your phone or headset is pointing.`, r`Each gyroscope reading $\boldsymbol\omega$ updates the orientation by $q \leftarrow q \cdot \exp(\tfrac12\boldsymbol\omega\,\Delta t)$.`],
      ['∂', 'Differential equations', r`Lie’s original goal: symmetries of an equation reduce its order or solve it outright.`, r`The heat equation’s scaling symmetry leads to the fundamental solution $\frac{1}{\sqrt{4\pi t}}e^{-x^2/4t}$.`],
    ],
    careers: ['Robotics engineers', 'Aerospace engineers', 'Game developers', 'Theoretical physicists', 'Computer vision researchers'],
  },

  'number-theory': {
    scope: [
      ['Elementary number theory', r`Divisibility, primes, gcd, congruences, and the theorems of Fermat, Euler and Wilson.`],
      ['Analytic number theory', r`Using calculus and complex analysis to study the distribution of primes, including the Prime Number Theorem and the Riemann zeta function.`],
      ['Algebraic number theory', r`Number systems beyond the integers, such as $\mathbb Z[i]$, unique factorisation, and class groups.`],
      ['Diophantine equations', r`Integer solutions of equations, from Pythagorean triples to Fermat’s Last Theorem.`],
      ['Elliptic curves and modular forms', r`Deep objects linking number theory, geometry and analysis; central to Wiles’ proof.`],
      ['Computational number theory', r`Fast primality tests, factoring algorithms and discrete logarithms.`],
    ],
    applications: [
      ['🔐', 'Internet security', r`RSA, Diffie–Hellman and elliptic-curve cryptography rest on theorems about primes and modular arithmetic and on the difficulty of factoring and discrete logarithms.`, r`An RSA modulus is a product of two secret primes of about 300 digits each.`],
      ['⌗', 'Hashing and data structures', r`Hash tables, checksums and load balancers use modular arithmetic with prime moduli to spread data evenly.`, r`A simple hash takes $h(k) = k \bmod 1009$ to place a key into one of 1009 buckets.`],
      ['✓', 'Error detection', r`ISBNs, IBANs and credit-card numbers include check digits computed with congruences, catching typing mistakes instantly.`, r`The Luhn algorithm on card numbers detects every single-digit error.`],
      ['🎲', 'Random number generation', r`Pseudo-random generators used in simulations and games are built from modular recurrences with carefully chosen primes.`, r`A linear congruential generator computes $x_{n+1} = (a x_n + c) \bmod m$.`],
      ['📡', 'Signal processing and coding', r`The number-theoretic transform does fast exact convolutions, and finite fields underpin error-correcting codes.`, r`Multiplying huge integers in record $\pi$ computations uses number-theoretic transforms.`],
      ['🗓', 'Calendars and scheduling', r`Days of the week, leap years and round-robin tournaments are modular arithmetic problems.`, r`Zeller’s congruence computes the weekday of any date from a formula mod 7.`],
    ],
    careers: ['Cryptographers', 'Security engineers', 'Pure mathematicians', 'Algorithm designers', 'Blockchain developers'],
  },

  cryptography: {
    scope: [
      ['Classical ciphers', r`Substitution, transposition and polyalphabetic ciphers and how frequency analysis breaks them.`],
      ['Symmetric-key cryptography', r`Block ciphers such as AES, stream ciphers and modes of operation, where both sides share one secret key.`],
      ['Public-key cryptography', r`RSA, Diffie–Hellman and elliptic curves, where anyone can encrypt but only the key holder can decrypt.`],
      ['Hash functions and signatures', r`SHA-2/SHA-3, message authentication codes and digital signatures for integrity and authenticity.`],
      ['Protocols and proofs', r`TLS, zero-knowledge proofs, secret sharing and secure multiparty computation.`],
      ['Post-quantum cryptography', r`Lattice-, code- and hash-based schemes designed to resist quantum computers.`],
    ],
    applications: [
      ['🔒', 'Secure websites (HTTPS)', r`Each HTTPS connection uses elliptic-curve Diffie–Hellman to agree on a fresh key, certificates with signatures to prove the server’s identity, and AES to encrypt the traffic.`, r`The padlock in your browser means a TLS 1.3 handshake has just taken place.`],
      ['✍', 'Digital signatures', r`Software updates, e-passports, legal documents and code repositories are signed so anyone can verify who produced them and that nothing was changed.`, r`Your phone only installs an update whose signature verifies against the manufacturer’s public key.`],
      ['₿', 'Cryptocurrencies and blockchains', r`Bitcoin and Ethereum use elliptic-curve signatures to authorise payments and hash chains to make the transaction history tamper-evident.`, r`Bitcoin uses the curve secp256k1 and the hash SHA-256.`],
      ['💬', 'Private messaging', r`End-to-end encrypted apps use key agreement with “ratcheting”, so that even a stolen key cannot reveal past messages.`, r`The Signal protocol, used by Signal and WhatsApp, derives a new key for every message.`],
      ['💳', 'Payments and banking', r`Chip cards, contactless payments and online banking rely on symmetric encryption and message authentication codes to stop fraud.`, r`An EMV chip produces a one-time cryptogram for each payment so copied card data cannot be reused.`],
      ['🗳', 'Privacy technology', r`Zero-knowledge proofs let you prove a fact without revealing data, and homomorphic encryption lets servers compute on encrypted data.`, r`Proving you are over 18 without revealing your birth date.`],
    ],
    careers: ['Cryptographers', 'Security engineers', 'Penetration testers', 'Blockchain developers', 'Intelligence analysts'],
  },
};
