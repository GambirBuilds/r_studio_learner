export const OFFICIAL_DOCUMENTATION_LINKS = [
  {
    id: 'doc-r-project',
    title: 'The R Project for Statistical Computing',
    category: 'Core Language',
    url: 'https://www.r-project.org/',
    description: 'Official R Project homepage with official manuals, release announcements, and community documentation.',
  },
  {
    id: 'doc-cran',
    title: 'CRAN (Comprehensive R Archive Network)',
    category: 'Packages & Installers',
    url: 'https://cran.r-project.org/',
    description: 'Download R for Windows, macOS, and Linux and browse over 20,000 official R packages and reference PDFs.',
  },
  {
    id: 'doc-posit-rstudio',
    title: 'Posit RStudio Desktop & User Guide',
    category: 'IDE Workspace',
    url: 'https://docs.posit.co/ide/user/',
    description: 'Official RStudio IDE documentation covering projects, shortcuts, debugging, Git, and customization.',
  },
  {
    id: 'doc-tidyverse',
    title: 'Tidyverse Documentation Hub',
    category: 'Data Manipulation',
    url: 'https://www.tidyverse.org/packages/',
    description: 'Official guides for dplyr, tidyr, readr, purrr, stringr, lubridate, and tibble.',
  },
  {
    id: 'doc-ggplot2',
    title: 'ggplot2 Reference & Grammar of Graphics',
    category: 'Visualization',
    url: 'https://ggplot2.tidyverse.org/',
    description: 'Complete function reference, layer examples, themes, and scales for ggplot2.',
  },
  {
    id: 'doc-shiny',
    title: 'Shiny for R Documentation',
    category: 'Interactive Apps',
    url: 'https://shiny.posit.co/r/getstarted/',
    description: 'Official Shiny tutorials, reactive programming deep dives, and bslib dashboard guides.',
  },
  {
    id: 'doc-quarto',
    title: 'Quarto Official Guide',
    category: 'Publishing & Reports',
    url: 'https://quarto.org/docs/guide/',
    description: 'Create reproducible HTML, PDF, Word, and Revealjs presentations in RStudio using .qmd.',
  },
  {
    id: 'doc-r4ds',
    title: 'R for Data Science (2nd Edition)',
    category: 'Free Online Book',
    url: 'https://r4ds.hadley.nz/',
    description: 'Free, canonical online textbook by Hadley Wickham, Mine Çetinkaya-Rundel, and Garrett Grolemund.',
  },
];

export const DOWNLOADABLE_DATASETS = [
  {
    id: 'ds-students',
    filename: 'student_performance.csv',
    title: 'Student Study Hours & Exam Scores',
    rows: 12,
    columns: 5,
    description: 'Beginner-friendly academic dataset for dplyr summaries, scatter plots, and linear regression.',
    csvContent: `student_id,study_hours,attendance_pct,tutoring,exam_score
S01,3.5,72,No,61
S02,8.0,94,Yes,88
S03,5.5,85,No,74
S04,10.5,98,Yes,95
S05,2.0,64,No,52
S06,6.5,90,Yes,83
S07,4.0,78,No,66
S08,9.0,95,Yes,91
S09,7.0,88,Yes,85
S10,3.0,70,No,58
S11,5.0,82,No,72
S12,11.0,99,Yes,97`,
  },
  {
    id: 'ds-sales',
    filename: 'retail_sales.csv',
    title: 'Multi-Region Retail Orders',
    rows: 10,
    columns: 6,
    description: 'Regional product orders with units, prices, and discounts for dplyr pipelines and bar charts.',
    csvContent: `order_id,region,category,units,unit_price,discount_pct
ORD-101,North,Laptops,4,950,5
ORD-102,South,Accessories,25,40,25
ORD-103,East,Monitors,8,320,10
ORD-104,West,Laptops,6,950,5
ORD-105,North,Accessories,30,40,30
ORD-106,East,Monitors,10,320,5
ORD-107,South,Laptops,3,950,10
ORD-108,West,Monitors,7,320,5
ORD-109,North,Monitors,9,320,0
ORD-110,West,Accessories,18,40,20`,
  },
  {
    id: 'ds-clinical',
    filename: 'clinical_bp_trial.csv',
    title: 'Synthetic Blood Pressure Clinical Trial',
    rows: 12,
    columns: 4,
    description: 'Three-arm clinical trial dataset ideal for one-way ANOVA, TukeyHSD, and box plots.',
    csvContent: `patient_id,arm,baseline_sbp,week12_sbp
P01,Placebo,148,145
P02,Standard,152,141
P03,Combined,154,132
P04,Placebo,144,142
P05,Standard,149,137
P06,Combined,156,133
P07,Placebo,150,148
P08,Standard,147,136
P09,Combined,151,129
P10,Placebo,146,144
P11,Standard,153,140
P12,Combined,155,131`,
  },
  {
    id: 'ds-housing',
    filename: 'housing_listings.csv',
    title: 'Residential Housing Valuation Dataset',
    rows: 10,
    columns: 5,
    description: 'Property square footage, bedrooms, transit distance, and prices for multiple regression.',
    csvContent: `home_id,sqft,bedrooms,miles_transit,price_k
H1,1400,3,1.2,345
H2,2100,4,0.8,495
H3,1150,2,3.5,260
H4,1850,3,1.8,425
H5,2500,4,2.2,540
H6,1600,3,0.5,405
H7,1300,2,1.5,318
H8,2250,4,1.1,515
H9,1720,3,2.7,382
H10,2800,5,1.4,610`,
  },
];

