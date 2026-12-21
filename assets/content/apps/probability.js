// Scope, detailed applications and careers for the Probability & Statistics branches.
const r = String.raw;

export default {
  probability: {
    scope: [
      ['Sample spaces and events', r`Outcomes, events as sets, and the axioms of probability.`],
      ['Counting and classical probability', r`Equally likely outcomes, permutations and combinations.`],
      ['Conditional probability and independence', r`Updating on information, Bayes’ theorem, the law of total probability.`],
      ['Random variables and distributions', r`Binomial, Poisson, geometric, uniform, exponential and normal distributions.`],
      ['Expectation and variance', r`Averages, spread, covariance and moment generating functions.`],
      ['Limit theorems', r`The law of large numbers and the central limit theorem.`],
    ],
    applications: [
      ['🛡', 'Insurance', r`Insurers price policies from the probabilities and expected costs of accidents, illness and death across large groups of customers.`, r`If a claim of £10,000 has probability 0.02 a year, the fair premium is $0.02 \times 10{,}000 = $ £200 plus costs.`],
      ['🏥', 'Medical testing', r`Bayes’ theorem shows how likely a positive test result is to be correct, which depends heavily on how common the disease is.`, r`A 99%-accurate test for a disease affecting 1 in 1000 gives a positive result that is right only about 9% of the time.`],
      ['📧', 'Spam filters and AI', r`Naive Bayes filters compute the probability that an email is spam from its words, and modern AI models output probability distributions over the next word.`, r`An email containing “winner” and “claim now” is scored with $P(\text{spam} \mid \text{words})$.`],
      ['🎰', 'Games and gambling', r`Casinos guarantee profit through a small negative expected value for players; game designers balance odds in board and video games.`, r`European roulette has expected return $-\frac{1}{37} \approx -2.7\%$ per bet.`],
      ['🌦', 'Weather forecasting', r`Ensemble forecasts run many simulations with slightly different starting points, and the fraction that shows rain becomes the forecast probability.`, r`“70% chance of rain” means rain in about 70% of the ensemble runs.`],
      ['🔧', 'Reliability engineering', r`Engineers compute the probability that systems with many parts fail, and add redundancy to make failure extremely unlikely.`, r`Two independent backups each failing with probability 0.01 both fail with probability 0.0001.`],
    ],
    careers: ['Actuaries', 'Data scientists', 'Risk analysts', 'Epidemiologists', 'Game designers', 'Reliability engineers'],
  },

  statistics: {
    scope: [
      ['Descriptive statistics', r`Summarising data with means, medians, spread and graphs.`],
      ['Sampling and study design', r`Random samples, surveys, experiments, randomisation and bias.`],
      ['Estimation', r`Point estimates, maximum likelihood, confidence intervals.`],
      ['Hypothesis testing', r`$p$-values, significance, power, t-tests and chi-squared tests.`],
      ['Regression and modelling', r`Linear and logistic regression, ANOVA and model selection.`],
      ['Bayesian and computational statistics', r`Priors and posteriors, bootstrap, Monte Carlo methods.`],
    ],
    applications: [
      ['💊', 'Clinical trials', r`New medicines are approved only after randomised controlled trials show, statistically, that they work better than a placebo or existing treatment.`, r`The Pfizer–BioNTech COVID-19 vaccine trial with about 43,000 people estimated 95% efficacy.`],
      ['🗳', 'Polls and surveys', r`A random sample of about 1000 people can estimate the opinion of millions with a margin of error of about ±3 percentage points.`, r`Margin of error $\approx 1.96\sqrt{p(1 - p)/n} \approx 0.031$ for $p = 0.5$, $n = 1000$.`],
      ['🏭', 'Quality control', r`Factories sample products and use control charts to detect when a process drifts, a method pioneered by Shewhart and Deming.`, r`Six Sigma aims for no more than 3.4 defects per million.`],
      ['🌐', 'A/B testing', r`Tech companies show two versions of a page to random users and use hypothesis tests to decide which works better.`, r`Testing whether a new “Buy” button raises the click rate from 3.0% to 3.3%.`],
      ['⚾', 'Sport', r`Teams evaluate players and strategies with statistics, from baseball’s “Moneyball” to expected goals in football.`, r`Expected goals (xG) estimates the probability that each shot becomes a goal.`],
      ['🌍', 'Science and policy', r`Climate trends, economic indicators and census results are statistical estimates that guide public decisions.`, r`Global temperature trends are estimated by regression on thousands of station records.`],
    ],
    careers: ['Statisticians', 'Data scientists', 'Biostatisticians', 'Market researchers', 'Economists', 'Sports analysts'],
  },

  'stochastic-processes': {
    scope: [
      ['Random walks', r`Sums of random steps, recurrence and gambler’s ruin.`],
      ['Markov chains', r`Memoryless processes, transition matrices and stationary distributions.`],
      ['Poisson and renewal processes', r`Random arrivals in time.`],
      ['Brownian motion', r`Continuous random paths and their surprising properties.`],
      ['Martingales', r`Fair games, stopping times and convergence.`],
      ['Stochastic calculus', r`Itô integrals, stochastic differential equations and diffusion.`],
    ],
    applications: [
      ['📈', 'Finance', r`Stock prices are modelled by geometric Brownian motion, and option prices by the Black–Scholes model built on stochastic calculus.`, r`$dS = \mu S\,dt + \sigma S\,dW$ gives log-normally distributed prices.`],
      ['📞', 'Queues and networks', r`Call centres, web servers and checkouts are modelled as queues with random arrivals to decide how many servers are needed.`, r`In an M/M/1 queue with load $\rho$, the average number in the system is $\rho/(1 - \rho)$.`],
      ['🔍', 'Search and recommendation', r`PageRank is the stationary distribution of a random surfer clicking links, a Markov chain on the web.`, r`A page’s rank is the long-run fraction of time the surfer spends there.`],
      ['🧬', 'Genetics and evolution', r`Random changes in gene frequencies (genetic drift) and mutations are modelled with Markov chains and diffusions.`, r`The Wright–Fisher model predicts how fast a neutral gene is lost or fixed.`],
      ['🎲', 'Monte Carlo simulation', r`Markov chain Monte Carlo samples from complicated distributions in physics, statistics and AI.`, r`The Metropolis algorithm simulates the Ising model of magnetism.`],
      ['🤖', 'AI and speech', r`Hidden Markov models were the backbone of speech recognition, and diffusion models generate images by reversing a stochastic process.`, r`Image generators start from pure noise and gradually remove it.`],
    ],
    careers: ['Quantitative analysts', 'Operations researchers', 'Actuaries', 'Machine learning researchers', 'Population geneticists'],
  },

  'information-theory': {
    scope: [
      ['Entropy and information', r`Measuring uncertainty and information in bits.`],
      ['Source coding (compression)', r`Huffman, arithmetic and Lempel–Ziv codes and the entropy limit.`],
      ['Channel coding', r`Error-correcting codes and the capacity of noisy channels.`],
      ['Mutual information and divergence', r`How much one variable tells about another; KL divergence.`],
      ['Rate–distortion theory', r`The limits of lossy compression.`],
      ['Algorithmic information', r`Kolmogorov complexity and randomness of individual strings.`],
    ],
    applications: [
      ['🗜', 'File compression', r`ZIP, PNG and similar formats use entropy coding and Lempel–Ziv to shrink files close to the theoretical limit.`, r`English text has about 1–1.5 bits of entropy per letter, so it compresses well.`],
      ['📶', 'Mobile and Wi-Fi', r`5G and Wi-Fi use LDPC and polar codes that come within a fraction of a decibel of Shannon’s capacity limit.`, r`Polar codes, invented by Erdal Arıkan in 2009, are used in 5G control channels.`],
      ['🛰', 'Deep-space communication', r`Probes billions of kilometres away send data with powerful error-correcting codes so that faint signals can be decoded.`, r`Voyager uses Reed–Solomon and convolutional codes to send data from interstellar space.`],
      ['🧠', 'Machine learning', r`Cross-entropy loss, KL divergence and mutual information are standard tools for training classifiers and language models.`, r`A language model is trained to minimise the cross-entropy of the next word.`],
      ['🧬', 'Biology and neuroscience', r`DNA is an information code, and neuroscientists measure how many bits neurons transmit.`, r`Each DNA base carries at most 2 bits.`],
      ['🔐', 'Cryptography', r`Shannon defined perfect secrecy using entropy, and password strength is measured in bits of entropy.`, r`A random 12-character password from 94 symbols has about $12\log_2 94 \approx 79$ bits.`],
    ],
    careers: ['Communications engineers', 'Data compression engineers', 'Machine learning researchers', 'Cryptographers', 'Neuroscientists'],
  },
};
