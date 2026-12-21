// Notable people and key results (axioms, postulates, definitions, lemmas, propositions, theorems)
// for the Foundations branches. Each entry: [title, statement]; people: [name, years, contribution].
const r = String.raw;

export default {
  'set-theory': {
    people: [
      ['Georg Cantor', '1845–1918', r`Founded set theory; proved the reals are uncountable with the diagonal argument and built the theory of transfinite cardinals and ordinals.`],
      ['Richard Dedekind', '1831–1916', r`Defined real numbers as cuts of rationals and gave the first rigorous definition of an infinite set.`],
      ['Ernst Zermelo', '1871–1953', r`Proposed the first axiomatic set theory (1908) and proved the well-ordering theorem from the Axiom of Choice.`],
      ['Abraham Fraenkel', '1891–1965', r`Added the Axiom of Replacement, completing what is now called ZF set theory.`],
      ['Bertrand Russell', '1872–1970', r`Discovered Russell’s paradox, which showed naive set theory is inconsistent.`],
      ['Kurt Gödel', '1906–1978', r`Proved the Axiom of Choice and the Continuum Hypothesis are consistent with ZF (1938).`],
      ['Paul Cohen', '1934–2007', r`Invented forcing and proved the Continuum Hypothesis is independent of ZFC (Fields Medal 1966).`],
    ],
    axioms: [
      ['Extensionality', r`Two sets are equal exactly when they have the same elements: $\forall x\,(x \in A \leftrightarrow x \in B) \Rightarrow A = B$.`],
      ['Pairing and Union', r`For any sets $a, b$ the set $\{a, b\}$ exists, and for any set $\mathcal F$ the union $\bigcup \mathcal F$ exists.`],
      ['Power Set', r`For every set $A$ the set $\mathcal P(A) = \{X : X \subseteq A\}$ exists.`],
      ['Infinity', r`There is a set containing $\varnothing$ and closed under $x \mapsto x \cup \{x\}$, so the natural numbers form a set.`],
      ['Separation (schema)', r`For any set $A$ and property $\varphi$, the subset $\{x \in A : \varphi(x)\}$ exists. This blocks Russell’s paradox.`],
      ['Choice (AC)', r`Every family of non-empty sets has a choice function picking one element from each set.`],
    ],
    postulates: [
      ['Continuum Hypothesis (CH)', r`Cantor’s conjecture that there is no set whose size is strictly between $|\mathbb N|$ and $|\mathbb R|$, i.e. $2^{\aleph_0} = \aleph_1$. It can be neither proved nor refuted in ZFC, so it is adopted or rejected as an extra assumption.`],
    ],
    definitions: [
      ['Subset', r`$A \subseteq B$ means every element of $A$ is an element of $B$.`],
      ['Function', r`A set $f \subseteq A \times B$ of ordered pairs such that each $a \in A$ appears in exactly one pair $(a, b)$.`],
      ['Equinumerosity', r`$|A| = |B|$ when there is a bijection $A \to B$; $A$ is countable if $|A| \le |\mathbb N|$.`],
      ['Ordinal', r`A transitive set that is well-ordered by $\in$; ordinals measure the length of well-orderings.`],
    ],
    lemmas: [
      ['Zorn’s Lemma', r`If every chain in a non-empty partially ordered set has an upper bound, the set has a maximal element. It is equivalent to the Axiom of Choice.`],
      ['Diagonal lemma (Cantor)', r`For any list $f_1, f_2, \dots$ of 0–1 sequences, the sequence $d_n = 1 - f_n(n)$ is not on the list.`],
    ],
    propositions: [
      ['De Morgan’s laws', r`$(A \cup B)^c = A^c \cap B^c$ and $(A \cap B)^c = A^c \cup B^c$.`],
      ['Countable unions', r`A countable union of countable sets is countable (using a weak form of Choice). In particular $\mathbb Q$ is countable.`],
    ],
    theorems: [
      ['Cantor’s Theorem', r`For every set $A$, $|A| < |\mathcal P(A)|$: no function $A \to \mathcal P(A)$ is onto. So there is no largest infinity.`],
      ['Cantor–Schröder–Bernstein', r`If there are injections $A \to B$ and $B \to A$, then there is a bijection $A \leftrightarrow B$.`],
      ['Well-Ordering Theorem (Zermelo)', r`Every set can be well-ordered. It is equivalent to the Axiom of Choice and to Zorn’s Lemma.`],
      ['Uncountability of the reals', r`$|\mathbb R| = 2^{\aleph_0} > \aleph_0$: the real numbers cannot be listed as a sequence.`],
    ],
  },

  'mathematical-logic': {
    people: [
      ['Aristotle', '384–322 BC', r`Created the first formal system of logic, the syllogism.`],
      ['George Boole', '1815–1864', r`Turned logic into algebra; Boolean algebra underlies every digital circuit.`],
      ['Gottlob Frege', '1848–1925', r`Invented predicate logic with quantifiers in his “Begriffsschrift” (1879).`],
      ['David Hilbert', '1862–1943', r`Proposed the program of proving all of mathematics consistent with finitary methods.`],
      ['Kurt Gödel', '1906–1978', r`Proved the completeness theorem for first-order logic and the two incompleteness theorems.`],
      ['Alfred Tarski', '1901–1983', r`Defined truth formally, founded model theory and proved the undefinability of truth.`],
      ['Alan Turing', '1912–1954', r`Showed the decision problem (Entscheidungsproblem) is unsolvable.`],
    ],
    axioms: [
      ['Hilbert-style axioms of propositional logic', r`(A1) $\varphi \to (\psi \to \varphi)$; (A2) $(\varphi \to (\psi \to \chi)) \to ((\varphi \to \psi) \to (\varphi \to \chi))$; (A3) $(\neg\psi \to \neg\varphi) \to (\varphi \to \psi)$.`],
      ['Peano axioms (first-order)', r`$0$ is not a successor; $S(x) = S(y) \Rightarrow x = y$; and induction: $\varphi(0) \wedge \forall x(\varphi(x) \to \varphi(Sx)) \to \forall x\,\varphi(x)$.`],
    ],
    postulates: [
      ['Law of Excluded Middle', r`$\varphi \vee \neg\varphi$ for every statement $\varphi$. Classical logic assumes it; intuitionistic logic does not.`],
      ['Rule of inference: Modus Ponens', r`From $\varphi$ and $\varphi \to \psi$, infer $\psi$.`],
    ],
    definitions: [
      ['Tautology', r`A formula true under every assignment of truth values, e.g. $p \vee \neg p$.`],
      ['Model', r`A structure $\mathcal M$ in which every sentence of a theory $T$ is true, written $\mathcal M \models T$.`],
      ['Logical consequence', r`$\Gamma \models \varphi$ if $\varphi$ is true in every model of $\Gamma$; $\Gamma \vdash \varphi$ if it can be derived by proof rules.`],
      ['Consistency', r`A theory is consistent if it does not prove both $\varphi$ and $\neg\varphi$ for any $\varphi$.`],
    ],
    lemmas: [
      ['Lindenbaum’s Lemma', r`Every consistent set of sentences can be extended to a maximal consistent set.`],
      ['Diagonal Lemma (Fixed-point lemma)', r`For any formula $\psi(x)$ of arithmetic there is a sentence $G$ with $\vdash G \leftrightarrow \psi(\ulcorner G \urcorner)$. It is the engine of Gödel’s proofs.`],
    ],
    propositions: [
      ['De Morgan’s laws', r`$\neg(p \wedge q) \equiv \neg p \vee \neg q$ and $\neg(p \vee q) \equiv \neg p \wedge \neg q$.`],
      ['Contrapositive', r`$p \to q$ is logically equivalent to $\neg q \to \neg p$.`],
    ],
    theorems: [
      ['Gödel’s Completeness Theorem (1929)', r`In first-order logic, $\Gamma \models \varphi$ if and only if $\Gamma \vdash \varphi$: every valid consequence has a proof.`],
      ['Compactness Theorem', r`A set of first-order sentences has a model if every finite subset has a model.`],
      ['First Incompleteness Theorem (1931)', r`Any consistent, effectively axiomatised theory containing basic arithmetic has a true sentence it cannot prove.`],
      ['Second Incompleteness Theorem', r`Such a theory cannot prove its own consistency.`],
      ['Löwenheim–Skolem Theorem', r`A countable first-order theory with an infinite model has models of every infinite cardinality.`],
    ],
  },

  'category-theory': {
    people: [
      ['Samuel Eilenberg', '1913–1998', r`Co-founded category theory in 1945 to describe natural transformations in algebraic topology.`],
      ['Saunders Mac Lane', '1909–2005', r`Co-founder; wrote “Categories for the Working Mathematician”, the standard text.`],
      ['Daniel Kan', '1927–2013', r`Introduced adjoint functors (1958) and Kan extensions.`],
      ['Alexander Grothendieck', '1928–2014', r`Rebuilt algebraic geometry in categorical language: schemes, topoi, abelian categories.`],
      ['F. William Lawvere', '1937–2023', r`Proposed categories as a foundation of mathematics and developed elementary topos theory.`],
      ['Nobuo Yoneda', '1930–1996', r`Discovered the Yoneda lemma, the central result of the subject.`],
    ],
    axioms: [
      ['Associativity', r`For composable morphisms, $h \circ (g \circ f) = (h \circ g) \circ f$.`],
      ['Identity', r`Every object $A$ has a morphism $\mathrm{id}_A$ with $f \circ \mathrm{id}_A = f$ and $\mathrm{id}_B \circ f = f$ for every $f: A \to B$.`],
    ],
    postulates: [
      ['Functoriality', r`A functor $F$ must preserve composition and identities: $F(g \circ f) = F(g) \circ F(f)$, $F(\mathrm{id}_A) = \mathrm{id}_{F A}$.`],
    ],
    definitions: [
      ['Category', r`A collection of objects and morphisms (arrows) between them, with an associative composition and identity arrows.`],
      ['Functor', r`A structure-preserving map between categories, sending objects to objects and arrows to arrows.`],
      ['Natural transformation', r`A family of arrows $\eta_A : F A \to G A$ with $G f \circ \eta_A = \eta_B \circ F f$ for every $f : A \to B$.`],
      ['Universal property / limit', r`An object with a unique arrow to (or from) every other object of a given kind; products, pullbacks and kernels are all limits.`],
      ['Adjunction', r`Functors $F \dashv G$ with natural bijections $\mathrm{Hom}(F A, B) \cong \mathrm{Hom}(A, G B)$.`],
    ],
    lemmas: [
      ['Yoneda Lemma', r`For a functor $F : \mathcal C \to \mathbf{Set}$, natural transformations $\mathrm{Hom}(A, -) \Rightarrow F$ correspond exactly to elements of $F(A)$. An object is determined by its relationships.`],
      ['Five Lemma', r`In a commutative diagram of two exact rows of five objects, if the four outer vertical maps are isomorphisms, so is the middle one.`],
      ['Snake Lemma', r`A map between two short exact sequences produces a long exact sequence linking kernels and cokernels.`],
    ],
    propositions: [
      ['Uniqueness of universal objects', r`Any two objects with the same universal property are isomorphic by a unique isomorphism.`],
      ['Adjoints are unique', r`If $F \dashv G$ and $F \dashv G'$ then $G \cong G'$.`],
    ],
    theorems: [
      ['Right adjoints preserve limits', r`If $F \dashv G$, then $G$ preserves all limits and $F$ preserves all colimits.`],
      ['Freyd’s Adjoint Functor Theorem', r`A limit-preserving functor from a complete, locally small category has a left adjoint if it satisfies a solution-set condition.`],
      ['Mac Lane’s Coherence Theorem', r`In a monoidal category, every diagram built from associators and unitors commutes.`],
    ],
  },

  arithmetic: {
    people: [
      ['Brahmagupta', '598–668', r`Gave the first rules for arithmetic with zero and negative numbers.`],
      ['al-Khwārizmī', 'c. 780–850', r`Spread Hindu–Arabic numerals and written algorithms; “algorithm” comes from his name.`],
      ['Fibonacci', 'c. 1170–1250', r`Introduced Hindu–Arabic numerals to Europe in “Liber Abaci” (1202).`],
      ['John Napier', '1550–1617', r`Invented logarithms and popularised the decimal point.`],
      ['Simon Stevin', '1548–1620', r`Wrote “De Thiende” (1585), promoting decimal fractions for everyday use.`],
      ['Giuseppe Peano', '1858–1932', r`Gave the axioms for the natural numbers that bear his name.`],
    ],
    axioms: [
      ['Peano axioms', r`$0 \in \mathbb N$; every $n$ has a successor $S(n)$; $0$ is no successor; $S$ is one-to-one; and induction holds.`],
      ['Commutativity', r`$a + b = b + a$ and $a \cdot b = b \cdot a$.`],
      ['Associativity', r`$(a + b) + c = a + (b + c)$ and $(ab)c = a(bc)$.`],
      ['Distributivity', r`$a(b + c) = ab + ac$.`],
      ['Identities', r`$a + 0 = a$ and $a \cdot 1 = a$.`],
    ],
    postulates: [
      ['Archimedean property', r`For any positive $a$ and $b$ there is a natural number $n$ with $n a > b$: no number is infinitely large compared with another.`],
    ],
    definitions: [
      ['Divisibility', r`$a \mid b$ if $b = a k$ for some integer $k$.`],
      ['Prime number', r`An integer $p > 1$ whose only positive divisors are $1$ and $p$.`],
      ['Place value', r`In base $10$, $d_k \dots d_1 d_0 = \sum_i d_i \cdot 10^i$.`],
      ['Greatest common divisor', r`$\gcd(a, b)$ is the largest integer dividing both $a$ and $b$.`],
    ],
    lemmas: [
      ['Division Lemma', r`For integers $a$ and $b > 0$ there are unique $q, r$ with $a = bq + r$ and $0 \le r < b$.`],
      ['Euclid’s Lemma', r`If a prime $p$ divides $ab$, then $p \mid a$ or $p \mid b$.`],
    ],
    propositions: [
      ['Divisibility by 9', r`A number is divisible by $9$ exactly when the sum of its digits is, because $10 \equiv 1 \pmod 9$.`],
      ['gcd × lcm', r`$\gcd(a, b) \cdot \operatorname{lcm}(a, b) = a b$ for positive integers.`],
    ],
    theorems: [
      ['Fundamental Theorem of Arithmetic', r`Every integer $n > 1$ is a product of primes, uniquely up to order.`],
      ['Euclidean algorithm', r`$\gcd(a, b) = \gcd(b, a \bmod b)$, so repeated division reaches the gcd in finitely many steps.`],
      ['Bézout’s identity', r`There are integers $x, y$ with $ax + by = \gcd(a, b)$.`],
    ],
  },
};
