// Scope, detailed applications and careers for the Discrete Mathematics & Computation branches.
const r = String.raw;

export default {
  combinatorics: {
    scope: [
      ['Enumerative combinatorics', r`Counting arrangements: permutations, combinations, partitions and generating functions.`],
      ['Combinatorial designs', r`Arranging objects with balance and symmetry: Latin squares, block designs, finite geometries.`],
      ['Extremal combinatorics', r`How large or small a structure can be before some pattern must appear.`],
      ['Ramsey theory', r`Order that inevitably appears in large enough systems.`],
      ['Probabilistic method', r`Proving existence by showing a random object works with positive probability.`],
      ['Algebraic and topological combinatorics', r`Symmetric functions, posets, matroids and polytopes.`],
    ],
    applications: [
      ['🔐', 'Passwords and security', r`Counting the number of possible keys tells how long a brute-force attack would take, and guides password rules.`, r`A 4-digit PIN has $10^4 = 10{,}000$ possibilities; a 128-bit key has $2^{128} \approx 3.4 \times 10^{38}$.`],
      ['🧪', 'Experimental design', r`Block designs and Latin squares let scientists test many treatments fairly with few trials, cancelling out nuisance effects.`, r`A $4 \times 4$ Latin square tests 4 fertilisers across 4 rows and 4 columns of a field with no repeats.`],
      ['🧬', 'Bioinformatics', r`Genome assembly, sequence alignment and protein folding involve counting and searching huge combinatorial spaces.`, r`There are $4^{20} \approx 10^{12}$ possible DNA sequences of length 20.`],
      ['📅', 'Scheduling and timetabling', r`Sports fixtures, exam timetables and tournament draws are combinatorial arrangements with constraints.`, r`A round-robin league of 20 teams needs $\binom{20}{2} = 190$ matches per half-season.`],
      ['🎲', 'Games and lotteries', r`Odds in card games and lotteries are ratios of combinatorial counts.`, r`The chance of winning a 6-from-49 lottery is $1/\binom{49}{6} = 1/13{,}983{,}816$.`],
      ['💻', 'Algorithms', r`Analysing how many steps an algorithm takes, or how many cases a search must try, is combinatorics.`, r`Sorting $n$ items by comparisons needs at least $\log_2 n! \approx n\log_2 n$ comparisons.`],
    ],
    careers: ['Computer scientists', 'Cryptographers', 'Statisticians', 'Bioinformaticians', 'Operations researchers'],
  },

  'graph-theory': {
    scope: [
      ['Basic structure', r`Vertices, edges, degrees, paths, cycles, connectivity and trees.`],
      ['Traversals', r`Eulerian and Hamiltonian paths and circuits.`],
      ['Colouring', r`Vertex and edge colouring, chromatic number and the Four Colour Theorem.`],
      ['Planarity and embeddings', r`Drawing graphs without crossings, Kuratowski’s theorem.`],
      ['Network flows and matchings', r`Max-flow min-cut, bipartite matching, assignment problems.`],
      ['Algorithmic and random graphs', r`Shortest paths, spanning trees, and the Erdős–Rényi random graph.`],
    ],
    applications: [
      ['🗺', 'Navigation and maps', r`Road networks are weighted graphs, and route planners compute shortest paths with Dijkstra’s algorithm and its faster variants.`, r`Google Maps and satellite navigation find routes across graphs with millions of junctions in milliseconds.`],
      ['🌐', 'The internet and social networks', r`The web, the internet and social networks are graphs; centrality measures find influential people and important pages.`, r`Facebook’s friendship graph has average separation of about 3.5 people.`],
      ['📦', 'Logistics and delivery', r`Delivery routing, warehouse picking and airline crew scheduling are graph problems such as the travelling salesman and vehicle routing.`, r`Parcel companies optimise routes to avoid left turns, saving millions of litres of fuel.`],
      ['🧪', 'Chemistry and biology', r`Molecules are graphs of atoms and bonds; protein interaction networks and food webs are graphs too.`, r`Counting the isomers of an alkane is counting trees, as Cayley did in 1875.`],
      ['📡', 'Frequency assignment', r`Assigning radio frequencies or exam slots so that neighbours do not clash is graph colouring.`, r`Mobile network towers that overlap must get different frequencies (different colours).`],
      ['🤖', 'AI and knowledge graphs', r`Search engines and AI systems store facts as knowledge graphs, and graph neural networks learn from network data.`, r`Graph neural networks predict properties of new molecules for drug discovery.`],
    ],
    careers: ['Software engineers', 'Network engineers', 'Logistics analysts', 'Data scientists', 'Computational chemists'],
  },

  'cellular-automata': {
    scope: [
      ['Automata and formal languages', r`Finite automata, regular expressions, context-free grammars and the Chomsky hierarchy.`],
      ['Turing machines and computability', r`What can be computed at all, and the halting problem.`],
      ['Complexity theory', r`P, NP, NP-completeness, and the resources (time, memory) problems need.`],
      ['Cellular automata', r`Grids of cells updating by simple local rules, from Wolfram’s rules to Conway’s Game of Life.`],
      ['Models of computation', r`Lambda calculus, circuits, quantum computation and their equivalence.`],
      ['Emergence and universality', r`How simple rules produce complex, even Turing-complete, behaviour.`],
    ],
    applications: [
      ['💻', 'Compilers and programming languages', r`Lexers use finite automata and parsers use context-free grammars to turn source code into programs.`, r`A regular expression like [0-9]+ is compiled into a finite automaton that recognises numbers.`],
      ['🔐', 'Cryptography and security', r`Security is based on problems believed to be computationally hard, and complexity theory makes this precise.`, r`If P = NP, most of today’s public-key cryptography would be breakable.`],
      ['🧬', 'Biology and nature', r`Cellular automata model shell patterns, tumour growth, forest fires and the spread of epidemics.`, r`The patterns on the cone snail Conus textile resemble Wolfram’s Rule 30.`],
      ['🚗', 'Traffic simulation', r`The Nagel–Schreckenberg cellular automaton reproduces real traffic jams that appear “from nowhere”.`, r`Each car accelerates, brakes or randomly slows according to the cell ahead.`],
      ['🎲', 'Random number generation', r`Rule 30 was used as the random generator in Mathematica because its output looks random.`, r`The centre column of Rule 30 started from one black cell passes many randomness tests.`],
      ['⚙', 'Software verification and limits', r`Rice’s theorem and the halting problem explain why no tool can find every bug, and guide how verification tools are designed.`, r`Static analysers must sometimes give false alarms or miss bugs; they cannot be perfect.`],
    ],
    careers: ['Computer scientists', 'Compiler engineers', 'Security researchers', 'Complex-systems scientists', 'Algorithm designers'],
  },
};
