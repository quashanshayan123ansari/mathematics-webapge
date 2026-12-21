// Long-form content for the Foundations branches. Strings use $…$ for inline TeX and String.raw to keep backslashes.
const r = String.raw;

export default {
  'set-theory': {
    era: '1870s – today',
    figures: 'Cantor, Dedekind, Zermelo, Fraenkel, Gödel, Cohen',
    overview: [
      r`Set theory is the common language of modern mathematics. A **set** is simply a collection of distinct objects, its **elements**, and almost every mathematical object (numbers, functions, spaces, even geometry) can be built out of sets. We write $x \in A$ when $x$ is an element of $A$, and $A \subseteq B$ when every element of $A$ is also in $B$.`,
      r`New sets are made from old ones with a small toolkit of operations: union $A \cup B$, intersection $A \cap B$, difference $A \setminus B$, complement $A^c$, the power set $\mathcal{P}(A)$ of all subsets, and the Cartesian product $A \times B$ of ordered pairs. These obey an algebra of their own, the same algebra as Boolean logic, which is why Venn diagrams and truth tables tell the same story.`,
      r`Georg Cantor’s great discovery was that infinite sets come in different sizes. The natural numbers and the rationals can be listed one by one (they are **countable**), but the real numbers cannot: there are strictly more reals than integers. Modern set theory, built on the Zermelo–Fraenkel axioms with the axiom of choice (ZFC), studies this hierarchy of infinities and the very foundations of proof.`,
    ],
    ideas: ['Union, intersection, complement, difference', 'De Morgan’s laws', r`Power set: $|\mathcal{P}(A)| = 2^{|A|}$`, 'Countable vs uncountable infinity', 'Cantor’s diagonal argument', 'ZFC axioms'],
    formulas: [
      [r`(A \cup B)^c = A^c \cap B^c,\qquad (A \cap B)^c = A^c \cup B^c`, 'De Morgan’s laws', 'Complement swaps unions and intersections. The same law holds in logic for OR and AND.'],
      [r`|A \cup B| = |A| + |B| - |A \cap B|`, 'Inclusion–exclusion', 'Adding the sizes counts the overlap twice, so subtract it once.'],
      [r`|\mathcal{P}(A)| = 2^{|A|}`, 'Size of the power set', 'Each element is either in or out of a subset: two choices per element.'],
      [r`|A| < |\mathcal{P}(A)|`, 'Cantor’s theorem', 'No set can be matched one-to-one with its own power set, so there is no largest infinity.'],
      [r`|\mathbb{N}| = |\mathbb{Q}| = \aleph_0 \;<\; |\mathbb{R}| = 2^{\aleph_0}`, 'Sizes of infinity', 'The rationals are countable; the reals are not.'],
    ],
    example: {
      title: 'Counting with inclusion–exclusion',
      problem: r`How many integers from 1 to 100 are divisible by 2 or by 5?`,
      steps: [
        r`Let $A$ be the multiples of 2 and $B$ the multiples of 5 in $\{1,\dots,100\}$.`,
        r`$|A| = \lfloor 100/2 \rfloor = 50$ and $|B| = \lfloor 100/5 \rfloor = 20$.`,
        r`$A \cap B$ is the multiples of 10, so $|A \cap B| = 10$.`,
        r`By inclusion–exclusion, $|A \cup B| = 50 + 20 - 10 = 60$.`,
      ],
      answer: r`60 integers are divisible by 2 or 5 (and the other 40 by neither).`,
    },
    history: r`Set theory was created almost single-handedly by Georg Cantor in the 1870s while studying Fourier series. His ideas about different infinities were controversial, and paradoxes such as Russell’s (the set of all sets that do not contain themselves) showed that naive set theory was inconsistent. Zermelo and Fraenkel repaired it with careful axioms. Later, Gödel (1940) and Cohen (1963) proved that the Continuum Hypothesis can be neither proved nor disproved from those axioms.`,
    timeline: [
      ['1874', 'Georg Cantor', 'Proves the real numbers are uncountable.'],
      ['1891', 'Cantor', 'Publishes the diagonal argument and the theorem $|A| < |\\mathcal{P}(A)|$.'],
      ['1901', 'Bertrand Russell', 'Finds Russell’s paradox in naive set theory.'],
      ['1908–22', 'Zermelo & Fraenkel', 'Axiomatise set theory (ZF), later ZFC with the axiom of choice.'],
      ['1963', 'Paul Cohen', 'Invents forcing and shows the Continuum Hypothesis is independent of ZFC.'],
    ],
    applications: [
      ['∪', 'Databases', 'SQL queries are set operations: UNION, INTERSECT and EXCEPT combine tables of records.'],
      ['⊆', 'Probability', 'Events are subsets of a sample space; probability is a function on sets.'],
      ['⋂', 'Search and filtering', 'Search engines intersect the sets of documents that contain each of your words.'],
      ['ℵ', 'Foundations of computing', 'Cantor’s diagonal argument is the template for proving that some problems are uncomputable.'],
    ],
  },

  'mathematical-logic': {
    era: '1850s – today',
    figures: 'Boole, Frege, Hilbert, Gödel, Turing, Tarski',
    overview: [
      r`Mathematical logic turns reasoning itself into mathematics. **Propositional logic** studies statements built from variables $p, q, r$ with connectives: not ($\neg$), and ($\wedge$), or ($\vee$), implies ($\to$) and if-and-only-if ($\leftrightarrow$). With three variables there are $2^3 = 8$ possible truth assignments: exactly the corners of a cube, which is what the visualization shows.`,
      r`A formula that is true at every corner is a **tautology**, one that is true at none is a **contradiction**, and one that is true somewhere is **satisfiable**. Deciding satisfiability (SAT) is the first problem ever proved NP-complete, and modern SAT solvers handle formulas with millions of variables. **First-order logic** adds quantifiers $\forall$ (for all) and $\exists$ (there exists), enough to express essentially all of mathematics.`,
      r`Logic also studies its own limits. Gödel’s completeness theorem says first-order proofs capture every valid consequence. His incompleteness theorems say any consistent system strong enough for arithmetic contains true statements it cannot prove, and cannot prove its own consistency. Model theory, proof theory, computability theory and set theory are the four main branches.`,
    ],
    ideas: ['Truth tables and truth assignments', 'Tautology, contradiction, satisfiable', r`Material implication: $p \to q \equiv \neg p \vee q$`, 'Quantifiers ∀ and ∃', 'Soundness and completeness', 'Gödel’s incompleteness theorems'],
    formulas: [
      [r`p \to q \;\equiv\; \neg p \vee q`, 'Implication', 'An implication is false only when the premise is true and the conclusion false.'],
      [r`\neg(p \wedge q) \equiv \neg p \vee \neg q`, 'De Morgan (logic)', 'Negation flips AND into OR, just like complements of sets.'],
      [r`\big((p\to q)\wedge(q\to r)\big) \to (p \to r)`, 'Hypothetical syllogism', 'A tautology: chains of implications compose. Try it in the cube: every corner lights up.'],
      [r`\neg \forall x\, P(x) \;\equiv\; \exists x\, \neg P(x)`, 'Quantifier negation', 'To deny that something always holds, exhibit one counterexample.'],
      [r`\Gamma \vdash \varphi \iff \Gamma \models \varphi`, 'Gödel completeness', 'In first-order logic, what is provable from Γ is exactly what is true in every model of Γ.'],
    ],
    example: {
      title: 'Is this argument valid?',
      problem: r`“If it rains, the street is wet. The street is wet. Therefore it rained.” Formalise it as $((p \to q) \wedge q) \to p$ and test it.`,
      steps: [
        r`An argument is valid exactly when the formula is a tautology: true for every assignment.`,
        r`Look for a counterexample: we need the premises true and the conclusion false, so $p = F$.`,
        r`With $p = F$ and $q = T$: $p \to q = T$ and $q = T$, so the premises hold, but $p$ is false.`,
        r`So the formula is false at $(p, q) = (F, T)$: it is not a tautology.`,
      ],
      answer: r`Invalid. This is the fallacy of “affirming the consequent”: the street could be wet for another reason.`,
    },
    history: r`George Boole’s 1854 “Laws of Thought” treated logic as algebra. Gottlob Frege invented quantifiers in 1879, and Hilbert’s programme of the 1920s aimed to prove all of mathematics consistent. Kurt Gödel showed in 1931 that this was impossible, and in 1936 Alan Turing and Alonzo Church used logic to define computation and prove that some problems can never be solved by any algorithm.`,
    timeline: [
      ['1854', 'George Boole', 'Algebra of logic: truth values as 0 and 1.'],
      ['1879', 'Gottlob Frege', '“Begriffsschrift” introduces quantifiers and formal proof.'],
      ['1931', 'Kurt Gödel', 'Incompleteness theorems.'],
      ['1936', 'Alan Turing', 'Turing machines and the undecidability of the halting problem.'],
      ['1971', 'Stephen Cook', 'Proves SAT is NP-complete.'],
    ],
    applications: [
      ['⊢', 'Chip design', 'Every digital circuit is a Boolean formula; logic minimisation makes chips smaller and faster.'],
      ['✓', 'Software verification', 'Model checkers and proof assistants (Coq, Lean, Isabelle) prove that programs and protocols are correct.'],
      ['∃', 'SAT solvers', 'Scheduling, package managers and hardware testing are solved by encoding them as huge satisfiability problems.'],
      ['⊨', 'Databases and AI', 'Query languages and knowledge representation are fragments of first-order logic.'],
    ],
  },

  'category-theory': {
    era: '1945 – today',
    figures: 'Eilenberg, Mac Lane, Grothendieck, Lawvere, Kan',
    overview: [
      r`Category theory studies mathematical structure through the **arrows** between objects rather than the objects’ insides. A **category** consists of objects and morphisms $f: A \to B$, with a way to compose $f: A \to B$ and $g: B \to C$ into $g \circ f: A \to C$, identity arrows $\mathrm{id}_A$, and the rule that composition is associative. The visualization shows the most familiar category: sets and functions.`,
      r`The same pattern appears everywhere: groups and homomorphisms, vector spaces and linear maps, topological spaces and continuous maps, even types and programs. **Functors** map one category to another while preserving composition, and **natural transformations** compare functors. Many constructions (products, sums, limits, free objects) are characterised by **universal properties**, which say what a thing does rather than what it is made of.`,
      r`Because it describes patterns shared across fields, category theory has been called “the mathematics of mathematics”. It unified algebraic topology and algebraic geometry, and today it shapes functional programming, where monads and functors are everyday tools, as well as logic, physics and the study of networks.`,
    ],
    ideas: ['Objects and morphisms', 'Associative composition with identities', 'Functors and natural transformations', 'Universal properties', 'Products, coproducts, limits', 'Adjunctions'],
    formulas: [
      [r`h \circ (g \circ f) = (h \circ g) \circ f`, 'Associativity', 'Composing three arrows gives the same result however you bracket it.'],
      [r`f \circ \mathrm{id}_A = f = \mathrm{id}_B \circ f`, 'Identity laws', 'Every object has an identity arrow that does nothing.'],
      [r`F(g \circ f) = F(g) \circ F(f),\quad F(\mathrm{id}_A) = \mathrm{id}_{F(A)}`, 'Functor', 'A structure-preserving map between categories.'],
      [r`\mathrm{Hom}_{\mathcal D}(F A, B) \cong \mathrm{Hom}_{\mathcal C}(A, G B)`, 'Adjunction', 'F is left adjoint to G: arrows out of F A correspond naturally to arrows into G B.'],
      [r`\forall\, f: X \to A,\ g: X \to B\ \ \exists!\, h: X \to A\times B`, 'Universal property of the product', 'The product is the best object with projections to A and B.'],
    ],
    example: {
      title: 'Composition of functions',
      problem: r`Let $f(x) = x + 1$ and $g(x) = 2x$ on the integers. Compute $g \circ f$ and $f \circ g$ and check whether they are equal.`,
      steps: [
        r`$(g \circ f)(x) = g(f(x)) = 2(x+1) = 2x + 2$.`,
        r`$(f \circ g)(x) = f(g(x)) = 2x + 1$.`,
        r`At $x = 0$ these give $2$ and $1$, so they differ.`,
        r`Composition is associative but **not** commutative in general.`,
      ],
      answer: r`$g \circ f = 2x + 2$ but $f \circ g = 2x + 1$: order matters.`,
    },
    history: r`Samuel Eilenberg and Saunders Mac Lane introduced categories, functors and natural transformations in 1945 to make algebraic topology precise. Daniel Kan defined adjoint functors in 1958, and Alexander Grothendieck used categories on a vast scale to rebuild algebraic geometry. William Lawvere proposed category theory as a foundation for mathematics, and in the 1990s Eugenio Moggi and Philip Wadler brought monads into programming.`,
    timeline: [
      ['1945', 'Eilenberg & Mac Lane', '“General theory of natural equivalences”.'],
      ['1957', 'Alexander Grothendieck', 'Abelian categories (the Tôhoku paper).'],
      ['1958', 'Daniel Kan', 'Defines adjoint functors.'],
      ['1963', 'William Lawvere', 'Functorial semantics; later elementary toposes.'],
      ['1991', 'Eugenio Moggi', 'Monads as a model of computation, adopted by Haskell.'],
    ],
    applications: [
      ['λ', 'Functional programming', 'Functors, monads and natural transformations are core abstractions in Haskell, Scala and F#.'],
      ['⇄', 'Database migration', 'Categorical databases describe schemas as categories and data migrations as functors.'],
      ['◎', 'Quantum computing', 'String diagrams from monoidal categories give a graphical calculus for quantum circuits.'],
      ['∘', 'Compositional systems', 'Engineers use categories to design systems from parts whose interfaces compose cleanly.'],
    ],
  },

  arithmetic: {
    era: 'c. 3000 BC – today',
    figures: 'Babylonian scribes, Brahmagupta, al-Khwārizmī, Fibonacci',
    overview: [
      r`Arithmetic is the study of numbers and the four basic operations: addition, subtraction, multiplication and division. It is the oldest branch of mathematics, born from counting, trade and measuring land, and it underpins every other branch.`,
      r`The operations obey a few laws that make calculation possible. Addition and multiplication are **commutative** ($ab = ba$) and **associative** ($(ab)c = a(bc)$), and multiplication **distributes** over addition: $a(b + c) = ab + ac$. The visualization shows these laws as areas: a product $a \times b$ is an $a$ by $b$ rectangle, rotating it shows commutativity, and splitting it shows the distributive law that powers long multiplication.`,
      r`Division is repeated subtraction, which leads to the **division algorithm**: for any integers $a$ and $b > 0$ there are unique $q$ and $r$ with $a = bq + r$ and $0 \le r < b$. Place-value notation with zero, developed in India and spread by Arabic mathematicians, turned these laws into the efficient algorithms we still learn in school.`,
    ],
    ideas: [r`Commutative: $a + b = b + a$, $ab = ba$`, r`Associative: $(ab)c = a(bc)$`, r`Distributive: $a(b + c) = ab + ac$`, 'Place value and zero', 'Division with remainder', 'Order of operations'],
    formulas: [
      [r`a(b + c) = ab + ac`, 'Distributive law', 'The reason long multiplication works: split one factor into tens and ones.'],
      [r`a = bq + r,\quad 0 \le r < b`, 'Division algorithm', 'Every division of integers leaves a unique quotient and remainder.'],
      [r`\frac{a}{b} + \frac{c}{d} = \frac{ad + bc}{bd}`, 'Adding fractions', 'Rewrite both fractions over a common denominator.'],
      [r`1 + 2 + \cdots + n = \frac{n(n+1)}{2}`, 'Gauss’s sum', 'Pair the first and last terms: each pair sums to $n + 1$.'],
      [r`(a + b)^2 = a^2 + 2ab + b^2`, 'Square of a sum', 'Draw an $(a + b)$-square: two squares and two $a \times b$ rectangles.'],
    ],
    example: {
      title: 'Long multiplication as area',
      problem: r`Compute $7 \times 13$ using the distributive law.`,
      steps: [
        r`Split 13 into tens and ones: $13 = 10 + 3$.`,
        r`Then $7 \times 13 = 7 \times (10 + 3) = 7 \times 10 + 7 \times 3$.`,
        r`$7 \times 10 = 70$ (the blue block) and $7 \times 3 = 21$ (the pink block).`,
        r`Add the two areas: $70 + 21 = 91$.`,
      ],
      answer: r`$7 \times 13 = 91$, exactly the picture in the visualization above.`,
    },
    history: r`Babylonian clay tablets from about 1800 BC already contain multiplication tables and square roots in base 60. Indian mathematicians, notably Brahmagupta in 628 AD, treated zero as a number with its own rules. Al-Khwārizmī’s 9th-century book on Hindu numerals gave us the word “algorithm”, and Fibonacci’s Liber Abaci (1202) brought the decimal system to Europe.`,
    timeline: [
      ['c. 1800 BC', 'Babylonian scribes', 'Base-60 place value, multiplication tables, square roots.'],
      ['c. 300 BC', 'Euclid', 'Euclidean algorithm for the greatest common divisor.'],
      ['628', 'Brahmagupta', 'Rules for arithmetic with zero and negative numbers.'],
      ['c. 825', 'al-Khwārizmī', 'Book on Hindu–Arabic numerals; origin of the word algorithm.'],
      ['1202', 'Fibonacci', 'Liber Abaci popularises decimal numerals in Europe.'],
    ],
    applications: [
      ['＄', 'Finance', 'Interest, budgets and exchange rates are applied arithmetic, often with percentages.'],
      ['⌗', 'Computers', 'Processors perform binary arithmetic billions of times per second in their arithmetic logic units.'],
      ['⚖', 'Measurement', 'Units, scaling recipes and converting between systems all rely on multiplication and division.'],
      ['∑', 'Estimation', 'Mental arithmetic and order-of-magnitude estimates guide decisions in science and daily life.'],
    ],
  },
};
