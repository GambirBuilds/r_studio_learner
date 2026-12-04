export const PART1_LESSONS = [
  {
    id: 'm01-l01',
    moduleId: 'm01',
    order: 1,
    duration: '20 min',
    title: 'What Is Programming, Data Analysis, and R?',
    objectives: [
      'Explain what computer programming and data analysis mean in plain, everyday terms.',
      'Understand what the R programming language is and why statisticians created it.',
      'Identify the historical roots of R from the S language at Bell Labs to modern CRAN.',
    ],
    introduction:
      'If you have never written a single line of code in your life, you are in the exact right place. Before touching any software, let us demystify what programming actually is, why working with data matters today, and how R became one of the most trusted tools in science, healthcare, finance, and business.',
    simpleExplanation:
      'Programming is simply writing clear, step-by-step instructions for a computer to follow—just like writing a cooking recipe. Data analysis means inspecting raw information (like sales numbers or hospital records), cleaning up mistakes, finding patterns, and summarizing answers so humans can make smarter decisions. R is a free programming language designed specifically to make math, statistics, data cleaning, and charts fast and reliable.',
    detailedExplanation:
      'Every time you use a spreadsheet like Excel to sort a column or calculate an average, you are performing basic data analysis. However, when datasets grow to hundreds of thousands of rows or when you need to repeat the exact same 30 steps every Monday morning, clicking buttons by hand becomes slow and error-prone. Programming solves this by turning your workflow into a written script that runs identically every time.\n\nR was created in the early 1990s by Ross Ihaka and Robert Gentleman at the University of Auckland, New Zealand. They modeled R after an earlier statistical language called "S" (developed at Bell Laboratories in the 1970s) and named it "R" both as a tribute to S and after the first letter of their own first names. In 1995, R became free and open-source software, meaning researchers and engineers worldwide could inspect it, improve it, and share add-on tools called packages.',
    whyItMatters:
      'Understanding why R exists prevents a common beginner trap: memorizing commands without knowing what problem they solve. Unlike general-purpose languages built first for websites or mobile apps, R was engineered from day one for working with tables of data, running statistical tests, and producing publication-ready graphs.',
    howItWorks:
      'When you type an instruction in R—for example, asking R to calculate the average of five test scores—R reads your text, translates it into machine instructions inside your computer memory, performs the calculation, and immediately prints the answer back to your screen. Because every instruction is saved as plain text, anyone on your team can re-run your exact analysis months later and verify every step.',
    terminology: [
      { term: 'Programming Language', definition: 'A structured set of words and symbols used to give exact instructions to a computer.' },
      { term: 'Data Analysis', definition: 'The process of collecting, cleaning, exploring, and interpreting data to answer questions.' },
      { term: 'Open-Source Software', definition: 'Software whose underlying code is free to download, use, inspect, and share without license fees.' },
      { term: 'Script', definition: 'A saved plain-text file containing a sequence of R commands you can run anytime.' },
      { term: 'CRAN', definition: 'The Comprehensive R Archive Network—the official global library hosting R and over 20,000 community-reviewed packages.' },
    ],
    syntax: '# Comments start with # and explain code to human readers\n<value_or_expression>',
    codeExamples: [
      {
        title: 'Your Very First Look at R Instructions',
        code: `# Ask R to act like a calculator\n25 + 15\n\n# Store a group of daily study minutes and find the average\nstudy_minutes <- c(30, 45, 25, 60, 40)\nmean(study_minutes)`,
        lineByLine: [
          { line: '# Ask R to act like a calculator', explanation: 'Any line starting with # is a comment. R ignores it—it is strictly a note for humans.' },
          { line: '25 + 15', explanation: 'R evaluates basic arithmetic directly and displays the result.' },
          { line: 'study_minutes <- c(30, 45, 25, 60, 40)', explanation: 'Creates a list of five numbers using c() ("combine") and saves it under the name study_minutes.' },
          { line: 'mean(study_minutes)', explanation: 'Calls R’s built-in mean() function to compute the average of all five numbers.' },
        ],
        expectedOutput: `[1] 40\n[1] 40`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'From Raw Question to Answer: How R Works Step by Step',
      headers: ['Stage', 'Human Question', 'What R Does'],
      rows: [
        ['1. Input', 'What were our daily study times?', 'Stores c(30, 45, 25, 60, 40) in memory'],
        ['2. Process', 'What is the average time?', 'Adds all 5 values (200) and divides by 5'],
        ['3. Output', 'Tell me the result clearly.', 'Prints [1] 40 in the console'],
      ],
    },
    realWorldApplication:
      'Public health agencies use R daily to track flu outbreaks and vaccine effectiveness. Clinical researchers at hospitals rely on R to test whether a new medicine works better than a placebo, while retail analysts use R to forecast holiday inventory demand.',
    commonMistakes: [
      {
        mistake: 'Thinking you must be an expert mathematician before learning R.',
        why: 'R starts with everyday tasks like sorting tables, counting categories, and drawing bar charts—you learn math concepts gently alongside the code.',
        fix: 'Focus first on reading what each command asks the computer to do in plain English.',
      },
      {
        mistake: 'Confusing the [1] in R output with your answer.',
        why: 'When R prints [1] 40, the [1] simply means "this line starts at item number 1".',
        fix: 'Read the number after [1] as your actual calculated result.',
      },
    ],
    bestPractices: [
      'Write short # comments above code blocks explaining WHY you wrote them.',
      'Test small commands one line at a time before combining them into big scripts.',
    ],
    summary:
      'Programming is writing clear instructions for a computer, data analysis turns raw records into answers, and R is an open-source language built specifically for statistics, data work, and visualization.',
    knowledgeCheck: [
      {
        question: 'Why does R print [1] before an answer like [1] 40?',
        options: [
          'It indicates the answer is multiplied by 1',
          'It shows the index position of the first item on that output line',
          'It signals a syntax warning',
          'It means version 1 of R',
        ],
        correctIndex: 1,
        explanation: 'R numbers output lines by item position. [1] tells you the value next to it is the first element in the output.',
      },
      {
        question: 'What does a # symbol at the start of a line do in R?',
        options: [
          'Deletes the variable on that line',
          'Marks the line as a human-readable comment that R ignores',
          'Prints text in bold',
          'Installs a package automatically',
        ],
        correctIndex: 1,
        explanation: 'The hash (#) symbol starts a comment. R skips everything after # on that line.',
      },
    ],
    exercises: [
      {
        prompt: 'In your own words, write down two repetitive spreadsheet tasks you do (or have seen) that would be faster if written as an R script.',
        hint: 'Think about cleaning messy column names, filtering rows each week, or updating monthly charts.',
        solution: 'Example answer: (1) Removing blank rows and fixing date formats in weekly sales exports; (2) Re-creating the same monthly revenue bar chart.',
      },
    ],
    furtherLearning: [
      'Next lesson: What Is RStudio and How Does It Differ from R?',
      'Explore the official R Project overview at r-project.org in the Resource Center.',
    ],
  },
  {
    id: 'm01-l02',
    moduleId: 'm01',
    order: 2,
    duration: '25 min',
    title: 'What Is RStudio and How Does It Differ from R?',
    objectives: [
      'Distinguish clearly between R (the engine) and RStudio (the workspace).',
      'Understand what an Integrated Development Environment (IDE) does for learners.',
      'Explore the broader R ecosystem including Tidyverse, ggplot2, R Markdown, and Shiny.',
    ],
    introduction:
      'Many beginners feel confused when they are told to install two separate programs: R and RStudio. Why cannot you just install one? Understanding the partnership between R and RStudio makes setup effortless.',
    simpleExplanation:
      'Think of a car: R is the engine under the hood that actually burns fuel and turns the wheels. RStudio is the dashboard, steering wheel, speedometer, and comfortable driver seat that make driving easy and safe. You need R installed so the engine exists, and you open RStudio every day because it gives you a friendly workspace to write code, view tables, and inspect charts.',
    detailedExplanation:
      'Technically, RStudio is an Integrated Development Environment (IDE) developed by Posit (formerly RStudio PBC). When you install R alone, it comes with a very bare-bones window containing little more than a blinking text prompt. Writing long analyses there feels like writing a novel inside Notepad.\n\nRStudio wraps around your R installation and organizes everything you need into four clean panes on one screen: a text editor with color-coded syntax, an interactive console to test commands, an Environment list showing every dataset currently in memory, and a visual pane for charts, help documentation, and files.\n\nAround R and RStudio sits the R ecosystem—thousands of specialized packages maintained on CRAN and GitHub. The most famous collection is the Tidyverse (for clean data wrangling and ggplot2 charts), alongside R Markdown and Quarto (for turning code into PDF/HTML reports) and Shiny (for building interactive web dashboards).',
    whyItMatters:
      'Beginners sometimes open the plain R application by accident and wonder why the layout looks outdated and lacks helpful panels. Knowing the difference ensures you always launch RStudio while trusting R silently powering every command underneath.',
    howItWorks:
      'When you launch RStudio, it automatically searches your computer for your installed R engine and connects to it. Every time you press Run in RStudio’s script editor, RStudio sends that line of text to R, waits for R to finish computing, and displays the printed numbers or generated graph inside RStudio’s panes.',
    terminology: [
      { term: 'R', definition: 'The core programming language and statistical computing engine.' },
      { term: 'RStudio', definition: 'The dedicated IDE workspace used to write R code, inspect datasets, and view plots.' },
      { term: 'IDE', definition: 'Integrated Development Environment—software combining a code editor, console, and debugging tools in one window.' },
      { term: 'Package', definition: 'An installable bundle of extra R functions, documentation, and sample datasets (such as ggplot2).' },
      { term: 'Tidyverse', definition: 'A popular suite of R packages sharing a consistent, human-friendly design philosophy for data science.' },
    ],
    syntax: '# Check which R version RStudio is currently running\nR.version.string',
    codeExamples: [
      {
        title: 'Inspecting Your Connected R Engine from RStudio',
        code: `# Print the active R version\nprint(R.version.string)\n\n# List packages loaded at startup\nsessionInfo()$basePkgs`,
        lineByLine: [
          { line: 'print(R.version.string)', explanation: 'Displays the exact version of the R engine that RStudio is connected to.' },
          { line: 'sessionInfo()$basePkgs', explanation: 'Shows the built-in core packages (like stats, graphics, utils) ready immediately.' },
        ],
        expectedOutput: `[1] "R version 4.4.2 (2024-10-31)"\n[1] "stats"     "graphics"  "grDevices" "utils"     "datasets"  "methods"   "base"`,
      },
    ],
    visual: {
      type: 'comparison',
      caption: 'R vs RStudio Side-by-Side',
      leftTitle: 'R (The Computing Engine)',
      leftItems: [
        'Executes calculations, statistics, and scripts',
        'Required first before RStudio can run',
        'Includes built-in base packages like stats',
        'Minimal built-in interface on its own',
      ],
      rightTitle: 'RStudio (The Workspace IDE)',
      rightItems: [
        'Provides Source Editor, Console, Environment, and Plots',
        'Highlights syntax errors and offers tab autocomplete',
        'Manages projects, packages, and Quarto/R Markdown exports',
        'Relies on your installed R engine underneath',
      ],
    },
    realWorldApplication:
      'Data science teams standardize on RStudio Projects because one folder holds the raw CSV data, cleaning scripts, generated charts, and final report together—meaning a colleague on macOS can open a Windows teammate’s project and reproduce every figure.',
    commonMistakes: [
      {
        mistake: 'Installing RStudio without installing R first.',
        why: 'RStudio does not bundle the R engine inside its installer.',
        fix: 'Always install R from CRAN first, then install RStudio Desktop.',
      },
    ],
    bestPractices: [
      'Pin RStudio (not plain RGui) to your taskbar or dock for daily work.',
      'Check the top of the RStudio Console on startup to confirm which R version loaded.',
    ],
    summary:
      'R is the engine that computes answers; RStudio is the modern IDE dashboard you work inside every day. Together with the CRAN and Tidyverse ecosystem, they form a complete data analysis environment.',
    knowledgeCheck: [
      {
        question: 'If you install RStudio on a brand-new computer without installing R, what happens?',
        options: [
          'RStudio works normally with its own internal R engine',
          'RStudio cannot run R code until you install R separately',
          'RStudio automatically switches to Python',
          'RStudio only allows spreadsheet editing',
        ],
        correctIndex: 1,
        explanation: 'RStudio is an interface (IDE) that requires R to be installed separately as the computing engine.',
      },
    ],
    exercises: [
      {
        prompt: 'Explain the car analogy (R vs RStudio) in two sentences to a friend who has never coded.',
        hint: 'Compare the engine under the hood with the dashboard and steering wheel.',
        solution: 'R is the engine that actually performs the math and statistical calculations. RStudio is the dashboard and steering wheel that makes writing code, seeing data, and viewing charts comfortable and organized.',
      },
    ],
    furtherLearning: ['Next lesson: Real-World Applications and R vs Python, Excel, SPSS.'],
  },
  {
    id: 'm01-l03',
    moduleId: 'm01',
    order: 3,
    duration: '30 min',
    title: 'Real-World Applications and R vs Python, Excel, SPSS',
    objectives: [
      'Identify major industries using R for data science, statistics, research, and business analytics.',
      'Compare R objectively against Python, Microsoft Excel, and IBM SPSS.',
      'Recognize the key advantages and realistic limitations of R.',
    ],
    introduction:
      'Students often ask: "Should I learn R, Python, or Excel?" The truth is that professionals rarely treat tools as rival sports teams—each tool shines at specific jobs. Knowing R’s exact strengths helps you choose the right tool with confidence.',
    simpleExplanation:
      'Excel is wonderful for quick manual budgets and small tables. SPSS gives point-and-click menus for standard academic surveys. Python is an all-purpose powerhouse for web servers, automation, and deep learning. R is the undisputed specialist for statistical analysis, exploratory research, reproducible reports, and crisp publication-grade charts.',
    detailedExplanation:
      'Across industries, R fills high-value niches:\n• Data Science & Tech: Product analysts at companies like Airbnb, Google, and Meta use R for A/B experiment evaluation, causal inference, and executive reporting.\n• Statistics & Biostatistics: Pharmaceutical trials and genomics researchers rely on R and Bioconductor because new statistical methods are often published as R packages first.\n• Academic Research: Universities across psychology, economics, ecology, and political science teach R because scripts prove how every p-value and figure was produced.\n• Business Analytics: Finance, insurance (actuarial science), and retail teams use R and Shiny to forecast risk, segment customers, and deliver interactive dashboards.\n\nOf course, R has trade-offs. Its syntax has historical quirks compared to Python, and if your goal is building a mobile game or backend web API, Python or JavaScript is better suited. Also, standard R loads datasets into RAM, so multi-terabyte big data requires specialized packages like data.table, arrow, or database connections.',
    whyItMatters:
      'Knowing R’s honest strengths and limits makes you credible in interviews and helps you combine R smoothly with SQL databases, spreadsheets, or Python workflows when needed.',
    howItWorks:
      'In modern analytics pipelines, raw data often lives in a SQL warehouse or CSV exports. Analysts pull the relevant subset into RStudio, clean anomalies with dplyr, test hypotheses with stats, visualize findings with ggplot2, and publish a Quarto report or Shiny dashboard for decision-makers.',
    terminology: [
      { term: 'Reproducibility', definition: 'The ability for another person to re-run your exact code and data to obtain the exact same result.' },
      { term: 'A/B Testing', definition: 'A controlled statistical experiment comparing two versions (e.g., webpage A vs B) to measure which performs better.' },
      { term: 'In-Memory Computing', definition: 'Keeping active datasets inside computer RAM for fast manipulation, typical of base R.' },
    ],
    syntax: '# R expresses statistical formulas concisely\n# Example: predict sales based on ad_spend\nlm(sales ~ ad_spend, data = marketing_df)',
    codeExamples: [
      {
        title: 'Comparing a 1-Line Statistical Summary in R',
        code: `# Sample quarterly revenue (in thousands)\nrevenue <- c(120, 145, 138, 162, 175)\n\n# R gives min, quartiles, median, mean, and max in one command\nsummary(revenue)`,
        lineByLine: [
          { line: 'revenue <- c(120, 145, 138, 162, 175)', explanation: 'Stores five quarterly revenue values in a numeric vector.' },
          { line: 'summary(revenue)', explanation: 'Produces a complete 6-number statistical summary automatically without writing formulas manually.' },
        ],
        expectedOutput: `   Min. 1st Qu.  Median    Mean 3rd Qu.    Max. \n  120.0   138.0   145.0   148.0   162.0   175.0`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Objective Comparison: R vs Python vs Excel vs SPSS',
      headers: ['Dimension', 'R + RStudio', 'Python', 'Excel', 'SPSS'],
      rows: [
        ['Primary Strength', 'Statistics, charts, reports', 'General software, ML, APIs', 'Quick tables, budgets', 'Menu-driven surveys'],
        ['Cost', '100% Free & Open Source', '100% Free & Open Source', 'Paid subscription', 'Expensive license'],
        ['Reproducibility', 'High (script-based)', 'High (script-based)', 'Low (manual clicks)', 'Medium (syntax optional)'],
        ['Visualization', 'Exceptional (ggplot2)', 'Strong (matplotlib/seaborn)', 'Basic presets', 'Basic academic charts'],
      ],
    },
    realWorldApplication:
      'Financial journalists at organizations like the BBC and Financial Times use R and ggplot2 to generate consistent, branded newsroom charts directly from public government datasets.',
    commonMistakes: [
      {
        mistake: 'Trying to force R to act like an Excel sheet where you manually click and edit single cells.',
        why: 'Manual cell edits leave no audit trail and break reproducibility.',
        fix: 'Write code rules (like replacing negative ages with NA) so your cleaning step is documented and repeatable.',
      },
    ],
    bestPractices: [
      'Keep raw Excel/CSV files untouched and write R scripts to produce cleaned outputs.',
      'Pair R with SQL for extracting large company datasets before statistical modeling.',
    ],
    summary:
      'R leads in statistical depth, reproducibility, and data visualization. While Python excels at general engineering and Excel handles quick spreadsheets, R gives analysts and researchers unmatched clarity from raw table to finished report.',
    knowledgeCheck: [
      {
        question: 'Which advantage does R hold over manual point-and-click spreadsheet editing in Excel?',
        options: [
          'R scripts create a repeatable, auditable record of every transformation step',
          'R does not require electricity',
          'R cannot open CSV files',
          'R only works with single numbers',
        ],
        correctIndex: 0,
        explanation: 'Scripts document every step in plain text, eliminating accidental manual edits and making analyses reproducible.',
      },
    ],
    exercises: [
      {
        prompt: 'Think of a career field you are interested in (healthcare, business, finance, biology, or sports). List two questions an analyst in that field could answer with R.',
        hint: 'Consider comparing two groups or forecasting a trend over time.',
        solution: 'Healthcare example: (1) Do patients taking treatment A recover faster than treatment B? (2) Which hospital departments have the highest seasonal readmission rates?',
      },
    ],
    furtherLearning: ['Next Module: Installation and Environment Setup for Windows, macOS, and Linux.'],
  },
  {
    id: 'm02-l01',
    moduleId: 'm02',
    order: 1,
    duration: '25 min',
    title: 'Installing R and RStudio Desktop (Windows, macOS, Linux)',
    objectives: [
      'Verify minimum system requirements for running R and RStudio smoothly.',
      'Install R first and RStudio Desktop second on Windows, macOS, or Linux.',
      'Configure recommended first-time RStudio settings for clean, reproducible sessions.',
    ],
    introduction:
      'Setting up your computer properly takes about 10 minutes and prevents 90% of early headaches. Follow the exact two-step installation order—R first, RStudio second—tailored to your operating system.',
    simpleExplanation:
      'Remember our car analogy: first install the R engine from CRAN, then install the RStudio dashboard from Posit. Once both are installed, set two small preferences inside RStudio so it always starts with a clean, reliable workspace.',
    detailedExplanation:
      'System Requirements: Any modern laptop or desktop from the past 8 years works great. Aim for at least 4 GB of RAM (8 GB+ recommended for larger datasets), ~2 GB of free disk space, and Windows 10/11, macOS 12+, or Ubuntu/Fedora/Debian Linux.\n\nWindows Installation:\n1. Visit https://cran.r-project.org/bin/windows/base/ and click "Download R for Windows". Run the .exe installer with default options.\n2. (Recommended later for compiling packages) Install Rtools matching your R version if prompted.\n3. Visit https://posit.co/download/rstudio-desktop/ and download the Windows installer for RStudio Desktop.\n\nmacOS Installation:\n1. Check whether your Mac uses Apple Silicon (M1/M2/M3/M4 — arm64) or Intel (x86_64) via Apple Menu > About This Mac.\n2. Visit https://cran.r-project.org/bin/macosx/ and download the matching .pkg file. Run it.\n3. Download RStudio Desktop (.dmg) from posit.co, open it, and drag RStudio into your Applications folder.\n\nLinux (Ubuntu/Debian) Installation:\n1. Update apt and install `r-base` and `r-base-dev` from CRAN’s signed Ubuntu/Debian repository.\n2. Download the `.deb` package for RStudio Desktop from posit.co and install with `sudo apt install ./rstudio-*.deb`.\n\nCritical First-Time Configuration:\nOpen RStudio > Tools > Global Options > General: UNCHECK "Restore .RData into workspace at startup" and set "Save workspace to .RData on exit" to "Never". Why? Saving hidden old variables between sessions creates mysterious bugs when you reopen RStudio days later.',
    whyItMatters:
      'Leaving ".RData restore" turned on is one of the biggest sources of beginner confusion because old variables silently stick around in memory even after you delete the code that created them.',
    howItWorks:
      'With clean startup settings enabled, every time you open RStudio, your Environment begins completely empty. Your script runs from top to bottom cleanly, proving your code works independently without hidden leftovers.',
    terminology: [
      { term: 'Apple Silicon (arm64)', definition: 'Modern M-series Mac processors (M1, M2, M3, M4) that require the arm64 macOS R installer.' },
      { term: '.RData', definition: 'A binary file that saves all objects in memory. Disabling automatic save/load ensures clean reproducible starts.' },
      { term: 'Rtools', definition: 'A helper toolkit for Windows users when installing packages that need C/C++ compilation from source.' },
    ],
    syntax: '# Verify installation inside RStudio Console\nversion$platform\ngetwd()',
    codeExamples: [
      {
        title: 'First-Launch Health Check Commands',
        code: `# Confirm operating system & architecture\nSys.info()[["sysname"]]\nR.version$arch\n\n# Confirm default library folder is writable\n.libPaths()`,
        lineByLine: [
          { line: 'Sys.info()[["sysname"]]', explanation: 'Returns "Windows", "Darwin" (macOS), or "Linux".' },
          { line: 'R.version$arch', explanation: 'Shows your CPU architecture such as "x86_64" or "aarch64".' },
          { line: '.libPaths()', explanation: 'Displays the folder path where R installs downloaded packages.' },
        ],
        expectedOutput: `[1] "Windows"\n[1] "x86_64"\n[1] "C:/Users/Learner/AppData/Local/R/win-library/4.4"`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'OS-Specific Installation Checklist',
      headers: ['Operating System', 'Step 1: R Engine', 'Step 2: RStudio Desktop'],
      rows: [
        ['Windows 10 / 11', 'cran.r-project.org/bin/windows/base/ (.exe)', 'posit.co Windows .exe installer'],
        ['macOS (M1–M4 / Intel)', 'cran.r-project.org/bin/macosx/ (arm64 or x86_64 .pkg)', 'posit.co macOS .dmg -> Applications'],
        ['Ubuntu / Debian Linux', 'sudo apt install r-base r-base-dev', 'posit.co .deb -> sudo apt install'],
      ],
    },
    realWorldApplication:
      'Every university statistics lab and corporate analytics onboarding checklist starts by turning off automatic .RData restoration so team scripts run cleanly on any machine.',
    commonMistakes: [
      {
        mistake: 'Installing the Intel x86_64 R build on an M1/M2/M3 Mac (or vice versa) and mixing package binaries.',
        why: 'Compiled packages must match your processor architecture.',
        fix: 'Choose the arm64 .pkg on Apple Silicon Macs, or x86_64 .pkg on Intel Macs.',
      },
    ],
    bestPractices: [
      'Always install R before installing RStudio.',
      'Disable automatic .RData save/restore in Global Options on day one.',
    ],
    summary:
      'Installing R first and RStudio second—plus turning off automatic .RData saving—gives you a clean, predictable computing setup on Windows, macOS, or Linux.',
    knowledgeCheck: [
      {
        question: 'Why should you set "Save workspace to .RData on exit" to "Never" in RStudio Global Options?',
        options: [
          'It prevents RStudio from saving your R scripts',
          'It ensures each new session starts clean without stale hidden objects causing bugs',
          'It speeds up internet downloads',
          'It deletes installed packages',
        ],
        correctIndex: 1,
        explanation: 'Your .R script files are saved separately. Disabling .RData ensures you do not rely on forgotten variables left in memory from yesterday.',
      },
    ],
    exercises: [
      {
        prompt: 'Check which operating system and processor architecture your computer runs, and write down the exact two installers you need.',
        hint: 'On Mac, check Apple Menu > About This Mac for Intel vs Apple M-series.',
        solution: 'Example (Windows 11): (1) R-4.4.x-win.exe from CRAN; (2) RStudio-2024.xx-win.exe from Posit.',
      },
    ],
    furtherLearning: ['Next lesson: Creating Your First RStudio Project, Working Directories, and File Paths.'],
  },
  {
    id: 'm02-l02',
    moduleId: 'm02',
    order: 2,
    duration: '25 min',
    title: 'Creating Your First Project, Working Directories, and File Paths',
    objectives: [
      'Create an RStudio Project (.Rproj) to organize scripts and datasets cleanly.',
      'Understand what a working directory is and how relative file paths work.',
      'Avoid brittle hardcoded paths like setwd("C:/Users/...") that break on other computers.',
    ],
    introduction:
      'One of the earliest frustrations for self-taught learners is seeing "Error: cannot open file: No such file or directory". Almost every time, that error comes from not understanding where R is currently looking on your hard drive.',
    simpleExplanation:
      'Your "working directory" is simply the current folder R is looking inside right now. If you keep your CSV file inside a folder called "my_project" and tell R to open "sales.csv", R only finds it if its working directory is set to "my_project". Creating an RStudio Project (.Rproj) automatically points R straight to that folder every time you open it.',
    detailedExplanation:
      'Imagine organizing recipes in folders: instead of dumping every ingredient and document onto your Desktop, you create one dedicated folder per project, such as `student_grades_project/`. Inside that folder, you create subfolders like `data/` and `scripts/`.\n\nIn RStudio, click File > New Project > New Directory > New Project, name it, and click Create. RStudio creates a small `.Rproj` file inside that folder. Whenever you double-click that `.Rproj` file, RStudio opens and automatically sets your working directory to that exact project root.\n\nFile paths tell R how to travel from one folder to another:\n• Relative path (RECOMMENDED): `"data/sales.csv"` — starts from your project root folder, so it works on Windows, Mac, and teammates’ laptops.\n• Absolute path (AVOID IN SCRIPTS): `"C:/Users/Maya/Desktop/sales.csv"` — breaks immediately if you rename a folder or share your code.\n\nNotice also that R uses forward slashes `/` even on Windows (or double backslashes `\\\\`), because a single backslash `\\` means something special in programming text.',
    whyItMatters:
      'Using RStudio Projects and relative paths eliminates 95% of file-not-found errors and makes your work instantly portable between laptops, colleagues, and cloud servers.',
    howItWorks:
      'When an `.Rproj` file opens, RStudio runs a fresh R session whose `getwd()` (get working directory) equals the folder containing the `.Rproj` file. Calls like `read.csv("data/scores.csv")` look inside that folder automatically.',
    terminology: [
      { term: 'Working Directory', definition: 'The default folder path where R searches for files to read and saves new files.' },
      { term: 'RStudio Project (.Rproj)', definition: 'A lightweight settings file marking a folder as a self-contained project root.' },
      { term: 'Relative File Path', definition: 'A location described relative to your project folder (e.g., "data/survey.csv").' },
      { term: 'Absolute File Path', definition: 'A full path starting from the root of your drive (e.g., "C:/Users/..." or "/Users/...").' },
    ],
    syntax: 'getwd()                       # Print current working directory\nlist.files()                  # List files inside current folder\nread.csv("data/my_data.csv")  # Relative path inside project',
    codeExamples: [
      {
        title: 'Inspecting Folders and Safe Relative Paths',
        code: `# Check where R is currently looking\ncurrent_dir <- getwd()\nprint(current_dir)\n\n# See what files and folders live here\nlist.files()\n\n# Good: relative path inside your RStudio Project\n# df <- read.csv("data/students.csv")`,
        lineByLine: [
          { line: 'current_dir <- getwd()', explanation: 'Calls getwd() ("get working directory") and stores the folder path text.' },
          { line: 'print(current_dir)', explanation: 'Displays the active folder path in the console.' },
          { line: 'list.files()', explanation: 'Lists all files and subfolders inside the current working directory so you can verify exact filenames.' },
        ],
        expectedOutput: `[1] "/Users/learner/Projects/r-learning-lab"\n[1] "data"                "r-learning-lab.Rproj" "scripts"`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Recommended RStudio Project Folder Structure',
      headers: ['Item', 'Purpose', 'Example File'],
      rows: [
        ['project.Rproj', 'Project root anchor opened in RStudio', 'sales_analysis.Rproj'],
        ['data/', 'Untouched raw CSV or Excel inputs', 'data/monthly_sales.csv'],
        ['scripts/', 'Clean numbered R scripts', 'scripts/01_clean_data.R'],
        ['output/', 'Exported plots and summary tables', 'output/revenue_chart.png'],
      ],
    },
    realWorldApplication:
      'In collaborative teams using GitHub, every repository contains an `.Rproj` file so any analyst who clones the project can click Run without editing a single path.',
    commonMistakes: [
      {
        mistake: 'Writing Windows backslashes like "C:\\Users\\data.csv" inside quotes.',
        why: 'In R strings, a single backslash starts an escape sequence (like \\n for newline), causing an error.',
        fix: 'Always use forward slashes "/" on Windows, Mac, and Linux, e.g., "data/sales.csv".',
      },
      {
        mistake: 'Using setwd("C:/Users/Me/Desktop") at the top of shared scripts.',
        why: 'That exact folder does not exist on anyone else’s computer.',
        fix: 'Use an RStudio Project (.Rproj) and relative paths like "data/file.csv".',
      },
    ],
    bestPractices: [
      'Create one RStudio Project per course, assignment, or client dataset.',
      'Always use forward slashes (/) in R file paths across all operating systems.',
    ],
    summary:
      'An RStudio Project automatically sets your working directory to your project folder. Combine `.Rproj` with relative paths and forward slashes so your scripts work reliably anywhere.',
    knowledgeCheck: [
      {
        question: 'Which file path format is safest and works across Windows, macOS, and Linux inside an RStudio Project?',
        options: [
          '"C:\\Users\\Alex\\Desktop\\data.csv"',
          '"data/students.csv"',
          '"C:/Users/Alex/Downloads/data.csv"',
          '"data\\students.csv"',
        ],
        correctIndex: 1,
        explanation: 'Relative paths with forward slashes ("data/students.csv") work across all operating systems inside an RStudio Project.',
      },
    ],
    exercises: [
      {
        prompt: 'Imagine your project folder contains a subfolder called "raw_data" and inside it is "survey_2026.csv". Write the relative path string you would pass to read.csv().',
        hint: 'Start from the project root and use a forward slash.',
        solution: 'read.csv("raw_data/survey_2026.csv")',
      },
    ],
    furtherLearning: ['Next lesson: Installing Packages, Updating R, and Troubleshooting Beginner Mistakes.'],
  },
  {
    id: 'm02-l03',
    moduleId: 'm02',
    order: 3,
    duration: '20 min',
    title: 'Installing Packages, Updating R, and Troubleshooting Mistakes',
    objectives: [
      'Install and load R packages properly using install.packages() and library().',
      'Understand the difference between installing once vs loading per session.',
      'Diagnose common installation errors and beginner setup mistakes.',
    ],
    introduction:
      'Out of the box, R comes with powerful statistical tools—but its true superpower lies in packages created by experts worldwide. Learning the difference between installing a package and loading it saves beginners hours of confusion.',
    simpleExplanation:
      'Think of installing a package (`install.packages()`) like buying a new light bulb and screwing it into your ceiling socket—you only do that once. Loading a package (`library()`) is like flipping the light switch ON each time you enter the room to start a new R session.',
    detailedExplanation:
      'Packages are stored on CRAN (Comprehensive R Archive Network). When you run `install.packages("ggplot2")`, R connects to the internet, downloads the package and any helper packages it depends on, and saves them to your hard drive.\n\nNotice the quotation marks! `install.packages("ggplot2")` requires quotes around the name because R is looking up a package name online. Once installed, you load it at the top of your script with `library(ggplot2)` (quotes optional, usually omitted).\n\nImportant rule: NEVER put `install.packages()` inside an R script you plan to run repeatedly—otherwise R will waste minutes re-downloading the package every single time! Run `install.packages()` once in the Console, and keep only `library()` calls at the top of your script.\n\nCommon troubleshooting fixes:\n• "there is no package called X": Either you forgot `install.packages("X")`, or you misspelled the package name (R is case-sensitive: `ggplot2` works, `GGplot2` fails!).\n• Compilation prompt ("Do you want to install from sources the package which needs compilation?"): For beginners, typing `n` (No) usually installs the pre-built binary cleanly without needing C++ compilers.',
    whyItMatters:
      'Nearly every modern data analysis workflow uses packages like `dplyr`, `ggplot2`, `readr`, and `tidyr` (collectively installed with `install.packages("tidyverse")`).',
    howItWorks:
      'Running `install.packages()` downloads files into your `.libPaths()` folder. Running `library()` attaches that package’s functions to your active R session search path until you close RStudio.',
    terminology: [
      { term: 'install.packages("name")', definition: 'Downloads and installs a package from CRAN onto your computer (done once).' },
      { term: 'library(name)', definition: 'Loads an already-installed package into memory for your current R session.' },
      { term: 'Dependency', definition: 'Another helper package that your chosen package relies on to work properly.' },
      { term: 'Case-Sensitive', definition: 'Distinguishing uppercase from lowercase letters—in R, mean() works while Mean() fails.' },
    ],
    syntax: 'install.packages("tidyverse")  # Run once in Console\nlibrary(tidyverse)             # Run at top of each script\nupdate.packages(ask = FALSE)   # Update installed packages',
    codeExamples: [
      {
        title: 'Installing, Loading, and Checking Packages Safely',
        code: `# Step 1: Install once in Console (keep commented out in scripts)\n# install.packages("ggplot2")\n\n# Step 2: Load at the top of your R script\nlibrary(ggplot2)\n\n# Step 3: Check all packages currently installed on your computer\ninstalled_list <- rownames(installed.packages())\nhead(installed_list, 5)`,
        lineByLine: [
          { line: '# install.packages("ggplot2")', explanation: 'Commented out in the script so it does not re-download every time you run the file.' },
          { line: 'library(ggplot2)', explanation: 'Loads ggplot2 so functions like ggplot() become available in this session.' },
          { line: 'installed_list <- rownames(installed.packages())', explanation: 'Retrieves the names of all packages installed on your machine.' },
          { line: 'head(installed_list, 5)', explanation: 'Displays just the first 5 package names cleanly.' },
        ],
        expectedOutput: `[1] "askpass"    "assertthat" "backports"  "base"       "base64enc"`,
      },
    ],
    visual: {
      type: 'comparison',
      caption: 'Install Once vs Load Every Session',
      leftTitle: 'install.packages("dplyr")',
      leftItems: [
        'Downloads files from the internet (CRAN)',
        'Requires quotation marks around the name',
        'Run ONCE in the Console',
        'Analogous to installing an app on your phone',
      ],
      rightTitle: 'library(dplyr)',
      rightItems: [
        'Activates the package from your local drive',
        'Typically written without quotation marks',
        'Run at the TOP of every script / new session',
        'Analogous to opening that app when you need it',
      ],
    },
    realWorldApplication:
      'Production analytics scripts always place all `library(...)` calls in the very first lines of the script so colleagues immediately see every package required to reproduce the analysis.',
    commonMistakes: [
      {
        mistake: 'Forgetting quotes in install.packages(ggplot2).',
        why: 'Without quotes, R searches your Environment for a variable named ggplot2 and throws "object not found".',
        fix: 'Write install.packages("ggplot2") with quotes.',
      },
      {
        mistake: 'Calling ggplot() right after restarting RStudio without re-running library(ggplot2).',
        why: 'Restarting RStudio resets loaded packages to keep memory lean.',
        fix: 'Re-run your library() lines at the start of every new RStudio session.',
      },
    ],
    bestPractices: [
      'Group all library() calls together at the top of your R script.',
      'Check spelling and capitalization carefully—package names are case-sensitive.',
    ],
    summary:
      'Install packages once via install.packages("pkg") in the Console, and load them at the top of each script with library(pkg). Keep scripts clean by never leaving active install calls inside reusable code.',
    knowledgeCheck: [
      {
        question: 'You installed dplyr yesterday and closed RStudio. Today you open RStudio and run filter(). What happens if you did not run library(dplyr) today?',
        options: [
          'It works automatically forever',
          'R either uses a different base function or reports that the function cannot be found until you run library(dplyr)',
          'R uninstalls dplyr',
          'R crashes immediately',
        ],
        correctIndex: 1,
        explanation: 'Installed packages stay on disk, but you must load them with library() at the start of each new R session.',
      },
    ],
    exercises: [
      {
        prompt: 'Spot the two mistakes in this beginner script:\ninstall.packages(readr)\nlibrary(Ggplot2)',
        hint: 'Check quotation marks and letter casing.',
        solution: '1) install.packages("readr") needs quotes, and ideally should not sit uncommented in a script. 2) library(ggplot2) must be all lowercase.',
      },
    ],
    furtherLearning: ['Next Module: Complete RStudio Interface Guide — Tour all 12 panels and tools!'],
  },
  {
    id: 'm03-l01',
    moduleId: 'm03',
    order: 1,
    duration: '30 min',
    title: 'The Four Core Panes: Source Editor, Console, Environment, and History',
    objectives: [
      'Understand the purpose of each of RStudio’s four primary quadrant panes.',
      'Know when to write code in the Source Editor vs testing directly in the Console.',
      'Inspect live variables in the Environment pane and re-run commands from History.',
    ],
    introduction:
      'Opening RStudio for the first time can feel like stepping into an airplane cockpit—there are panels, tabs, and icons everywhere. Once you learn the four core quadrants, the layout becomes your greatest productivity ally.',
    simpleExplanation:
      'Think of RStudio as a kitchen: the Source Editor (top-left) is your permanent recipe notebook where you carefully write and save instructions. The Console (bottom-left) is your stove where instructions actually cook and produce output. The Environment (top-right) is your countertop showing every ingredient currently prepared. History (also top-right) is a log of everything you cooked today.',
    detailedExplanation:
      '1. Source Editor (Top-Left): Where you write, edit, and save `.R` scripts and `.Rmd`/`.qmd` documents. Code typed here does NOT run until you select lines and press Ctrl+Enter (Windows/Linux) or Cmd+Return (macOS). Always do real work here so you can save it!\n2. Console (Bottom-Left): R’s live command line marked by the `>` prompt. You can type quick tests directly here and press Enter to execute immediately. Notice if you see a `+` prompt instead of `>`, R is waiting for you to finish an unclosed parenthesis or quote! Press Esc to cancel.\n3. Environment (Top-Right): Lists every variable, vector, function, and data frame currently stored in RAM, along with its dimensions (e.g., `150 obs. of 5 variables`). Clicking a data frame opens a clean spreadsheet-like preview tab!\n4. History (Top-Right tab): Keeps a searchable record of commands sent to the Console, allowing you to click "To Console" or "To Source" to rescue useful commands you forgot to save.',
    whyItMatters:
      'Beginners who type all their work into the Console lose hours of effort when RStudio closes. Writing in the Source Editor while watching results appear in the Console builds clean, permanent workflows.',
    howItWorks:
      'Highlight any lines in the Source Editor and press Ctrl+Enter (or Cmd+Return). RStudio copies those lines down to the Console, executes them in R, updates the Environment pane with any new objects, and moves your cursor down to the next line ready for the next step.',
    terminology: [
      { term: 'Source Editor', definition: 'The top-left text pane used to write and save permanent R scripts.' },
      { term: 'Console', definition: 'The bottom-left interactive execution pane displaying the > prompt and printed output.' },
      { term: 'Environment', definition: 'The top-right inspector showing all variables and datasets currently held in memory.' },
      { term: 'Continuation Prompt (+)', definition: 'Appears in the Console when an expression is incomplete (such as a missing closing parenthesis).' },
    ],
    syntax: '# In Source Editor: press Ctrl+Enter (Win/Linux) or Cmd+Return (Mac) to run line\nx <- 10\ny <- x * 3',
    codeExamples: [
      {
        title: 'Populating Your Environment from a Source Script',
        code: `# Save this in Source Editor as intro_demo.R\ncourse_name <- "R-STUDIO LEARNER"\nmodules_total <- 15\ncompleted <- 2\nprogress_pct <- round((completed / modules_total) * 100, 1)\n\nprint(progress_pct)`,
        lineByLine: [
          { line: 'course_name <- "R-STUDIO LEARNER"', explanation: 'Adds a character value named course_name into the Environment pane.' },
          { line: 'modules_total <- 15', explanation: 'Adds numeric value 15 under Values in the Environment.' },
          { line: 'completed <- 2', explanation: 'Stores numeric value 2.' },
          { line: 'progress_pct <- round((completed / modules_total) * 100, 1)', explanation: 'Calculates percentage rounded to 1 decimal place.' },
          { line: 'print(progress_pct)', explanation: 'Displays 13.3 in the Console below.' },
        ],
        expectedOutput: `[1] 13.3`,
      },
    ],
    visual: {
      type: 'rstudio_ide',
      caption: 'Interactive RStudio Four-Pane Explorer — Click any pane to inspect what it does',
    },
    realWorldApplication:
      'Analysts routinely click dataset names inside the Environment pane to visually verify column names, missing values, and row counts before writing summary code.',
    commonMistakes: [
      {
        mistake: 'Writing a 50-line analysis directly in the Console instead of opening a new R Script (Ctrl+Shift+N).',
        why: 'Console commands disappear when cleared and are hard to edit.',
        fix: 'Open File > New File > R Script immediately and save it with Ctrl+S / Cmd+S.',
      },
      {
        mistake: 'Panicking when the Console shows a "+" sign instead of ">".',
        why: 'You pressed Enter before closing a bracket `)` or quotation mark `"`.',
        fix: 'Click inside the Console and press Esc to return cleanly to the `>` prompt.',
      },
    ],
    bestPractices: [
      'Use Ctrl+Enter / Cmd+Return to step through scripts line-by-line while learning.',
      'Use the broom icon in the Environment pane only when you intentionally want to clear memory and re-run your script from line 1.',
    ],
    summary:
      'Write permanent code in the Source Editor, execute and read results in the Console, inspect live objects in the Environment, and rescue past commands via History.',
    knowledgeCheck: [
      {
        question: 'If your RStudio Console displays a "+" prompt instead of ">", what does it mean?',
        options: [
          'R is asking you to add two numbers',
          'Your previous command is incomplete (e.g., missing a closing parenthesis or quote)',
          'Your computer ran out of RAM',
          'A package finished installing',
        ],
        correctIndex: 1,
        explanation: 'A "+" continuation prompt means R expects more input to finish the statement. Press Esc to cancel and fix the missing character.',
      },
    ],
    exercises: [
      {
        prompt: 'What shortcut sends the current line from the Source Editor to the Console on Windows/Linux and on macOS?',
        hint: 'It combines Control or Command with Enter/Return.',
        solution: 'Ctrl + Enter on Windows/Linux; Cmd + Return on macOS.',
      },
    ],
    furtherLearning: ['Next lesson: Files, Plots, Packages, Help, Viewer, Build, Connections, and Terminal.'],
  },
  {
    id: 'm03-l02',
    moduleId: 'm03',
    order: 2,
    duration: '30 min',
    title: 'Files, Plots, Packages, Help, Viewer, Build, Connections, and Terminal',
    objectives: [
      'Navigate files, export high-resolution graphics from Plots, and manage libraries in Packages.',
      'Read official R documentation effortlessly using the Help tab and ? syntax.',
      'Understand specialized tabs: Viewer, Build, Connections, Terminal, and R Markdown intro.',
    ],
    introduction:
      'Beyond the four main quadrants live powerful utility tabs designed for file management, visual inspection, documentation lookup, database browsing, and report rendering.',
    simpleExplanation:
      'The bottom-right quadrant houses your visual toolbox: Files lets you browse project folders; Plots displays every chart you generate; Packages shows checkboxes for installed libraries; Help opens built-in manuals; and Viewer renders interactive web charts and HTML reports. Meanwhile, Terminal, Build, and Connections support system commands, package creation, and live databases.',
    detailedExplanation:
      'Let us examine every remaining RStudio panel:\n• Files: Works like Windows Explorer or Mac Finder right inside RStudio. You can create folders, rename datasets, and click "More > Set As Working Directory" if needed.\n• Plots: Displays static charts created with `plot()` or `ggplot()`. Use the left/right arrows to flip through previous charts, "Zoom" for a larger window, and "Export" to save PNG or PDF files.\n• Packages: Lists every installed package with its version number. Checking a box runs `library()` for you (though writing `library()` inside your script is still best for reproducibility).\n• Help: Type `?mean` or `help(mean)` in the Console and the Help pane opens official documentation showing Description, Usage, Arguments, Value, and runnable Examples at the bottom!\n• Viewer: Displays local web content such as `plotly` interactive graphs, `DT` tables, and rendered Quarto/R Markdown HTML previews.\n• Terminal (next to Console): A real system shell (PowerShell/bash/zsh) for Git commands or system utilities—separate from the R Console.\n• Connections (top-right): Lets you connect visually to SQL databases (PostgreSQL, SQLite, Snowflake) and preview tables.\n• Build (top-right, appears inside package/book projects): Compiles custom R packages, websites, or books.\n• R Markdown / Quarto: Text + code notebooks rendered via the "Knit" or "Render" button into polished HTML, PDF, or Word deliverables.',
    whyItMatters:
      'Mastering the Help pane alone accelerates your learning speed dramatically—you never have to memorize every argument of a function when `?function_name` gives you verified documentation offline.',
    howItWorks:
      'Each tab listens to specific R actions: plotting functions draw onto the graphics device shown in Plots; `?` queries local package manuals into Help; HTML widgets start a lightweight local preview inside Viewer.',
    terminology: [
      { term: 'Help Pane (?func)', definition: 'RStudio’s built-in offline manual showing function syntax, arguments, and runnable examples.' },
      { term: 'Viewer Pane', definition: 'Renders interactive HTML widgets, web dashboards, and formatted data tables.' },
      { term: 'Terminal Tab', definition: 'Your operating system command line (Bash/PowerShell) embedded inside RStudio, distinct from the R Console.' },
      { term: 'Connections Tab', definition: 'Interface for browsing connected SQL databases and schemas.' },
    ],
    syntax: '?mean               # Open Help page for mean()\nexample(mean)       # Run built-in examples for mean()\nhelp.search("plot") # Search help docs by keyword',
    codeExamples: [
      {
        title: 'Using Built-In Help and Generating a Chart in the Plots Pane',
        code: `# Open documentation for the hist() histogram function\n?hist\n\n# Generate a quick histogram in the Plots pane\nscores <- c(62, 70, 74, 78, 81, 85, 88, 90, 93, 95)\nhist(scores, main = "Student Score Distribution", xlab = "Score", col = "#2563EB")`,
        lineByLine: [
          { line: '?hist', explanation: 'Opens the official Help manual for hist() in the bottom-right Help pane.' },
          { line: 'scores <- c(62, 70, 74, 78, 81, 85, 88, 90, 93, 95)', explanation: 'Creates 10 sample exam scores.' },
          { line: 'hist(scores, ...)', explanation: 'Draws a blue histogram directly inside the Plots pane.' },
        ],
        expectedOutput: `Help page opened for 'hist' in Help pane; histogram rendered in Plots pane.`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Quick Reference: RStudio Utility Tabs',
      headers: ['Tab Name', 'Location', 'Primary Use'],
      rows: [
        ['Files', 'Bottom-Right', 'Browse folders, rename/delete files, locate datasets'],
        ['Plots', 'Bottom-Right', 'Inspect, browse history, zoom, and export static charts'],
        ['Packages', 'Bottom-Right', 'See installed versions, install updates, toggle libraries'],
        ['Help', 'Bottom-Right', 'Read ?function docs and argument definitions offline'],
        ['Viewer', 'Bottom-Right', 'Preview interactive HTML tables, plotly charts, and Quarto docs'],
        ['Terminal', 'Bottom-Left', 'Run Git, bash, or PowerShell commands alongside R'],
        ['Connections & Build', 'Top-Right', 'Explore SQL databases or compile custom packages/books'],
      ],
    },
    realWorldApplication:
      'Before writing complex data visualizations, analysts scroll to the bottom of `?ggplot` or `?boxplot` in the Help pane and copy-paste tested examples to adapt quickly.',
    commonMistakes: [
      {
        mistake: 'Typing R code like `x <- 5` into the Terminal tab instead of the Console tab.',
        why: 'Terminal speaks bash/PowerShell, not R, so it replies with "command not found".',
        fix: 'Make sure the "Console" tab (showing `>`) is selected when running R commands.',
      },
    ],
    bestPractices: [
      'Always read the "Arguments" and "Examples" sections inside the Help pane when learning a new function.',
      'Use "Plots > Export > Save as Image" with crisp dimensions rather than taking blurry screenshots.',
    ],
    summary:
      'RStudio’s utility tabs unify file browsing, chart exporting, package management, offline documentation (?func), interactive HTML viewing, database connections, and terminal commands in one seamless window.',
    knowledgeCheck: [
      {
        question: 'Which command opens the official Help manual for the median() function inside RStudio?',
        options: ['search(median)', '?median', 'ask(median)', 'open_manual("median")'],
        correctIndex: 1,
        explanation: 'Prefixing any function name with a question mark (?median) opens its built-in documentation in the Help pane.',
      },
    ],
    exercises: [
      {
        prompt: 'Explain the difference between the Console tab and the Terminal tab in RStudio.',
        hint: 'One executes R code; the other talks to your operating system shell.',
        solution: 'The Console runs R language commands (marked by >), while the Terminal runs operating system shell commands like Git, bash, or PowerShell.',
      },
    ],
    furtherLearning: ['Next lesson: Keyboard Shortcuts, Customizing RStudio, and Understanding Errors vs Warnings.'],
  },
  {
    id: 'm03-l03',
    moduleId: 'm03',
    order: 3,
    duration: '25 min',
    title: 'Keyboard Shortcuts, Customizing RStudio, and Errors vs Warnings',
    objectives: [
      'Use essential RStudio keyboard shortcuts to write code twice as fast.',
      'Customize RStudio themes, fonts, and pane layouts for comfortable reading.',
      'Distinguish clearly between R Messages, Warnings, and Errors.',
    ],
    introduction:
      'Red text in the RStudio Console scares almost every beginner—even when nothing is actually broken! R prints three very different kinds of feedback: Messages, Warnings, and Errors. Learning to tell them apart immediately boosts your confidence.',
    simpleExplanation:
      'A Message is just friendly news ("Package loaded successfully"). A Warning is a yellow traffic light ("I ran your code, but check this detail—something looked unusual"). An Error is a red stop sign ("I could not run this step—you must fix a typo or missing item first").',
    detailedExplanation:
      'Understanding Feedback Levels:\n1. Message: Purely informational (e.g., `Attaching package: dplyr`). Your code ran fine.\n2. Warning (`Warning message:`): R completed the task, but noticed something suspicious—for example, `mean(c("a", "b"))` returns `NA` with a warning saying the argument is not numeric. Always read warnings to make sure the result makes sense.\n3. Error (`Error in ...`): Execution stopped! Common examples: `Error: object "scors" not found` (a spelling typo) or `Error: unexpected symbol` (missing comma or parenthesis).\n\nCustomizing RStudio:\nVisit Tools > Global Options:\n• Appearance: Choose a dark or light editor theme (like Tomorrow Night Bright or Cobalt), set a readable monospace font (JetBrains Mono or Fira Code), and adjust font size.\n• Code > Display: Enable "Rainbow parentheses" so matching `(( ))` brackets light up in distinct colors—a lifesaver for beginners!\n• Pane Layout: Rearrange the four quadrants if you prefer Console on the right.\n\nEssential Shortcuts (Windows/Linux | macOS):\n• Run current line / selection: `Ctrl + Enter` | `Cmd + Return`\n• Insert assignment `<-`: `Alt + -` | `Option + -`\n• Insert pipe `|>` / `%>%`: `Ctrl + Shift + M` | `Cmd + Shift + M`\n• Comment / Uncomment lines: `Ctrl + Shift + C` | `Cmd + Shift + C`\n• Autocomplete suggestion: `Tab`',
    whyItMatters:
      'Enabling Rainbow Parentheses and using `Alt + -` for `<-` eliminates the most frequent beginner typos before they even happen.',
    howItWorks:
      'When R encounters a problem, its parser checks syntax before running, and its evaluator checks variables during running. Reading the very first line of an Error message usually tells you the exact misspelled word or missing symbol.',
    terminology: [
      { term: 'Message', definition: 'Informational text printed by a package; execution succeeded normally.' },
      { term: 'Warning', definition: 'Code finished running, but R alerts you to potential data or numeric edge cases.' },
      { term: 'Error', definition: 'Execution halted because R encountered invalid syntax, missing objects, or incompatible types.' },
      { term: 'Rainbow Parentheses', definition: 'An RStudio editor option that colors matching pairs of () and [] brackets to spot unclosed brackets instantly.' },
    ],
    syntax: '# Shortcut Alt + - (Win) or Option + - (Mac) inserts:\nvalue <- 42',
    codeExamples: [
      {
        title: 'Comparing a Normal Result, a Warning, and an Error',
        code: `# 1. Normal execution\nsqrt(16)\n\n# 2. Warning: R runs, returns NaN, and warns about negative square root\nsqrt(-9)\n\n# 3. Error: misspelled variable stops execution\n# print(my_misspelled_var)  # -> Error: object 'my_misspelled_var' not found`,
        lineByLine: [
          { line: 'sqrt(16)', explanation: 'Valid positive square root returns 4 with no warnings.' },
          { line: 'sqrt(-9)', explanation: 'Real-number square root of -9 produces NaN ("Not a Number") plus a Warning message.' },
          { line: '# print(my_misspelled_var)', explanation: 'Uncommenting this triggers a true Error because that object was never created.' },
        ],
        expectedOutput: `[1] 4\n[1] NaN\nWarning message:\nIn sqrt(-9) : NaNs produced`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Must-Know RStudio Keyboard Shortcuts',
      headers: ['Action', 'Windows / Linux', 'macOS'],
      rows: [
        ['Run selected line or block', 'Ctrl + Enter', 'Cmd + Return'],
        ['Insert assignment <-', 'Alt + -', 'Option + -'],
        ['Insert pipe |> or %>%', 'Ctrl + Shift + M', 'Cmd + Shift + M'],
        ['Toggle # comment', 'Ctrl + Shift + C', 'Cmd + Shift + C'],
        ['New R Script file', 'Ctrl + Shift + N', 'Cmd + Shift + N'],
        ['View all shortcuts cheatsheet', 'Alt + Shift + K', 'Option + Shift + K'],
      ],
    },
    realWorldApplication:
      'Experienced R developers rarely type `<-` character by character—`Alt + -` automatically adds spaces around `<-`, keeping code clean and consistent across teams.',
    commonMistakes: [
      {
        mistake: 'Ignoring Warning messages because "the code did not crash".',
        why: 'Warnings like "NAs introduced by coercion" often mean a whole column of numbers silently turned into missing values.',
        fix: 'Always read warnings and inspect your data immediately after seeing one.',
      },
    ],
    bestPractices: [
      'Turn on "Rainbow parentheses" under Tools > Global Options > Code > Display.',
      'Press Tab while typing function or column names to let RStudio autocomplete accurately.',
    ],
    summary:
      'Messages inform, Warnings alert you while finishing the job, and Errors stop execution until fixed. Pairing those diagnostics with shortcuts like Ctrl+Enter and Alt+- makes coding in RStudio fluid.',
    knowledgeCheck: [
      {
        question: 'Which statement accurately describes an R Warning?',
        options: [
          'R refused to run your code at all',
          'R finished running the command, but alerts you that something unexpected occurred (such as producing NaN)',
          'RStudio needs to be reinstalled',
          'Your computer has a virus',
        ],
        correctIndex: 1,
        explanation: 'Unlike an Error (which halts execution), a Warning allows execution to finish while flagging a possible issue you should verify.',
      },
    ],
    exercises: [
      {
        prompt: 'What keyboard shortcut inserts the `<-` assignment operator automatically with surrounding spaces?',
        hint: 'It uses Alt (or Option) plus the minus key.',
        solution: 'Alt + - on Windows/Linux, or Option + - on macOS.',
      },
    ],
    furtherLearning: ['Next Module: R Programming Fundamentals — Variables, Data Types, and Operators!'],
  },
];
