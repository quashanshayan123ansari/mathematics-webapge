const r = String.raw;

export default {
  probability: {
    era: '1650s – today',
    figures: 'Pascal, Fermat, Jacob Bernoulli, de Moivre, Laplace, Kolmogorov',
    overview: [
      r`Probability is the mathematics of uncertainty. It assigns numbers between 0 and 1 to events, and its rules let us combine them: the probability that one of two exclusive events happens is the sum, and the probability that two independent events both happen is the product.`,
      r`Individual random events are unpredictable, but large numbers of them are remarkably regular. In the **Galton board** of the demo, every ball bounces left or right at random on each of $n$ rows of pegs. Its final bin is the number of rightward bounces, which follows the **binomial distribution** $\binom nk p^k(1-p)^{n-k}$. As more balls fall, the histogram settles onto the theoretical curve.`,
      r`Two great theorems explain this order. The **Law of Large Numbers** says averages of many independent trials converge to the expected value. The **Central Limit Theorem** says sums of many independent random effects are approximately **normally** distributed: the bell curve. That is why bell curves appear everywhere, from heights to measurement errors.`,
    ],
    ideas: ['Sample spaces and events', 'Conditional probability and independence', 'Bayes’ theorem', 'Random variables and expectation', 'Binomial and normal distributions', 'Law of Large Numbers and CLT'],
    formulas: [
      [r`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`, 'Bayes’ theorem', 'How to update a belief after seeing evidence.'],
      [r`P(X = k) = \binom{n}{k}p^k(1-p)^{n-k}`, 'Binomial distribution', 'k successes in n independent trials.'],
      [r`E[X] = np,\qquad \operatorname{Var}(X) = np(1-p)`, 'Binomial mean and variance', 'The demo compares these with the sample values.'],
      [r`\frac{S_n - n\mu}{\sigma\sqrt n} \xrightarrow{d} \mathcal N(0, 1)`, 'Central Limit Theorem', 'Standardised sums become normal.'],
      [r`\varphi(x) = \frac{1}{\sqrt{2\pi}}e^{-x^2/2}`, 'Normal density', 'The bell curve.'],
      [r`P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}`, 'Chebyshev’s inequality', 'Works for any distribution with finite variance.'],
    ],
    example: {
      title: 'A positive medical test',
      problem: r`A disease affects 1% of people. A test catches 99% of cases but also flags 5% of healthy people. If you test positive, what is the chance you are ill?`,
      steps: [
        r`$P(D) = 0.01$, $P(+ \mid D) = 0.99$, $P(+ \mid \neg D) = 0.05$.`,
        r`Total positives: $P(+) = 0.99 \cdot 0.01 + 0.05 \cdot 0.99 = 0.0099 + 0.0495 = 0.0594$.`,
        r`Bayes: $P(D \mid +) = \frac{0.0099}{0.0594} \approx 0.167$.`,
        r`Most positives come from the large healthy group.`,
      ],
      answer: r`Only about 17%, a famous counter-intuitive result of Bayes’ theorem.`,
    },
    history: r`Probability theory began in 1654 with letters between Pascal and Fermat about dividing the stakes in an unfinished game. Jacob Bernoulli proved the first Law of Large Numbers (published 1713), de Moivre found the normal approximation to the binomial (1733), and Laplace developed the Central Limit Theorem. Kolmogorov placed the subject on rigorous axioms in 1933.`,
    timeline: [
      ['1654', 'Pascal & Fermat', 'The problem of points.'],
      ['1713', 'Jacob Bernoulli', '“Ars Conjectandi”: Law of Large Numbers.'],
      ['1733', 'Abraham de Moivre', 'Normal approximation to the binomial.'],
      ['1812', 'Pierre-Simon Laplace', '“Théorie analytique des probabilités”.'],
      ['1933', 'Andrey Kolmogorov', 'Axiomatic probability.'],
    ],
    applications: [
      ['🏥', 'Medicine', 'Clinical trials and diagnostic tests are interpreted with probability.'],
      ['🛡', 'Insurance', 'Premiums are set from expected losses over many policies.'],
      ['🤖', 'Artificial intelligence', 'Language models and spam filters predict the most probable next word or label.'],
      ['🌦', 'Forecasting', '“70% chance of rain” is a calibrated probability from ensembles of simulations.'],
    ],
  },

  statistics: {
    era: '1750s – today',
    figures: 'Gauss, Legendre, Galton, Pearson, Fisher, Neyman',
    overview: [
      r`Statistics is the science of learning from data. Probability goes from a model to the data it predicts; statistics goes backwards, from observed data to conclusions about the model, while quantifying the uncertainty.`,
      r`A central tool is **regression**: fitting a line (or curve) to noisy points. The **least-squares** line minimises the sum of squared vertical distances from the points to the line. In the demo those squared distances are drawn as literal pink squares: try your own line and watch the total area exceed the minimum. The correlation $r$ measures how tightly the points cluster around the best line.`,
      r`Statistics also asks whether patterns are real or due to chance. **Confidence intervals** give plausible ranges for unknown quantities, **hypothesis tests** measure how surprising data would be if nothing were going on, and **Bayesian** methods update probability distributions over hypotheses. Good statistics also means good design: randomised experiments, adequate samples and honest reporting.`,
    ],
    ideas: ['Mean, variance, standard deviation', 'Least-squares regression', 'Correlation is not causation', 'Sampling distributions', 'Confidence intervals and tests', 'Bayesian inference'],
    formulas: [
      [r`\bar x = \frac1n\sum x_i,\qquad s^2 = \frac{1}{n-1}\sum(x_i - \bar x)^2`, 'Sample mean and variance', 'Dividing by n − 1 makes the variance estimate unbiased.'],
      [r`m = \frac{\sum(x_i - \bar x)(y_i - \bar y)}{\sum(x_i - \bar x)^2},\quad b = \bar y - m\bar x`, 'Least-squares line', 'Minimises Σ(yᵢ − mxᵢ − b)².'],
      [r`r = \frac{\sum(x_i - \bar x)(y_i - \bar y)}{\sqrt{\sum(x_i - \bar x)^2\sum(y_i - \bar y)^2}}`, 'Correlation coefficient', 'From −1 (perfect negative) to +1 (perfect positive).'],
      [r`\bar x \pm 1.96\,\frac{s}{\sqrt n}`, '95% confidence interval', 'For a mean with large n.'],
      [r`\hat\beta = (X^{\mathsf T}X)^{-1}X^{\mathsf T}\mathbf y`, 'Normal equations', 'Least squares with many variables is linear algebra.'],
    ],
    example: {
      title: 'Fitting a line by hand',
      problem: r`Fit $y = mx + b$ to the points $(1, 2), (2, 3), (3, 5)$.`,
      steps: [
        r`Means: $\bar x = 2$, $\bar y = 10/3$.`,
        r`$\sum(x_i - \bar x)(y_i - \bar y) = (-1)(-\tfrac43) + 0 + (1)(\tfrac53) = 3$ and $\sum(x_i - \bar x)^2 = 2$.`,
        r`So $m = 3/2$ and $b = \tfrac{10}{3} - \tfrac32\cdot 2 = \tfrac13$.`,
        r`Residuals: $2 - \tfrac{11}{6} = \tfrac16$, $3 - \tfrac{10}{3} = -\tfrac13$, $5 - \tfrac{29}{6} = \tfrac16$; they sum to 0 as they must.`,
      ],
      answer: r`$y = 1.5x + 0.333$, with sum of squared errors $\tfrac{1}{36} + \tfrac19 + \tfrac1{36} = \tfrac16$.`,
    },
    history: r`Legendre (1805) and Gauss (1809) invented least squares to fit planetary orbits. Francis Galton discovered “regression to the mean” in heredity studies in the 1880s, and Karl Pearson developed correlation and the chi-squared test. Ronald Fisher (1920s–30s) created experimental design, maximum likelihood and analysis of variance, and Neyman and Pearson formalised hypothesis testing.`,
    timeline: [
      ['1805', 'Adrien-Marie Legendre', 'Publishes the method of least squares.'],
      ['1809', 'Carl Friedrich Gauss', 'Least squares and the normal distribution of errors.'],
      ['1886', 'Francis Galton', 'Regression towards the mean.'],
      ['1900', 'Karl Pearson', 'Chi-squared test.'],
      ['1925', 'Ronald Fisher', '“Statistical Methods for Research Workers”.'],
    ],
    applications: [
      ['💊', 'Clinical trials', 'Randomised trials and significance tests decide which treatments work.'],
      ['🗳', 'Polling', 'Opinion polls estimate population views from samples with margins of error.'],
      ['🧪', 'Science', 'Every experimental result is reported with statistical uncertainty.'],
      ['📊', 'Business', 'A/B tests, forecasting and quality control are applied statistics.'],
    ],
  },

  'stochastic-processes': {
    era: '1900 – today',
    figures: 'Bachelier, Einstein, Wiener, Markov, Lévy, Itô',
    overview: [
      r`A stochastic process is randomness that unfolds over time: a sequence or continuum of random variables $X_t$. The simplest is the **random walk**, where a walker takes independent random steps. In 3D, as in the demo, walkers wander off in all directions and their cloud spreads out from the origin.`,
      r`The key law is that typical distance grows like $\sqrt t$, not $t$: to go twice as far, a random walker needs four times as long. Taking smaller and faster steps gives **Brownian motion**, the jittery path of pollen in water, which Einstein used in 1905 to prove that atoms exist. Its density spreads according to the heat equation, linking probability to PDEs.`,
      r`**Markov chains** are processes where the future depends only on the present, not the past; they power everything from PageRank to speech recognition. **Lévy flights**, with occasional huge jumps, break the $\sqrt t$ law and model animal foraging and market crashes. **Itô calculus** makes it possible to do calculus with Brownian paths, the foundation of mathematical finance.`,
    ],
    ideas: ['Random walks', 'Diffusion: distance ∝ √t', 'Brownian motion (Wiener process)', 'Markov property', 'Martingales', 'Itô calculus and stochastic differential equations'],
    formulas: [
      [r`E\big[|X_t|^2\big] = d\,\sigma^2 t`, 'Diffusive spreading', 'Mean squared distance grows linearly in time in d dimensions.'],
      [r`W_t - W_s \sim \mathcal N(0,\ t - s)`, 'Brownian increments', 'Independent, normally distributed, variance equal to elapsed time.'],
      [r`\frac{\partial p}{\partial t} = \frac{\sigma^2}{2}\nabla^2 p`, 'Diffusion equation', 'The density of Brownian particles obeys the heat equation.'],
      [r`P(X_{n+1} = j \mid X_n = i, \dots) = P_{ij}`, 'Markov chain', 'Only the current state matters.'],
      [r`dS_t = \mu S_t\,dt + \sigma S_t\,dW_t`, 'Geometric Brownian motion', 'The standard model of stock prices in Black–Scholes.'],
    ],
    example: {
      title: 'How far does a random walker get?',
      problem: r`A walker on a line takes 100 steps of $\pm1$ with equal probability. What is the typical distance from the start?`,
      steps: [
        r`Each step $S_i$ has mean 0 and variance 1.`,
        r`Position $X = S_1 + \dots + S_{100}$ has variance $100$ by independence.`,
        r`So the root-mean-square distance is $\sqrt{100} = 10$.`,
        r`By the CLT, about 95% of walkers end within $\pm 20$ of the start.`,
      ],
      answer: r`About 10 steps away, not 100. Distance grows like the square root of time.`,
    },
    history: r`Louis Bachelier modelled stock prices with Brownian motion in his 1900 thesis. Einstein (1905) and Smoluchowski (1906) explained Brownian motion physically, and Jean Perrin’s experiments confirmed atoms. Andrey Markov introduced his chains in 1906, Norbert Wiener constructed Brownian motion rigorously in 1923, and Kiyosi Itô created stochastic calculus in the 1940s.`,
    timeline: [
      ['1900', 'Louis Bachelier', '“Théorie de la spéculation”.'],
      ['1905', 'Albert Einstein', 'Brownian motion and the existence of atoms.'],
      ['1906', 'Andrey Markov', 'Markov chains.'],
      ['1923', 'Norbert Wiener', 'Rigorous construction of Brownian motion.'],
      ['1944', 'Kiyosi Itô', 'Stochastic integrals.'],
    ],
    applications: [
      ['📈', 'Finance', 'Option pricing (Black–Scholes) and risk models use stochastic differential equations.'],
      ['🧬', 'Biology', 'Molecules diffuse in cells; genes drift randomly in populations.'],
      ['🔍', 'Search and AI', 'PageRank and many generative models (diffusion models) are stochastic processes.'],
      ['📞', 'Queues', 'Call centres, networks and traffic are modelled as random arrival processes.'],
    ],
  },

  'information-theory': {
    era: '1948 – today',
    figures: 'Shannon, Hartley, Nyquist, Huffman, Kolmogorov',
    overview: [
      r`Information theory measures information itself. Claude Shannon defined the **entropy** of a random source as the average surprise of its outcomes: $H = -\sum p_i \log_2 p_i$ bits. A fair coin has 1 bit of entropy, a certain outcome has 0, and eight equally likely symbols have 3.`,
      r`Entropy is the ultimate limit of **compression**. No lossless code can use fewer than $H$ bits per symbol on average, and good codes come close. **Huffman coding**, built live in the demo, repeatedly merges the two least likely symbols into a tree; reading the branches gives short codewords to common symbols and long ones to rare symbols. Drag the bars and watch the tree reshape while the average length stays between $H$ and $H + 1$.`,
      r`Shannon’s second great theorem concerns **noisy channels**: every channel has a capacity $C$, and below that rate information can be sent with arbitrarily few errors using clever error-correcting codes. These results underlie every modern communication system, from deep-space probes to mobile phones, and entropy reappears in physics, statistics and machine learning.`,
    ],
    ideas: ['Information as surprise', 'Entropy in bits', 'Source coding theorem', 'Huffman and arithmetic coding', 'Channel capacity', 'Error-correcting codes'],
    formulas: [
      [r`H(X) = -\sum_i p_i \log_2 p_i`, 'Shannon entropy', 'Average information per symbol, in bits.'],
      [r`H(X) \le \bar L < H(X) + 1`, 'Source coding theorem', 'Optimal prefix codes are within one bit of entropy.'],
      [r`C = B\log_2\Big(1 + \frac{S}{N}\Big)`, 'Shannon–Hartley', 'Capacity of a channel with bandwidth B and signal-to-noise ratio S/N.'],
      [r`D_{\mathrm{KL}}(P\|Q) = \sum p_i\log\frac{p_i}{q_i} \ge 0`, 'Kullback–Leibler divergence', 'Extra bits paid for using the wrong model; the loss behind many ML models.'],
      [r`\sum_i 2^{-\ell_i} \le 1`, 'Kraft inequality', 'Which codeword lengths are possible for a prefix code.'],
      [r`I(X;Y) = H(X) - H(X\mid Y)`, 'Mutual information', 'How much knowing Y reduces uncertainty about X.'],
    ],
    example: {
      title: 'Entropy of a biased source',
      problem: r`A source emits A, B, C, D with probabilities $\tfrac12, \tfrac14, \tfrac18, \tfrac18$. Find its entropy and a Huffman code.`,
      steps: [
        r`$H = \tfrac12\cdot1 + \tfrac14\cdot2 + \tfrac18\cdot3 + \tfrac18\cdot3 = 1.75$ bits.`,
        r`Huffman: merge C and D (total $\tfrac14$), then that with B ($\tfrac12$), then with A.`,
        r`Codes: A = 0, B = 10, C = 110, D = 111.`,
        r`Average length $= \tfrac12\cdot1 + \tfrac14\cdot2 + \tfrac18\cdot3\cdot2 = 1.75$ bits.`,
      ],
      answer: r`The Huffman code exactly reaches the entropy, 1.75 bits instead of 2 for a fixed-length code. Try “Powers of ½” in the demo.`,
    },
    history: r`Nyquist (1924) and Hartley (1928) studied how much information telegraph and telephone lines could carry. Claude Shannon’s 1948 paper “A Mathematical Theory of Communication” created the field at a stroke. David Huffman found optimal prefix codes in 1952 as a student project, and turbo codes (1993) and LDPC codes finally approached Shannon’s capacity limit in practice.`,
    timeline: [
      ['1928', 'Ralph Hartley', 'Logarithmic measure of information.'],
      ['1948', 'Claude Shannon', '“A Mathematical Theory of Communication”.'],
      ['1950', 'Richard Hamming', 'Hamming error-correcting codes.'],
      ['1952', 'David Huffman', 'Optimal prefix codes.'],
      ['1993', 'Berrou, Glavieux & Thitimajshima', 'Turbo codes approach channel capacity.'],
    ],
    applications: [
      ['🗜', 'Compression', 'ZIP, PNG and video codecs approach entropy limits.'],
      ['📡', 'Telecommunications', 'Wi-Fi, 5G and satellite links use capacity-approaching error-correcting codes.'],
      ['🧠', 'Machine learning', 'Cross-entropy loss trains classifiers and language models.'],
      ['🧬', 'Biology', 'Information theory measures the information content of DNA and neural signals.'],
    ],
  },
};
