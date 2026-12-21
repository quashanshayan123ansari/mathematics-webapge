const r = String.raw;

export default {
  combinatorics: {
    era: 'c. 500 BC – today',
    figures: 'Piṅgala, al-Karajī, Yang Hui, Pascal, Euler, Erdős',
    overview: [
      r`Combinatorics is the art of counting: how many ways can things be arranged, chosen or combined? Its basic tools are the **rule of product** (choices made in sequence multiply) and the **rule of sum** (disjoint cases add).`,
      r`The number of ways to choose $k$ objects from $n$, ignoring order, is the **binomial coefficient** $\binom nk$. These numbers fill **Pascal’s triangle**, where each entry is the sum of the two above it. The triangle hides many patterns: rows sum to powers of 2, diagonals contain the counting numbers, triangular numbers and Fibonacci numbers, and colouring entries by their remainder mod 2, as in the demo, produces the fractal **Sierpiński triangle**. Other moduli give their own fractal patterns, explained by Lucas’ theorem.`,
      r`Beyond counting, combinatorics studies existence and structure: the **pigeonhole principle**, **Ramsey theory** (complete disorder is impossible), designs, partitions and generating functions, which turn counting problems into algebra. It is the mathematics behind algorithms, probability and coding theory.`,
    ],
    ideas: ['Rules of sum and product', 'Permutations and combinations', 'Pascal’s triangle', 'Binomial theorem', 'Pigeonhole principle', 'Generating functions'],
    formulas: [
      [r`\binom nk = \frac{n!}{k!\,(n-k)!}`, 'Binomial coefficient', 'Ways to choose k items from n.'],
      [r`\binom nk = \binom{n-1}{k-1} + \binom{n-1}{k}`, 'Pascal’s rule', 'Either the first item is chosen or it is not.'],
      [r`(x + y)^n = \sum_{k=0}^n \binom nk x^k y^{n-k}`, 'Binomial theorem', 'Setting x = y = 1 shows row n sums to 2ⁿ.'],
      [r`\binom nk \equiv \prod_i \binom{n_i}{k_i} \pmod p`, 'Lucas’ theorem', 'Uses base-p digits; explains the fractal patterns in the demo.'],
      [r`C_n = \frac{1}{n+1}\binom{2n}{n}`, 'Catalan numbers', 'Count bracketings, binary trees, triangulations of polygons and more.'],
    ],
    example: {
      title: 'Counting committees',
      problem: r`A class has 8 students. How many ways are there to choose a 3-person committee, and how many to choose a president, secretary and treasurer?`,
      steps: [
        r`Unordered: $\binom83 = \frac{8\cdot7\cdot6}{3\cdot2\cdot1} = 56$.`,
        r`Ordered (distinct roles): $8 \cdot 7 \cdot 6 = 336$ by the rule of product.`,
        r`Check: each committee can be assigned roles in $3! = 6$ ways, and $56 \cdot 6 = 336$. ✓`,
        r`$\binom83 = 56$ is also the entry in row 8, position 3 of Pascal’s triangle.`,
      ],
      answer: r`56 committees; 336 ways to fill three distinct roles.`,
    },
    history: r`Indian scholars, including Piṅgala (c. 200 BC) on poetic metres, counted combinations, and al-Karajī (c. 1000) and Yang Hui (1261) described the triangle long before Pascal’s 1654 “Traité du triangle arithmétique”. Euler founded graph theory and partition theory, and 20th-century combinatorics, driven by Paul Erdős and the needs of computer science, became a major field.`,
    timeline: [
      ['c. 200 BC', 'Piṅgala', 'Counting poetic metres; early binomial patterns.'],
      ['c. 1000', 'al-Karajī', 'Describes the binomial triangle.'],
      ['1261', 'Yang Hui', 'The triangle in Chinese mathematics.'],
      ['1654', 'Blaise Pascal', '“Treatise on the Arithmetical Triangle”.'],
      ['1930', 'Frank Ramsey', 'Ramsey’s theorem.'],
    ],
    applications: [
      ['💻', 'Algorithms', 'Analysing running time means counting operations and configurations.'],
      ['🎰', 'Probability and games', 'Lottery odds and poker hands are counted with binomial coefficients.'],
      ['🧬', 'Genomics', 'Counting sequences and alignments underlies bioinformatics.'],
      ['🔐', 'Security', 'Password strength is the number of possible combinations.'],
    ],
  },

  'graph-theory': {
    era: '1736 – today',
    figures: 'Euler, Hamilton, Kirchhoff, Kőnig, Erdős, Appel & Haken',
    overview: [
      r`A **graph** is a set of vertices (dots) joined by edges (lines). This simple abstraction models road networks, social networks, molecules, electrical circuits, the internet and the dependencies between tasks. Graph theory studies paths, connectivity, colourings, matchings and flows in such networks.`,
      r`The demo lays out famous graphs in 3D with a physics simulation: edges act like springs and vertices repel each other until the structure settles. The **Petersen graph**, with 10 vertices and 15 edges, is a classic counterexample; $K_7$ connects every pair of 7 vertices; $Q_4$ is the skeleton of the 4D hypercube.`,
      r`Many results are surprisingly deep. **Euler** showed that a walk using every edge exactly once exists precisely when at most two vertices have odd degree. The **Four Colour Theorem** says every map can be coloured with four colours so that neighbours differ; its 1976 proof was the first major theorem proved with a computer. Algorithms such as Dijkstra’s shortest paths make graphs central to computer science.`,
    ],
    ideas: ['Vertices, edges and degrees', 'Paths, cycles and connectivity', 'Euler and Hamilton paths', 'Trees', 'Graph colouring', 'Planar graphs'],
    formulas: [
      [r`\sum_{v} \deg(v) = 2|E|`, 'Handshake lemma', 'Each edge contributes two endpoints; so the number of odd-degree vertices is even.'],
      [r`V - E + F = 2`, 'Euler’s formula (planar)', 'For a connected graph drawn in the plane without crossings.'],
      [r`E = V - 1`, 'Trees', 'A connected graph with no cycles has exactly one fewer edge than vertices.'],
      [r`|E| \le 3V - 6`, 'Planarity bound', 'Shows that K₅ (10 edges, 5 vertices) is not planar.'],
      [r`\chi(G) \le \Delta(G) + 1`, 'Greedy colouring bound', 'The greedy algorithm in the demo never needs more colours than max degree + 1.'],
      [r`\tau(K_n) = n^{n-2}`, 'Cayley’s formula', 'The number of spanning trees of the complete graph.'],
    ],
    example: {
      title: 'The bridges of Königsberg',
      problem: r`Königsberg had 4 land masses joined by 7 bridges, with degrees 5, 3, 3, 3. Can you walk across every bridge exactly once?`,
      steps: [
        r`Model land masses as vertices and bridges as edges.`,
        r`Each time a walk passes through a vertex it uses two edges, so intermediate vertices need even degree.`,
        r`Only the start and end may have odd degree, so at most two odd vertices are allowed.`,
        r`Königsberg has four vertices of odd degree.`,
      ],
      answer: r`Impossible. Euler’s 1736 argument is considered the first theorem of graph theory.`,
    },
    history: r`Euler solved the Königsberg bridge problem in 1736. Kirchhoff used graphs for electrical circuits (1847) and Cayley counted trees for chemistry. The Four Colour Conjecture (1852) resisted proof until Appel and Haken’s computer-assisted proof in 1976. Erdős and Rényi founded random graph theory in 1959, and network science grew with the internet.`,
    timeline: [
      ['1736', 'Leonhard Euler', 'Seven bridges of Königsberg.'],
      ['1857', 'William Rowan Hamilton', 'The Icosian game: Hamiltonian cycles.'],
      ['1959', 'Erdős & Rényi', 'Random graphs.'],
      ['1959', 'Edsger Dijkstra', 'Shortest-path algorithm.'],
      ['1976', 'Appel & Haken', 'Four Colour Theorem.'],
    ],
    applications: [
      ['🗺', 'Navigation', 'Route planners run shortest-path algorithms on road graphs.'],
      ['👥', 'Social networks', 'Friend suggestions and influence analysis use graph structure.'],
      ['🧪', 'Chemistry', 'Molecules are graphs; graph neural networks predict their properties.'],
      ['📅', 'Scheduling', 'Exam timetables and register allocation are graph-colouring problems.'],
    ],
  },

  'cellular-automata': {
    era: '1936 – today',
    figures: 'Turing, von Neumann, Ulam, Conway, Wolfram, Cook',
    overview: [
      r`The theory of computation asks what can be computed at all, and how efficiently. Its models range from **Turing machines** to **cellular automata**: grids of cells, each in a simple state, updated in parallel by a local rule. Despite their simplicity, these systems can be as powerful as any computer.`,
      r`**Conway’s Game of Life** uses just two rules: a live cell with two or three live neighbours survives, and a dead cell with exactly three live neighbours is born. From these come gliders that travel, oscillators like the pulsar, and the **Gosper glider gun** in the demo, which emits a stream of gliders forever. Life is **Turing complete**: patterns can be built that simulate any computer.`,
      r`**Elementary cellular automata** are one-dimensional, with each cell looking at itself and its two neighbours, so there are $2^8 = 256$ possible rules. Rule 90 draws Sierpiński’s triangle, Rule 30 looks random, and Rule 110 was proved Turing complete. These examples show a central theme of computation: simple rules can produce unbounded complexity, and some questions about them, like whether a pattern ever dies, are **undecidable**.`,
    ],
    ideas: ['Turing machines', 'Computability and undecidability', 'Cellular automata', 'Game of Life', 'Turing completeness', 'Complexity classes P and NP'],
    formulas: [
      [r`s_{t+1}(x) = f\big(s_t(x-1), s_t(x), s_t(x+1)\big)`, 'Elementary automaton', 'Each 1D cell updates from its 3-cell neighbourhood.'],
      [r`\text{Rule } N:\ f(l,c,r) = \big\lfloor N / 2^{4l + 2c + r}\big\rfloor \bmod 2`, 'Wolfram numbering', 'The 8 output bits of the rule, read as a binary number from 0 to 255.'],
      [r`\text{Rule 90}:\ s_{t+1}(x) = s_t(x-1) \oplus s_t(x+1)`, 'Rule 90 = XOR', 'Starting from one cell, it draws Pascal’s triangle mod 2.'],
      [r`\nexists\ H:\ H(M, w) = \begin{cases}1 & M \text{ halts on } w\\ 0 & \text{otherwise}\end{cases}`, 'Halting problem', 'No algorithm decides whether every program halts (Turing, 1936).'],
      [r`\mathrm{P} \subseteq \mathrm{NP} \subseteq \mathrm{PSPACE}`, 'Complexity classes', 'Whether P = NP is the most famous open problem in computer science.'],
    ],
    example: {
      title: 'The blinker oscillator',
      problem: r`In the Game of Life, three live cells in a horizontal row. What happens next?`,
      steps: [
        r`The middle cell has 2 live neighbours, so it survives.`,
        r`The two end cells have 1 live neighbour each, so they die.`,
        r`The cells directly above and below the middle each have 3 live neighbours, so they are born.`,
        r`The result is a vertical row of three, which by symmetry flips back next step.`,
      ],
      answer: r`A period-2 oscillator, the “blinker”. Draw it in the demo to watch it flip.`,
    },
    history: r`Alan Turing defined his machines in 1936 to show that the Entscheidungsproblem is unsolvable. In the 1940s Stanisław Ulam and John von Neumann invented cellular automata to study self-reproducing machines. John Conway created the Game of Life in 1970, popularised by Martin Gardner. Stephen Wolfram catalogued elementary automata in the 1980s, and Matthew Cook proved Rule 110 universal (published 2004).`,
    timeline: [
      ['1936', 'Alan Turing', 'Turing machines and the halting problem.'],
      ['1948', 'John von Neumann', 'Self-reproducing cellular automata.'],
      ['1970', 'John Conway', 'The Game of Life.'],
      ['1971', 'Stephen Cook', 'NP-completeness.'],
      ['2004', 'Matthew Cook', 'Rule 110 is Turing complete.'],
    ],
    applications: [
      ['💻', 'Computer science', 'Computability theory tells us which problems no program can ever solve.'],
      ['🔥', 'Simulation', 'Cellular automata model forest fires, traffic and crystal growth.'],
      ['🎲', 'Random numbers', 'Rule 30 was used as a pseudo-random generator in Mathematica.'],
      ['🧬', 'Biology', 'Pigment patterns on sea shells resemble elementary automata.'],
    ],
  },
};
