// Scope, detailed applications and careers for the Foundations branches.
// scope: [title, text]; applications: [icon, title, text, example]; careers: [label]
const r = String.raw;

export default {
  'set-theory': {
    scope: [
      ['Naive set theory', r`Sets, subsets, unions, intersections, complements, Venn diagrams, relations and functions: the everyday language of all of mathematics.`],
      ['Cardinality and infinity', r`Comparing the sizes of sets with bijections; countable versus uncountable sets; Cantor’s hierarchy of infinite cardinals $\aleph_0, \aleph_1, \dots$.`],
      ['Ordinals and well-orderings', r`Counting beyond the natural numbers ($\omega, \omega + 1, \omega^2, \dots$) and transfinite induction.`],
      ['Axiomatic set theory (ZFC)', r`The Zermelo–Fraenkel axioms with Choice, which serve as the standard foundation on which almost all mathematics is built.`],
      ['Independence and forcing', r`Showing that statements like the Continuum Hypothesis can be neither proved nor refuted, and building alternative models of set theory.`],
      ['Descriptive set theory', r`Classifying “nice” subsets of the real line (Borel, analytic, projective sets), with links to analysis and logic.`],
    ],
    applications: [
      ['∪', 'Databases', r`Relational databases are built on sets of records. SQL’s UNION, INTERSECT and EXCEPT are exactly set union, intersection and difference, and a JOIN is a subset of a Cartesian product.`, r`Finding customers who bought product A but not product B is the set difference $A \setminus B$ of two queries.`],
      ['⊆', 'Probability and statistics', r`Every event is a subset of a sample space, and probability is a function that assigns numbers to sets. Rules such as inclusion–exclusion come straight from set algebra.`, r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$ for the chance of rain or wind tomorrow.`],
      ['⋂', 'Search engines and filtering', r`An index maps each word to the set of documents containing it. A multi-word search intersects these sets, and filters on shopping sites are intersections of attribute sets.`, r`A search for “red running shoes” returns the intersection of three document sets.`],
      ['ℵ', 'Limits of computation', r`Cantor’s diagonal argument shows there are more problems than programs, so some problems must be unsolvable by any computer. The same trick proves the halting problem is undecidable.`, r`There are countably many programs but uncountably many yes/no problems about integers.`],
      ['⌘', 'Programming languages', r`Sets, maps and type systems in languages like Python, Java and TypeScript mirror set-theoretic constructions such as products, unions and function spaces.`, r`A TypeScript union type string | number is a set union of two types.`],
      ['◎', 'Data science and machine learning', r`Classification divides data into sets; evaluation metrics like precision and recall are ratios of set sizes; the Jaccard index $|A \cap B| / |A \cup B|$ measures similarity.`, r`Recommender systems compare users by the overlap of the sets of items they liked.`],
    ],
    careers: ['Pure mathematicians', 'Logicians', 'Database engineers', 'Software engineers', 'Data scientists', 'Philosophers of mathematics'],
  },

  'mathematical-logic': {
    scope: [
      ['Propositional and predicate logic', r`Formal languages built from connectives ($\wedge, \vee, \neg, \to$) and quantifiers ($\forall, \exists$), and the rules for valid reasoning.`],
      ['Proof theory', r`Studying proofs themselves as mathematical objects: how long they are, what axioms they need, and how to transform them.`],
      ['Model theory', r`The relationship between theories and the structures that satisfy them; compactness, completeness and non-standard models.`],
      ['Computability theory', r`Which problems can be solved by algorithms at all, and degrees of unsolvability.`],
      ['Set theory and foundations', r`Choosing axioms for mathematics and studying what can and cannot be proved from them, including Gödel’s incompleteness theorems.`],
      ['Non-classical logics', r`Intuitionistic, modal, temporal, fuzzy and linear logic, used for reasoning about knowledge, time, uncertainty and resources.`],
    ],
    applications: [
      ['⊢', 'Chip and circuit design', r`Every digital circuit computes a Boolean formula. Logic synthesis tools simplify these formulas so that processors need fewer transistors and less power.`, r`A full adder computes the sum bit $a \oplus b \oplus c$ and the carry $(a \wedge b) \vee (c \wedge (a \oplus b))$.`],
      ['✓', 'Software and hardware verification', r`Model checkers and proof assistants such as Coq, Lean and Isabelle prove that programs, chips and protocols behave correctly in every possible case, not just the tested ones.`, r`The CompCert C compiler and the seL4 operating-system kernel have machine-checked correctness proofs.`],
      ['∃', 'SAT and SMT solvers', r`Hard combinatorial problems are encoded as huge logical formulas and handed to solvers that can handle millions of variables.`, r`Linux package managers resolve software dependencies, and chip makers test hardware, with SAT solvers.`],
      ['⊨', 'Databases and query languages', r`SQL and Datalog are fragments of first-order logic. Query optimisers rewrite queries into logically equivalent but faster forms.`, r`“Every employee who manages someone” is the formula $\exists y\,\text{manages}(x, y)$.`],
      ['🤖', 'Artificial intelligence', r`Knowledge representation, automated planning and expert systems use logic to draw conclusions, and modern AI uses logic to check the output of language models.`, r`Description logics power medical ontologies such as SNOMED CT.`],
      ['∴', 'Law, philosophy and argument', r`Formal logic is used to analyse arguments, detect fallacies and model legal and ethical reasoning.`, r`Contracts are checked for contradictions by translating clauses into logical rules.`],
    ],
    careers: ['Logicians', 'Formal verification engineers', 'Compiler and language designers', 'Hardware engineers', 'AI researchers', 'Philosophers'],
  },

  'category-theory': {
    scope: [
      ['Categories, functors, natural transformations', r`The basic vocabulary: objects, arrows between them, maps between categories and maps between those maps.`],
      ['Universal properties and limits', r`Defining objects by how they relate to everything else: products, coproducts, pullbacks, equalisers and their duals.`],
      ['Adjunctions and monads', r`Pairs of functors that are “best approximations” to inverses, and the monads they generate, which appear throughout algebra and programming.`],
      ['Abelian and homological categories', r`The setting for homology, exact sequences and derived functors in algebra and topology.`],
      ['Topos theory', r`Categories that behave like the universe of sets, giving alternative foundations and links to logic.`],
      ['Higher category theory', r`Categories with arrows between arrows ($n$-categories, $\infty$-categories), used in modern topology and physics.`],
    ],
    applications: [
      ['λ', 'Functional programming', r`Functors, monads and natural transformations are everyday tools in Haskell, Scala, F# and Rust. They structure effects such as errors, state and asynchronous code.`, r`The Option/Maybe type is a monad: chained lookups stop cleanly at the first missing value.`],
      ['⇄', 'Databases and data migration', r`Categorical databases treat a schema as a category and data as a functor into sets, so migrations between schemas become functors with provable guarantees.`, r`The CQL tool migrates data between schemas without losing integrity constraints.`],
      ['◎', 'Quantum computing', r`Monoidal categories give string diagrams, a graphical language for quantum processes. The ZX-calculus uses them to simplify and optimise quantum circuits.`, r`Quantum compilers rewrite ZX-diagrams to reduce the number of expensive T-gates.`],
      ['∘', 'Systems engineering', r`Complex systems are designed from parts whose interfaces compose. Applied category theory models such designs so that composition is guaranteed to be consistent.`, r`Operads and wiring diagrams describe how components of an aircraft or power grid connect.`],
      ['∑', 'Algebraic topology and geometry', r`Category theory was invented for topology and became the working language of algebraic geometry, homological algebra and representation theory.`, r`Homology is a functor from spaces to groups, which turns topological questions into algebra.`],
      ['🧠', 'Machine learning theory', r`Researchers use categories to describe neural network architectures, gradient-based learning and probabilistic programs compositionally.`, r`Backpropagation can be described as a functor between categories of “lenses”.`],
    ],
    careers: ['Pure mathematicians', 'Programming-language researchers', 'Functional programmers', 'Quantum computing researchers', 'Theoretical physicists'],
  },

  arithmetic: {
    scope: [
      ['Number systems', r`Natural numbers, integers, fractions, decimals and the place-value notation used to write them in base 10, base 2 and other bases.`],
      ['The four operations', r`Addition, subtraction, multiplication and division, their properties, and written algorithms such as long division.`],
      ['Fractions, ratios and percentages', r`Parts of a whole, proportional reasoning, rates and percentage change.`],
      ['Divisibility and primes', r`Factors, multiples, prime factorisation, greatest common divisor and least common multiple.`],
      ['Exponents and roots', r`Powers, square roots, scientific notation and orders of magnitude.`],
      ['Estimation and mental arithmetic', r`Rounding, approximation and checking whether answers are reasonable.`],
    ],
    applications: [
      ['＄', 'Personal finance and banking', r`Budgets, loans, interest, taxes and exchange rates all reduce to arithmetic with percentages. Compound interest is repeated multiplication.`, r`£1000 at 5% a year for 10 years grows to $1000 \times 1.05^{10} \approx$ £1629.`],
      ['⌗', 'Computer hardware', r`Processors do arithmetic in binary inside their arithmetic logic units, billions of times per second, and represent decimals with floating-point numbers.`, r`$13 = 1101_2$, and adding binary numbers uses the same carrying rule as decimal addition.`],
      ['⚖', 'Measurement and units', r`Converting units, scaling recipes, mixing medicines and reading maps all rely on multiplication, division and ratios.`, r`A 1:25,000 map means 4 cm on paper is $4 \times 25{,}000 = 100{,}000$ cm, or 1 km.`],
      ['🛒', 'Business and retail', r`Pricing, discounts, profit margins, stock-taking and sales tax are arithmetic done at enormous scale by people and software.`, r`A 20% discount followed by 10% off is a total discount of $1 - 0.8 \times 0.9 = 28\%$, not 30%.`],
      ['∑', 'Estimation in science', r`Order-of-magnitude (Fermi) estimates let scientists and engineers check results quickly before doing detailed calculations.`, r`About $10^{11}$ stars in the Milky Way times about $10^{11}$ galaxies gives roughly $10^{22}$ stars in the observable universe.`],
      ['✓', 'Check digits and codes', r`Barcodes, ISBNs and bank account numbers include a digit computed by arithmetic, so typing errors are detected automatically.`, r`An EAN-13 barcode multiplies digits alternately by 1 and 3 and the total must be a multiple of 10.`],
    ],
    careers: ['Accountants', 'Shopkeepers and traders', 'Nurses and pharmacists', 'Engineers', 'Programmers', 'Everyone'],
  },
};
