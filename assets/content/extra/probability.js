// Notable people and key results for the Probability & Statistics branches.
const r = String.raw;

export default {
  probability: {
    people: [
      ['Gerolamo Cardano', '1501–1576', r`“Liber de Ludo Aleae”: first systematic treatment of chance in dice games.`],
      ['Blaise Pascal & Pierre de Fermat', '1654', r`Their letters on the “problem of points” founded probability theory.`],
      ['Jacob Bernoulli', '1655–1705', r`“Ars Conjectandi” (1713) and the first law of large numbers.`],
      ['Abraham de Moivre', '1667–1754', r`The normal approximation to the binomial (an early central limit theorem).`],
      ['Thomas Bayes', '1701–1761', r`Bayes’ theorem for updating beliefs on evidence.`],
      ['Pierre-Simon Laplace', '1749–1827', r`“Théorie analytique des probabilités”; generalised the central limit theorem.`],
      ['Andrey Kolmogorov', '1903–1987', r`Axiomatised probability with measure theory (1933).`],
    ],
    axioms: [
      ['Kolmogorov Axiom 1 (non-negativity)', r`$P(A) \ge 0$ for every event $A$.`],
      ['Kolmogorov Axiom 2 (normalisation)', r`$P(\Omega) = 1$: something certainly happens.`],
      ['Kolmogorov Axiom 3 (countable additivity)', r`For disjoint events, $P\left(\bigcup A_i\right) = \sum P(A_i)$.`],
    ],
    postulates: [
      ['Principle of indifference (Laplace)', r`With no reason to favour any of $n$ outcomes, assign each probability $1/n$. This is the classical definition $P(A) = \frac{\text{favourable}}{\text{possible}}$.`],
    ],
    definitions: [
      ['Conditional probability', r`$P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$ for $P(B) > 0$.`],
      ['Independence', r`$A$ and $B$ are independent if $P(A \cap B) = P(A)P(B)$.`],
      ['Random variable', r`A measurable function $X : \Omega \to \mathbb R$.`],
      ['Expectation and variance', r`$\mathbb E[X] = \sum x\,P(X = x)$ (or $\int x f(x)\,dx$) and $\operatorname{Var}X = \mathbb E[(X - \mathbb E X)^2]$.`],
    ],
    lemmas: [
      ['Markov’s inequality', r`For $X \ge 0$ and $a > 0$: $P(X \ge a) \le \mathbb E[X]/a$.`],
      ['Chebyshev’s inequality', r`$P(|X - \mu| \ge k\sigma) \le 1/k^2$.`],
      ['Borel–Cantelli Lemma', r`If $\sum P(A_n) < \infty$, only finitely many $A_n$ occur, with probability 1.`],
    ],
    propositions: [
      ['Complement rule', r`$P(A^c) = 1 - P(A)$.`],
      ['Inclusion–exclusion', r`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`],
      ['Linearity of expectation', r`$\mathbb E[aX + bY] = a\,\mathbb E[X] + b\,\mathbb E[Y]$, even for dependent variables.`],
    ],
    theorems: [
      ['Bayes’ Theorem', r`$P(A \mid B) = \dfrac{P(B \mid A)\,P(A)}{P(B)}$.`],
      ['Law of Total Probability', r`If $B_1, \dots, B_n$ partition $\Omega$: $P(A) = \sum P(A \mid B_i)P(B_i)$.`],
      ['Strong Law of Large Numbers', r`For i.i.d. $X_i$ with mean $\mu$: $\bar X_n \to \mu$ with probability 1.`],
      ['Central Limit Theorem', r`For i.i.d. $X_i$ with finite variance $\sigma^2$: $\dfrac{\bar X_n - \mu}{\sigma/\sqrt n} \to N(0, 1)$ in distribution.`],
    ],
  },

  statistics: {
    people: [
      ['Carl Friedrich Gauss', '1777–1855', r`Least squares and the normal (Gaussian) error distribution.`],
      ['Francis Galton', '1822–1911', r`Correlation and regression to the mean.`],
      ['Karl Pearson', '1857–1936', r`Correlation coefficient, chi-squared test, and the first statistics department.`],
      ['William Sealy Gosset', '1876–1937', r`The Student’s $t$-distribution, developed at the Guinness brewery.`],
      ['Ronald Fisher', '1890–1962', r`Maximum likelihood, analysis of variance, design of experiments.`],
      ['Jerzy Neyman & Egon Pearson', '1933', r`The Neyman–Pearson framework for hypothesis tests and confidence intervals.`],
      ['Florence Nightingale', '1820–1910', r`Pioneered statistical graphics (polar area diagrams) for public health.`],
    ],
    axioms: [
      ['Probability model', r`Data are assumed to be realisations of random variables from a distribution $P_\theta$ in a family indexed by unknown parameters $\theta$.`],
    ],
    postulates: [
      ['i.i.d. sampling', r`Observations are assumed independent and identically distributed. Most standard methods depend on this.`],
      ['Likelihood principle', r`All the evidence the data give about $\theta$ is contained in the likelihood function $L(\theta) = P_\theta(\text{data})$.`],
    ],
    definitions: [
      ['Estimator', r`A function $\hat\theta$ of the data used to guess $\theta$; unbiased if $\mathbb E[\hat\theta] = \theta$.`],
      ['Sample variance', r`$s^2 = \frac{1}{n - 1}\sum (x_i - \bar x)^2$ (the $n - 1$ makes it unbiased).`],
      ['p-value', r`The probability, assuming $H_0$ is true, of a result at least as extreme as the one observed.`],
      ['Confidence interval', r`A random interval that contains $\theta$ with probability $1 - \alpha$ over repeated sampling.`],
      ['Correlation', r`$r = \dfrac{\sum (x_i - \bar x)(y_i - \bar y)}{\sqrt{\sum (x_i - \bar x)^2 \sum (y_i - \bar y)^2}}$.`],
    ],
    lemmas: [
      ['Bias–variance decomposition', r`$\mathbb E[(\hat\theta - \theta)^2] = \operatorname{Var}(\hat\theta) + \operatorname{Bias}(\hat\theta)^2$.`],
    ],
    propositions: [
      ['Standard error of the mean', r`$\operatorname{SD}(\bar X) = \sigma/\sqrt n$.`],
      ['Least-squares line', r`The line minimising $\sum (y_i - a - bx_i)^2$ has $b = r\,\frac{s_y}{s_x}$ and passes through $(\bar x, \bar y)$.`],
    ],
    theorems: [
      ['Gauss–Markov Theorem', r`In a linear model with uncorrelated, equal-variance errors, ordinary least squares is the best linear unbiased estimator.`],
      ['Neyman–Pearson Lemma', r`For simple hypotheses, the likelihood-ratio test is the most powerful test at a given significance level.`],
      ['Cramér–Rao Bound', r`Any unbiased estimator satisfies $\operatorname{Var}(\hat\theta) \ge 1/I(\theta)$ (Fisher information).`],
      ['Glivenko–Cantelli Theorem', r`The empirical distribution function converges uniformly to the true CDF almost surely.`],
      ['Asymptotic normality of MLE', r`Under regularity conditions, $\sqrt n(\hat\theta_{\text{MLE}} - \theta) \to N(0, I(\theta)^{-1})$.`],
    ],
  },

  'stochastic-processes': {
    people: [
      ['Robert Brown', '1773–1858', r`Observed the random jiggling of pollen particles (Brownian motion, 1827).`],
      ['Louis Bachelier', '1870–1946', r`Modelled stock prices with Brownian motion in his 1900 thesis.`],
      ['Albert Einstein', '1879–1955', r`Explained Brownian motion through molecular collisions (1905).`],
      ['Andrey Markov', '1856–1922', r`Introduced Markov chains (1906).`],
      ['Norbert Wiener', '1894–1964', r`Rigorous construction of Brownian motion (the Wiener process).`],
      ['Kiyosi Itô', '1915–2008', r`Stochastic calculus: Itô integral and Itô’s lemma.`],
      ['Joseph Doob', '1910–2004', r`Martingale theory.`],
    ],
    axioms: [
      ['Markov property', r`The future depends on the past only through the present: $P(X_{n+1} \mid X_n, \dots, X_0) = P(X_{n+1} \mid X_n)$.`],
    ],
    postulates: [
      ['Efficient-market hypothesis (finance)', r`Asset prices follow a random walk (or martingale) under the right measure. It underlies Black–Scholes option pricing.`],
    ],
    definitions: [
      ['Stochastic process', r`A family of random variables $(X_t)$ indexed by time.`],
      ['Brownian motion', r`$W_0 = 0$; independent increments; $W_t - W_s \sim N(0, t - s)$; continuous paths.`],
      ['Martingale', r`A process with $\mathbb E[X_{n+1} \mid X_0, \dots, X_n] = X_n$: a “fair game”.`],
      ['Stationary distribution', r`A distribution $\pi$ with $\pi P = \pi$ for a Markov chain with transition matrix $P$.`],
      ['Poisson process', r`Counts of random events at rate $\lambda$, with $N(t) \sim \text{Poisson}(\lambda t)$ and independent increments.`],
    ],
    lemmas: [
      ['Itô’s Lemma', r`For $dX = \mu\,dt + \sigma\,dW$: $df(X) = \left(f'\mu + \tfrac12 f''\sigma^2\right)dt + f'\sigma\,dW$.`],
    ],
    propositions: [
      ['Quadratic variation', r`Brownian motion has $[W]_t = t$; informally $(dW)^2 = dt$.`],
      ['Random walk recurrence (Pólya)', r`A simple random walk returns to the origin with probability 1 in dimensions 1 and 2, but not in 3 or more.`],
    ],
    theorems: [
      ['Ergodic theorem for Markov chains', r`An irreducible, aperiodic, positive-recurrent chain converges to its unique stationary distribution $\pi$.`],
      ['Optional Stopping Theorem', r`For a martingale and a bounded stopping time $T$: $\mathbb E[X_T] = \mathbb E[X_0]$. No betting strategy beats a fair game.`],
      ['Martingale Convergence Theorem', r`An $L^1$-bounded martingale converges almost surely.`],
      ['Donsker’s Theorem', r`Rescaled random walks converge to Brownian motion (the functional central limit theorem).`],
      ['Girsanov’s Theorem', r`Changing the probability measure turns Brownian motion with drift into Brownian motion without drift.`],
    ],
  },

  'information-theory': {
    people: [
      ['Harry Nyquist', '1889–1976', r`Sampling rate and the capacity of telegraph lines.`],
      ['Ralph Hartley', '1888–1970', r`Measured information as the logarithm of the number of possible messages.`],
      ['Claude Shannon', '1916–2001', r`“A Mathematical Theory of Communication” (1948): entropy, channel capacity and coding theorems.`],
      ['Richard Hamming', '1915–1998', r`Hamming codes and Hamming distance for error correction.`],
      ['David Huffman', '1925–1999', r`Huffman coding, an optimal prefix code (1952).`],
      ['Andrey Kolmogorov', '1903–1987', r`Algorithmic complexity: information as the length of the shortest program.`],
    ],
    axioms: [
      ['Shannon–Khinchin axioms', r`An uncertainty measure should be continuous, maximised by the uniform distribution, unchanged by impossible outcomes, and additive over stages. These force $H = -\sum p_i \log p_i$.`],
    ],
    postulates: [
      ['Information is surprise', r`An outcome of probability $p$ carries $I = -\log_2 p$ bits: rarer events are more informative.`],
    ],
    definitions: [
      ['Entropy', r`$H(X) = -\sum_x p(x)\log_2 p(x)$ bits.`],
      ['Mutual information', r`$I(X; Y) = H(X) - H(X \mid Y)$.`],
      ['KL divergence', r`$D(p \,\|\, q) = \sum p(x)\log\frac{p(x)}{q(x)}$.`],
      ['Channel capacity', r`$C = \max_{p(x)} I(X; Y)$.`],
    ],
    lemmas: [
      ['Gibbs’ inequality', r`$D(p \,\|\, q) \ge 0$, with equality iff $p = q$.`],
      ['Kraft inequality', r`A prefix code with codeword lengths $\ell_i$ exists iff $\sum 2^{-\ell_i} \le 1$.`],
    ],
    propositions: [
      ['Entropy bounds', r`$0 \le H(X) \le \log_2 |\mathcal X|$, with the maximum for the uniform distribution.`],
      ['Chain rule', r`$H(X, Y) = H(X) + H(Y \mid X)$.`],
      ['Data processing inequality', r`If $X \to Y \to Z$ is a Markov chain, $I(X; Z) \le I(X; Y)$: processing cannot create information.`],
    ],
    theorems: [
      ['Source Coding Theorem', r`Data from a source can be compressed to about $H$ bits per symbol, and no further without loss.`],
      ['Noisy-Channel Coding Theorem', r`Reliable communication is possible at any rate below $C$, and impossible above it.`],
      ['Shannon–Hartley Theorem', r`A band-limited Gaussian channel has capacity $C = B\log_2(1 + S/N)$ bits per second.`],
    ],
  },
};
