// Notable people and key results for the Algebra & Number Theory branches.
const r = String.raw;

export default {
  algebra: {
    people: [
      ['Diophantus', 'c. 200–284', r`Wrote “Arithmetica”, introducing symbols for unknowns and powers.`],
      ['al-Khwārizmī', 'c. 780–850', r`Systematic solution of linear and quadratic equations; the word “algebra” comes from his “al-jabr”.`],
      ['Omar Khayyam', '1048–1131', r`Solved cubic equations geometrically by intersecting conic sections.`],
      ['Gerolamo Cardano', '1501–1576', r`Published the general solutions of cubic and quartic equations in “Ars Magna” (1545).`],
      ['François Viète', '1540–1603', r`Used letters for unknowns and coefficients, creating symbolic algebra; discovered Vieta’s formulas.`],
      ['Carl Friedrich Gauss', '1777–1855', r`Gave the first widely accepted proof of the Fundamental Theorem of Algebra (1799).`],
      ['Niels Henrik Abel', '1802–1829', r`Proved that the general quintic equation cannot be solved by radicals.`],
    ],
    axioms: [
      ['Field axioms', r`Addition and multiplication are associative and commutative, have identities $0$ and $1$, every $a$ has $-a$, every $a \ne 0$ has $a^{-1}$, and $a(b + c) = ab + ac$.`],
      ['Order axioms', r`If $a < b$ then $a + c < b + c$; if $a < b$ and $c > 0$ then $ac < bc$.`],
    ],
    postulates: [
      ['Equality rules (Euclid’s common notions)', r`Things equal to the same thing are equal to each other; if equals are added to (or subtracted from) equals, the results are equal. This justifies “doing the same to both sides”.`],
    ],
    definitions: [
      ['Polynomial', r`An expression $a_n x^n + \dots + a_1 x + a_0$; its degree is the largest $n$ with $a_n \ne 0$.`],
      ['Root', r`A number $r$ with $p(r) = 0$.`],
      ['Discriminant', r`For $ax^2 + bx + c$, $\Delta = b^2 - 4ac$; its sign tells how many real roots there are.`],
      ['Multiplicity', r`$r$ is a root of multiplicity $m$ if $(x - r)^m$ divides $p$ but $(x - r)^{m+1}$ does not.`],
    ],
    lemmas: [
      ['Factor theorem', r`$p(a) = 0$ exactly when $(x - a)$ is a factor of $p(x)$.`],
      ['Remainder theorem', r`The remainder when $p(x)$ is divided by $x - a$ is $p(a)$.`],
    ],
    propositions: [
      ['Vieta’s formulas', r`If $ax^2 + bx + c$ has roots $x_1, x_2$, then $x_1 + x_2 = -b/a$ and $x_1 x_2 = c/a$.`],
      ['Rational root test', r`Any rational root $p/q$ (in lowest terms) of an integer polynomial has $p \mid a_0$ and $q \mid a_n$.`],
      ['Complex conjugate roots', r`If a real polynomial has root $a + bi$, it also has root $a - bi$.`],
    ],
    theorems: [
      ['Fundamental Theorem of Algebra', r`Every non-constant polynomial with complex coefficients has a complex root, so a degree-$n$ polynomial has exactly $n$ roots with multiplicity.`],
      ['Abel–Ruffini Theorem', r`There is no general formula in radicals for the roots of polynomials of degree $5$ or higher.`],
      ['Descartes’ Rule of Signs', r`The number of positive real roots is the number of sign changes in the coefficients, or less than it by an even number.`],
      ['Binomial Theorem', r`$(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k$.`],
    ],
  },

  'linear-algebra': {
    people: [
      ['Gottfried Leibniz', '1646–1716', r`First used determinants to solve systems of linear equations.`],
      ['Gabriel Cramer', '1704–1752', r`Cramer’s rule for solving square linear systems with determinants.`],
      ['Carl Friedrich Gauss', '1777–1855', r`Gaussian elimination and the method of least squares.`],
      ['Hermann Grassmann', '1809–1877', r`Introduced vector spaces of any dimension, linear independence and the exterior product.`],
      ['Arthur Cayley', '1821–1895', r`Created matrix algebra and the Cayley–Hamilton theorem.`],
      ['James Joseph Sylvester', '1814–1897', r`Coined the word “matrix” and proved the law of inertia for quadratic forms.`],
      ['Giuseppe Peano', '1858–1932', r`Gave the first modern axiomatic definition of a vector space (1888).`],
    ],
    axioms: [
      ['Vector space axioms', r`Vector addition is associative and commutative with a zero vector and inverses; scalars act with $a(\mathbf u + \mathbf v) = a\mathbf u + a\mathbf v$, $(a + b)\mathbf v = a\mathbf v + b\mathbf v$, $(ab)\mathbf v = a(b\mathbf v)$, $1\mathbf v = \mathbf v$.`],
      ['Inner product axioms', r`$\langle \mathbf u, \mathbf v \rangle$ is linear in each slot, symmetric, and $\langle \mathbf v, \mathbf v \rangle > 0$ for $\mathbf v \ne 0$.`],
    ],
    postulates: [
      ['Linearity', r`A map $T$ is linear when $T(a\mathbf u + b\mathbf v) = aT(\mathbf u) + bT(\mathbf v)$. Everything in the subject is built on this single assumption.`],
    ],
    definitions: [
      ['Linear independence', r`Vectors $\mathbf v_1, \dots, \mathbf v_k$ are independent if $\sum c_i \mathbf v_i = 0$ forces all $c_i = 0$.`],
      ['Basis and dimension', r`A basis is an independent spanning set; every basis of a space has the same size, its dimension.`],
      ['Eigenvector', r`A non-zero $\mathbf v$ with $A\mathbf v = \lambda \mathbf v$; $\lambda$ is its eigenvalue.`],
      ['Kernel and image', r`$\ker A = \{\mathbf x : A\mathbf x = 0\}$ and $\operatorname{im} A = \{A\mathbf x\}$.`],
    ],
    lemmas: [
      ['Steinitz exchange lemma', r`If $k$ vectors are independent in a space spanned by $m$ vectors, then $k \le m$. This makes dimension well defined.`],
      ['Schur’s lemma (triangularization)', r`Every complex square matrix is unitarily similar to an upper triangular matrix.`],
    ],
    propositions: [
      ['Product of determinants', r`$\det(AB) = \det A \det B$, so $A$ is invertible exactly when $\det A \ne 0$.`],
      ['Distinct eigenvalues', r`Eigenvectors for distinct eigenvalues are linearly independent.`],
      ['Cauchy–Schwarz inequality', r`$|\langle \mathbf u, \mathbf v \rangle| \le \|\mathbf u\| \, \|\mathbf v\|$.`],
    ],
    theorems: [
      ['Rank–Nullity Theorem', r`For $A : V \to W$, $\dim \ker A + \operatorname{rank} A = \dim V$.`],
      ['Spectral Theorem', r`A real symmetric matrix has an orthonormal basis of eigenvectors: $A = Q\Lambda Q^{\mathsf T}$.`],
      ['Cayley–Hamilton Theorem', r`Every square matrix satisfies its own characteristic polynomial: $p_A(A) = 0$.`],
      ['Singular Value Decomposition', r`Every matrix factors as $A = U\Sigma V^{\mathsf T}$ with $U, V$ orthogonal and $\Sigma$ diagonal and non-negative.`],
      ['Invertible Matrix Theorem', r`For square $A$: invertible ⇔ $\det A \ne 0$ ⇔ $\ker A = \{0\}$ ⇔ columns form a basis ⇔ $0$ is not an eigenvalue.`],
    ],
  },

  'abstract-algebra': {
    people: [
      ['Évariste Galois', '1811–1832', r`Linked solvability of polynomial equations to groups of permutations of their roots, creating Galois theory.`],
      ['Augustin-Louis Cauchy', '1789–1857', r`Developed permutation groups and proved Cauchy’s theorem on elements of prime order.`],
      ['Arthur Cayley', '1821–1895', r`Gave the first abstract definition of a group (1854).`],
      ['Camille Jordan', '1838–1922', r`Wrote the first book on group theory and proved the Jordan–Hölder theorem.`],
      ['Ludwig Sylow', '1832–1918', r`Proved the Sylow theorems on subgroups of prime-power order.`],
      ['Emmy Noether', '1882–1935', r`Founded modern abstract algebra: rings, ideals and the isomorphism theorems.`],
      ['Emil Artin', '1898–1962', r`Reformulated Galois theory in linear-algebra language and studied Artinian rings.`],
    ],
    axioms: [
      ['Group axioms', r`A set $G$ with an operation that is associative, has an identity $e$ ($eg = ge = g$), and gives every $g$ an inverse $g^{-1}$.`],
      ['Ring axioms', r`An abelian group under $+$, an associative multiplication, and the distributive laws $a(b + c) = ab + ac$, $(a + b)c = ac + bc$.`],
      ['Field axioms', r`A commutative ring with $1 \ne 0$ in which every non-zero element has a multiplicative inverse.`],
    ],
    postulates: [
      ['Closure', r`Combining any two elements of a group (or ring) gives another element of the same set: the operation never leaves the structure.`],
    ],
    definitions: [
      ['Subgroup', r`A subset $H \le G$ that is itself a group under the same operation.`],
      ['Normal subgroup', r`$N \trianglelefteq G$ if $gNg^{-1} = N$ for all $g$; exactly these allow a quotient group $G/N$.`],
      ['Homomorphism', r`A map with $\varphi(ab) = \varphi(a)\varphi(b)$; its kernel is $\{g : \varphi(g) = e\}$.`],
      ['Ideal', r`A subring $I$ with $rI \subseteq I$ for every ring element $r$; quotient rings are $R/I$.`],
      ['Order of an element', r`The smallest $n > 0$ with $g^n = e$.`],
    ],
    lemmas: [
      ['Burnside’s Lemma', r`The number of orbits of a finite group acting on a set is $\frac{1}{|G|} \sum_{g} |\mathrm{Fix}(g)|$.`],
      ['Gauss’s Lemma', r`A product of primitive integer polynomials is primitive; hence irreducible over $\mathbb Z$ means irreducible over $\mathbb Q$.`],
      ['Schur’s Lemma', r`Any homomorphism between irreducible representations is zero or an isomorphism.`],
    ],
    propositions: [
      ['Uniqueness of identity and inverses', r`A group has exactly one identity, and each element exactly one inverse.`],
      ['Orbit–Stabilizer', r`For a group acting on a set, $|G| = |\mathrm{Orb}(x)| \cdot |\mathrm{Stab}(x)|$.`],
      ['Eisenstein’s criterion', r`If a prime $p$ divides all coefficients except the leading one and $p^2 \nmid a_0$, the polynomial is irreducible over $\mathbb Q$.`],
    ],
    theorems: [
      ['Lagrange’s Theorem', r`For a finite group, the order of every subgroup divides $|G|$.`],
      ['Cayley’s Theorem', r`Every group is isomorphic to a group of permutations.`],
      ['First Isomorphism Theorem', r`If $\varphi : G \to H$ is a homomorphism, then $G / \ker\varphi \cong \operatorname{im}\varphi$.`],
      ['Sylow Theorems', r`If $p^k$ is the largest power of $p$ dividing $|G|$, subgroups of order $p^k$ exist, are all conjugate, and their number is $\equiv 1 \pmod p$.`],
      ['Fundamental Theorem of Galois Theory', r`Intermediate fields of a Galois extension correspond one-to-one, order-reversing, to subgroups of its Galois group.`],
      ['Classification of finite abelian groups', r`Every finite abelian group is a direct product of cyclic groups of prime-power order.`],
    ],
  },

  'lie-theory': {
    people: [
      ['Sophus Lie', '1842–1899', r`Created the theory of continuous transformation groups to study symmetries of differential equations.`],
      ['William Rowan Hamilton', '1805–1865', r`Discovered quaternions (1843), carving $i^2 = j^2 = k^2 = ijk = -1$ into a Dublin bridge.`],
      ['Wilhelm Killing', '1847–1923', r`Classified the simple complex Lie algebras, finding the exceptional ones.`],
      ['Élie Cartan', '1869–1951', r`Completed and corrected Killing’s classification; developed representations and symmetric spaces.`],
      ['Hermann Weyl', '1885–1955', r`Character formula for compact groups and the Weyl group; applied Lie theory to quantum mechanics.`],
      ['Harish-Chandra', '1923–1983', r`Founded the representation theory of semisimple real Lie groups.`],
    ],
    axioms: [
      ['Lie algebra axioms', r`A vector space with a bracket $[x, y]$ that is bilinear, alternating ($[x, x] = 0$), and satisfies the Jacobi identity $[x,[y,z]] + [y,[z,x]] + [z,[x,y]] = 0$.`],
      ['Quaternion rules', r`$i^2 = j^2 = k^2 = ijk = -1$, which give $ij = k = -ji$, $jk = i = -kj$, $ki = j = -ik$.`],
    ],
    postulates: [
      ['Smoothness of the group law', r`A Lie group is a group that is also a smooth manifold, with multiplication and inversion assumed to be smooth maps.`],
    ],
    definitions: [
      ['Lie group', r`A smooth manifold with a compatible group structure, such as $SO(3)$, $SU(2)$ or $GL_n(\mathbb R)$.`],
      ['Lie algebra of a group', r`The tangent space at the identity, with the bracket coming from the commutator; e.g. $\mathfrak{so}(3)$ is the skew-symmetric $3 \times 3$ matrices.`],
      ['Exponential map', r`$\exp : \mathfrak g \to G$, $X \mapsto e^X = \sum X^n / n!$, follows the one-parameter subgroup with velocity $X$.`],
      ['Unit quaternion', r`$q = a + bi + cj + dk$ with $a^2 + b^2 + c^2 + d^2 = 1$; these form the 3-sphere $S^3 \cong SU(2)$.`],
    ],
    lemmas: [
      ['Baker–Campbell–Hausdorff', r`$\log(e^X e^Y) = X + Y + \tfrac12 [X, Y] + \tfrac1{12}([X,[X,Y]] - [Y,[X,Y]]) + \cdots$, built only from brackets.`],
    ],
    propositions: [
      ['Quaternion rotation', r`For a unit quaternion $q = \cos\frac\theta2 + \sin\frac\theta2\,\mathbf u$, the map $\mathbf v \mapsto q\mathbf v q^{-1}$ rotates $\mathbf v$ by angle $\theta$ about axis $\mathbf u$.`],
      ['Double cover', r`$SU(2) \to SO(3)$ is two-to-one: $q$ and $-q$ give the same rotation.`],
    ],
    theorems: [
      ['Lie’s Third Theorem', r`Every finite-dimensional real Lie algebra is the Lie algebra of some simply connected Lie group.`],
      ['Closed Subgroup Theorem (Cartan)', r`Every closed subgroup of a Lie group is itself a Lie group.`],
      ['Classification of simple Lie algebras', r`Complex simple Lie algebras are the four families $A_n, B_n, C_n, D_n$ plus five exceptional ones $G_2, F_4, E_6, E_7, E_8$.`],
      ['Euler’s rotation theorem', r`Every rotation of 3D space about a fixed point is a rotation about a single axis.`],
      ['Peter–Weyl Theorem', r`Matrix coefficients of irreducible representations of a compact group are dense in its continuous functions.`],
    ],
  },

  'number-theory': {
    people: [
      ['Euclid', 'c. 300 BC', r`Proved there are infinitely many primes and gave the Euclidean algorithm.`],
      ['Pierre de Fermat', '1607–1665', r`Fermat’s little theorem, two-square theorem and his famous Last Theorem conjecture.`],
      ['Leonhard Euler', '1707–1783', r`Totient function, Euler product for $\zeta$, and proofs of many of Fermat’s claims.`],
      ['Carl Friedrich Gauss', '1777–1855', r`“Disquisitiones Arithmeticae” (1801): congruences and quadratic reciprocity.`],
      ['Bernhard Riemann', '1826–1866', r`Connected prime distribution to the zeros of the zeta function; posed the Riemann Hypothesis.`],
      ['Srinivasa Ramanujan', '1887–1920', r`Partitions, modular forms and remarkable infinite series.`],
      ['Andrew Wiles', 'b. 1953', r`Proved Fermat’s Last Theorem in 1994 via modularity of elliptic curves.`],
    ],
    axioms: [
      ['Well-Ordering Principle', r`Every non-empty set of positive integers has a least element. It is equivalent to induction and drives most proofs about integers.`],
    ],
    postulates: [
      ['Bertrand’s Postulate', r`For every $n > 1$ there is a prime $p$ with $n < p < 2n$. Posed by Bertrand in 1845 and proved by Chebyshev in 1852; it keeps its historic name.`],
      ['Riemann Hypothesis (conjecture)', r`All non-trivial zeros of $\zeta(s)$ have real part $\tfrac12$. Many results are proved “assuming RH”.`],
    ],
    definitions: [
      ['Congruence', r`$a \equiv b \pmod n$ if $n \mid (a - b)$.`],
      ['Euler’s totient', r`$\varphi(n)$ counts the integers $1 \le k \le n$ with $\gcd(k, n) = 1$.`],
      ['Quadratic residue', r`$a$ is a quadratic residue mod $p$ if $x^2 \equiv a \pmod p$ has a solution; the Legendre symbol $\left(\frac ap\right)$ records this.`],
      ['Riemann zeta function', r`$\zeta(s) = \sum_{n \ge 1} n^{-s} = \prod_p (1 - p^{-s})^{-1}$ for $\operatorname{Re}s > 1$.`],
    ],
    lemmas: [
      ['Euclid’s Lemma', r`If a prime $p$ divides $ab$, then $p$ divides $a$ or $b$.`],
      ['Hensel’s Lemma', r`A simple root of a polynomial modulo $p$ lifts uniquely to a root modulo every power $p^k$.`],
      ['Gauss’s Lemma (quadratic residues)', r`$\left(\frac ap\right) = (-1)^n$, where $n$ counts the least residues of $a, 2a, \dots, \frac{p-1}{2}a$ exceeding $p/2$.`],
    ],
    propositions: [
      ['Wilson’s Theorem', r`$p$ is prime if and only if $(p - 1)! \equiv -1 \pmod p$.`],
      ['Multiplicativity of φ', r`$\varphi(mn) = \varphi(m)\varphi(n)$ when $\gcd(m, n) = 1$.`],
    ],
    theorems: [
      ['Infinitude of primes (Euclid)', r`There are infinitely many prime numbers.`],
      ['Fermat’s Little Theorem', r`If $p$ is prime and $p \nmid a$, then $a^{p-1} \equiv 1 \pmod p$.`],
      ['Euler’s Theorem', r`If $\gcd(a, n) = 1$, then $a^{\varphi(n)} \equiv 1 \pmod n$.`],
      ['Chinese Remainder Theorem', r`If $n_1, \dots, n_k$ are pairwise coprime, the system $x \equiv a_i \pmod{n_i}$ has a unique solution modulo $n_1 \cdots n_k$.`],
      ['Quadratic Reciprocity (Gauss)', r`For odd primes $p \ne q$: $\left(\frac pq\right)\left(\frac qp\right) = (-1)^{\frac{p-1}2 \cdot \frac{q-1}2}$.`],
      ['Prime Number Theorem', r`The number of primes up to $x$ satisfies $\pi(x) \sim x / \ln x$.`],
      ['Fermat’s Last Theorem (Wiles)', r`$x^n + y^n = z^n$ has no solutions in positive integers when $n \ge 3$.`],
    ],
  },

  cryptography: {
    people: [
      ['Julius Caesar', '100–44 BC', r`Gave his name to the shift cipher used in his military letters.`],
      ['al-Kindī', 'c. 801–873', r`Invented frequency analysis, the first general method for breaking substitution ciphers.`],
      ['Blaise de Vigenère', '1523–1596', r`Described the polyalphabetic Vigenère cipher, unbroken for about three centuries.`],
      ['Alan Turing', '1912–1954', r`Led the codebreaking of the Enigma machine at Bletchley Park.`],
      ['Claude Shannon', '1916–2001', r`Founded mathematical cryptography and proved the one-time pad is perfectly secret.`],
      ['Diffie & Hellman', '1976', r`Whitfield Diffie and Martin Hellman invented public-key key exchange.`],
      ['Rivest, Shamir & Adleman', '1977', r`Created RSA, the first practical public-key encryption and signature scheme.`],
    ],
    axioms: [
      ['Kerckhoffs’s principle', r`A cryptosystem should be secure even if everything about it except the key is public.`],
    ],
    postulates: [
      ['Hardness assumptions', r`Security rests on assumed-hard problems: factoring large $N = pq$, computing discrete logarithms, or (post-quantum) finding short lattice vectors. None of these has been proven hard.`],
      ['Existence of one-way functions', r`There are functions easy to compute but hard to invert. Assumed by almost all modern cryptography; it would imply $P \ne NP$.`],
    ],
    definitions: [
      ['Cipher', r`A pair of algorithms $E_k$ (encrypt) and $D_k$ (decrypt) with $D_k(E_k(m)) = m$ for every message $m$.`],
      ['Perfect secrecy', r`The ciphertext reveals nothing: $P(M = m \mid C = c) = P(M = m)$.`],
      ['Public-key cryptosystem', r`A public key $e$ to encrypt and a private key $d$ to decrypt, with $d$ infeasible to compute from $e$.`],
      ['Hash function', r`A map from any message to a fixed-size digest that is collision resistant and hard to invert.`],
    ],
    lemmas: [
      ['Modular inverse', r`$a$ has an inverse mod $n$ exactly when $\gcd(a, n) = 1$, found by the extended Euclidean algorithm.`],
      ['Birthday bound', r`Among about $\sqrt{N}$ random values from $N$ possibilities, a collision is likely; so an $n$-bit hash has roughly $2^{n/2}$ collision security.`],
    ],
    propositions: [
      ['RSA correctness', r`If $ed \equiv 1 \pmod{\varphi(N)}$, then $(m^e)^d \equiv m \pmod N$.`],
      ['Diffie–Hellman agreement', r`Both parties compute the same key: $(g^a)^b = (g^b)^a = g^{ab} \pmod p$.`],
    ],
    theorems: [
      ['Shannon’s perfect secrecy theorem', r`Perfect secrecy requires at least as many keys as messages; the one-time pad achieves it.`],
      ['Fermat–Euler Theorem', r`$a^{\varphi(n)} \equiv 1 \pmod n$ for $\gcd(a, n) = 1$, which is the reason RSA decryption works.`],
      ['Shor’s algorithm (1994)', r`A quantum computer can factor integers and compute discrete logarithms in polynomial time, breaking RSA and Diffie–Hellman.`],
    ],
  },
};