export const KEYBOARD_SHORTCUTS = [
  { action: 'Run current line or selection', windows: 'Ctrl + Enter', mac: 'Cmd + Return' },
  { action: 'Insert assignment operator <-', windows: 'Alt + -', mac: 'Option + -' },
  { action: 'Insert pipe |> or %>%', windows: 'Ctrl + Shift + M', mac: 'Cmd + Shift + M' },
  { action: 'Comment / uncomment lines', windows: 'Ctrl + Shift + C', mac: 'Cmd + Shift + C' },
  { action: 'Create new R Script', windows: 'Ctrl + Shift + N', mac: 'Cmd + Shift + N' },
  { action: 'Run entire script', windows: 'Ctrl + Alt + R', mac: 'Cmd + Option + R' },
  { action: 'Restart R session cleanly', windows: 'Ctrl + Shift + F10', mac: 'Cmd + Shift + F10' },
  { action: 'Clear Console display', windows: 'Ctrl + L', mac: 'Ctrl + L' },
  { action: 'Knit R Markdown / Render Quarto', windows: 'Ctrl + Shift + K', mac: 'Cmd + Shift + K' },
  { action: 'Show full RStudio shortcut map', windows: 'Alt + Shift + K', mac: 'Option + Shift + K' },
];

export const CHEAT_SHEETS = [
  {
    id: 'cs-beginner',
    title: 'Beginner Essential R Cheat Sheet',
    level: 'Beginner – Elementary',
    sections: [
      {
        heading: 'Getting Help & Workspace',
        items: [
          ['?mean', 'Open help docs for mean()'],
          ['getwd()', 'Check active working directory'],
          ['list.files()', 'List files in working directory'],
          ['install.packages("pkg")', 'Install CRAN package once'],
          ['library(pkg)', 'Load installed package per session'],
        ],
      },
      {
        heading: 'Core Data Structures',
        items: [
          ['c(1, 2, 3)', 'Create vector'],
          ['1:10 / seq(0, 10, 2)', 'Create numeric sequences'],
          ['v[1] / v[-2]', '1-based index / exclude 2nd item'],
          ['list(a = 1, b = "x")', 'Mixed-type list accessed via $a'],
          ['data.frame(col1, col2)', 'Tabular dataset accessed via df$col1'],
        ],
      },
      {
        heading: 'Quick Inspection & Summary',
        items: [
          ['head(df, 6); dim(df)', 'Preview top rows and row/col counts'],
          ['str(df); summary(df)', 'Column types and 6-number summaries'],
          ['is.na(x); mean(x, na.rm = TRUE)', 'Check missing values and ignore NAs'],
        ],
      },
    ],
  },
  {
    id: 'cs-advanced',
    title: 'Intermediate & Professional Tidyverse + Modeling Cheat Sheet',
    level: 'Intermediate – Professional',
    sections: [
      {
        heading: 'Data Wrangling (dplyr & tidyr)',
        items: [
          ['df |> filter(x > 10)', 'Keep rows matching condition'],
          ['df |> select(a, b)', 'Select or reorder columns'],
          ['df |> mutate(z = a + b)', 'Create computed columns'],
          ['df |> group_by(g) |> summarise(m = mean(a))', 'Grouped aggregations'],
          ['pivot_longer(df, Q1:Q4, names_to = "q", values_to = "v")', 'Wide to tidy long format'],
          ['left_join(orders, customers, by = "id")', 'Merge lookup columns by key'],
        ],
      },
      {
        heading: 'Visualization & Statistics',
        items: [
          ['ggplot(df, aes(x, y, color = g)) + geom_point()', 'Layered scatter plot'],
          ['+ facet_wrap(~ g) + theme_minimal()', 'Small multiples with clean theme'],
          ['t.test(y ~ g, data = df)', 'Two-group mean comparison'],
          ['aov(y ~ g, data = df) |> TukeyHSD()', 'Multi-group ANOVA + pairwise tests'],
          ['lm(y ~ x1 + x2, data = df)', 'Multiple linear regression'],
          ['glm(y ~ x, data = df, family = binomial)', 'Logistic regression (predict type = "response")'],
        ],
      },
    ],
  },
];
