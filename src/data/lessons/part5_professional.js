export const PART5_LESSONS = [
  {
    id: 'm12-l01',
    moduleId: 'm12',
    order: 1,
    duration: '35 min',
    title: 'Inside R Packages, CRAN, Dependencies, and Writing Clean Modules',
    objectives: [
      'Understand how CRAN, Bioconductor, and GitHub distribute R packages safely.',
      'Manage package dependencies and lock reproducible versions using renv.',
      'Structure reusable R scripts with source() and explicit namespace calls (pkg::fn).',
    ],
    introduction:
      'As your projects grow beyond single scripts, you will rely on dozens of packages—and notice that packages update over time. Knowing how to manage dependencies and organize modular code separates hobby scripts from reliable team engineering.',
    simpleExplanation:
      'Think of CRAN like an official, heavily inspected app store for R: every package undergoes automated checks before acceptance. Meanwhile, `renv` acts like a time capsule—it records the exact version numbers of every package your project uses so your script still runs identically two years from now.',
    detailedExplanation:
      '1. Package Repositories:\n• **CRAN**: Official main archive (`install.packages("dplyr")`).\n• **Bioconductor**: Bioinformatics & genomics (`BiocManager::install("DESeq2")`).\n• **GitHub**: Cutting-edge / development packages (`remotes::install_github("user/repo")`).\n\n2. Namespace Collisions (`pkg::fn()`):\nBoth `dplyr` and `stats` have a function called `filter()`! Whichever package was loaded LAST wins—unless you specify explicitly `dplyr::filter(df, x > 5)` or `stats::filter(...)`. Using `pkg::fn()` also lets you call a single helper function without loading an entire package.\n\n3. Dependency Management with `renv`:\nRunning `renv::init()` inside an RStudio Project creates a local project library and an `renv.lock` file recording exact package versions. Teammates run `renv::restore()` to install identical versions.\n\n4. Modularizing Code with `source()`:\nKeep reusable helper functions in `R/utils.R` and load them at the top of `analysis.R` via `source("R/utils.R")`.',
    whyItMatters:
      'Without `renv` or explicit `pkg::fn` namespaces, updating a package on your laptop can silently break an analysis written six months earlier.',
    howItWorks:
      'R maintains a search path (`search()`). `library()` inserts a package onto the search path; `::` bypasses the search path and fetches the exact symbol straight from that package’s namespace.',
    terminology: [
      { term: 'Namespace (::)', definition: 'Explicitly calls a function from a named package, e.g., dplyr::filter().' },
      { term: 'renv', definition: 'R dependency manager creating isolated, reproducible per-project package environments.' },
      { term: 'source()', definition: 'Executes another .R file so its functions become available in your main script.' },
    ],
    syntax: 'dplyr::select(df, col)     # Explicit namespace\nrenv::init()               # Lock project dependencies\nsource("R/helpers.R")      # Load custom reusable script',
    codeExamples: [
      {
        title: 'Inspecting Package Search Path and Avoiding Function Collisions',
        code: `# View active search path order\nsearch()\n\n# Safe explicit namespace call (never clashes with stats::filter)\n# clean <- dplyr::filter(mtcars, mpg > 25)\n\n# Check which packages are outdated\n# old.packages()\n\n# Modular project pattern:\n# source("R/cleaning_helpers.R")`,
        lineByLine: [
          { line: 'search()', explanation: 'Prints the order in which R searches GlobalEnv and loaded packages for function names.' },
          { line: 'dplyr::filter(mtcars, mpg > 25)', explanation: 'Guarantees dplyr’s filter runs even if stats::filter is earlier/later on the search path.' },
          { line: 'source("R/cleaning_helpers.R")', explanation: 'Loads reusable helper functions stored in a clean R/ subfolder.' },
        ],
        expectedOutput: `[1] ".GlobalEnv"        "package:stats"     "package:graphics"  "package:utils"     "package:base"`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Package Management Commands Reference',
      headers: ['Task', 'Command'],
      rows: [
        ['Install from CRAN', 'install.packages("pkg")'],
        ['Update installed packages', 'update.packages(ask = FALSE)'],
        ['Inspect package version', 'packageVersion("ggplot2")'],
        ['Snapshot project packages', 'renv::snapshot()'],
      ],
    },
    realWorldApplication:
      'Pharmaceutical companies submitting clinical analyses to regulators lock every package version using `renv.lock` so results remain auditable years later.',
    commonMistakes: [
      {
        mistake: 'Calling `filter(df, x > 5)` without realizing `dplyr` was not loaded yet.',
        why: 'Base R’s `stats::filter()` runs instead and throws `"object x not found"`!',
        fix: 'Load `library(dplyr)` or write `dplyr::filter(...)` explicitly.',
      },
    ],
    bestPractices: [
      'Use `pkg::fn()` whenever a function name is common (`filter`, `select`, `lag`).',
      'Split scripts over ~150 lines into `R/helpers.R` + numbered pipeline scripts.',
    ],
    summary:
      'Use CRAN for vetted packages, `::` namespaces to avoid collisions, `source()` to reuse clean modules, and `renv` to lock project dependencies reproducibly.',
    knowledgeCheck: [
      {
        question: 'Why does writing `dplyr::filter()` prevent subtle bugs?',
        options: [
          'It installs dplyr automatically',
          'It guarantees dplyr’s filter() runs instead of Base stats::filter()',
          'It runs twice as fast on GPUs',
          'It converts lists to matrices',
        ],
        correctIndex: 1,
        explanation: 'Both stats and dplyr define a filter() function; dplyr::filter() specifies the exact namespace unambiguously.',
      },
    ],
    exercises: [
      {
        prompt: 'Write the explicit namespace call to read `"data/users.csv"` using `readr` without loading the full package.',
        hint: 'Use package::function().',
        solution: 'users <- readr::read_csv("data/users.csv")',
      },
    ],
    furtherLearning: ['Next lesson: Functional Programming — The apply Family and purrr.'],
  },
  {
    id: 'm12-l02',
    moduleId: 'm12',
    order: 2,
    duration: '45 min',
    title: 'Functional Programming: The apply Family and purrr',
    objectives: [
      'Replace verbose for loops with apply(), lapply(), sapply(), vapply(), tapply(), and mapply().',
      'Use purrr::map(), map_dbl(), and map_dfr() for type-safe tidyverse iteration.',
      'Choose between Base apply functions and purrr cleanly.',
    ],
    introduction:
      'Suppose you want the mean of all 11 numeric columns in a table, or you need to read 20 CSV files and combine them into one data frame. Instead of writing clunky `for` loops with manual counter indices, R shines with functional iteration.',
    simpleExplanation:
      'Think of `lapply()` or `purrr::map()` like a factory conveyor belt: you drop a list of items onto the belt and hand the machine one function (like `mean`). The machine applies that function to every item automatically and hands you back all the results neatly packaged.',
    detailedExplanation:
      '1. The Base R `*apply` Family:\n• `apply(mat, MARGIN = 2, FUN = mean)`: Applies a function across rows (`MARGIN = 1`) or columns (`MARGIN = 2`) of a matrix.\n• `lapply(list_or_df, fn)`: Always returns a **list** of results (safe, predictable).\n• `sapply(list_or_df, fn)`: Simplifies `lapply()` output into a vector or matrix when possible.\n• `vapply(x, fn, FUN.VALUE = numeric(1))`: Safer version of `sapply()` that enforces exact output type—great inside production functions!\n• `tapply(values, group_factor, mean)`: Applies a function per category group.\n• `mapply(fn, vec1, vec2)`: Multi-argument apply across parallel vectors.\n\n2. Modern Tidyverse `purrr` (`map_*`):\n`purrr` makes output types explicit and readable inside pipes:\n• `map(x, fn)` -> always returns a list (like `lapply`).\n• `map_dbl(df, mean)` -> guarantees a numeric double vector.\n• `map_chr(...)` -> character vector; `map_lgl(...)` -> logical vector.\n• `list_rbind(map(files, read_csv))` -> reads every CSV file in a folder and stacks them into one clean tibble!',
    whyItMatters:
      'Functional iteration eliminates off-by-one loop bugs, halves your code length, and integrates cleanly with pipes `|>`.',
    howItWorks:
      'Functions in R are first-class objects—you can pass a function (`mean` or `\\(x) sd(x, na.rm = TRUE)`) straight as an argument into `lapply()` or `map_dbl()`.',
    terminology: [
      { term: 'lapply() / map()', definition: 'Applies a function to each element of a list/vector/data.frame and returns a list.' },
      { term: 'sapply() / vapply()', definition: 'Simplify list outputs into vectors; vapply() enforces strict return types.' },
      { term: 'tapply()', definition: 'Applies a summary function across subsets defined by a grouping factor.' },
      { term: 'purrr::map_dbl()', definition: 'Type-safe iteration returning a numeric vector or erroring early if types mismatch.' },
    ],
    syntax: 'apply(mat, 2, mean)\nlapply(df, summary)\nsapply(df, mean)\npurrr::map_dbl(df, ~ mean(.x, na.rm = TRUE))',
    codeExamples: [
      {
        title: 'Using apply, lapply, sapply, tapply, and purrr::map_dbl',
        code: `# Sample numeric matrix\nm <- matrix(1:6, nrow = 2)\napply(m, 1, sum)     # Row sums: 9, 12\napply(m, 2, mean)    # Column means: 1.5, 3.5, 5.5\n\n# Apply across columns of a data frame\ndf <- mtcars[, c("mpg", "hp", "wt")]\nsapply(df, mean)\nvapply(df, mean, FUN.VALUE = numeric(1))\n\n# Grouped mean via tapply\ntapply(mtcars$mpg, mtcars$cyl, mean)\n\n# purrr equivalent returning guaranteed numeric vector\nlibrary(purrr)\nmap_dbl(df, \\(col) round(sd(col), 2))`,
        lineByLine: [
          { line: 'apply(m, 1, sum)', explanation: 'MARGIN = 1 sums across each row of matrix m.' },
          { line: 'apply(m, 2, mean)', explanation: 'MARGIN = 2 averages down each column of matrix m.' },
          { line: 'sapply(df, mean)', explanation: 'Computes mean of every column in df and simplifies into a named numeric vector.' },
          { line: 'vapply(df, mean, FUN.VALUE = numeric(1))', explanation: 'Same result, but strictly enforces each column returns 1 number.' },
          { line: 'tapply(mtcars$mpg, mtcars$cyl, mean)', explanation: 'Computes mean MPG separately for 4, 6, and 8 cylinder cars.' },
          { line: 'map_dbl(df, \\(col) round(sd(col), 2))', explanation: 'Uses purrr with an anonymous function to compute rounded SDs.' },
        ],
        expectedOutput: `[1]  9 12\n[1] 1.5 3.5 5.5\n      mpg        hp        wt \n 20.09062 146.68750   3.21725 \n      4        6        8 \n26.66364 19.74286 15.10000`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Base *apply vs purrr Quick Map',
      headers: ['Goal', 'Base R', 'purrr (Tidyverse)'],
      rows: [
        ['Return a list', 'lapply(x, fn)', 'map(x, fn)'],
        ['Return a numeric vector safely', 'vapply(x, fn, numeric(1))', 'map_dbl(x, fn)'],
        ['Return a character vector safely', 'vapply(x, fn, character(1))', 'map_chr(x, fn)'],
        ['Iterate over two inputs in parallel', 'mapply(fn, a, b)', 'map2(a, b, fn)'],
      ],
    },
    realWorldApplication:
      'Data scientists read 50 regional CSV exports into one dataset in two lines: `list.files("data/", full.names = TRUE) |> map(read_csv) |> list_rbind()`.',
    commonMistakes: [
      {
        mistake: 'Using `apply(df, 2, ...)` on a mixed text-and-number data frame.',
        why: '`apply()` converts the entire data frame into a matrix first, turning all numbers into character strings!',
        fix: 'Use `lapply(df, ...)`, `sapply()`, or `purrr::map()` on data frames—reserve `apply()` strictly for numeric matrices.',
      },
    ],
    bestPractices: [
      'Prefer `vapply()` or `purrr::map_dbl()` over `sapply()` inside reusable functions because `sapply()` can surprise you with inconsistent shapes.',
    ],
    summary:
      'Replace repetitive loops with `apply()` (matrices), `lapply()`/`vapply()`/`tapply()` (lists/data frames), or `purrr::map_*()` for crisp, type-safe iteration.',
    knowledgeCheck: [
      {
        question: 'Why should you avoid `apply(df, 2, mean)` when `df` has both character and numeric columns?',
        options: [
          'apply() deletes columns',
          'apply() coerces the data frame into a single-type matrix, turning numbers into text',
          'apply() only works on vectors',
          'apply() requires ggplot2',
        ],
        correctIndex: 1,
        explanation: 'Matrices must be homogeneous, so apply() converts mixed data frames into character matrices. Use lapply(), sapply(), or purrr::map() instead.',
      },
    ],
    exercises: [
      {
        prompt: 'Write one `purrr` or Base R line to compute the `median()` of every column in `iris[, 1:4]`.',
        hint: 'Use sapply(iris[, 1:4], median) or purrr::map_dbl(iris[, 1:4], median).',
        solution: 'sapply(iris[, 1:4], median)',
      },
    ],
    furtherLearning: ['Next lesson: Environments, Advanced Debugging, Performance Optimization, and Memory Management.'],
  },
  {
    id: 'm12-l03',
    moduleId: 'm12',
    order: 3,
    duration: '40 min',
    title: 'Environments, Debugging, Performance, and Memory Management',
    objectives: [
      'Understand R environments and how lexical scoping resolves variable names.',
      'Benchmark code speed and locate bottlenecks using system.time() and profvis.',
      'Optimize slow loops via vectorization, pre-allocation, and memory-aware structures.',
    ],
    introduction:
      'When your script runs on 500 rows, sloppy code finishes in a blink. When it runs on 5 million rows, the difference between naive code and performance-aware R can be 45 minutes versus 0.8 seconds.',
    simpleExplanation:
      'Growing a vector inside a `for` loop (`x <- c(x, new_item)`) forces R to buy a slightly bigger moving truck, unpack every box, and reload everything on every single step! Pre-allocating (`x <- numeric(10000)`) buys the right truck once at the start. Even better, vectorizing skips the loop entirely.',
    detailedExplanation:
      '1. Environments:\nAn environment maps names to objects (`globalenv()`, `new.env()`). When a function looks up a variable, R checks its own local execution environment first, then its parent enclosing environment, all the way up to GlobalEnv and loaded packages.\n\n2. Advanced Debugging:\n• `options(error = recover)`: Automatically opens an interactive inspector wherever any error occurs.\n• `traceback()`: Shows the exact call stack after an unexpected failure.\n• `debug(fn)` / `undebug(fn)` or `browser()`: Pause inside functions to inspect local values.\n\n3. Performance & Memory Optimization:\n• Measure time: `system.time({ ... })` or `microbenchmark::microbenchmark()`.\n• Visual profiler: `profvis::profvis({ ... })` highlights the exact slow lines and memory allocations.\n• Top 3 Speedups:\n  1) **Vectorize**: `sqrt(1:1e6)` is ~100× faster than looping.\n  2) **Pre-allocate**: Allocate `out <- vector("numeric", n)` before filling inside loops.\n  3) **Use fast C/C++ packages**: `data.table` or `dplyr`/`collapse` on large tables, and clean unused huge objects with `rm(big_df); gc()`.',
    whyItMatters:
      'Writing memory-conscious R prevents RStudio crashes ("cannot allocate vector of size X Gb") when analyzing real-world datasets.',
    howItWorks:
      'R uses copy-on-modify semantics: assigning `b <- a` shares memory until you modify `b`, at which point R copies only what changed. Inspect object memory size anytime with `object.size(df)`.',
    terminology: [
      { term: 'Environment', definition: 'An isolated namespace binding variable names to values in memory.' },
      { term: 'Pre-allocation', definition: 'Creating an empty container of full final length before filling it in a loop.' },
      { term: 'Copy-on-Modify', definition: 'R’s memory rule: shared references only duplicate when an object is mutated.' },
      { term: 'Garbage Collection (gc())', definition: 'Frees unused RAM back to the operating system after removing large objects.' },
    ],
    syntax: 'system.time({ ... })\nout <- numeric(n)       # Pre-allocate\nformat(object.size(df), units = "MB")\nrm(huge_obj); gc()',
    codeExamples: [
      {
        title: 'Benchmarking Pre-Allocation vs Vectorization and Checking Memory',
        code: `n <- 50000\n\n# 1. Pre-allocated loop\nres <- numeric(n)\nsystem.time({\n  for (i in seq_len(n)) res[i] <- i * 2\n})\n\n# 2. Vectorized equivalent (dramatically faster)\nsystem.time({\n  res_fast <- seq_len(n) * 2\n})\n\n# 3. Check memory footprint of an object\nformat(object.size(res_fast), units = "Kb")`,
        lineByLine: [
          { line: 'res <- numeric(n)', explanation: 'Reserves 50,000 numeric slots upfront so R never resizes memory inside the loop.' },
          { line: 'system.time({ for ... })', explanation: 'Measures elapsed CPU time for the pre-allocated loop.' },
          { line: 'res_fast <- seq_len(n) * 2', explanation: 'Performs the exact same calculation vectorized in compiled C.' },
          { line: 'format(object.size(res_fast), units = "Kb")', explanation: 'Prints RAM consumed by res_fast (~390 Kb).' },
        ],
        expectedOutput: `   user  system elapsed \n  0.018   0.000   0.018 \n   user  system elapsed \n  0.001   0.000   0.001 \n[1] "390.7 Kb"`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'R Speed & Memory Optimization Checklist',
      headers: ['Slow / Risky Pattern', 'Fast / Lean Replacement'],
      rows: [
        ['Growing vector in loop: out <- c(out, val)', 'Pre-allocate: out <- numeric(n); out[i] <- val'],
        ['Row-by-row for loop math', 'Vectorized arithmetic or ifelse()'],
        ['Leaving 4 GB temporary data frames in RAM', 'rm(temp_df); gc() after exporting'],
        ['Guessing why a script is slow', 'Profile with system.time() or profvis::profvis()'],
      ],
    },
    realWorldApplication:
      'Quantitative finance teams profiling Monte Carlo simulations with `profvis` cut overnight backtest runtimes from 4 hours down to 6 minutes by vectorizing loop bodies.',
    commonMistakes: [
      {
        mistake: 'Using `rbind()` inside a `for` loop over 10,000 iterations to build a data frame.',
        why: 'Every `rbind()` copies the entire growing data frame in memory!',
        fix: 'Collect each piece in a `list` (`results[[i]] <- ...`) and combine ONCE at the end with `dplyr::bind_rows(results)` or `data.table::rbindlist(results)`.',
      },
    ],
    bestPractices: [
      'Measure with `system.time()` or `profvis` before optimizing—fix the actual bottleneck, not guesses.',
      'Combine lists of data frames once at the end via `bind_rows()` rather than repeated `rbind()`.',
    ],
    summary:
      'Understand R environments, debug with `traceback()`/`browser()`, vectorize wherever possible, pre-allocate loops, and inspect RAM with `object.size()` and `gc()`.',
    knowledgeCheck: [
      {
        question: 'If you must assemble 5,000 small data frames generated inside a loop, what is the fastest, cleanest R pattern?',
        options: [
          'Call rbind() on every single iteration',
          'Store each piece in a pre-sized list and combine once at the end with dplyr::bind_rows()',
          'Write each piece to a separate Excel file',
          'Use global variables inside the loop',
        ],
        correctIndex: 1,
        explanation: 'Repeated rbind() copies the growing table every iteration; storing in a list and calling bind_rows() once is orders of magnitude faster.',
      },
    ],
    exercises: [
      {
        prompt: 'Rewrite this slow pattern using vectorization:\n`out <- c(); for (i in 1:1000) { out <- c(out, i^2) }`',
        hint: 'Squaring a sequence vector in R needs no loop at all.',
        solution: 'out <- (1:1000)^2',
      },
    ],
    furtherLearning: ['Next Module: R Markdown, Quarto and Reporting — Turn Code into Reproducible Documents!'],
  },
  {
    id: 'm13-l01',
    moduleId: 'm13',
    order: 1,
    duration: '35 min',
    title: 'R Markdown Foundations: YAML, Markdown Syntax, and Code Chunks',
    objectives: [
      'Understand what R Markdown (.Rmd) is and why reproducible reporting matters.',
      'Write clean YAML headers, Markdown prose, R code chunks, and inline R code.',
      'Control chunk visibility using echo, eval, message, and warning options.',
    ],
    introduction:
      'Copying charts and tables by hand from RStudio into Word or PowerPoint is slow—and the moment someone updates the raw CSV, every pasted chart becomes outdated! R Markdown solves this forever by weaving prose, live R code, and outputs into one single file.',
    simpleExplanation:
      'An R Markdown (`.Rmd`) document has three parts: (1) a **YAML header** at the top setting the title and output format, (2) **Markdown text** for headings and explanations, and (3) **Code chunks** wrapped in triple backticks ```` ```{r} ```` that execute live R code and insert your tables and plots directly into the final document.',
    detailedExplanation:
      '1. The YAML Header (enclosed in `---`):\n```yaml\n---\ntitle: "Monthly Sales Report"\nauthor: "Data Team"\ndate: "2026-12-01"\noutput: html_document\n---\n```\n\n2. Markdown Formatting:\n• `# Heading 1`, `## Heading 2`, `### Heading 3`\n• `**bold**`, `*italic*`, `` `inline code` ``\n• `- bullet item` and `[link text](https://...)`\n\n3. R Code Chunks & Options:\n````\n```{r sales-chart, echo=FALSE, message=FALSE, warning=FALSE}\nggplot(sales, aes(month, rev)) + geom_col()\n```\n````\n• `echo = FALSE`: Hides the R code from non-technical readers while keeping the generated chart visible!\n• `eval = FALSE`: Displays code as an example without running it.\n• `include = FALSE`: Runs setup code (like loading `library(dplyr)`) silently without printing anything.\n\n4. Inline R Code:\nWrite `` We analyzed `r nrow(sales)` transactions averaging $`r round(mean(sales$amount), 2)`. `` — every number updates automatically when the data refreshes!',
    whyItMatters:
      'Inline R code guarantees zero copy-paste typos between your analysis numbers and your written executive summary.',
    howItWorks:
      'When you click **Knit** in RStudio, the `knitr` package runs every R chunk top-to-bottom in a clean isolated session, captures tables/plots, converts everything into standard Markdown, and hands it to `pandoc` to produce HTML, PDF, or Word.',
    terminology: [
      { term: 'YAML Header', definition: 'Metadata block at the top of .Rmd/.qmd files defining title, author, and output format.' },
      { term: 'Code Chunk', definition: 'Fenced ```{r} ... ``` block containing executable R code.' },
      { term: 'Inline R Code', definition: 'Short `r expression` embedded inside a sentence so numbers update dynamically.' },
      { term: 'Knitting', definition: 'Compiling an R Markdown file by executing code chunks and rendering the final report.' },
    ],
    syntax: '---\ntitle: "Report"\noutput: html_document\n---\n\nThe mean score is `r round(mean(scores), 1)`.',
    codeExamples: [
      {
        title: 'Complete Minimal R Markdown (.Rmd) Document Structure',
        code: `---\ntitle: "Course Completion Summary"\nauthor: "R-STUDIO LEARNER"\noutput: html_document\n---\n\n\`\`\`{r setup, include=FALSE}\nlibrary(ggplot2)\nscores <- c(78, 84, 91, 88, 95)\n\`\`\`\n\n## Overview\n\nThis cohort includes \`r length(scores)\` learners with an average score of **\`r mean(scores)\`%**.\n\n\`\`\`{r score-hist, echo=FALSE}\nhist(scores, main = "Learner Scores", col = "#2563EB")\n\`\`\``,
        lineByLine: [
          { line: '--- ... output: html_document ---', explanation: 'YAML front matter configuring title, author, and HTML output.' },
          { line: '```{r setup, include=FALSE}', explanation: 'Loads packages and data silently without cluttering the final report.' },
          { line: '`r length(scores)` / `r mean(scores)`', explanation: 'Inline R expressions automatically inject "5" and "87.2" into the prose.' },
          { line: '```{r score-hist, echo=FALSE}', explanation: 'Runs hist() and embeds the resulting chart while hiding raw R code from readers.' },
        ],
        expectedOutput: `Knits into a formatted webpage displaying the heading, computed sentence ("5 learners with an average score of 87.2%"), and histogram.`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Essential R Markdown Chunk Options',
      headers: ['Option', 'Runs Code?', 'Shows Code?', 'Shows Output/Plot?'],
      rows: [
        ['Default', 'Yes', 'Yes', 'Yes'],
        ['echo = FALSE', 'Yes', 'No', 'Yes (great for executive charts)'],
        ['include = FALSE', 'Yes', 'No', 'No (great for setup/library chunks)'],
        ['eval = FALSE', 'No', 'Yes', 'No (code documentation only)'],
      ],
    },
    realWorldApplication:
      'Airbnb and Stripe analysts publish automated weekly metric reviews in R Markdown so every Monday morning’s numbers and charts regenerate cleanly in one click.',
    commonMistakes: [
      {
        mistake: 'Relying on variables created earlier in your RStudio Console without defining them inside the `.Rmd` file.',
        why: 'Knitting always runs inside a brand-new, empty R session for reproducibility!',
        fix: 'Put all `library()`, `read_csv()`, and calculations directly inside the `.Rmd` chunks.',
      },
    ],
    bestPractices: [
      'Name every code chunk (`{r load-data}`) so error logs tell you immediately which chunk failed.',
      'Set global defaults once in a `setup` chunk using `knitr::opts_chunk$set(echo = FALSE, warning = FALSE, message = FALSE)`.',
    ],
    summary:
      'R Markdown unites YAML metadata, Markdown prose, `{r}` code chunks, and inline `` `r ...` `` values into self-updating, reproducible reports.',
    knowledgeCheck: [
      {
        question: 'Which chunk option runs your R code and displays the resulting ggplot2 chart, while hiding the raw R code from executives?',
        options: ['eval = FALSE', 'echo = FALSE', 'include = FALSE', 'results = "hide"'],
        correctIndex: 1,
        explanation: 'echo = FALSE executes the chunk and keeps its outputs/plots while hiding the source code.',
      },
    ],
    exercises: [
      {
        prompt: 'Write an inline R sentence reporting the `nrow(mtcars)` cars and `round(mean(mtcars$mpg), 1)` average MPG.',
        hint: 'Wrap expressions inside backtick-r ... backtick.',
        solution: 'The dataset contains `r nrow(mtcars)` vehicles averaging `r round(mean(mtcars$mpg), 1)` MPG.',
      },
    ],
    furtherLearning: ['Next lesson: Exporting HTML, PDF, and Word Reports for Reproducible Research.'],
  },
  {
    id: 'm13-l02',
    moduleId: 'm13',
    order: 2,
    duration: '35 min',
    title: 'Exporting HTML, PDF, and Word Reports for Reproducible Research',
    objectives: [
      'Configure HTML, PDF (via TinyTeX), and Word (.docx) output formats cleanly.',
      'Format clean data tables inside reports using knitr::kable().',
      'Automate multiple custom reports with parameterized R Markdown (params).',
    ],
    introduction:
      'Different audiences expect different formats: web dashboards shine in HTML, academic journals require crisp PDFs, and business stakeholders often ask for editable Microsoft Word documents. One single `.Rmd` source can generate all three!',
    simpleExplanation:
      'Changing just one line in your YAML header (`output: html_document` -> `word_document` or `pdf_document`) converts your entire report automatically. Meanwhile, `knitr::kable()` turns ugly plain-text Console tables into formatted publication tables, and `params:` lets one template generate 10 separate regional reports in a loop.',
    detailedExplanation:
      '1. Output Formats:\n• `html_document` (`toc: true`, `theme: cosmo`): Best default—supports interactive `plotly` charts, floating tables of contents, and collapsible code.\n• `pdf_document`: Uses LaTeX underneath. Install lightweight R-native LaTeX cleanly in two lines: `install.packages("tinytex"); tinytex::install_tinytex()`.\n• `word_document`: Produces `.docx` files ready for stakeholders who want Track Changes.\n\n2. Clean Tables (`knitr::kable()`):\nInstead of printing raw tibbles, pass `knitr::kable(summary_df, digits = 2, caption = "Quarterly Totals")` (or use `gt` / `kableExtra` for styled headers).\n\n3. Parameterized Reports (`params:`):\nDeclare `params: { region: "North" }` in YAML, reference `params$region` inside your code (`filter(df, region == params$region)`), and render any region automatically with `rmarkdown::render("report.Rmd", params = list(region = "South"))`!',
    whyItMatters:
      'Parameterized reporting lets one single analyst deliver personalized monthly PDFs to 50 different store managers in seconds without copying files.',
    howItWorks:
      'Pandoc converts knitted Markdown into target formats: native HTML+CSS for browsers, LaTeX-compiled PDF via TinyTeX, or OpenXML for Word.',
    terminology: [
      { term: 'TinyTeX', definition: 'A lightweight, R-managed LaTeX distribution enabling effortless PDF knitting.' },
      { term: 'knitr::kable()', definition: 'Converts data frames into formatted Markdown/HTML/LaTeX report tables.' },
      { term: 'Parameterized Report', definition: 'An .Rmd/.qmd template accepting external params values at render time.' },
    ],
    syntax: 'output:\n  html_document:\n    toc: true\n    toc_float: true\nparams:\n  region: "North"',
    codeExamples: [
      {
        title: 'Formatted Report Table + Parameterized Rendering Pattern',
        code: `# Inside an R Markdown chunk:\nlibrary(dplyr)\nsummary_tbl <- mtcars |>\n  group_by(cyl) |>\n  summarise(models = n(), avg_mpg = round(mean(mpg), 1))\n\nknitr::kable(\n  summary_tbl,\n  col.names = c("Cylinders", "Models", "Average MPG"),\n  caption = "Fuel Efficiency by Cylinder Count"\n)\n\n# Render parameterized reports automatically from an R script:\n# for (reg in c("North", "South", "East")) {\n#   rmarkdown::render("regional_report.Rmd",\n#     params = list(region = reg),\n#     output_file = paste0("report_", reg, ".html"))\n# }`,
        lineByLine: [
          { line: 'knitr::kable(summary_tbl, col.names = ..., caption = ...)', explanation: 'Formats the aggregated summary tibble as a clean, captioned document table.' },
          { line: 'rmarkdown::render(..., params = list(region = reg))', explanation: 'Loops over regions and generates customized HTML reports automatically.' },
        ],
        expectedOutput: `Renders a styled table captioned "Fuel Efficiency by Cylinder Count" with 3 clean columns.`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Choosing the Right Output Format',
      headers: ['Format', 'YAML Setting', 'Best For'],
      rows: [
        ['HTML', 'output: html_document', 'Interactive charts (plotly), searchable tables, web sharing'],
        ['PDF', 'output: pdf_document', 'Academic papers, formal print reports (needs TinyTeX)'],
        ['Word', 'output: word_document', 'Business reviews needing Track Changes or Word comments'],
      ],
    },
    realWorldApplication:
      'University assessment teams use parameterized R Markdown to generate individualized feedback PDFs for 300 students from a single template.',
    commonMistakes: [
      {
        mistake: 'Including interactive `plotly` HTML widgets inside a `pdf_document` without a fallback.',
        why: 'PDF pages are static paper—JavaScript hover widgets cannot run inside a PDF!',
        fix: 'Use static `ggplot2` charts for PDF/Word outputs, and `plotly` for HTML reports.',
      },
    ],
    bestPractices: [
      'Use `toc: true` and `toc_float: true` on long HTML reports for effortless reader navigation.',
      'Use `knitr::kable()` or `gt::gt()` instead of raw Console `print()` tables.',
    ],
    summary:
      'Export reproducible HTML, PDF (with TinyTeX), and Word deliverables from one `.Rmd`, polish tables with `knitr::kable()`, and automate multi-group reports using `params`.',
    knowledgeCheck: [
      {
        question: 'Which lightweight R package installs LaTeX cleanly so you can knit `pdf_document` reports?',
        options: ['readr', 'tinytex', 'shiny', 'lubridate'],
        correctIndex: 1,
        explanation: 'tinytex::install_tinytex() provides a minimal, R-integrated LaTeX setup for PDF generation.',
      },
    ],
    exercises: [
      {
        prompt: 'Write the `knitr::kable()` call to format `head(iris, 5)` with caption `"First Five Iris Flowers"`.',
        hint: 'Pass caption = "..." inside knitr::kable().',
        solution: 'knitr::kable(head(iris, 5), caption = "First Five Iris Flowers")',
      },
    ],
    furtherLearning: ['Next lesson: Next-Generation Publishing with Quarto Documents and Presentations.'],
  },
  {
    id: 'm13-l03',
    moduleId: 'm13',
    order: 3,
    duration: '35 min',
    title: 'Next-Generation Publishing with Quarto Documents and Presentations',
    objectives: [
      'Understand Quarto (.qmd) and how it modernizes R Markdown across R, Python, and Julia.',
      'Build formatted Quarto documents, callout blocks, and Revealjs slide presentations.',
      'Publish and export clean analytical results reproducibly.',
    ],
    introduction:
      'Quarto is Posit’s next-generation scientific and technical publishing system built on everything learned from a decade of R Markdown. It ships built right into modern RStudio and works seamlessly with R, Python, and SQL.',
    simpleExplanation:
      'If R Markdown was Version 1 of reproducible notebooks, **Quarto** (`.qmd` files) is Version 2. It uses `#|` ("hash-pipe") comments inside code chunks for cleaner options, offers built-in callout boxes and multi-column layouts, and compiles articles, Revealjs presentations, websites, and even entire books with one command: `quarto render`.',
    detailedExplanation:
      'Key Differences Between `.Rmd` and `.qmd`:\n• File extension is `.qmd` instead of `.Rmd`.\n• YAML uses `format: html` (or `pdf`, `docx`, `revealjs`) instead of `output: html_document`.\n• Chunk options sit cleanly inside the chunk using `#|` syntax:\n````\n```{r}\n#| label: fig-mpg\n#| fig-cap: "Fuel Economy vs Weight"\n#| echo: false\nggplot(mtcars, aes(wt, mpg)) + geom_point()\n```\n````\n\nPresentations with Revealjs (`format: revealjs`):\nEvery `## Slide Title` creates a brand-new interactive HTML slide deck containing live R charts, incremental bullet points (`::: {.incremental}`), and speaker notes—no PowerPoint screenshots ever again!',
    whyItMatters:
      'Quarto is now the industry-standard publishing tool across Posit/RStudio, academic journals, and technical blogs.',
    howItWorks:
      'RStudio includes the Quarto CLI directly. Clicking **Render** runs R via `knitr`, converts Markdown + `#|` metadata, and compiles styled HTML, PDF, Word, or Revealjs slide decks.',
    terminology: [
      { term: 'Quarto (.qmd)', definition: 'Modern multi-language scientific publishing system built into RStudio.' },
      { term: 'Hash-Pipe (#|)', definition: 'Quarto’s clean YAML-style syntax for setting chunk options inside code blocks.' },
      { term: 'Revealjs', definition: 'Interactive browser-based presentation format generated natively by Quarto.' },
    ],
    syntax: '---\ntitle: "Quarterly Brief"\nformat: revealjs\n---\n\n## Key Findings\n```{r}\n#| echo: false\nplot(cars)\n```',
    codeExamples: [
      {
        title: 'Quarto Document & Revealjs Slide Pattern (.qmd)',
        code: `---\ntitle: "Customer Retention Brief"\nformat:\n  html:\n    code-fold: true\n    toc: true\n---\n\n## Executive Summary\n\n::: {.callout-note}\nRetention improved by **4.2 percentage points** in Q4.\n:::\n\n\`\`\`{r}\n#| label: fig-retention\n#| fig-cap: "Quarterly Retention Trend"\n#| echo: false\nqtrs <- c("Q1", "Q2", "Q3", "Q4")\nret <- c(81.0, 82.5, 83.1, 85.2)\nbarplot(ret, names.arg = qtrs, ylim = c(0, 100), col = "#2563EB")\n\`\`\``,
        lineByLine: [
          { line: 'format: html / code-fold: true', explanation: 'Lets curious readers click "Code" to inspect R scripts while keeping the report clean by default.' },
          { line: '::: {.callout-note}', explanation: 'Renders a styled callout block highlighting the headline insight.' },
          { line: '#| label: fig-retention / #| fig-cap: ...', explanation: 'Uses Quarto hash-pipe options to caption and cross-reference the figure.' },
        ],
        expectedOutput: `Renders a responsive Quarto webpage with collapsible code toggle, note callout, and captioned bar chart.`,
      },
    ],
    visual: {
      type: 'comparison',
      caption: 'R Markdown (.Rmd) vs Quarto (.qmd)',
      leftTitle: 'R Markdown (.Rmd)',
      leftItems: [
        'YAML uses output: html_document',
        'Chunk options in header: {r, echo=FALSE}',
        'R-centric (requires knitr + rmarkdown)',
        'Mature, widely used in legacy pipelines',
      ],
      rightTitle: 'Quarto (.qmd)',
      rightItems: [
        'YAML uses format: html or format: revealjs',
        'YAML options inside chunk via #| echo: false',
        'Works natively with R, Python, Observable, Julia',
        'Built-in callouts, code-fold, and web/book publishing',
      ],
    },
    realWorldApplication:
      'Data science teams publish internal knowledge bases and interactive executive slide decks directly from GitHub via Quarto and GitHub Pages.',
    commonMistakes: [
      {
        mistake: 'Putting `output: html_document` inside a `.qmd` file or forgetting `#|` space.',
        why: 'Quarto expects `format:` in YAML and `#| key: value` with a space after the colon.',
        fix: 'Use `format: html` and `#| echo: false`.',
      },
    ],
    bestPractices: [
      'Use `code-fold: true` in Quarto HTML reports so executives see clean charts while technical reviewers can inspect code on demand.',
    ],
    summary:
      'Quarto (`.qmd`) streamlines reproducible reports, dashboards, and Revealjs presentations using `format:` YAML headers and `#|` chunk options.',
    knowledgeCheck: [
      {
        question: 'How are chunk options like `echo: false` written inside a Quarto (`.qmd`) code chunk?',
        options: ['// echo = FALSE', '#| echo: false', '-- echo = FALSE', '@echo(false)'],
        correctIndex: 1,
        explanation: 'Quarto uses hash-pipe (#|) YAML lines at the top of a code chunk.',
      },
    ],
    exercises: [
      {
        prompt: 'Write the Quarto YAML header for a slide presentation titled `"Annual Review"` using Revealjs.',
        hint: 'Set format: revealjs.',
        solution: '---\ntitle: "Annual Review"\nformat: revealjs\n---',
      },
    ],
    furtherLearning: ['Next Module: Shiny and Interactive Applications — Build Live Web Dashboards in Pure R!'],
  },
  {
    id: 'm14-l01',
    moduleId: 'm14',
    order: 1,
    duration: '45 min',
    title: 'Shiny Architecture: UI, Server, Inputs, and Outputs',
    objectives: [
      'Understand how Shiny turns R code into live interactive web applications.',
      'Build the two halves of every Shiny app: ui and server.',
      'Connect user controls (sliderInput, selectInput) to live outputs (plotOutput, renderPlot).',
    ],
    introduction:
      'Static PDF reports answer the questions you predicted yesterday. What if a manager wants to pick their own region, drag a date slider, and watch charts and tables recalculate live? That is what **Shiny** does—using pure R without writing HTML or JavaScript!',
    simpleExplanation:
      'Every Shiny app is like a restaurant with two rooms: the **UI (User Interface)** is the dining room where guests see menus, sliders, and charts. The **Server** is the kitchen where R takes each guest’s order (`input$bins`), cooks up a fresh plot (`renderPlot`), and sends it back out to the dining room (`output$distPlot`).',
    detailedExplanation:
      'Every Shiny app lives in `app.R` with three lines at its core:\n1. `ui <- fluidPage(...)`: Builds layout and **Inputs** (`sliderInput`, `selectInput`, `numericInput`, `textInput`) plus placeholders for **Outputs** (`plotOutput`, `tableOutput`, `textOutput`).\n2. `server <- function(input, output, session) { ... }`: Connects `input$<id>` to `output$<id> <- render*(...)`.\n3. `shinyApp(ui, server)`: Launches the application!\n\nPairing Rule (CRITICAL):\nEvery `*Output("my_id")` in the `ui` MUST match a `render*({ ... })` assigned to `output$my_id` in the `server`:\n• `plotOutput("hist")` <-> `output$hist <- renderPlot({ ... })`\n• `textOutput("msg")` <-> `output$msg <- renderText({ ... })`\n• `tableOutput("tbl")` <-> `output$tbl <- renderTable({ ... })`',
    whyItMatters:
      'Shiny empowers R analysts to deliver self-service analytics tools directly to non-coders without hiring a separate frontend web team.',
    howItWorks:
      'When Shiny runs, R starts a local web server communicating over WebSockets. Moving a slider sends the new `input$slider_id` value to the R server, which re-runs only the dependent `render*()` blocks and pushes the updated chart back to the browser.',
    terminology: [
      { term: 'UI (User Interface)', definition: 'Front-end layout defining input controls and output display placeholders.' },
      { term: 'Server Function', definition: 'Back-end R logic reading input$ values and rendering output$ results.' },
      { term: 'Input Widget', definition: 'Interactive control such as sliderInput() or selectInput() whose value lives in input$id.' },
      { term: 'render* / *Output', definition: 'Matched pairs linking R computation in server to browser display in ui.' },
    ],
    syntax: 'ui <- fluidPage(sliderInput("n", "Count", 5, 50, 20), plotOutput("p"))\nserver <- function(input, output) {\n  output$p <- renderPlot({ hist(rnorm(input$n)) })\n}\nshinyApp(ui, server)',
    codeExamples: [
      {
        title: 'Complete Working Interactive Histogram Shiny App (app.R)',
        code: `library(shiny)\n\nui <- fluidPage(\n  titlePanel("Interactive Normal Distribution Explorer"),\n  sidebarLayout(\n    sidebarPanel(\n      sliderInput("sample_size", "Sample Size:", min = 20, max = 500, value = 100),\n      sliderInput("bins", "Histogram Bins:", min = 5, max = 30, value = 12)\n    ),\n    mainPanel(\n      plotOutput("distPlot"),\n      textOutput("meanText")\n    )\n  )\n)\n\nserver <- function(input, output, session) {\n  output$distPlot <- renderPlot({\n    x <- rnorm(input$sample_size, mean = 50, sd = 10)\n    hist(x, breaks = input$bins, col = "#2563EB", border = "white",\n         main = "Simulated Sample Distribution", xlab = "Value")\n  })\n\n  output$meanText <- renderText({\n    paste("Showing", input$sample_size, "draws across", input$bins, "bins.")\n  })\n}\n\nshinyApp(ui = ui, server = server)`,
        lineByLine: [
          { line: 'sliderInput("sample_size", ...)', explanation: 'Creates a slider whose current number is accessible on the server as input$sample_size.' },
          { line: 'plotOutput("distPlot") / textOutput("meanText")', explanation: 'Reserves spots in mainPanel for a chart and a text summary.' },
          { line: 'output$distPlot <- renderPlot({ ... })', explanation: 'Automatically re-draws the histogram whenever sample_size or bins moves.' },
          { line: 'shinyApp(ui = ui, server = server)', explanation: 'Launches the interactive web app inside RStudio or your browser.' },
        ],
        expectedOutput: `Launches a live two-column web app with sliders on the left and a reactive blue histogram + summary text on the right.`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Matching Shiny UI Outputs and Server Renderers',
      headers: ['Data Type', 'UI Placeholder (*Output)', 'Server Function (render*)'],
      rows: [
        ['Static Plot / ggplot2', 'plotOutput("id")', 'renderPlot({ ... })'],
        ['Plain Text', 'textOutput("id")', 'renderText({ ... })'],
        ['Basic Table', 'tableOutput("id")', 'renderTable({ ... })'],
        ['Interactive Table (DT)', 'DT::DTOutput("id")', 'DT::renderDT({ ... })'],
        ['Interactive Chart (plotly)', 'plotly::plotlyOutput("id")', 'plotly::renderPlotly({ ... })'],
      ],
    },
    realWorldApplication:
      'Supply chain planners use Shiny apps to adjust safety-stock sliders and immediately visualize stockout probabilities across warehouses.',
    commonMistakes: [
      {
        mistake: 'Forgetting commas between components inside `fluidPage(...)` or `sidebarPanel(...)`.',
        why: 'UI functions take comma-separated arguments, unlike normal multi-line R scripts.',
        fix: 'Put a comma after every widget inside UI layout functions (except the last one).',
      },
      {
        mistake: 'Mismatched IDs like `plotOutput("myPlot")` paired with `output$my_plot`.',
        why: 'IDs are case-sensitive and must match character-for-character.',
        fix: 'Double-check every `output$id` matches `*Output("id")`.',
      },
    ],
    bestPractices: [
      'Save Shiny apps in their own folder as `app.R` so RStudio shows the green "Run App" button automatically.',
    ],
    summary:
      'Shiny connects a declarative `ui` of inputs and `*Output()` placeholders to a `server` function running `render*()` blocks whenever `input$` values change.',
    knowledgeCheck: [
      {
        question: 'If your UI includes `selectInput("region", "Choose Region", choices = c("East", "West"))`, how do you read the chosen value inside `server`?',
        options: ['output$region', 'input$region', 'select$region', 'ui$region'],
        correctIndex: 1,
        explanation: 'All user control values from UI inputs live inside the input$ object keyed by their ID.',
      },
    ],
    exercises: [
      {
        prompt: 'What UI output function and server render function pair together to display a `ggplot2` chart with ID `"sales_chart"`?',
        hint: 'Match *Output("sales_chart") with output$sales_chart <- render*(...).',
        solution: 'UI: plotOutput("sales_chart")\nServer: output$sales_chart <- renderPlot({ ... })',
      },
    ],
    furtherLearning: ['Next lesson: Reactive Programming, Interactive Tables, and Charts in Shiny.'],
  },
  {
    id: 'm14-l02',
    moduleId: 'm14',
    order: 2,
    duration: '45 min',
    title: 'Reactive Programming, Interactive Tables, and Charts',
    objectives: [
      'Understand reactive programming and eliminate duplicate filtering using reactive().',
      'Trigger intentional actions (like "Apply Filter" buttons) with observeEvent() / eventReactive().',
      'Add searchable DT data tables and hoverable plotly charts inside Shiny.',
    ],
    introduction:
      'What if two charts AND a summary table all depend on the exact same filtered dataset? If you filter inside all three `render*()` blocks separately, R does triple the work! Reactive expressions solve this elegantly.',
    simpleExplanation:
      'A **reactive expression** (`filtered_data <- reactive({ ... })`) is a smart, cached recipe inside the Shiny kitchen. If 3 different dishes need the same chopped vegetables, the kitchen chops them ONCE whenever the user changes a filter, caches the result, and hands it to all 3 outputs (`filtered_data()`). Notice the parentheses `()` when calling a reactive!',
    detailedExplanation:
      '1. `reactive({ ... })` (Lazy + Cached):\n```r\nfiltered_cars <- reactive({\n  mtcars |>\n    dplyr::filter(cyl == input$cyl_choice)\n})\n```\nCall `filtered_cars()` inside both `renderPlot` and `renderDT`. It recomputes ONLY when `input$cyl_choice` changes!\n\n2. `eventReactive()` / `bindEvent()` (Run Only on Button Click):\nFor heavy SQL queries or slow models, avoid re-running on every keystroke! Add `actionButton("run_btn", "Update")` and wrap the reactive with `|> bindEvent(input$run_btn)` (or `eventReactive(input$run_btn, { ... })`).\n\n3. Interactive Tables (`DT`) & Interactive Charts (`plotly`):\n• `DT::DTOutput("tbl")` + `DT::renderDT({ filtered_cars() })` gives instant pagination, column sorting, and live search boxes!\n• `plotly::plotlyOutput("plt")` + `plotly::renderPlotly({ ggplotly(p) })` adds zoom and tooltips directly inside Shiny.',
    whyItMatters:
      'Proper reactivity keeps large dashboards snappy and prevents wasted database queries.',
    howItWorks:
      'Shiny builds a reactive dependency graph. Reading `input$x` inside `reactive()` registers a link; when `input$x` changes, Shiny marks `filtered_cars` dirty and refreshes all downstream outputs cleanly.',
    terminology: [
      { term: 'Reactive Expression', definition: 'A cached, auto-updating R expression created with reactive({ ... }) and called like a function: data().' },
      { term: 'bindEvent() / eventReactive()', definition: 'Delays recalculation until a specific event (such as clicking an actionButton) occurs.' },
      { term: 'DT Package', definition: 'R interface to DataTables providing searchable, sortable interactive tables in Shiny and HTML.' },
    ],
    syntax: 'filtered <- reactive({ df |> filter(cat == input$cat) })\noutput$tbl <- DT::renderDT({ filtered() })',
    codeExamples: [
      {
        title: 'Sharing a Cached reactive() Between Plotly Chart and DT Table',
        code: `library(shiny)\nlibrary(dplyr)\nlibrary(ggplot2)\nlibrary(plotly)\nlibrary(DT)\n\nui <- fluidPage(\n  selectInput("cyl", "Cylinders:", choices = c(4, 6, 8), selected = 4),\n  plotlyOutput("scatter"),\n  DTOutput("table")\n)\n\nserver <- function(input, output) {\n  # Computed ONCE per cylinder change and shared by both outputs\n  filtered_cars <- reactive({\n    mtcars |> filter(cyl == as.numeric(input$cyl))\n  })\n\n  output$scatter <- renderPlotly({\n    p <- ggplot(filtered_cars(), aes(wt, mpg)) +\n      geom_point(color = "#2563EB", size = 3) + theme_minimal()\n    ggplotly(p)\n  })\n\n  output$table <- renderDT({\n    filtered_cars()\n  }, options = list(pageLength = 5))\n}\n\nshinyApp(ui, server)`,
        lineByLine: [
          { line: 'filtered_cars <- reactive({ ... })', explanation: 'Defines a cached reactive dataset filtered by input$cyl.' },
          { line: 'filtered_cars()', explanation: 'Notice the parentheses ()! Reactive expressions are called like functions.' },
          { line: 'renderPlotly({ ggplotly(p) })', explanation: 'Turns the filtered ggplot2 scatter plot into a hoverable plotly widget.' },
          { line: 'renderDT({ filtered_cars() })', explanation: 'Renders an interactive searchable table using the exact same cached data.' },
        ],
        expectedOutput: `Displays a dropdown, an interactive hoverable scatter plot, and a searchable 5-row-per-page DT table synced together.`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Three Core Reactive Building Blocks in Shiny',
      headers: ['Construct', 'When It Runs', 'Use For'],
      rows: [
        ['reactive({ ... })', 'Lazily when called, cached until inputs change', 'Shared filtered datasets or model objects'],
        ['render*({ ... })', 'Whenever its inputs/reactives invalidate', 'Updating UI charts, tables, and text'],
        ['bindEvent(input$btn)', 'Only when button is clicked', 'Heavy queries, exports, or expensive simulations'],
      ],
    },
    realWorldApplication:
      'Marketing analytics dashboards load millions of campaign rows via one `reactive()` query controlled by a date-range picker and an "Apply Filters" button, feeding KPI cards, `plotly` trends, and exportable `DT` tables.',
    commonMistakes: [
      {
        mistake: 'Forgetting parentheses `()` when using a reactive expression (`ggplot(filtered_cars, ...)` instead of `filtered_cars()`).',
        why: 'Without `()`, you pass the reactive function object itself instead of the data frame inside it!',
        fix: 'Always write `filtered_cars()` with parentheses.',
      },
    ],
    bestPractices: [
      'Factor shared filtering and calculations into `reactive()` blocks rather than repeating `filter()` inside every `render*`.',
    ],
    summary:
      'Use `reactive()` to cache shared computations, `bindEvent()` to gate heavy operations behind buttons, and `DT` + `plotly` for rich interactive tables and charts.',
    knowledgeCheck: [
      {
        question: 'If you define `clean_df <- reactive({ ... })`, how must you reference its data inside `renderPlot()`?',
        options: ['clean_df', 'clean_df()', 'input$clean_df', 'output$clean_df'],
        correctIndex: 1,
        explanation: 'Reactive expressions behave like zero-argument functions: you must call clean_df() with parentheses to retrieve the cached value.',
      },
    ],
    exercises: [
      {
        prompt: 'Write a `reactive()` block named `high_mpg` that filters `mtcars` to `mpg >= input$min_mpg`.',
        hint: 'Use reactive({ mtcars |> dplyr::filter(mpg >= input$min_mpg) }).',
        solution: 'high_mpg <- reactive({\n  mtcars |> dplyr::filter(mpg >= input$min_mpg)\n})',
      },
    ],
    furtherLearning: ['Next lesson: Building and Deploying a Practical Shiny Dashboard.'],
  },
  {
    id: 'm14-l03',
    moduleId: 'm14',
    order: 3,
    duration: '45 min',
    title: 'Building and Deploying a Practical Shiny Dashboard',
    objectives: [
      'Design clean multi-card dashboard layouts using bslib (page_sidebar, value_box, card).',
      'Organize real-world Shiny apps cleanly before deployment.',
      'Deploy live Shiny applications to shinyapps.io, Posit Connect, or Shinylive.',
    ],
    introduction:
      'Modern dashboards combine KPI value boxes at the top, filter controls in a clean sidebar, and responsive chart/table cards in the main grid. Let us build a complete dashboard layout with `bslib` and learn how to publish it to the web.',
    simpleExplanation:
      'Posit’s `bslib` package gives Shiny modern Bootstrap 5 dashboard building blocks: `page_sidebar()` creates a collapsible filter panel, `value_box()` displays crisp headline metrics, and `card()` arranges charts side-by-side cleanly. Once ready, clicking "Publish" in RStudio uploads your app to `shinyapps.io` with a shareable public URL.',
    detailedExplanation:
      '1. Modern Dashboard Layout with `bslib`:\n• `page_sidebar(title = "...", sidebar = sidebar(...), layout_columns(...))`: Automatically responsive across laptops and tablets.\n• `value_box(title = "Total Sales", value = textOutput("kpi_sales"))`: Crisp KPI tiles.\n• `card(card_header("Revenue Trend"), plotlyOutput("trend"))`: Clean bordered chart cards.\n\n2. Deployment Options:\n• **shinyapps.io**: Free starter tier hosted by Posit; deploy in 2 clicks via the `rsconnect` package (`rsconnect::deployApp()`).\n• **Posit Connect / Docker**: Enterprise hosting on private company servers behind SSO login.\n• **Shinylive (WebAssembly)**: Compiles lightweight R + Shiny apps directly into static HTML/JS hosted free on GitHub Pages with zero backend server!',
    whyItMatters:
      'A portfolio project hosted live on shinyapps.io or Shinylive gives hiring managers an interactive demo they can click through in 10 seconds instead of downloading raw `.R` files.',
    howItWorks:
      '`rsconnect::deployApp()` bundles `app.R`, detects required packages (`dplyr`, `bslib`, `ggplot2`), uploads them to a cloud container running R, and serves your interactive URL.',
    terminology: [
      { term: 'bslib', definition: 'Modern Shiny UI toolkit offering sidebars, value_box(), responsive cards, and light/dark themes.' },
      { term: 'shinyapps.io', definition: 'Posit’s cloud hosting platform for publishing live Shiny web applications.' },
      { term: 'Shinylive', definition: 'Runs R/Shiny apps directly inside the user’s browser via WebR/WebAssembly without a backend server.' },
    ],
    syntax: 'library(bslib)\nui <- page_sidebar(title = "KPI Dashboard", sidebar = sidebar(...), layout_columns(value_box(...), card(...)))',
    codeExamples: [
      {
        title: 'Modern bslib Shiny KPI Dashboard Template',
        code: `library(shiny)\nlibrary(bslib)\nlibrary(dplyr)\n\nui <- page_sidebar(\n  title = "Fleet Efficiency Dashboard",\n  theme = bs_theme(bootswatch = "flatly"),\n  sidebar = sidebar(\n    selectInput("gear", "Gears:", choices = c("All", 3, 4, 5), selected = "All")\n  ),\n  layout_columns(\n    value_box(title = "Models Shown", value = textOutput("n_models")),\n    value_box(title = "Average MPG", value = textOutput("avg_mpg"))\n  ),\n  card(\n    card_header("Weight vs MPG"),\n    plotOutput("scatter_plot")\n  )\n)\n\nserver <- function(input, output) {\n  df <- reactive({\n    if (input$gear == "All") mtcars\n    else mtcars |> filter(gear == as.numeric(input$gear))\n  })\n  output$n_models <- renderText({ nrow(df()) })\n  output$avg_mpg <- renderText({ round(mean(df()$mpg), 1) })\n  output$scatter_plot <- renderPlot({\n    plot(df()$wt, df()$mpg, pch = 19, col = "#2563EB", xlab = "Weight", ylab = "MPG")\n  })\n}\n\nshinyApp(ui, server)`,
        lineByLine: [
          { line: 'page_sidebar(title = ..., sidebar = sidebar(...))', explanation: 'Creates a responsive dashboard shell with a collapsible filter sidebar.' },
          { line: 'layout_columns(value_box(...), value_box(...))', explanation: 'Places two live KPI cards side-by-side at the top.' },
          { line: 'card(card_header(...), plotOutput(...))', explanation: 'Wraps the main scatter plot in a titled responsive card.' },
          { line: 'if (input$gear == "All") mtcars ...', explanation: 'Supports an "All" option alongside numeric filter choices.' },
        ],
        expectedOutput: `Renders a modern dashboard with collapsible sidebar, two auto-updating KPI boxes, and a clean scatter chart card.`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Choosing Where to Host Your Shiny App',
      headers: ['Hosting Platform', 'Best For', 'Cost / Setup'],
      rows: [
        ['shinyapps.io', 'Portfolio apps, student demos, small teams', 'Free tier; 1-click publish from RStudio'],
        ['Posit Connect / Docker', 'Confidential company data & internal auth', 'Self-hosted or enterprise server'],
        ['Shinylive (WebR)', 'Zero-backend public educational demos', 'Free static hosting (GitHub Pages)'],
      ],
    },
    realWorldApplication:
      'Consultancies build client-facing `bslib` Shiny dashboards hosted on Posit Connect so executives track daily KPIs securely from any laptop or tablet.',
    commonMistakes: [
      {
        mistake: 'Using hardcoded local desktop paths (`C:/Users/Me/data.csv`) inside a deployed Shiny app.',
        why: 'Cloud Linux servers on shinyapps.io cannot read files on your personal C: drive!',
        fix: 'Place datasets inside a `data/` subfolder right beside `app.R` and use relative path `"data/file.csv"`.',
      },
    ],
    bestPractices: [
      'Always test your app cleanly in a fresh R session before clicking Publish.',
      'Include an `"All"` option in dropdown filters so users can reset back to the full overview.',
    ],
    summary:
      '`bslib` gives Shiny modern sidebars, value boxes, and cards, while `rsconnect` and `shinyapps.io` (or `Shinylive`) make sharing your interactive app with the world straightforward.',
    knowledgeCheck: [
      {
        question: 'Before deploying a Shiny app to `shinyapps.io`, where should CSV data files used by the app be stored?',
        options: [
          'On your Windows Desktop using C:/Users/...',
          'Inside the same app folder (e.g., data/sales.csv) using relative paths',
          'Inside the Console History tab',
          'Anywhere in Downloads',
        ],
        correctIndex: 1,
        explanation: 'Deployment bundles only the app project directory, so datasets must reside inside it via relative paths.',
      },
    ],
    exercises: [
      {
        prompt: 'Write the `value_box()` UI snippet displaying `"Average Score"` linked to `textOutput("avg_score")`.',
        hint: 'Use bslib::value_box(title = ..., value = textOutput(...)).',
        solution: 'bslib::value_box(title = "Average Score", value = textOutput("avg_score"))',
      },
    ],
    furtherLearning: ['Next Module: Real-World Projects and Professional Development!'],
  },
  {
    id: 'm15-l01',
    moduleId: 'm15',
    order: 1,
    duration: '45 min',
    title: 'Structuring End-to-End Data Science Projects in RStudio',
    objectives: [
      'Organize professional multi-script analytics repositories cleanly.',
      'Follow the end-to-end analytical lifecycle from business question to final recommendation.',
      'Separate raw data, cleaning scripts, modeling scripts, and final outputs safely.',
    ],
    introduction:
      'Knowing individual functions is like knowing how to use a hammer and saw. Professional data analysts know how to architect an entire house—turning an ambiguous real-world problem into a clean, reproducible project from raw data to executive decision.',
    simpleExplanation:
      'Never dump raw data, cleaning code, charts, and final slides into one giant messy folder or 800-line script! Separate your project into clear numbered stages (`01_import_clean.R`, `02_eda_viz.R`, `03_model.R`) inside clean folders (`data_raw/`, `data_clean/`, `R/`, `output/`) anchored by an `.Rproj` file.',
    detailedExplanation:
      'The 6-Stage End-to-End Workflow:\n1. **Define the Question**: What real decision will this analysis inform? (e.g., "Which customer segments are churning fastest, and why?")\n2. **Import & Audit**: Load raw files read-only; inspect missingness, duplicates, and types.\n3. **Clean & Transform**: Standardize categories, handle `NA`s deliberately, engineer useful features, and save `data_clean/clean.rds`.\n4. **Explore & Visualize (EDA)**: Plot distributions, group comparisons, and relationships.\n5. **Model & Test**: Run statistical tests, regressions, or forecasts and verify assumptions.\n6. **Interpret & Deliver**: Render Quarto/R Markdown report or Shiny dashboard with concrete recommendations.',
    whyItMatters:
      'Clean architecture lets you hand a project to any colleague—or revisit it yourself 6 months later—and understand everything in 2 minutes.',
    howItWorks:
      'Saving intermediate cleaned tables via `saveRDS(clean_df, "data_clean/clean.rds")` preserves exact factor levels and date classes without re-parsing CSVs on every visualization run.',
    terminology: [
      { term: 'EDA (Exploratory Data Analysis)', definition: 'Systematic visual and numerical investigation of data before modeling.' },
      { term: 'RDS Format (.rds)', definition: 'R’s native binary format saving a single R object with exact column types intact.' },
      { term: 'Feature Engineering', definition: 'Creating new informative columns (e.g., profit_margin, customer_tenure_days) from raw fields.' },
    ],
    syntax: 'saveRDS(clean_df, "data_clean/clean_orders.rds")\nclean_df <- readRDS("data_clean/clean_orders.rds")',
    codeExamples: [
      {
        title: 'Modular Project Runner Pattern (run_all.R)',
        code: `# Master script running an end-to-end project cleanly\n# 1. Load helper functions\n# source("R/helpers.R")\n\n# 2. Execute sequential pipeline scripts\n# source("scripts/01_import_and_clean.R")\n# source("scripts/02_exploratory_plots.R")\n# source("scripts/03_regression_model.R")\n\n# 3. Render executive report\n# quarto::quarto_render("reports/executive_summary.qmd")\nprint("Pipeline architecture ready.")`,
        lineByLine: [
          { line: 'source("R/helpers.R")', explanation: 'Loads reusable custom functions first.' },
          { line: 'source("scripts/01_...")', explanation: 'Runs numbered stages sequentially from raw data to model.' },
          { line: 'quarto::quarto_render(...)', explanation: 'Generates the final polished HTML/PDF deliverable automatically.' },
        ],
        expectedOutput: `[1] "Pipeline architecture ready."`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Professional R Data Science Project Layout',
      headers: ['Folder / File', 'Role', 'Rule'],
      rows: [
        ['project.Rproj', 'Project root anchor', 'Always open RStudio via this file'],
        ['data_raw/', 'Original CSV/Excel files', 'Read-only—never overwrite raw files!'],
        ['data_clean/', 'Cleaned .rds / .csv tables', 'Generated solely by 01_clean.R'],
        ['scripts/', '01_clean.R, 02_eda.R, 03_model.R', 'Numbered stages in execution order'],
        ['reports/', 'Quarto (.qmd) or R Markdown reports', 'Pulls clean data & outputs into narrative'],
        ['README.md', 'Project goal & run instructions', 'Explains how to reproduce in 30 seconds'],
      ],
    },
    realWorldApplication:
      'Every top analytics consulting engagement delivers a documented `.Rproj` repository with read-only `data_raw/`, numbered scripts, and reproducible Quarto executive decks.',
    commonMistakes: [
      {
        mistake: 'Overwriting your raw CSV file with a partially filtered table during exploration.',
        why: 'If you discover a mistake later, the original records are gone forever!',
        fix: 'Keep `data_raw/` strictly read-only and save cleaned files into `data_clean/`.',
      },
    ],
    bestPractices: [
      'Save intermediate cleaned datasets with `saveRDS()` so dates and ordered factors stay intact.',
      'Write a clear `README.md` explaining the dataset source and script order.',
    ],
    summary:
      'Structure projects with `.Rproj`, read-only `data_raw/`, numbered pipeline scripts, `.rds` checkpoints, and reproducible Quarto reports.',
    knowledgeCheck: [
      {
        question: 'Why is saving an intermediate cleaned data frame with `saveRDS()` often better than `write.csv()`?',
        options: [
          'RDS files preserve exact R column types such as ordered factors and Date classes',
          'RDS files open in Microsoft Word',
          'CSV files cannot store numbers',
          'RDS deletes missing values automatically',
        ],
        correctIndex: 0,
        explanation: 'write.csv() strips R-specific metadata like ordered factor levels, whereas saveRDS() restores the exact R object.',
      },
    ],
    exercises: [
      {
        prompt: 'Design the folder structure and 3 numbered script names for a hospital patient readmission analysis project.',
        hint: 'Follow data_raw/, data_clean/, scripts/01_... 02_... 03_..., reports/.',
        solution: 'readmission_analysis.Rproj, data_raw/, data_clean/, scripts/01_clean_patients.R, 02_eda_readmission.R, 03_logistic_model.R, reports/clinical_brief.qmd.',
      },
    ],
    furtherLearning: ['Next lesson: Guided Portfolio Walkthrough — Explore All 10 Real-World Projects!'],
  },
  {
    id: 'm15-l02',
    moduleId: 'm15',
    order: 2,
    duration: '50 min',
    title: 'Guided Portfolio Walkthrough: Domain & Statistical Projects',
    objectives: [
      'Translate open-ended domain questions (healthcare, finance, sales, education) into concrete R workflows.',
      'Connect data cleaning, exploratory visualization, modeling, and business interpretation together.',
      'Navigate the 10 full guided projects inside the Projects hub.',
    ],
    introduction:
      'Employers and professors do not hire you because you memorized `mutate()` syntax—they hire you because you can take an unfamiliar dataset from retail, healthcare, finance, or education and extract clear, trustworthy decisions.',
    simpleExplanation:
      'Inside the **Projects** section of R-STUDIO LEARNER, we built 10 complete real-world projects spanning Student Performance, Sales Data, Business Revenue, Healthcare, Finance, Customer Behavior, Statistical Research, Interactive Dashboards, Predictive Modeling, and End-to-End Data Science. Every project walks you from problem statement to dataset, complete R code, expected output, and business conclusion.',
    detailedExplanation:
      'How to get maximum value from every guided project:\n1. **Read the Problem Statement First**: Ask yourself, "Which R data structures and statistical tests fit this question?" before peeking at the code.\n2. **Download the Practice Dataset**: Every project includes a downloadable CSV right in the Projects page (and Resource Center) so you can load it locally in RStudio.\n3. **Type & Adapt the Code**: Don’t just skim—copy the code into RStudio, tweak plot titles or thresholds, and verify every output.\n4. **Write Your Own Executive Summary**: Practice turning `p = 0.002, R² = 0.78` into a 3-sentence action plan for a manager or doctor.',
    whyItMatters:
      'Completing 3 to 5 domain-diverse projects gives you tangible portfolio artifacts you can showcase on GitHub and discuss confidently in interviews.',
    howItWorks:
      'Every project applies the exact skills taught across Modules 01–14: `readr` import, `dplyr`/`tidyr` wrangling, `ggplot2` visualization, `stats` hypothesis testing or `lm()`/`glm()` regression, and clear non-technical interpretation.',
    terminology: [
      { term: 'Executive Interpretation', definition: 'Translating statistical outputs (coefficients, p-values, CIs) into plain business or clinical recommendations.' },
      { term: 'Domain Knowledge', definition: 'Understanding real-world context (such as healthcare baselines or retail seasonality) so numbers make sense.' },
    ],
    syntax: '# Pattern used across all 10 portfolio projects:\n# Import -> Clean -> Visualize -> Model -> Interpret -> Conclude',
    codeExamples: [
      {
        title: 'Mini End-to-End Business Revenue Snippet (Full Version in Projects Hub)',
        code: `library(dplyr)\n\norders <- data.frame(\n  segment = c("Enterprise", "SMB", "Enterprise", "Consumer", "SMB"),\n  mrr = c(2400, 450, 3100, 120, 520),\n  churned = c(0, 0, 0, 1, 0)\n)\n\norders |>\n  group_by(segment) |>\n  summarise(\n    accounts = n(),\n    avg_mrr = mean(mrr),\n    churn_rate = mean(churned) * 100\n  )`,
        lineByLine: [
          { line: 'group_by(segment)', explanation: 'Compares Enterprise, SMB, and Consumer customer tiers separately.' },
          { line: 'avg_mrr = mean(mrr)', explanation: 'Calculates Monthly Recurring Revenue per account in each segment.' },
          { line: 'churn_rate = mean(churned) * 100', explanation: 'Taking the mean of a 0/1 indicator gives the exact churn percentage!' },
        ],
        expectedOutput: `# A tibble: 3 x 4\n  segment    accounts avg_mrr churn_rate\n  <chr>         <int>   <dbl>      <dbl>\n1 Consumer          1     120        100\n2 Enterprise        2    2750          0\n3 SMB               2     485          0`,
      },
    ],
    visual: {
      type: 'table',
      caption: '10 Guided Real-World Projects Included in the Platform',
      headers: ['#', 'Project Title', 'Primary R Skills'],
      rows: [
        ['01–03', 'Student Performance · Sales Data · Business Revenue', 'dplyr, ggplot2, KPI aggregation, cohort comparisons'],
        ['04–06', 'Healthcare Clinical Analysis · Financial Exploration · Customer Behavior', 't.test, volatility/returns, RFM segmentation'],
        ['07–08', 'Statistical Research Study · Executive Visualization Dashboard', 'ANOVA, TukeyHSD, faceted ggplot2, plotly'],
        ['09–10', 'Predictive Regression Project · End-to-End Data Science Capstone', 'lm(), glm(), train/test evaluation, Quarto reporting'],
      ],
    },
    realWorldApplication:
      'Recruiters reviewing entry-level data analyst candidates routinely inspect 2–3 well-documented GitHub projects showing data cleaning, clear charts, and honest business takeaways.',
    commonMistakes: [
      {
        mistake: 'Ending a portfolio project right after printing `summary(model)` without writing conclusions.',
        why: 'Stakeholders care about *what decision to make*, not raw R output.',
        fix: 'Always end every project with a clear 3-bullet Conclusion & Recommendations section.',
      },
    ],
    bestPractices: [
      'Pick 3 projects aligned with your target industry (e.g., Healthcare + Statistical Research, or Sales + Predictive Modeling) and customize them with extra charts.',
    ],
    summary:
      'Great projects combine clean data preparation, clear visual storytelling, appropriate statistical models, and actionable human conclusions. Dive into all 10 full projects via the Projects page.',
    knowledgeCheck: [
      {
        question: 'If a column `churned` contains `1` for churned and `0` for retained, what does `mean(churned) * 100` compute?',
        options: [
          'Total revenue lost',
          'The exact percentage of churned accounts',
          'Median tenure',
          'Standard deviation',
        ],
        correctIndex: 1,
        explanation: 'The average of 0/1 binary flags equals the proportion of 1s; multiplying by 100 converts it to a percentage.',
      },
    ],
    exercises: [
      {
        prompt: 'Open the Projects page after finishing this lesson, pick one project, and write down its Business Objective and Primary Statistical Method.',
        hint: 'Check Projects 01 through 10 in the navigation menu.',
        solution: 'Example: Project 04 (Healthcare Data Analysis) — Objective: Compare blood pressure reduction across treatment groups using ANOVA and TukeyHSD.',
      },
    ],
    furtherLearning: ['Final Lesson: Building Your R Portfolio, Git Integration, and Career Pathways!'],
  },
  {
    id: 'm15-l03',
    moduleId: 'm15',
    order: 3,
    duration: '40 min',
    title: 'Building Your R Portfolio, Git Integration, and Career Pathways',
    objectives: [
      'Connect RStudio Projects to Git and GitHub for professional version control.',
      'Build a standout data analytics portfolio that demonstrates real problem solving.',
      'Understand career pathways across Data Analysis, Biostatistics, Quantitative Finance, and Data Science.',
    ],
    introduction:
      'You have progressed from zero programming knowledge all the way through data wrangling, visualization, statistics, Quarto reporting, Shiny apps, and real-world projects. Now let us turn your new skills into visible, verifiable career momentum.',
    simpleExplanation:
      'Think of **Git** like an intelligent "Track Changes" history for your entire project folder, and **GitHub** as your public portfolio shelf where recruiters and collaborators can inspect your R scripts, charts, and READMEs. RStudio has a built-in Git tab so you can save snapshots ("commits") and push to GitHub right beside your Console!',
    detailedExplanation:
      '1. Git & GitHub Workflow in RStudio:\n• Initialize Git when creating a Project (`Create a git repository` checkbox) or via Terminal `git init`.\n• Use the **Git tab** (top-right pane in RStudio): Stage modified files -> Write a clear commit message (`"Add Q4 cleaning pipeline"`) -> Click **Commit** -> Click **Push**.\n• Include a `.gitignore` excluding huge raw data or temporary `.Rhistory`/`.RData` files.\n\n2. Career Roles Where R Shines:\n• **Data Analyst / Business Analyst**: SQL + R (`dplyr`, `ggplot2`, Quarto) turning messy business tables into executive recommendations.\n• **Biostatistician / Clinical Data Analyst**: Clinical trials, survival analysis, regulatory reporting in R.\n• **Quantitative / Risk Analyst**: Time series, regression, actuarial pricing, portfolio modeling.\n• **Research Scientist / Policy Analyst**: Reproducible academic studies and public-sector dashboards.\n\n3. What Makes a Portfolio Stand Out:\n• Clean `README.md` at the top of each repo showing 1–2 embedded PNG charts and 3 key findings.\n• One deployed live **Shiny app** link alongside 2–3 reproducible **Quarto HTML reports**.\n• Clean, commented code showing you understand *why* you chose each statistical test.',
    whyItMatters:
      'A clean GitHub repository with embedded charts and clear takeaways proves your skills far more convincingly than a bullet point reading "Knows R" on a resume.',
    howItWorks:
      'Git stores incremental snapshots of plain-text `.R` and `.qmd` files locally; pushing syncs those commits to a remote GitHub repository.',
    terminology: [
      { term: 'Git Commit', definition: 'A saved checkpoint of your project files with a short message describing what changed.' },
      { term: '.gitignore', definition: 'A configuration file telling Git which files (like giant CSVs or .RData) NOT to upload.' },
      { term: 'Portfolio Repository', definition: 'A public GitHub project showcasing your problem statement, clean R code, charts, and conclusions.' },
    ],
    syntax: '# Common Git commands in RStudio Terminal:\ngit status\ngit add .\ngit commit -m "Complete exploratory analysis and charts"\ngit push',
    codeExamples: [
      {
        title: 'Recommended .gitignore Template for RStudio Projects',
        code: `# Save as .gitignore in your project root\n.Rhistory\n.RData\n.Rproj.user/\n*.Ruserdata\n\n# Optionally ignore huge raw data files while keeping sample data\n# data_raw/*.csv`,
        lineByLine: [
          { line: '.Rhistory / .RData / .Rproj.user/', explanation: 'Excludes personal session caches and IDE window state from Git commits.' },
          { line: 'data_raw/*.csv', explanation: 'Optional pattern preventing confidential or multi-gigabyte raw CSVs from being pushed publicly.' },
        ],
        expectedOutput: `Keeps your Git repository clean, fast, and free of sensitive or bloated temporary files.`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Career Pathways Using R & RStudio',
      headers: ['Role', 'Core R Stack', 'Key Portfolio Deliverable'],
      rows: [
        ['Data / Business Analyst', 'dplyr, tidyr, ggplot2, Quarto, SQL', 'Sales & customer churn Quarto report'],
        ['Biostatistician / Health Analyst', 'stats, survival, ggplot2, R Markdown', 'Clinical treatment comparison study'],
        ['Financial / Risk Analyst', 'quantmod, forecast, lm/glm, Shiny', 'Interactive portfolio risk Shiny app'],
        ['Data Scientist', 'tidyverse, tidymodels, purrr, Shiny', 'End-to-end predictive modeling pipeline'],
      ],
    },
    realWorldApplication:
      'Many analysts publish their Quarto reports free via Quarto Pub or GitHub Pages and attach the direct clickable URLs right inside their resume and LinkedIn Featured section.',
    commonMistakes: [
      {
        mistake: 'Uploading raw confidential company data or API passwords to a public GitHub repository.',
        why: 'Public Git history persists even if you delete a file in a later commit!',
        fix: 'Add confidential files and `.env` to `.gitignore` from day one and use synthetic or public datasets for portfolios.',
      },
    ],
    bestPractices: [
      'Commit small logical milestones frequently with clear messages.',
      'Lead every portfolio README with a crisp chart image and 3 plain-language insights.',
    ],
    summary:
      'Version control with Git/GitHub inside RStudio, pair reproducible Quarto reports with a live Shiny demo, and showcase clear business or scientific takeaways to launch your R data career.',
    knowledgeCheck: [
      {
        question: 'Why should `.RData`, `.Rhistory`, and `.Rproj.user/` be listed inside `.gitignore`?',
        options: [
          'They are required by CRAN',
          'They are temporary machine-specific session files that clutter Git history',
          'Git refuses to track .R scripts without them',
          'They convert R code to Python',
        ],
        correctIndex: 1,
        explanation: '.RData, .Rhistory, and .Rproj.user/ store personal IDE state and cached memory rather than clean source code.',
      },
    ],
    exercises: [
      {
        prompt: 'Write a 3-sentence README introduction for a GitHub portfolio project analyzing student performance factors in R.',
        hint: 'State the goal, the dataset/methods (dplyr, ggplot2, lm), and one clear finding.',
        solution: 'This project investigates how study hours, attendance, and prior preparation relate to final exam scores across 200 students. Using tidyverse data cleaning, ggplot2 visualizations, and multiple linear regression in R, we quantify key drivers of academic outcomes. Results indicate consistent weekly study habits explain 68% of score variance and highlight early-intervention thresholds.',
      },
    ],
    furtherLearning: [
      'Congratulations on completing the 15-module R-STUDIO LEARNER curriculum! Head to the Practice Lab for your Final Assessment and explore all 10 Guided Projects.',
    ],
  },
];
