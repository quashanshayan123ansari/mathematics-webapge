// Notable people and key results for the Discrete Mathematics & Computation branches.
const r = String.raw;

export default {
  combinatorics: {
    people: [
      ['Blaise Pascal', '1623–1662', r`Pascal’s triangle and binomial coefficients.`],
      ['Leonhard Euler', '1707–1783', r`Partitions, generating functions and derangements.`],
      ['Percy MacMahon', '1854–1929', r`“Combinatory Analysis” (1915), the first major treatise.`],
      ['Frank Ramsey', '1903–1930', r`Ramsey theory: complete disorder is impossible.`],
      ['Paul Erdős', '1913–1996', r`The probabilistic method, Ramsey numbers and 1,500 papers.`],
      ['Gian-Carlo Rota', '1932–1999', r`Möbius inversion on posets, putting combinatorics on firm foundations.`],
      ['Richard Stanley', 'b. 1944', r`“Enumerative Combinatorics” and algebraic combinatorics.`],
    ],
    axioms: [
      ['Rule of sum and rule of product', r`If one task can be done in $m$ ways and another in $n$ ways, choosing one of them gives $m + n$ ways, and doing both gives $m \cdot n$ ways.`],
    ],
    postulates: [
      ['Bijective principle', r`Two finite sets have the same size if their elements can be paired off one-to-one. Many counting proofs work by finding such a pairing.`],
    ],
    definitions: [
      ['Permutation', r`An ordered arrangement; there are $n!$ of $n$ objects and $\frac{n!}{(n - k)!}$ of $k$ chosen from $n$.`],
      ['Binomial coefficient', r`$\binom nk = \frac{n!}{k!(n - k)!}$, the number of $k$-element subsets of an $n$-set.`],
      ['Generating function', r`$A(x) = \sum a_n x^n$, packing a whole sequence into one power series.`],
      ['Catalan numbers', r`$C_n = \frac{1}{n + 1}\binom{2n}{n}$, counting balanced parentheses, binary trees and more.`],
    ],
    lemmas: [
      ['Pigeonhole Principle', r`If $n + 1$ objects go into $n$ boxes, some box holds at least two.`],
      ['Handshake Lemma', r`In any group, the number of people who shook an odd number of hands is even.`],
    ],
    propositions: [
      ['Pascal’s rule', r`$\binom nk = \binom{n - 1}{k - 1} + \binom{n - 1}{k}$.`],
      ['Sum of a row', r`$\sum_{k=0}^n \binom nk = 2^n$.`],
      ['Vandermonde’s identity', r`$\binom{m + n}{r} = \sum_k \binom mk\binom{n}{r - k}$.`],
    ],
    theorems: [
      ['Binomial Theorem', r`$(x + y)^n = \sum_{k=0}^n \binom nk x^{n-k} y^k$.`],
      ['Inclusion–Exclusion Principle', r`$\left|\bigcup A_i\right| = \sum |A_i| - \sum |A_i \cap A_j| + \sum |A_i \cap A_j \cap A_k| - \cdots$.`],
      ['Ramsey’s Theorem', r`For any $r, s$ there is $R(r, s)$ such that any 2-colouring of the edges of $K_n$, $n \ge R(r, s)$, has a red $K_r$ or a blue $K_s$. E.g. $R(3, 3) = 6$.`],
      ['Hall’s Marriage Theorem', r`A bipartite graph has a matching saturating side $X$ iff every $S \subseteq X$ has at least $|S|$ neighbours.`],
      ['Pólya Enumeration Theorem', r`Counts colourings up to symmetry using the cycle index of the symmetry group.`],
    ],
  },

  'graph-theory': {
    people: [
      ['Leonhard Euler', '1707–1783', r`Solved the Seven Bridges of Königsberg (1736), founding graph theory.`],
      ['Gustav Kirchhoff', '1824–1887', r`Matrix-tree theorem from electrical circuits.`],
      ['Arthur Cayley', '1821–1895', r`Counted trees: $n^{n-2}$ labelled trees on $n$ vertices.`],
      ['Dénes Kőnig', '1884–1944', r`First textbook on graph theory (1936) and Kőnig’s theorem.`],
      ['Kazimierz Kuratowski', '1896–1980', r`Characterised planar graphs (1930).`],
      ['Edsger Dijkstra', '1930–2002', r`Shortest-path algorithm (1956).`],
      ['Appel & Haken', '1976', r`Kenneth Appel and Wolfgang Haken proved the Four Colour Theorem with a computer.`],
    ],
    axioms: [
      ['Graph', r`A pair $G = (V, E)$: a set of vertices and a set of edges, each edge joining two vertices.`],
    ],
    postulates: [
      ['Four Colour Conjecture (1852)', r`Guthrie’s claim that four colours suffice for any map. It was an open problem for 124 years before becoming a theorem.`],
    ],
    definitions: [
      ['Degree', r`$\deg(v)$: the number of edges at vertex $v$.`],
      ['Path, cycle, tree', r`A path visits distinct vertices; a cycle returns to the start; a tree is connected with no cycles.`],
      ['Planar graph', r`A graph that can be drawn in the plane with no crossing edges.`],
      ['Chromatic number', r`$\chi(G)$: the fewest colours needed so adjacent vertices differ.`],
      ['Eulerian / Hamiltonian', r`An Eulerian circuit uses every edge once; a Hamiltonian cycle visits every vertex once.`],
    ],
    lemmas: [
      ['Handshaking Lemma', r`$\sum_{v} \deg(v) = 2|E|$, so the number of odd-degree vertices is even.`],
      ['Tree edges', r`A tree on $n$ vertices has exactly $n - 1$ edges.`],
    ],
    propositions: [
      ['Bipartite test', r`A graph is bipartite if and only if it has no odd cycle.`],
      ['Planar edge bound', r`A simple planar graph with $n \ge 3$ vertices has at most $3n - 6$ edges, so $K_5$ is not planar.`],
    ],
    theorems: [
      ['Euler’s Theorem', r`A connected graph has an Eulerian circuit iff every vertex has even degree.`],
      ['Euler’s Formula (planar graphs)', r`A connected planar graph has $V - E + F = 2$.`],
      ['Kuratowski’s Theorem', r`A graph is planar iff it contains no subdivision of $K_5$ or $K_{3,3}$.`],
      ['Four Colour Theorem', r`Every planar graph can be coloured with at most four colours.`],
      ['Cayley’s Formula', r`There are $n^{n-2}$ labelled trees on $n$ vertices.`],
      ['Max-Flow Min-Cut Theorem', r`The maximum flow through a network equals the capacity of its smallest cut.`],
    ],
  },

  'cellular-automata': {
    people: [
      ['Alan Turing', '1912–1954', r`Turing machines and the undecidability of the halting problem (1936).`],
      ['Alonzo Church', '1903–1995', r`Lambda calculus and the Church–Turing thesis.`],
      ['John von Neumann', '1903–1957', r`Invented cellular automata with Stanislaw Ulam; a self-replicating automaton.`],
      ['John Conway', '1937–2020', r`The Game of Life (1970).`],
      ['Stephen Wolfram', 'b. 1959', r`Classified elementary cellular automata; Rule 30 and Rule 110.`],
      ['Stephen Cook', 'b. 1939', r`NP-completeness (Cook–Levin theorem, 1971); posed P vs NP.`],
      ['Noam Chomsky', 'b. 1928', r`The Chomsky hierarchy of formal languages.`],
    ],
    axioms: [
      ['Turing machine', r`A finite set of states, a tape alphabet, and a transition function $\delta(q, a) = (q', b, \text{L/R})$: read, write, move, change state.`],
      ['Cellular automaton rule', r`Each cell updates synchronously from its own state and its neighbours’ states by the same local rule.`],
    ],
    postulates: [
      ['Church–Turing Thesis', r`Every function that can be computed by an effective step-by-step procedure can be computed by a Turing machine. It is a thesis about the informal notion of “algorithm”, so it cannot be proved.`],
      ['P ≠ NP (conjecture)', r`Widely believed but unproven: some problems whose solutions are quick to check are not quick to solve.`],
    ],
    definitions: [
      ['Decidable', r`A problem is decidable if some Turing machine always halts with the correct yes/no answer.`],
      ['Complexity class P', r`Problems solvable in polynomial time $O(n^k)$ by a deterministic machine.`],
      ['Complexity class NP', r`Problems whose “yes” answers can be verified in polynomial time.`],
      ['Elementary CA (Wolfram code)', r`A 1D two-state automaton with 3-cell neighbourhoods; the 8 outputs form a number from 0 to 255.`],
    ],
    lemmas: [
      ['Pumping Lemma (regular languages)', r`For a regular language there is $p$ such that every string of length $\ge p$ splits as $xyz$ with $xy^iz$ in the language for all $i$. So $\{a^nb^n\}$ is not regular.`],
    ],
    propositions: [
      ['Life’s rules (B3/S23)', r`A dead cell with exactly 3 live neighbours is born; a live cell with 2 or 3 survives; all others die.`],
      ['Countably many programs', r`There are countably many Turing machines but uncountably many functions $\mathbb N \to \{0, 1\}$, so most functions are uncomputable.`],
    ],
    theorems: [
      ['Undecidability of the Halting Problem', r`No algorithm can decide, for every program and input, whether the program halts.`],
      ['Cook–Levin Theorem', r`Boolean satisfiability (SAT) is NP-complete.`],
      ['Rice’s Theorem', r`Every non-trivial property of what a program computes is undecidable.`],
      ['Universality of Rule 110 (Cook, 2004)', r`The elementary cellular automaton Rule 110 is Turing-complete. So is Conway’s Game of Life.`],
      ['Garden of Eden Theorem', r`A cellular automaton has configurations with no predecessor iff it has two different finite patterns with the same successor.`],
    ],
  },
};
