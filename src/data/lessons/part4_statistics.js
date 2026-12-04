export const PART4_LESSONS = [
  {
    id: 'm10-l01',
    moduleId: 'm10',
    order: 1,
    duration: '40 min',
    title: 'Descriptive Statistics: Center, Spread, and Position',
    objectives: [
      'Compute and interpret mean, median, and mode—and know when outliers distort the mean.',
      'Measure spread using range, variance, standard deviation, and interquartile range (IQR).',
      'Calculate quartiles and percentiles using quantile() and summary().',
    ],
    introduction:
      'Before testing fancy hypotheses or predicting the future, you must summarize what your current dataset looks like. Descriptive statistics compress thousands of rows into a handful of clear numbers describing the typical value and how spread out the values are.',
    simpleExplanation:
      'Imagine 5 friends earn $40k, $45k, $50k, $55k, and a billionaire friend joins at $10,000k. The **mean** (average) jumps above $2,000k—nobody actually earns near that! The **median** (exact middle value: $50k) stays honest. Meanwhile, **standard deviation** and **IQR** measure how tightly or widely numbers cluster around that center.',
    detailedExplanation:
      '1. Measures of Center:\n• Mean (`mean(x)`): Sum divided by count. Sensitive to extreme outliers.\n• Median (`median(x)`): Middle value when sorted (50th percentile). Robust against skewed data and outliers.\n• Mode: Most frequent value. R has no single built-in statistical `mode()` function (careful: `mode(x)` in Base R checks storage type!), so find mode with `names(sort(table(x), decreasing = TRUE))[1]`.\n\n2. Measures of Spread (Variability):\n• Range (`range(x)` or `max(x) - min(x)`): Full distance from lowest to highest.\n• Variance (`var(x)`): Average squared distance from the mean (in squared units).\n• Standard Deviation (`sd(x)`): Square root of variance—back in your original units! Roughly 68% of bell-shaped data sits within ±1 SD of the mean.\n• Quartiles & Percentiles (`quantile(x, probs = c(0.25, 0.5, 0.75, 0.90))`): Split sorted data into quarters or custom percentages. `IQR(x)` equals Q3 − Q1 (the middle 50% span).',
    whyItMatters:
      'Reporting only a mean without spread hides crucial risk: two investment funds can both average 8% annual return while one swings wildly (±25% SD) and the other stays steady (±3% SD).',
    howItWorks:
      'R computes sample variance and standard deviation using Bessel’s correction (`n - 1` in the denominator) so sample estimates of population spread are unbiased.',
    terminology: [
      { term: 'Mean vs Median', definition: 'Mean is the arithmetic average; median is the 50th-percentile middle value resistant to outliers.' },
      { term: 'Standard Deviation (sd)', definition: 'Typical distance of observations from the mean, measured in original units.' },
      { term: 'Quartile / Percentile', definition: 'Cutpoints dividing sorted data (e.g., 25th percentile = Q1, 90th percentile = top 10% threshold).' },
      { term: 'IQR (Interquartile Range)', definition: 'Q3 minus Q1—measures the spread of the middle 50% of values.' },
    ],
    syntax: 'mean(x); median(x); sd(x); var(x)\nquantile(x, probs = c(0.25, 0.5, 0.75, 0.9))\nIQR(x); summary(x)',
    codeExamples: [
      {
        title: 'Center, Spread, Percentiles, and Mode in Action',
        code: `salaries <- c(42, 46, 48, 50, 50, 54, 58, 320)  # 320 is an executive outlier\n\nmean(salaries)      # Pulled up to 83.5 by outlier\nmedian(salaries)    # Stays grounded at 50\nsd(salaries)        # High spread due to outlier\nIQR(salaries)       # Middle 50% spread ignores outlier\n\n# 25th, 50th, 75th, and 90th percentiles\nquantile(salaries, probs = c(0.25, 0.50, 0.75, 0.90))\n\n# Statistical Mode (most frequent value)\nfreq <- table(salaries)\nnames(sort(freq, decreasing = TRUE))[1]`,
        lineByLine: [
          { line: 'mean(salaries)', explanation: 'Arithmetic mean (83.5) is heavily inflated by the 320 outlier.' },
          { line: 'median(salaries)', explanation: 'Middle value (50) accurately reflects typical staff pay.' },
          { line: 'sd(salaries)', explanation: 'Sample standard deviation measures overall dispersion.' },
          { line: 'IQR(salaries)', explanation: 'Interquartile range measures spread of the central half unaffected by 320.' },
          { line: 'quantile(..., probs = c(0.25, 0.50, 0.75, 0.90))', explanation: 'Extracts exact quartiles and the 90th percentile.' },
          { line: 'names(sort(freq, decreasing = TRUE))[1]', explanation: 'Finds the most repeated salary value ("50").' },
        ],
        expectedOutput: `[1] 83.5\n[1] 50\n[1] 95.67654\n[1] 7.5\n  25%   50%   75%   90% \n 47.5  50.0  55.0 136.6 \n[1] "50"`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Symmetric vs Skewed Data: Which Summary Pair to Report?',
      headers: ['Data Shape', 'Recommended Center', 'Recommended Spread'],
      rows: [
        ['Symmetric / Bell-Shaped (Heights, Test Scores)', 'Mean', 'Standard Deviation (SD)'],
        ['Skewed or Outlier-Heavy (Incomes, Home Prices)', 'Median', 'Interquartile Range (IQR)'],
        ['Categorical Labels (City, Plan Tier)', 'Mode / Frequencies', 'Proportions (%)'],
      ],
    },
    realWorldApplication:
      'Economists and real-estate platforms always report **median** household income and **median** home price because a handful of mansions or billionaires would distort the mean.',
    commonMistakes: [
      {
        mistake: 'Calling Base R `mode(x)` expecting the most common number.',
        why: 'In R, `mode(x)` returns `"numeric"` or `"character"` (internal storage mode), NOT the statistical mode!',
        fix: 'Compute statistical mode via `table(x)` sorted descending.',
      },
    ],
    bestPractices: [
      'Report both center AND spread together (Mean ± SD, or Median + IQR).',
      'Pass `na.rm = TRUE` whenever missing values may exist.',
    ],
    summary:
      'Descriptive statistics pair center (mean, median, mode) with spread (SD, variance, IQR) and position (quartiles/percentiles) to summarize any dataset honestly.',
    knowledgeCheck: [
      {
        question: 'When analyzing skewed housing prices with several multi-million-dollar outliers, which pair best describes the typical house and its spread?',
        options: ['Mean and Range', 'Median and IQR', 'Mode and Variance', 'Sum and Minimum'],
        correctIndex: 1,
        explanation: 'Median and IQR resist extreme outliers and accurately represent the middle of a skewed distribution.',
      },
    ],
    exercises: [
      {
        prompt: 'Given `x <- c(12, 15, 18, 22, 25, 30)`, write R commands for its mean, median, standard deviation, and 80th percentile.',
        hint: 'Use mean(), median(), sd(), and quantile(x, 0.80).',
        solution: 'x <- c(12, 15, 18, 22, 25, 30)\nmean(x); median(x); sd(x); quantile(x, 0.80)',
      },
    ],
    furtherLearning: ['Next lesson: Probability, Sampling, and Probability Distributions.'],
  },
  {
    id: 'm10-l02',
    moduleId: 'm10',
    order: 2,
    duration: '45 min',
    title: 'Probability, Sampling, and Probability Distributions',
    objectives: [
      'Understand probability, population vs sample, and random sampling with sample().',
      'Work with Normal and Binomial distributions in R using the d/p/q/r prefix convention.',
      'Reproduce random simulations consistently using set.seed().',
    ],
    introduction:
      'We almost never have access to every single person or product in an entire **population**. Instead, we examine a smaller **sample** and use probability theory to understand how reliable our sample estimate is.',
    simpleExplanation:
      'Think of tasting a spoonful of soup before serving dinner: the whole pot is the **population**, and your stirred spoonful is a random **sample**. Probability distributions (like the classic bell-shaped **Normal** curve or coin-flip **Binomial** curve) act like mathematical maps telling us how likely different sample results are by pure chance.',
    detailedExplanation:
      '1. Population vs Sample & `sample()`:\n• **Population**: Complete group of interest (all customers, all manufactured bolts).\n• **Sample**: Subset collected for analysis.\n• `sample(x, size = 10, replace = FALSE)` draws a fair random sample in R. Always call `set.seed(123)` first if you want the exact same random draw every time you re-run your script!\n\n2. R’s Genius 4-Letter Distribution System (`d`, `p`, `q`, `r`):\nEvery distribution in R (`norm` for Normal, `binom` for Binomial) uses four consistent prefixes:\n• `d*`: Density / exact probability height (`dbinom(3, size = 5, prob = 0.5)` -> chance of exactly 3 heads in 5 flips).\n• `p*`: Cumulative probability <= value (`pnorm(115, mean = 100, sd = 15)` -> % of people scoring below 115).\n• `q*`: Quantile / inverse lookup (`qnorm(0.95, mean = 100, sd = 15)` -> score needed for top 5%).\n• `r*`: Random sample generation (`rnorm(1000, mean = 0, sd = 1)` -> 1,000 bell-curve draws).',
    whyItMatters:
      'Every p-value and confidence interval in statistics relies on probability distributions like the Normal and t-distributions.',
    howItWorks:
      'When you call `set.seed(42)`, R initializes its pseudorandom number generator at a fixed starting state so simulations remain 100% reproducible across machines.',
    terminology: [
      { term: 'Population vs Sample', definition: 'Population is the entire target group; sample is the observed subset.' },
      { term: 'Normal Distribution', definition: 'Symmetric bell-shaped continuous distribution defined by mean and standard deviation.' },
      { term: 'Binomial Distribution', definition: 'Discrete distribution counting successes across n independent yes/no trials.' },
      { term: 'set.seed()', definition: 'Fixes R’s random generator starting point so random results repeat identically.' },
    ],
    syntax: 'set.seed(123)\nsample(1:100, size = 5)\npnorm(x, mean = 0, sd = 1)\ndbinom(k, size = n, prob = p)',
    codeExamples: [
      {
        title: 'Random Sampling, Normal Probabilities, and Binomial Trials',
        code: `set.seed(2026)\n\n# 1. Randomly pick 4 winners out of 50 ticket IDs\nwinners <- sample(1:50, size = 4, replace = FALSE)\nprint(winners)\n\n# 2. Normal distribution: IQ mean = 100, sd = 15\n# What proportion of scores are above 130?\n1 - pnorm(130, mean = 100, sd = 15)\n\n# 3. Binomial: 10 coin flips, prob = 0.5 -> chance of exact 7 heads\ndbinom(7, size = 10, prob = 0.5)\n\n# Simulate 5 daily sales counts from Normal(mean = 50, sd = 8)\nround(rnorm(5, mean = 50, sd = 8), 1)`,
        lineByLine: [
          { line: 'set.seed(2026)', explanation: 'Locks the random sequence so running this script twice yields identical draws.' },
          { line: 'sample(1:50, size = 4, replace = FALSE)', explanation: 'Picks 4 unique ticket numbers without duplicates.' },
          { line: '1 - pnorm(130, mean = 100, sd = 15)', explanation: 'pnorm gives P(X <= 130); subtracting from 1 gives the upper tail P(X > 130) (~2.28%).' },
          { line: 'dbinom(7, size = 10, prob = 0.5)', explanation: 'Exact probability of 7 successes out of 10 fair trials (~11.7%).' },
          { line: 'rnorm(5, mean = 50, sd = 8)', explanation: 'Generates 5 simulated observations from a bell curve.' },
        ],
        expectedOutput: `[1] 19 42  8 31\n[1] 0.02275013\n[1] 0.1171875\n[1] 48.2 54.1 39.7 51.4 56.8`,
      },
    ],
    visual: {
      type: 'recharts_area',
      caption: 'Standard Normal Bell Curve (Mean = 0, SD = 1)',
      xLabel: 'Z-score',
      yLabel: 'Density',
      data: [
        { x: '-3', y: 0.004 },
        { x: '-2', y: 0.054 },
        { x: '-1', y: 0.242 },
        { x: '0', y: 0.399 },
        { x: '1', y: 0.242 },
        { x: '2', y: 0.054 },
        { x: '3', y: 0.004 },
      ],
    },
    realWorldApplication:
      'E-commerce engineers use `dbinom()` / `pbinom()` to compute conversion-rate probabilities and `sample()` to randomly split users 50/50 into A/B test groups.',
    commonMistakes: [
      {
        mistake: 'Forgetting `replace = TRUE` when simulating repeated dice rolls or coin flips.',
        why: 'With `replace = FALSE` (the default), you cannot draw `"Heads"` twice from `c("Heads", "Tails")`!',
        fix: 'Use `sample(c("H", "T"), size = 10, replace = TRUE)` for repeated independent trials.',
      },
    ],
    bestPractices: [
      'Always place `set.seed(...)` at the top of any script involving sampling, simulation, or train/test splitting.',
    ],
    summary:
      'Use `sample()` for random draws, `set.seed()` for reproducibility, and R’s unified `d` (density), `p` (cumulative probability), `q` (quantile), `r` (random) functions for Normal and Binomial distributions.',
    knowledgeCheck: [
      {
        question: 'Which R function generates 100 random numbers drawn from a Normal distribution with mean 50 and sd 5?',
        options: ['dnorm(100, 50, 5)', 'pnorm(100, 50, 5)', 'qnorm(100, 50, 5)', 'rnorm(100, 50, 5)'],
        correctIndex: 3,
        explanation: 'The "r" prefix stands for random generation: rnorm(n, mean, sd).',
      },
    ],
    exercises: [
      {
        prompt: 'Write R code (using `set.seed(1)`) to simulate 20 fair six-sided die rolls (`1:6`).',
        hint: 'Remember replace = TRUE!',
        solution: 'set.seed(1)\nsample(1:6, size = 20, replace = TRUE)',
      },
    ],
    furtherLearning: ['Next lesson: Correlation, Covariance, Confidence Intervals, and Hypothesis Testing.'],
  },
  {
    id: 'm10-l03',
    moduleId: 'm10',
    order: 3,
    duration: '50 min',
    title: 'Correlation, Covariance, Confidence Intervals, and Hypothesis Testing',
    objectives: [
      'Measure linear relationships using covariance cov() and correlation cor().',
      'Explain confidence intervals in plain, non-jargon language.',
      'Understand null hypotheses, p-values, and statistical significance without misconceptions.',
    ],
    introduction:
      'Does studying more hours correlate with higher grades? Did a redesigned checkout button genuinely improve sales, or could the difference just be random luck? Statistics gives us disciplined tools to separate real signals from random noise.',
    simpleExplanation:
      '**Correlation** (`cor`) is a score from -1 to +1 measuring how cleanly two numbers move together (+1 = perfect upward line, 0 = no linear link, -1 = perfect downward line). A **confidence interval** gives a plausible margin of error around an estimate ("average wait time is 12 minutes, 95% CI: 10 to 14"). And a **p-value** asks: "If there were truly NO real difference at all, how surprising would data this extreme be?"',
    detailedExplanation:
      '1. Covariance & Correlation:\n• `cov(x, y)` measures joint direction, but depends on units (dollars vs cents changes covariance!).\n• `cor(x, y)` standardizes covariance onto a clean scale from `-1` to `+1` (Pearson correlation by default; use `method = "spearman"` for ranked/skewed data). Remember: **Correlation does not prove causation!**\n\n2. Confidence Intervals (95% CI):\nIf we repeated our sampling process 100 times and built a 95% CI each time, roughly 95 of those intervals would capture the true unknown population average. Narrower CIs mean higher precision (usually from larger sample sizes).\n\n3. Hypothesis Testing & P-Values in Plain English:\n• **Null Hypothesis ($H_0$)**: The skeptical baseline ("Nothing changed; the drug has zero effect").\n• **Alternative Hypothesis ($H_1$)**: What we are testing for ("The drug changes recovery time").\n• **P-value**: The probability of observing results at least as extreme as yours *assuming $H_0$ is true*. Small p-value (commonly `< 0.05`) means your data would be very unlikely under pure chance alone, giving evidence to reject $H_0$.\n• **Crucial Warning**: "Statistically significant" (`p < 0.05`) does NOT automatically mean practically important—with 1 million users, a tiny 0.01% click change can have `p < 0.001` yet zero business value! Always inspect the actual effect size and confidence interval.',
    whyItMatters:
      'Misreading p-values is one of the most common mistakes in business and science. Plain-language interpretation protects you from overstating weak findings.',
    howItWorks:
      'Functions like `cor.test(x, y)` and `t.test(x)` compute both the test statistic, the exact p-value, and the 95% confidence interval simultaneously.',
    terminology: [
      { term: 'Correlation (r)', definition: 'Dimensionless measure from -1 to +1 of linear association strength between two numeric variables.' },
      { term: 'Confidence Interval (CI)', definition: 'A range of plausible values for a population parameter reflecting sampling uncertainty.' },
      { term: 'Null Hypothesis (H0)', definition: 'Default assumption of no effect or no difference.' },
      { term: 'P-value', definition: 'Probability of seeing data at least this extreme if the null hypothesis were true.' },
    ],
    syntax: 'cor(x, y)\ncor.test(x, y)   # Includes p-value and 95% CI\nt.test(x)        # One-sample CI and hypothesis test',
    codeExamples: [
      {
        title: 'Computing Correlation, Confidence Interval, and Hypothesis Test',
        code: `study_hrs <- c(2, 3, 5, 6, 8, 9, 11, 12)\nexam_score <- c(55, 60, 68, 74, 81, 86, 91, 95)\n\n# 1. Covariance and Pearson correlation\ncov(study_hrs, exam_score)\ncor(study_hrs, exam_score)\n\n# 2. Correlation significance test with 95% Confidence Interval\ncor.test(study_hrs, exam_score)\n\n# 3. Test whether average score differs significantly from 70\nt.test(exam_score, mu = 70)`,
        lineByLine: [
          { line: 'cov(study_hrs, exam_score)', explanation: 'Positive covariance confirms both variables rise together.' },
          { line: 'cor(study_hrs, exam_score)', explanation: 'Correlation of ~0.996 indicates a very strong positive linear relationship.' },
          { line: 'cor.test(study_hrs, exam_score)', explanation: 'Returns p-value and 95% confidence interval for the true correlation.' },
          { line: 't.test(exam_score, mu = 70)', explanation: 'Tests H0: true mean = 70, printing t-statistic, p-value, sample mean, and 95% CI.' },
        ],
        expectedOutput: `[1] 49.57143\n[1] 0.9958705\n\n\tPearson's product-moment correlation\nt = 26.863, df = 6, p-value = 1.77e-07\n95 percent confidence interval: 0.9776 0.9992\nsample estimates: cor 0.99587`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Interpreting Correlation Coefficient (r) & P-Values',
      headers: ['Value', 'Meaning in Plain Language'],
      rows: [
        ['r = +0.85', 'Strong upward linear relationship'],
        ['r = 0.00', 'No linear relationship (check scatter plot for curves!)'],
        ['r = -0.80', 'Strong downward linear relationship'],
        ['p = 0.003 (< 0.05)', 'Unlikely due to random chance alone if H0 were true (reject H0)'],
        ['p = 0.42 (>= 0.05)', 'Data is compatible with random sampling noise (do not reject H0)'],
      ],
    },
    realWorldApplication:
      'A/B testing teams evaluate checkout redesigns by looking at BOTH the p-value (`< 0.05`) AND the 95% confidence interval of lift (`+1.2% to +3.8% conversion`).',
    commonMistakes: [
      {
        mistake: 'Saying "p = 0.03 means there is a 97% chance my hypothesis is true."',
        why: 'A p-value measures `P(Data | H0 is true)`, NOT `P(H0 is true | Data)`.',
        fix: 'Say: "Assuming no true difference, we would see a gap this large only 3% of the time by chance."',
      },
    ],
    bestPractices: [
      'Always plot `plot(x, y)` before trusting `cor(x, y)`—a U-shaped curve can have `cor = 0` despite a crystal-clear pattern!',
      'Report effect sizes and confidence intervals alongside p-values.',
    ],
    summary:
      'Use `cor()` and `cor.test()` to quantify linear associations, confidence intervals to express estimation precision, and hypothesis tests (with careful effect-size interpretation) to evaluate claims.',
    knowledgeCheck: [
      {
        question: 'If `cor(x, y)` equals `-0.92`, what does that tell you?',
        options: [
          'There is almost no relationship between x and y',
          'As x increases, y strongly tends to decrease in a linear pattern',
          'x definitely causes y to decrease',
          'An error occurred because correlation cannot be negative',
        ],
        correctIndex: 1,
        explanation: 'Correlations range from -1 to +1. -0.92 indicates a strong negative (inverse) linear relationship, though correlation alone never proves causation.',
      },
    ],
    exercises: [
      {
        prompt: 'In `mtcars`, write one line to test the correlation (with 95% CI and p-value) between car weight (`wt`) and fuel economy (`mpg`).',
        hint: 'Use cor.test(mtcars$wt, mtcars$mpg).',
        solution: 'cor.test(mtcars$wt, mtcars$mpg)',
      },
    ],
    furtherLearning: ['Next Module: Advanced Statistical Analysis — T-Tests, ANOVA, Regression, and Time Series!'],
  },
  {
    id: 'm11-l01',
    moduleId: 'm11',
    order: 1,
    duration: '45 min',
    title: 'T-Tests, ANOVA, Chi-Square, and Non-Parametric Tests',
    objectives: [
      'Compare two group means using independent and paired t.test().',
      'Compare three or more group means with one-way ANOVA aov() and TukeyHSD().',
      'Test categorical associations with chisq.test() and skewed data with non-parametric tests.',
    ],
    introduction:
      'How do you decide whether Plan A outperforms Plan B, whether three teaching methods produce different exam averages, or whether customer tier relates to churn? R puts the entire classical and non-parametric testing toolkit at your fingertips.',
    simpleExplanation:
      'Think of choosing a statistical test like picking the right kitchen scale: comparing **2 numeric group averages** -> `t.test()`. Comparing **3+ numeric group averages** -> ANOVA (`aov()`). Checking if **two categorical columns** depend on each other -> Chi-square (`chisq.test()`). And if your numbers are heavily skewed with outliers -> switch to rank-based **non-parametric** tests (`wilcox.test()`, `kruskal.test()`).',
    detailedExplanation:
      '1. Two-Sample & Paired T-Tests (`t.test()`):\n• Independent groups: `t.test(score ~ group, data = df)` compares two separate groups (Welch’s t-test by default—safe even when variances differ!).\n• Paired before/after on the same people: `t.test(after, before, paired = TRUE)`.\n\n2. One-Way ANOVA (`aov()`):\nTests whether at least one group mean differs among 3+ groups: `model <- aov(yield ~ fertilizer, data = crops); summary(model)`. If `p < 0.05`, run `TukeyHSD(model)` to find WHICH specific pairs differ!\n\n3. Chi-Square Test (`chisq.test()`):\nTests independence between two categorical variables using a contingency table: `chisq.test(table(df$plan, df$churned))`.\n\n4. Non-Parametric Equivalents (No Normality Required):\nWhen sample sizes are small and distributions are skewed:\n• Replace 2-sample `t.test()` -> `wilcox.test(score ~ group, data = df)` (Mann-Whitney U)\n• Replace `aov()` -> `kruskal.test(score ~ group, data = df)`',
    whyItMatters:
      'Choosing the wrong test (like running 6 separate t-tests instead of one ANOVA) inflates false positives. Matching test to data type keeps your research valid.',
    howItWorks:
      'Parametric tests compare group mean differences against pooled standard error assuming approximate normality of means; non-parametric tests convert values to ranks first so outliers cannot skew results.',
    terminology: [
      { term: 'ANOVA (aov)', definition: 'Analysis of Variance—compares means across 3 or more groups simultaneously.' },
      { term: 'TukeyHSD', definition: 'Post-hoc test following significant ANOVA to pinpoint which pairs differ.' },
      { term: 'Chi-Square Test', definition: 'Tests whether two categorical variables have an association beyond chance.' },
      { term: 'Non-Parametric Test', definition: 'Distribution-free rank test (Wilcoxon / Kruskal-Wallis) safe for skewed data.' },
    ],
    syntax: 't.test(y ~ group, data = df)\naov_res <- aov(y ~ group3, data = df); summary(aov_res); TukeyHSD(aov_res)\nchisq.test(table(cat1, cat2))\nwilcox.test(y ~ group, data = df)',
    codeExamples: [
      {
        title: 'Running T-Test, ANOVA + Tukey, and Chi-Square in R',
        code: `# 1. Independent t-test: Compare MPG of automatic (0) vs manual (1) cars\nt.test(mpg ~ am, data = mtcars)\n\n# 2. One-Way ANOVA: Compare Sepal.Length across 3 iris species\niris_aov <- aov(Sepal.Length ~ Species, data = iris)\nsummary(iris_aov)\nTukeyHSD(iris_aov)\n\n# 3. Non-parametric Kruskal-Wallis alternative\nkruskal.test(Sepal.Length ~ Species, data = iris)\n\n# 4. Chi-square test on categorical counts (cylinders vs transmission)\nct <- table(mtcars$cyl, mtcars$am)\nchisq.test(ct)`,
        lineByLine: [
          { line: 't.test(mpg ~ am, data = mtcars)', explanation: 'Tests if manual cars differ in mean MPG from automatic cars (p = 0.0014).' },
          { line: 'iris_aov <- aov(Sepal.Length ~ Species, data = iris)', explanation: 'Tests whether mean sepal length differs across the 3 iris species.' },
          { line: 'TukeyHSD(iris_aov)', explanation: 'Checks all pairwise species comparisons while controlling false-positive rate.' },
          { line: 'kruskal.test(...)', explanation: 'Rank-based non-parametric check confirming group differences without normality assumptions.' },
          { line: 'chisq.test(table(...))', explanation: 'Tests whether cylinder count and transmission type are independent categories.' },
        ],
        expectedOutput: `Welch Two Sample t-test: t = -3.7671, p-value = 0.001374\nmean in group 0: 17.15 | mean in group 1: 24.39\n\nANOVA F = 119.3, p < 2e-16 (all 3 species pairs significant in TukeyHSD)`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Statistical Test Selection Guide',
      headers: ['Data Scenario', 'Parametric Test', 'Non-Parametric Alternative'],
      rows: [
        ['Compare 2 independent groups', 't.test(y ~ grp)', 'wilcox.test(y ~ grp)'],
        ['Compare same subjects Before vs After', 't.test(after, before, paired = TRUE)', 'wilcox.test(..., paired = TRUE)'],
        ['Compare 3+ group means', 'aov(y ~ grp) + TukeyHSD()', 'kruskal.test(y ~ grp)'],
        ['Test 2 categorical variables', 'chisq.test(table(a, b))', 'fisher.test(table(a, b)) (small counts)'],
      ],
    },
    realWorldApplication:
      'Agronomists test four fertilizer formulas using `aov()` and `TukeyHSD()`, while product managers check whether subscription plan (`Free` vs `Pro`) relates to feature usage via `chisq.test()`.',
    commonMistakes: [
      {
        mistake: 'Running `aov()` with a numeric grouping column like `cyl` instead of `factor(cyl)`.',
        why: 'Without `factor()`, R treats `4, 6, 8` as a continuous number instead of 3 discrete categories!',
        fix: 'Wrap numeric group IDs in `factor(cyl)` before calling `aov()`.',
      },
    ],
    bestPractices: [
      'Visualize groups with a box plot (`boxplot(y ~ group)`) before running `t.test()` or `aov()`.',
      'Report both the test statistic (`t`, `F`, `chi-squared`), degrees of freedom, p-value, and group means/medians.',
    ],
    summary:
      'Match your test to your variables: `t.test()` for 2 numeric groups, `aov()` + `TukeyHSD()` for 3+ groups, `chisq.test()` for categories, and `wilcox.test()` / `kruskal.test()` when data is skewed.',
    knowledgeCheck: [
      {
        question: 'You want to check whether customer satisfaction tier ("Low", "Med", "High") is associated with region ("North", "South", "West"). Which test fits?',
        options: ['Paired t-test', 'One-way ANOVA', 'Chi-square test (chisq.test)', 'Linear regression'],
        correctIndex: 2,
        explanation: 'Both variables are categorical, so chisq.test() on their contingency table tests whether they are associated.',
      },
    ],
    exercises: [
      {
        prompt: 'Write the R commands to run a one-way ANOVA testing `mpg ~ factor(cyl)` on `mtcars`, plus post-hoc pairwise comparisons.',
        hint: 'Store aov() in a variable, call summary(), then TukeyHSD().',
        solution: 'fit <- aov(mpg ~ factor(cyl), data = mtcars)\nsummary(fit)\nTukeyHSD(fit)',
      },
    ],
    furtherLearning: ['Next lesson: Linear and Logistic Regression Modeling.'],
  },
  {
    id: 'm11-l02',
    moduleId: 'm11',
    order: 2,
    duration: '50 min',
    title: 'Linear and Logistic Regression Modeling',
    objectives: [
      'Fit and interpret simple and multiple linear regression models with lm().',
      'Fit binary classification models using logistic regression glm(..., family = binomial).',
      'Check residual diagnostics, model assumptions, R-squared, and predictions.',
    ],
    introduction:
      'Regression is the bridge from describing past data to explaining relationships and making predictions. Whether estimating house prices from square footage or predicting whether a customer will churn, `lm()` and `glm()` are core R superpowers.',
    simpleExplanation:
      '**Simple Linear Regression** draws the best straight line through scattered points (`y = intercept + slope * x`). **Multiple Regression** predicts an outcome using several factors at once (like predicting home price from square footage AND bedrooms). **Logistic Regression** predicts a yes/no probability between 0% and 100% (like pass/fail or churn/stay).',
    detailedExplanation:
      '1. Linear Regression (`lm(y ~ x1 + x2, data = df)`):\n• Intercept: Predicted `y` when all `x` predictors equal 0.\n• Slope (`Estimate`): How much `y` changes per 1-unit increase in `x1`, holding other predictors constant.\n• `Multiple R-squared` / `Adjusted R-squared`: Proportion of outcome variance explained (0 to 1).\n\n2. Model Assumptions & Residual Analysis:\nResiduals = `Actual - Predicted`. Plot `plot(model)` (produces 4 diagnostic plots: Residuals vs Fitted for linearity/equal variance, Normal Q-Q for residual normality, Scale-Location, and Residuals vs Leverage for influential outliers).\n\n3. Logistic Regression (`glm(y ~ x, data = df, family = binomial)`):\nUsed when outcome `y` is binary (`0/1` or `TRUE/FALSE`). Coefficients are on the log-odds scale—exponentiate with `exp(coef(model))` to get readable **Odds Ratios**, and call `predict(model, newdata = ..., type = "response")` to get probabilities between 0 and 1!',
    whyItMatters:
      'Regression lets you quantify individual drivers ("holding mileage constant, each extra year lowers resale price by $1,200") and generate data-driven forecasts.',
    howItWorks:
      '`lm()` minimizes the sum of squared residuals (Ordinary Least Squares); `glm(..., family = binomial)` uses Maximum Likelihood Estimation to fit an S-shaped logistic curve.',
    terminology: [
      { term: 'Residual', definition: 'Prediction error: Actual observed value minus model-predicted value.' },
      { term: 'Adjusted R-squared', definition: 'Percentage of variance explained by the model, penalized for extra unnecessary predictors.' },
      { term: 'Logistic Regression', definition: 'Generalized linear model predicting the probability of a binary (0/1) outcome.' },
      { term: 'Odds Ratio', definition: 'exp(coefficient) in logistic regression showing how odds multiply per 1-unit predictor increase.' },
    ],
    syntax: 'm1 <- lm(y ~ x1 + x2, data = df); summary(m1); plot(m1)\nm2 <- glm(flag ~ x1, data = df, family = binomial)\npredict(m2, newdata = test_df, type = "response")',
    codeExamples: [
      {
        title: 'Multiple Linear Regression, Diagnostics, and Logistic Probability Prediction',
        code: `# 1. Multiple linear regression predicting MPG from weight & horsepower\nmpg_model <- lm(mpg ~ wt + hp, data = mtcars)\nsummary(mpg_model)\n\n# Predict MPG for a 3,000 lb (wt = 3.0) car with 130 hp\nnew_car <- data.frame(wt = 3.0, hp = 130)\npredict(mpg_model, newdata = new_car, interval = "confidence")\n\n# 2. Logistic regression: predict manual transmission (am = 1) from weight\nlog_model <- glm(am ~ wt, data = mtcars, family = binomial)\nexp(coef(log_model))  # Odds ratios\npredict(log_model, newdata = data.frame(wt = c(2.2, 4.0)), type = "response")`,
        lineByLine: [
          { line: 'mpg_model <- lm(mpg ~ wt + hp, data = mtcars)', explanation: 'Fits a multiple regression estimating MPG from both weight and horsepower.' },
          { line: 'predict(mpg_model, newdata = new_car, interval = "confidence")', explanation: 'Predicts ~21.7 MPG along with lower and upper 95% confidence bounds.' },
          { line: 'glm(am ~ wt, data = mtcars, family = binomial)', explanation: 'Fits a binary logistic regression predicting probability of manual transmission.' },
          { line: 'predict(..., type = "response")', explanation: 'Returns predicted probabilities (lighter 2.2k lb car ~84% vs heavy 4.0k lb car ~1%).' },
        ],
        expectedOutput: `Multiple R-squared: 0.8268, Adjusted R-squared: 0.8148\n       fit      lwr      upr\n1 21.4847 20.4731 22.4963\n\nLogistic Probabilities:\n        1         2 \n0.8407124 0.0117918`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Checking Linear Regression Assumptions via plot(model)',
      headers: ['Assumption', 'Diagnostic Plot / Check', 'What Looks Good'],
      rows: [
        ['Linearity', 'Residuals vs Fitted', 'Random cloud around horizontal 0 line (no U-curve)'],
        ['Equal Variance (Homoscedasticity)', 'Scale-Location', 'Roughly even vertical band across fitted values'],
        ['Normality of Residuals', 'Normal Q-Q Plot', 'Points fall close to the diagonal straight line'],
        ['No Extreme Leverage Outliers', 'Residuals vs Leverage', 'No points beyond Cook’s distance dashed boundary'],
      ],
    },
    realWorldApplication:
      'Credit risk analysts use logistic regression (`glm`) to score loan default probabilities, while real estate teams use multiple `lm()` models to estimate fair property valuations.',
    commonMistakes: [
      {
        mistake: 'Forgetting `type = "response"` when calling `predict()` on a logistic `glm()` model.',
        why: 'By default, `predict(glm_model)` returns log-odds (numbers like `-4.2` or `+1.8`) instead of probabilities!',
        fix: 'Always pass `type = "response"` to get probabilities between 0 and 1.',
      },
    ],
    bestPractices: [
      'Inspect `plot(model)` and `Adjusted R-squared` rather than chasing high raw R-squared by stuffing irrelevant predictors.',
      'Hold out a validation test split when evaluating predictive accuracy (RMSE or classification accuracy).',
    ],
    summary:
      '`lm()` models continuous numeric outcomes with multiple predictors and residual diagnostics; `glm(..., family = binomial)` models binary outcomes returning probabilities via `type = "response"`.',
    knowledgeCheck: [
      {
        question: 'When predicting a yes/no probability with a logistic `glm()` model, what argument must you pass to `predict()`?',
        options: ['type = "linear"', 'type = "response"', 'family = "binomial"', 'interval = "confidence"'],
        correctIndex: 1,
        explanation: 'predict(model, newdata, type = "response") converts log-odds into probabilities between 0 and 1.',
      },
    ],
    exercises: [
      {
        prompt: 'Write the `lm()` call predicting `Price` from `SqFt` and `Bedrooms` using a data frame named `homes`, then inspect its summary.',
        hint: 'Use y ~ x1 + x2.',
        solution: 'home_fit <- lm(Price ~ SqFt + Bedrooms, data = homes)\nsummary(home_fit)',
      },
    ],
    furtherLearning: ['Next lesson: Time Series Analysis, Forecasting, and Practical Statistical Reporting.'],
  },
  {
    id: 'm11-l03',
    moduleId: 'm11',
    order: 3,
    duration: '45 min',
    title: 'Time Series Analysis, Forecasting, and Statistical Reporting',
    objectives: [
      'Create time series objects with ts() and decompose trend, seasonal, and random components.',
      'Apply simple moving averages and exponential smoothing forecasts.',
      'Communicate statistical findings clearly and accurately to non-technical audiences.',
    ],
    introduction:
      'Sales surge every December, electricity usage peaks every August, and website traffic dips every Sunday. Data collected sequentially over time requires specialized time-series tools that respect calendar order and seasonality.',
    simpleExplanation:
      'A time series is simply a sequence of numbers ordered evenly across time—like monthly store revenue for 4 years. R’s `decompose()` splits that bumpy line into three plain pieces: the long-term **Trend** (growing or shrinking overall?), the repeating **Seasonality** (holiday spikes every Q4?), and leftover **Noise**. From there, forecasting projects those patterns forward into future months.',
    detailedExplanation:
      '1. Creating & Decomposing Time Series (`ts()` and `decompose()`):\n`sales_ts <- ts(monthly_sales, start = c(2023, 1), frequency = 12)`\n• `frequency = 12` tells R it is monthly data (use `4` for quarterly, `7` for daily-with-weekly cycle).\n• `decomp <- decompose(sales_ts); plot(decomp)` reveals Observed, Trend, Seasonal, and Random panels side by side.\n\n2. Smoothing & Forecasting:\n• Moving average smoothing: `stats::filter(sales_ts, rep(1/3, 3))` averages consecutive 3-month windows.\n• Holt-Winters Exponential Smoothing (`HoltWinters(sales_ts)` + `predict(hw, n.ahead = 6)`): Built straight into Base `stats`! Captures level, trend, and seasonal patterns, and modern tidyverse workflows use the `forecast` or `fable` packages for ARIMA and confidence bands.\n\n3. Practical Statistical Reporting:\nNever dump raw Console output into a report! Always translate numbers into three human sentences:\n1) **Direction & Magnitude**: "Monthly orders grew +14% year-over-year."\n2) **Uncertainty**: "6-month forecast averages 1,420 units/month (95% prediction interval: 1,280–1,560)."\n3) **Limitation / Caveat**: "Assumes no major supply disruption."',
    whyItMatters:
      'Budgeting, staffing, and inventory planning all depend on decomposing seasonality accurately so a normal summer dip is not mistaken for a business crisis.',
    howItWorks:
      'Classical decomposition estimates the trend using a centered moving average, averages repeating calendar positions (all Januaries, all Februaries) to extract seasonality, and subtracts both to isolate random noise.',
    terminology: [
      { term: 'ts() Object', definition: 'R’s built-in time series structure storing values with start date and frequency.' },
      { term: 'Seasonality', definition: 'Predictable repeating calendar cycles (monthly, quarterly, weekly).' },
      { term: 'Decomposition', definition: 'Separating a time series into Trend + Seasonal + Random components.' },
      { term: 'Holt-Winters', definition: 'Exponential smoothing method forecasting level, trend, and seasonality.' },
    ],
    syntax: 'ts_data <- ts(vec, start = c(2023, 1), frequency = 12)\nplot(decompose(ts_data))\nhw_fit <- HoltWinters(ts_data)\npredict(hw_fit, n.ahead = 6)',
    codeExamples: [
      {
        title: 'Decomposing and Forecasting Built-In AirPassengers Time Series',
        code: `# Built-in monthly airline passenger series (1949-1960)\ndata("AirPassengers")\nfrequency(AirPassengers)   # 12 months per year\n\n# 1. Decompose into Trend, Seasonal, and Random components\ndecomp <- decompose(AirPassengers, type = "multiplicative")\nhead(decomp$seasonal, 12)  # Monthly seasonal multipliers\n\n# 2. Fit Holt-Winters seasonal forecasting model & project 6 months\nhw <- HoltWinters(AirPassengers, seasonal = "multiplicative")\nforecast_6m <- predict(hw, n.ahead = 6, prediction.interval = TRUE)\nprint(round(forecast_6m, 0))`,
        lineByLine: [
          { line: 'frequency(AirPassengers)', explanation: 'Confirms frequency = 12 (monthly data).' },
          { line: 'decompose(AirPassengers, type = "multiplicative")', explanation: 'Separates growing seasonal swings proportional to passenger volume.' },
          { line: 'HoltWinters(AirPassengers, seasonal = "multiplicative")', explanation: 'Learns level, upward trend, and 12-month seasonal pattern.' },
          { line: 'predict(hw, n.ahead = 6, prediction.interval = TRUE)', explanation: 'Produces point forecasts plus 95% upper/lower uncertainty bounds for the next 6 months.' },
        ],
        expectedOutput: `       fit upr lwr\nJan 1961 445 473 418\nFeb 1961 418 446 390\nMar 1961 465 497 433\nApr 1961 495 530 460\nMay 1961 505 542 468\nJun 1961 573 616 530`,
      },
    ],
    visual: {
      type: 'recharts_line',
      caption: 'Sample Quarterly Revenue Trend vs Seasonally Adjusted Trend',
      xLabel: 'Quarter',
      yLabel: 'Revenue ($k)',
      data: [
        { x: 'Q1-25', observed: 120, trend: 132 },
        { x: 'Q2-25', observed: 138, trend: 138 },
        { x: 'Q3-25', observed: 135, trend: 144 },
        { x: 'Q4-25', observed: 178, trend: 150 },
        { x: 'Q1-26', observed: 142, trend: 156 },
        { x: 'Q2-26', observed: 164, trend: 162 },
        { x: 'Q3-26', observed: 160, trend: 168 },
        { x: 'Q4-26', observed: 205, trend: 174 },
      ],
    },
    realWorldApplication:
      'Hospital administrators forecast winter emergency room admissions with seasonal time series models so nurse scheduling matches predictable January flu peaks.',
    commonMistakes: [
      {
        mistake: 'Using standard `sample()` random train/test splits on time-series data.',
        why: 'Randomly shuffling dates leaks future months into training past months!',
        fix: 'Always split chronologically: train on earlier years, evaluate forecast error on the latest months.',
      },
    ],
    bestPractices: [
      'Always visualize raw time series with `plot(ts_data)` first to spot structural breaks or sudden outliers.',
      'Include prediction intervals around every forecast—single point numbers imply false certainty.',
    ],
    summary:
      'Use `ts()` and `decompose()` to uncover trend and seasonality, `HoltWinters()` or `forecast` for projections, and clear plain-English summaries with uncertainty intervals in your reports.',
    knowledgeCheck: [
      {
        question: 'When creating a quarterly revenue time series starting in Q2 of 2024, what `frequency` should you pass to `ts()`?',
        options: ['1', '4', '12', '365'],
        correctIndex: 1,
        explanation: 'Quarterly data has 4 observations per year, so frequency = 4 and start = c(2024, 2).',
      },
    ],
    exercises: [
      {
        prompt: 'Write the `ts()` call for a monthly numeric vector `rev` starting in March 2025.',
        hint: 'Monthly frequency = 12, start = c(2025, 3).',
        solution: 'rev_ts <- ts(rev, start = c(2025, 3), frequency = 12)',
      },
    ],
    furtherLearning: ['Next Module: Packages and Advanced R Programming — Apply Family, purrr, Debugging, and Performance!'],
  },
];
