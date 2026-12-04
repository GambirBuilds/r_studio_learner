export const PART3_LESSONS = [
  {
    id: 'm07-l01',
    moduleId: 'm07',
    order: 1,
    duration: '30 min',
    title: 'Importing and Exporting CSV, TXT, and Delimited Files',
    objectives: [
      'Read and write CSV files using both Base R (read.csv/write.csv) and tidyverse readr (read_csv/write_csv).',
      'Import tab-delimited or space-delimited TXT files with read.table() and read_tsv().',
      'Handle custom missing-value strings (like "N/A" or "-") cleanly during import.',
    ],
    introduction:
      'Typing small vectors by hand is great for learning, but real data analysis starts by loading files exported from spreadsheets, surveys, or databases. CSV (Comma-Separated Values) and TXT files are the universal formats of data exchange.',
    simpleExplanation:
      'A CSV file is simply a plain-text spreadsheet where each line is a row and commas separate the columns. Base R gives you `read.csv()` right out of the box, while the tidyverse `readr` package gives you `read_csv()`, which is faster, shows a helpful summary of column types, and creates clean tibbles automatically.',
    detailedExplanation:
      '1. CSV Files:\n• Base R: `df <- read.csv("data/sales.csv", na.strings = c("", "NA", "N/A"))`\n• Tidyverse `readr`: `library(readr); df <- read_csv("data/sales.csv", na = c("", "NA", "N/A"))`\nWhy prefer `readr::read_csv()`? It is up to 10× faster on large files, never mangles column names with spaces carelessly, parses ISO dates (`2026-05-14`) automatically, and returns a tidy tibble.\n\n2. TXT & Custom Delimiters:\nIf columns are separated by tabs (`\\t`) or semicolons (`;` common in European Excel exports):\n• Tab-delimited: `read_tsv("data/log.txt")` or `read.delim("data/log.txt")`\n• Semicolon CSV: `read_csv2("data/euro_sales.csv")` or `read.csv2("data/euro_sales.csv")`\n• Any custom separator (like `|`): `read_delim("data/pipe.txt", delim = "|")`\n\n3. Exporting Cleaned Data:\nAlways pass `row.names = FALSE` in Base R `write.csv(clean_df, "output/clean.csv", row.names = FALSE)`—otherwise Base R adds an annoying extra unnamed row-number column! `readr::write_csv(clean_df, "output/clean.csv")` omits row names automatically.',
    whyItMatters:
      'Catching odd missing-value placeholders (like `-999` or `"Unknown"`) right at the `read_csv()` step prevents them from corrupting averages later.',
    howItWorks:
      'File readers scan the first row for header names, split each subsequent line at the delimiter character, infer whether each column is text, numeric, or date, and assemble the columns into a data frame or tibble.',
    terminology: [
      { term: 'CSV (Comma-Separated Values)', definition: 'A universal plain-text file format storing tabular rows separated by commas.' },
      { term: 'Delimiter', definition: 'The character separating columns in a text file (comma, tab, semicolon, or pipe).' },
      { term: 'na Argument', definition: 'Tells the reader which text strings (such as "N/A" or "-") should be treated as true missing NA.' },
    ],
    syntax: 'library(readr)\ndf <- read_csv("data/file.csv", na = c("", "NA", "N/A"))\nwrite_csv(df, "output/clean_file.csv")',
    codeExamples: [
      {
        title: 'Reading, Handling Missing Markers, and Exporting a Clean CSV',
        code: `library(readr)\n\n# Read CSV while turning "-" and "N/A" into proper NA values\n# students <- read_csv("data/students.csv", na = c("", "NA", "N/A", "-"))\n\n# Create an in-memory sample CSV text to demonstrate read_csv()\ncsv_text <- "name,score,city\nAmina,92,Toronto\nBen,N/A,Austin\nChloe,88,Berlin"\n\nstudents <- read_csv(csv_text, na = c("N/A", ""), show_col_types = FALSE)\nprint(students)\n\n# Export without extra row numbers\n# write_csv(students, "output/students_clean.csv")`,
        lineByLine: [
          { line: 'library(readr)', explanation: 'Loads the tidyverse file-reading package.' },
          { line: 'na = c("N/A", "")', explanation: 'Converts "N/A" and empty cells into genuine R NA missing values.' },
          { line: 'show_col_types = FALSE', explanation: 'Keeps console output tidy when you already know the column types.' },
          { line: 'write_csv(students, ...)', explanation: 'Writes a clean CSV file with no extraneous row-number column.' },
        ],
        expectedOutput: `# A tibble: 3 x 3\n  name  score city   \n  <chr> <dbl> <chr>  \n1 Amina    92 Toronto\n2 Ben      NA Austin \n3 Chloe    88 Berlin`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Choosing the Right Text File Reader',
      headers: ['File Format', 'Base R Function', 'Tidyverse (readr) Function'],
      rows: [
        ['Standard comma CSV', 'read.csv()', 'read_csv()'],
        ['Semicolon CSV (EU)', 'read.csv2()', 'read_csv2()'],
        ['Tab-separated TXT', 'read.delim()', 'read_tsv()'],
        ['Custom separator', 'read.table(sep = "|")', 'read_delim(delim = "|")'],
      ],
    },
    realWorldApplication:
      'Financial analysts routinely export cleaned monthly reconciliations via `write_csv()` so downstream BI tools or colleagues in Excel can open them immediately.',
    commonMistakes: [
      {
        mistake: 'Leaving `row.names = TRUE` (the default) when calling Base R `write.csv()`.',
        why: 'Every export adds an extra `"1","2","3"` column that breaks future re-imports.',
        fix: 'Use `write.csv(df, "file.csv", row.names = FALSE)` or `readr::write_csv()`.',
      },
    ],
    bestPractices: [
      'Never edit raw CSV files manually in Excel before reading them into R—Excel quietly reformats dates and strips leading zeros.',
      'Specify `na = c("", "NA", "N/A", "NULL")` explicitly on import.',
    ],
    summary:
      'Use `readr::read_csv()`, `read_tsv()`, and `write_csv()` (or Base R equivalents) with explicit `na` handling to bring flat datasets cleanly in and out of R.',
    knowledgeCheck: [
      {
        question: 'When exporting with Base R `write.csv()`, what argument prevents R from writing an extra row-number column?',
        options: ['header = FALSE', 'row.names = FALSE', 'na.rm = TRUE', 'col.names = FALSE'],
        correctIndex: 1,
        explanation: 'Passing row.names = FALSE stops write.csv() from writing row numbers as an unnamed first column.',
      },
    ],
    exercises: [
      {
        prompt: 'Write the `readr` line to import `"data/survey.txt"` separated by tabs (`\\t`) where `"?"` represents missing values.',
        hint: 'Use read_tsv() with the na argument.',
        solution: 'library(readr)\nsurvey <- read_tsv("data/survey.txt", na = c("", "NA", "?"))',
      },
    ],
    furtherLearning: ['Next lesson: Working with Excel, JSON, and Database Connections.'],
  },
  {
    id: 'm07-l02',
    moduleId: 'm07',
    order: 2,
    duration: '35 min',
    title: 'Working with Excel, JSON, and Database Connections',
    objectives: [
      'Import specific sheets and cell ranges from Excel (.xlsx) workbooks using readxl.',
      'Parse structured JSON files and API payloads with jsonlite.',
      'Query SQLite/PostgreSQL databases directly from R using DBI.',
    ],
    introduction:
      'In organizations, data does not always arrive as a tidy CSV. Finance teams live in multi-tab Excel workbooks, web services speak JSON, and product records live inside SQL databases. R connects effortlessly to all three.',
    simpleExplanation:
      'The `readxl` package opens `.xlsx` spreadsheets directly without even needing Excel installed on your computer. `jsonlite` converts web-style `{ "key": "value" }` JSON data into R data frames or lists. And `DBI` lets you send standard SQL queries from R straight to a database so you only pull down the exact rows you need.',
    detailedExplanation:
      '1. Excel Files (`readxl` & `writexl`):\n• Inspect sheet names first: `excel_sheets("data/finance.xlsx")`\n• Read a chosen tab and skip title banner rows: `read_excel("data/finance.xlsx", sheet = "Q4_Revenue", skip = 2)`\n• Export cleanly to Excel: `writexl::write_xlsx(df, "output/report.xlsx")`\n\n2. JSON Files (`jsonlite`):\nAPIs and web logs store nested data in JSON. `jsonlite::fromJSON("data/users.json")` automatically flattens uniform arrays of objects into an R data frame, or nested structures into lists. To export back to JSON, call `toJSON(df, pretty = TRUE)`.\n\n3. SQL Databases (`DBI` + driver like `RSQLite` or `RPostgres`):\nInstead of exporting massive 10 GB database tables to CSV, connect directly:\n```r\nlibrary(DBI)\ncon <- dbConnect(RSQLite::SQLite(), "data/company.sqlite")\norders <- dbGetQuery(con, "SELECT region, amount FROM orders WHERE amount > 100")\ndbDisconnect(con)\n```',
    whyItMatters:
      'Connecting directly to `.xlsx` sheets and SQL databases eliminates risky manual copy-paste exports and keeps your analysis connected to the real source of truth.',
    howItWorks:
      '`readxl` reads the XML structure inside `.xlsx` zip archives cleanly; `DBI` opens a socket or file handle to the database, runs your SQL statement on the database server, and streams only the matching result table into R.',
    terminology: [
      { term: 'readxl', definition: 'Tidyverse-aligned package for reading .xls and .xlsx Excel sheets.' },
      { term: 'JSON', definition: 'JavaScript Object Notation—a hierarchical key-value text format widely used by web APIs.' },
      { term: 'DBI', definition: 'Database Interface—R’s unified standard package for connecting to SQL databases.' },
    ],
    syntax: 'readxl::read_excel("file.xlsx", sheet = "Sheet1")\njsonlite::fromJSON("file.json")\nDBI::dbGetQuery(con, "SELECT * FROM table LIMIT 10")',
    codeExamples: [
      {
        title: 'Reading Excel Tabs, Parsing JSON, and Querying SQL via DBI',
        code: `# 1. Excel import pattern (readxl)\nlibrary(readxl)\n# excel_sheets("data/budget.xlsx")\n# q1 <- read_excel("data/budget.xlsx", sheet = "Q1", skip = 1)\n\n# 2. Parse inline JSON into an R data frame\nlibrary(jsonlite)\njson_sample <- '[{"product":"Laptop","price":1200},{"product":"Mouse","price":35}]'\nproducts_df <- fromJSON(json_sample)\nprint(products_df)\n\n# 3. Database query pattern (DBI + RSQLite)\n# library(DBI)\n# con <- dbConnect(RSQLite::SQLite(), "data/store.db")\n# top_sales <- dbGetQuery(con, "SELECT * FROM sales WHERE total > 500")\n# dbDisconnect(con)`,
        lineByLine: [
          { line: 'excel_sheets("data/budget.xlsx")', explanation: 'Lists all tab names inside an Excel workbook before reading.' },
          { line: 'fromJSON(json_sample)', explanation: 'Parses a JSON array of objects straight into a clean 2-row data frame.' },
          { line: 'dbConnect(...) / dbGetQuery(...) / dbDisconnect(con)', explanation: 'Connects to SQLite, runs a filtered SQL query, and closes the connection cleanly.' },
        ],
        expectedOutput: `  product price\n1  Laptop  1200\n2   Mouse    35`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Right Package for Each External Data Source',
      headers: ['Data Source', 'Recommended R Package(s)', 'Key Function'],
      rows: [
        ['Excel (.xlsx / .xls)', 'readxl / writexl', 'read_excel(), excel_sheets()'],
        ['JSON / Web APIs', 'jsonlite', 'fromJSON(), toJSON()'],
        ['SQL Databases', 'DBI + RSQLite / RPostgres', 'dbConnect(), dbGetQuery()'],
        ['SPSS / SAS / Stata', 'haven', 'read_sav(), read_sas(), read_dta()'],
      ],
    },
    realWorldApplication:
      'Healthcare analysts pull de-identified patient cohorts from PostgreSQL clinical warehouses with `DBI`, combine them with Excel lab calibration sheets via `readxl`, and analyze everything in one script.',
    commonMistakes: [
      {
        mistake: 'Forgetting `dbDisconnect(con)` after querying a database.',
        why: 'Leaving open connections wastes database memory and can lock SQLite files.',
        fix: 'Always close connections with `dbDisconnect(con)` once your data is loaded.',
      },
    ],
    bestPractices: [
      'Filter rows inside SQL (`WHERE ...`) before pulling huge tables into R memory.',
      'Use `skip =` inside `read_excel()` when spreadsheets have decorative title banners above the column headers.',
    ],
    summary:
      'Use `readxl` for Excel tabs, `jsonlite` for JSON payloads, and `DBI` for direct SQL database queries—always closing database connections cleanly when finished.',
    knowledgeCheck: [
      {
        question: 'Which `readxl` function lets you inspect all tab names inside an Excel workbook before importing?',
        options: ['list_tabs()', 'excel_sheets()', 'read_sheets()', 'sheet_names()'],
        correctIndex: 1,
        explanation: 'excel_sheets("path/to/file.xlsx") returns a character vector of all worksheet names.',
      },
    ],
    exercises: [
      {
        prompt: 'Suppose `"data/hr.xlsx"` has a banner on row 1, headers on row 2, and the tab is named `"Staff"`. Write the `read_excel()` call.',
        hint: 'Use sheet = "Staff" and skip = 1.',
        solution: 'library(readxl)\nstaff <- read_excel("data/hr.xlsx", sheet = "Staff", skip = 1)',
      },
    ],
    furtherLearning: ['Next lesson: Inspecting Datasets, Controlling Data Types, and Large-File Tips.'],
  },
  {
    id: 'm07-l03',
    moduleId: 'm07',
    order: 3,
    duration: '30 min',
    title: 'Inspecting Datasets, Controlling Data Types, and Large-File Tips',
    objectives: [
      'Preview newly imported datasets with head(), tail(), str(), glimpse(), and summary().',
      'Override guessed column types cleanly with col_types in readr.',
      'Read large multi-million-row datasets rapidly with data.table::fread() and troubleshoot import errors.',
    ],
    introduction:
      'Never jump straight into plotting or running regression the second a dataset loads! Taking 30 seconds to inspect column types, row counts, and weird values catches silent parsing errors before they distort your conclusions.',
    simpleExplanation:
      'After loading a file, think of `head()`, `str()`, and `summary()` as a doctor’s basic checkup: `head()` peeks at the first 6 rows; `str()` (or `dplyr::glimpse()`) checks every column’s data type; and `summary()` checks minimum, maximum, and missing-value counts so impossible numbers (like `age = 999`) jump right out at you.',
    detailedExplanation:
      '1. Essential Inspection Commands:\n• `dim(df)`, `nrow(df)`, `ncol(df)`: Exact row and column counts.\n• `head(df, 10)` / `tail(df, 5)`: First 10 or last 5 rows.\n• `str(df)` or `dplyr::glimpse(df)`: Compact vertical list of every column name, type (`dbl`, `chr`, `Date`), and first few sample values.\n• `summary(df)`: Quick min/quartiles/mean/max plus `NA` count per column.\n\n2. Controlling Column Types on Import:\nSometimes `read_csv()` guesses a numeric ZIP code `"02138"` as an integer `2138`, losing the zero. Fix it right at import:\n`read_csv("data/customers.csv", col_types = cols(zip = col_character(), signup_date = col_date()))`\n\n3. Handling Large Datasets:\nBase `read.csv()` slows down dramatically above 50 MB. For large CSVs (hundreds of MBs or millions of rows), use `data.table::fread("big_file.csv")` (multi-threaded C reader, blazingly fast) or `arrow::open_dataset()` for multi-gigabyte Parquet files without blowing up RAM.',
    whyItMatters:
      'If a column of prices accidentally imported as `<chr>` because one row contained `"$45.00"`, `mean()` fails and charts sort `"$100"` before `"$20"`. Checking `glimpse()` catches that immediately.',
    howItWorks:
      '`read_csv()` guesses column types by scanning the first 1,000 rows (`guess_max`). If row 2,500 unexpectedly switches from numbers to text, increasing `guess_max = 10000` or setting `col_types` explicitly prevents parsing failures.',
    terminology: [
      { term: 'glimpse()', definition: 'A dplyr function displaying every column sideways with its type and sample values.' },
      { term: 'col_types', definition: 'An argument in readr specifying exact data types for columns during import.' },
      { term: 'fread()', definition: 'Ultra-fast multi-threaded file reader from the data.table package.' },
    ],
    syntax: 'head(df, 6); str(df); summary(df)\nread_csv("f.csv", col_types = cols(id = col_character()))\ndata.table::fread("large.csv")',
    codeExamples: [
      {
        title: 'Full First-Look Dataset Inspection Routine',
        code: `# Built-in mtcars dataset preview\ndf <- mtcars\n\n# 1. Dimensions\ndim(df)\n\n# 2. First 3 rows\nhead(df, 3)\n\n# 3. Structure of first 4 columns\nstr(df[, 1:4])\n\n# 4. Summary stats on mpg and hp\nsummary(df[, c("mpg", "hp")])`,
        lineByLine: [
          { line: 'dim(df)', explanation: 'Returns 32 rows and 11 columns.' },
          { line: 'head(df, 3)', explanation: 'Displays only the top 3 rows to confirm headers and values look sensible.' },
          { line: 'str(df[, 1:4])', explanation: 'Inspects data types and sample values for the first 4 columns.' },
          { line: 'summary(df[, c("mpg", "hp")])', explanation: 'Shows min, median, mean, and max for fuel efficiency and horsepower.' },
        ],
        expectedOutput: `[1] 32 11\n                   mpg cyl disp  hp drat    wt  qsec vs am gear carb\nMazda RX4         21.0   6  160 110 3.90 2.620 16.46  0  1    4    4\nMazda RX4 Wag     21.0   6  160 110 3.90 2.875 17.02  0  1    4    4\nDatsun 710        22.8   4  108  93 3.85 2.320 18.61  1  1    4    1\n'data.frame': 32 obs. of  4 variables:\n $ mpg : num  21 21 22.8 21.4 ...\n $ cyl : num  6 6 4 6 ...\n $ disp: num  160 160 108 258 ...\n $ hp  : num  110 110 93 110 ...`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Troubleshooting Common Data Import Errors',
      headers: ['Symptom', 'Likely Cause', 'Quick Fix'],
      rows: [
        ['Cannot open file: No such file', 'Wrong working directory or typo in path', 'Open .Rproj; verify path via list.files("data")'],
        ['Garbled characters (Ã©, â€™)', 'File encoding mismatch (UTF-8 vs Latin1)', 'Set locale = locale(encoding = "UTF-8")'],
        ['All data squished into 1 column', 'File uses semicolons ; instead of commas', 'Switch to read_csv2() or read_delim(delim = ";")'],
        ['Leading zeros disappeared', 'ID/ZIP column guessed as integer', 'Set col_types = cols(zip = col_character())'],
      ],
    },
    realWorldApplication:
      'Logistics teams reading 800 MB shipment logs switch from `read.csv()` (taking 90 seconds) to `data.table::fread()` (finishing in 2 seconds).',
    commonMistakes: [
      {
        mistake: 'Running `View(big_df)` or `print(big_df)` on a 2-million-row base data frame.',
        why: 'Printing millions of lines can freeze the Console.',
        fix: 'Always wrap previews in `head(df, 20)` or `glimpse(df)`.',
      },
    ],
    bestPractices: [
      'Always run `dim()`, `head()`, `glimpse()`, and `summary()` immediately after loading any file.',
      'Use `readr::problems(df)` after `read_csv()` if you see a parsing warning—it points to the exact row and column!',
    ],
    summary:
      'Inspect every imported file with `dim()`, `head()`, `glimpse()`, and `summary()`. Control column parsing explicitly via `col_types`, and use `fread()` when files grow large.',
    knowledgeCheck: [
      {
        question: 'You import a CSV of postal codes like `"00501"` and notice R turned them into `501`. How do you preserve the leading zeros on import?',
        options: [
          'Call summary() after import',
          'Set col_types = cols(postal_code = col_character()) inside read_csv()',
          'Use write.csv()',
          'Increase font size',
        ],
        correctIndex: 1,
        explanation: 'Forcing the column to col_character() on import tells R to keep the exact digits including leading zeros.',
      },
    ],
    exercises: [
      {
        prompt: 'Write the 3 diagnostic commands you should run right after loading a new dataset `orders`.',
        hint: 'Check dimensions, structure/types, and statistical summary.',
        solution: 'dim(orders)\nstr(orders) # or dplyr::glimpse(orders)\nsummary(orders)',
      },
    ],
    furtherLearning: ['Next Module: Data Cleaning and Data Manipulation — Base R and the Tidyverse!'],
  },
  {
    id: 'm08-l01',
    moduleId: 'm08',
    order: 1,
    duration: '40 min',
    title: 'Understanding Dirty Data, Missing Values (NA), Duplicates, and Validation',
    objectives: [
      'Recognize common real-world data flaws (NAs, duplicates, inconsistent casing, impossible numbers).',
      'Detect and handle NA values with is.na(), na.rm = TRUE, drop_na(), and imputation.',
      'Remove duplicate records, rename columns cleanly, and run data validation checks.',
    ],
    introduction:
      'Real-world data is rarely neat. Surveys arrive with blank answers, customer exports contain duplicate rows, and dates mix formats. Analysts spend most of their preparation time turning messy tables into trustworthy data.',
    simpleExplanation:
      'In R, `NA` stands for "Not Available" (missing). Think of `NA` like an empty mystery box: if someone asks "What is 10 + mystery box?", the honest answer is still `NA` (unknown)! That is why `mean(c(10, 20, NA))` returns `NA` unless you tell R `na.rm = TRUE` ("ignore missing boxes").',
    detailedExplanation:
      '1. Detecting Missing Values (`NA`):\n• Never write `x == NA`! Anything compared to unknown is unknown (`NA`). Always use `is.na(x)`!\n• Count missing values per column: `colSums(is.na(df))`.\n• Ignore NAs in math: `mean(x, na.rm = TRUE)`.\n• Drop incomplete rows: `na.omit(df)` (Base R) or `tidyr::drop_na(df, score)` (drops only where `score` is missing).\n• Impute missing numbers cautiously: replace NAs with median or group average using `ifelse(is.na(x), median(x, na.rm = TRUE), x)`.\n\n2. Duplicates & Renaming Columns:\n• Base R: `df[!duplicated(df), ]` keeps unique rows.\n• Tidyverse: `dplyr::distinct(df)` or `distinct(df, email, .keep_all = TRUE)`.\n• Clean column names: `janitor::clean_names(df)` turns `"First Name (%)"` into `"first_name"` in one call, or `dplyr::rename(df, new_name = Old_Name)`.\n\n3. Data Validation:\nCheck business rules explicitly: Are all ages between 0 and 120? Are prices non-negative? `stopifnot(all(df$price >= 0, na.rm = TRUE))` catches impossible entries automatically.',
    whyItMatters:
      'Garbage in, garbage out: averaging a column containing duplicate orders or uncleaned `-999` sentinel values produces completely wrong business decisions.',
    howItWorks:
      'R propagates `NA` through arithmetic by design so silent missing values never masquerade as zeros. Functions like `is.na()` inspect the underlying NA bit mask safely.',
    terminology: [
      { term: 'NA', definition: 'R’s dedicated symbol representing a missing or unknown value.' },
      { term: 'na.rm = TRUE', definition: 'Argument telling statistical functions to remove NAs before computing.' },
      { term: 'Imputation', definition: 'Filling missing values with a reasonable estimate (like column median) when dropping rows would lose too much data.' },
      { term: 'Duplicate Record', definition: 'Repeated rows representing the same entity or transaction.' },
    ],
    syntax: 'is.na(x)\ncolSums(is.na(df))\nmean(x, na.rm = TRUE)\ndplyr::distinct(df)\ndplyr::rename(df, clean = MessyName)',
    codeExamples: [
      {
        title: 'Before-and-After Cleaning of NAs, Duplicates, and Names',
        code: `library(dplyr)\n\n# MESSY DATA (Before)\nraw <- data.frame(\n  Customer_Name = c("Alice", "Bob", "Alice", "Dana"),\n  Spend = c(120, NA, 120, -50)\n)\n\n# Count NAs before cleaning\nsum(is.na(raw$Spend))\n\n# CLEANED DATA (After): remove duplicate rows, fix negative spend to NA, impute median\nclean <- raw |>\n  rename(customer = Customer_Name, spend = Spend) |>\n  distinct() |>\n  mutate(\n    spend = ifelse(spend < 0, NA, spend),\n    spend = ifelse(is.na(spend), median(spend, na.rm = TRUE), spend)\n  )\n\nprint(clean)`,
        lineByLine: [
          { line: 'sum(is.na(raw$Spend))', explanation: 'Counts how many missing values exist in Spend (1).' },
          { line: 'rename(customer = Customer_Name, spend = Spend)', explanation: 'Standardizes messy mixed-case column headers to lowercase.' },
          { line: 'distinct()', explanation: 'Drops the duplicate "Alice / 120" row.' },
          { line: 'spend = ifelse(spend < 0, NA, spend)', explanation: 'Treats impossible negative spend (-50) as missing NA.' },
          { line: 'spend = ifelse(is.na(spend), median(spend, na.rm = TRUE), spend)', explanation: 'Replaces missing values with the valid median (120).' },
        ],
        expectedOutput: `[1] 1\n  customer spend\n1    Alice   120\n2      Bob   120\n3     Dana   120`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Base R vs Tidyverse Cleaning Equivalents',
      headers: ['Cleaning Task', 'Base R', 'Tidyverse (dplyr / tidyr)'],
      rows: [
        ['Find missing values', 'is.na(df$col)', 'is.na(col) inside filter()'],
        ['Drop rows with NAs', 'na.omit(df)', 'tidyr::drop_na(df)'],
        ['Remove duplicate rows', 'df[!duplicated(df), ]', 'dplyr::distinct(df)'],
        ['Rename a column', 'names(df)[1] <- "new"', 'dplyr::rename(df, new = old)'],
      ],
    },
    realWorldApplication:
      'Before running patient survival models, biostatisticians run automated checks flagging impossible vitals (like blood pressure < 0) and documenting exact missing-value counts per variable.',
    commonMistakes: [
      {
        mistake: 'Writing `df[df$score == NA, ]` to find missing scores.',
        why: 'In R, `NA == NA` evaluates to `NA`, not `TRUE`!',
        fix: 'Always use `is.na(df$score)`.',
      },
    ],
    bestPractices: [
      'Never blindly delete every row with `na.omit()` without first checking how many rows you lose.',
      'Document why invalid values (like negative ages) were converted to `NA` or fixed.',
    ],
    summary:
      'Use `is.na()` (never `== NA`), `na.rm = TRUE`, `distinct()`, `rename()`, and explicit validation rules to transform dirty tables into reliable data.',
    knowledgeCheck: [
      {
        question: 'What does `mean(c(10, 20, NA))` return in R when `na.rm` is NOT specified?',
        options: ['15', '10', 'NA', '0'],
        correctIndex: 2,
        explanation: 'By default (na.rm = FALSE), any arithmetic or average involving NA returns NA to warn you that data is missing.',
      },
    ],
    exercises: [
      {
        prompt: 'Write one R command to count the total number of `NA` values across every column of a data frame `df`.',
        hint: 'Combine colSums() with is.na().',
        solution: 'colSums(is.na(df))',
      },
    ],
    furtherLearning: ['Next lesson: Core Data Wrangling with Base R and dplyr.'],
  },
  {
    id: 'm08-l02',
    moduleId: 'm08',
    order: 2,
    duration: '45 min',
    title: 'Core Data Wrangling with Base R and dplyr',
    objectives: [
      'Filter rows, select columns, sort tables, and create computed columns in both Base R and dplyr.',
      'Chain multi-step transformations smoothly using the pipe operator (|> and %>%).',
      'Compute grouped summary metrics using group_by() and summarise().',
    ],
    introduction:
      'Once your data is clean, 80% of analysis comes down to five intuitive questions: Which rows do I want? Which columns do I need? How should I sort them? What new columns should I compute? And what are the totals by group?',
    simpleExplanation:
      'The `dplyr` package turns data manipulation into five plain-English verbs: `filter()` picks rows, `select()` picks columns, `arrange()` sorts rows, `mutate()` adds new calculated columns, and `summarise()` (paired with `group_by()`) collapses rows into group totals. The pipe operator `|>` reads like the words "and then..." so your code flows top-to-bottom like a recipe.',
    detailedExplanation:
      'Let us compare Base R and `dplyr` side by side:\n• Filtering rows: Base `df[df$dept == "Sales", ]` vs dplyr `filter(df, dept == "Sales")`\n• Selecting columns: Base `df[, c("name", "salary")]` vs dplyr `select(df, name, salary)`\n• Sorting rows: Base `df[order(-df$salary), ]` vs dplyr `arrange(df, desc(salary))`\n• Creating columns: Base `df$bonus <- df$salary * 0.1` vs dplyr `mutate(df, bonus = salary * 0.1)`\n• Grouped summaries: Base `aggregate(salary ~ dept, df, mean)` vs dplyr:\n```r\ndf |>\n  group_by(dept) |>\n  summarise(avg_salary = mean(salary), staff = n())\n```\n\nThe Pipe (`|>` in Base R 4.1+ and `%>%` in tidyverse):\nInstead of nesting functions inside parentheses like `arrange(filter(df, x > 5), y)`, the pipe passes the left-hand table silently into the first argument of the next verb!',
    whyItMatters:
      'Piped `dplyr` verbs are readable even to non-programmers reviewing your work—someone can literally read your script line-by-line like an English sentence.',
    howItWorks:
      'Every `dplyr` verb takes a data frame as its first argument and returns a new transformed data frame without mutating the original table in place unless you reassign it with `<-`.',
    terminology: [
      { term: 'Pipe Operator (|> or %>%)', definition: 'Passes the output of one step directly as the first input to the next step.' },
      { term: 'filter() / select()', definition: 'filter() subsets rows by condition; select() chooses or drops columns.' },
      { term: 'mutate()', definition: 'Adds new computed columns or modifies existing ones.' },
      { term: 'group_by() + summarise()', definition: 'Splits data into groups and computes summary statistics (mean, sum, n()) per group.' },
    ],
    syntax: 'df |>\n  filter(condition) |>\n  select(col1, col2) |>\n  mutate(new_col = ...) |>\n  group_by(category) |>\n  summarise(avg = mean(col2)) |>\n  arrange(desc(avg))',
    codeExamples: [
      {
        title: 'Complete dplyr Pipeline vs Base R Equivalent',
        code: `library(dplyr)\n\nsales <- data.frame(\n  region = c("North", "South", "North", "East", "South"),\n  rep = c("Ana", "Ben", "Cid", "Dan", "Eva"),\n  units = c(12, 8, 15, 5, 11),\n  price = c(50, 50, 50, 50, 50)\n)\n\n# Tidyverse dplyr pipeline\nsummary_tbl <- sales |>\n  filter(units >= 8) |>\n  mutate(revenue = units * price) |>\n  group_by(region) |>\n  summarise(\n    total_rev = sum(revenue),\n    avg_units = mean(units),\n    deals = n()\n  ) |>\n  arrange(desc(total_rev))\n\nprint(summary_tbl)`,
        lineByLine: [
          { line: 'filter(units >= 8)', explanation: 'Keeps only deals with 8 or more units (drops Dan with 5).' },
          { line: 'mutate(revenue = units * price)', explanation: 'Computes a new revenue column for each remaining row.' },
          { line: 'group_by(region)', explanation: 'Groups rows by "North" and "South".' },
          { line: 'summarise(total_rev = sum(revenue), avg_units = mean(units), deals = n())', explanation: 'Computes total revenue, average units, and deal count per region.' },
          { line: 'arrange(desc(total_rev))', explanation: 'Sorts regions from highest revenue to lowest.' },
        ],
        expectedOutput: `# A tibble: 2 x 4\n  region total_rev avg_units deals\n  <chr>      <dbl>     <dbl> <int>\n1 North       1350      13.5     2\n2 South        950       9.5     2`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'The Five Core dplyr Verbs',
      headers: ['Verb', 'Targets', 'Purpose'],
      rows: [
        ['filter()', 'Rows', 'Keep rows matching logical conditions'],
        ['select()', 'Columns', 'Choose, reorder, or drop specific columns'],
        ['arrange()', 'Rows', 'Sort ascending or descending (desc())'],
        ['mutate()', 'Columns', 'Create or update calculated columns'],
        ['summarise()', 'Groups', 'Aggregate rows into totals, averages, and counts'],
      ],
    },
    realWorldApplication:
      'Retail analysts run daily `group_by(store_id) |> summarise(revenue = sum(amount))` pipelines to spot top-performing stores and underperforming SKUs in seconds.',
    commonMistakes: [
      {
        mistake: 'Mixing up `filter()` (for rows) and `select()` (for columns).',
        why: 'Both subset a table, just along different axes.',
        fix: 'Remember: **F**ilter **R**ows; **S**elect **C**olumns.',
      },
    ],
    bestPractices: [
      'Always use `|>` (or `%>%`) to break multi-step transformations into one clear operation per line.',
      'Use `ungroup()` after `group_by()` if you perform ungrouped calculations afterward.',
    ],
    summary:
      '`dplyr` transforms complex Base R slicing into five readable verbs—`filter`, `select`, `arrange`, `mutate`, and `summarise`—chained smoothly with `|>`.',
    knowledgeCheck: [
      {
        question: 'Which `dplyr` verb adds a new calculated column (such as `profit = revenue - cost`) to a data frame?',
        options: ['select()', 'filter()', 'mutate()', 'arrange()'],
        correctIndex: 2,
        explanation: 'mutate() creates new columns or transforms existing ones while keeping all rows.',
      },
    ],
    exercises: [
      {
        prompt: 'Write a `dplyr` pipeline using `mtcars` that filters cars with `mpg > 20`, groups by `cyl`, and calculates `avg_hp = mean(hp)`.',
        hint: 'Chain filter() -> group_by() -> summarise().',
        solution: 'mtcars |>\n  filter(mpg > 20) |>\n  group_by(cyl) |>\n  summarise(avg_hp = mean(hp))',
      },
    ],
    furtherLearning: ['Next lesson: Joining, Reshaping (tidyr), Strings (stringr), and Dates (lubridate).'],
  },
  {
    id: 'm08-l03',
    moduleId: 'm08',
    order: 3,
    duration: '45 min',
    title: 'Joining, Reshaping (tidyr), Strings (stringr), and Dates (lubridate)',
    objectives: [
      'Combine relational tables cleanly using left_join(), inner_join(), and full_join().',
      'Reshape wide tables to tidy long format (and back) with pivot_longer() and pivot_wider().',
      'Clean messy text with stringr and parse/extract calendar dates with lubridate.',
    ],
    introduction:
      'Real projects rarely live in a single clean table. Customer names live in one file, orders in another, months stretch across 12 wide spreadsheet columns, and dates arrive formatted as messy text. These four packages solve every one of those challenges.',
    simpleExplanation:
      'Joining (`left_join`) works like Excel’s VLOOKUP—it attaches customer names from Table B onto orders in Table A using a shared `customer_id`. Reshaping (`pivot_longer`) stacks side-by-side year columns (`2024`, `2025`, `2026`) into two clean columns (`year` and `value`). `stringr` cleans messy text (trimming spaces, fixing capitalization), and `lubridate` understands dates like `"2026-04-15"` effortlessly.',
    detailedExplanation:
      '1. Joining Tables (`dplyr`):\n• `left_join(orders, customers, by = "cust_id")`: Keeps ALL rows from `orders` and pulls matching columns from `customers`.\n• `inner_join()`: Keeps ONLY rows present in BOTH tables.\n• `anti_join(orders, customers, by = "cust_id")`: Finds unmatched records—super useful for spotting missing IDs!\n\n2. Reshaping Data (`tidyr`):\nTidy data means every variable is a column and every observation is a row. When spreadsheets store months as columns (`Jan`, `Feb`, `Mar`), use:\n`pivot_longer(cols = c(Jan, Feb, Mar), names_to = "month", values_to = "sales")`\nTo turn long data back into a wide summary matrix, use `pivot_wider(names_from = month, values_from = sales)`.\n\n3. Text & Dates (`stringr` & `lubridate`):\n• `stringr`: `str_trim()` removes stray spaces, `str_to_title()` fixes `"nEW yORK"` -> `"New York"`, `str_detect(text, "R")` checks for patterns.\n• `lubridate`: `ymd("2026-11-05")` or `mdy("11/05/2026")` turns text into true Date objects so you can extract `year(d)`, `month(d, label = TRUE)`, or subtract dates (`end_date - start_date`).',
    whyItMatters:
      'Almost every `ggplot2` chart with grouped colors or faceted panels expects tidy **long** data created by `pivot_longer()`.',
    howItWorks:
      'Joins match keys between two data frames like SQL relational joins; `pivot_longer()` gathers column names into a key column and cell values into a value column; `lubridate` converts date strings into days-since-1970 integers under the hood.',
    terminology: [
      { term: 'left_join()', definition: 'Combines two tables by key column, keeping all rows from the left table.' },
      { term: 'pivot_longer()', definition: 'Converts wide multi-column measurements into tidy key-value rows.' },
      { term: 'Tidy Data', definition: 'Structure where each variable has its own column, each observation its own row.' },
      { term: 'lubridate', definition: 'Tidyverse package making date parsing (ymd, mdy, dmy) and date arithmetic effortless.' },
    ],
    syntax: 'left_join(a, b, by = "id")\npivot_longer(df, cols = Jan:Mar, names_to = "month", values_to = "val")\nstringr::str_trim(stringr::str_to_title(x))\nlubridate::ymd("2026-03-15")',
    codeExamples: [
      {
        title: 'Complete Before-and-After Cleaning Pipeline (Join + Pivot + Text + Date)',
        code: `library(dplyr)\nlibrary(tidyr)\nlibrary(stringr)\nlibrary(lubridate)\n\n# 1. Messy wide table with messy text & dates\nraw_sales <- data.frame(\n  store_id = c(1, 2),\n  city = c("  boston ", "AUSTIN"),\n  opened = c("2022-05-10", "2024-01-18"),\n  Q1 = c(400, 320),\n  Q2 = c(460, 390)\n)\n\nregions <- data.frame(store_id = c(1, 2), region = c("East", "South"))\n\n# 2. Clean text, parse dates, join region, and pivot quarters long\nclean_sales <- raw_sales |>\n  mutate(\n    city = str_to_title(str_trim(city)),\n    opened_year = year(ymd(opened))\n  ) |>\n  left_join(regions, by = "store_id") |>\n  pivot_longer(cols = c(Q1, Q2), names_to = "quarter", values_to = "revenue")\n\nprint(clean_sales)`,
        lineByLine: [
          { line: 'city = str_to_title(str_trim(city))', explanation: 'Strips extra whitespace and standardizes capitalization ("Boston", "Austin").' },
          { line: 'opened_year = year(ymd(opened))', explanation: 'Parses text dates and extracts the numeric year (2022, 2024).' },
          { line: 'left_join(regions, by = "store_id")', explanation: 'Attaches the region column onto each store using store_id.' },
          { line: 'pivot_longer(cols = c(Q1, Q2), ...)', explanation: 'Stacks Q1 and Q2 columns into 4 tidy rows with quarter and revenue.' },
        ],
        expectedOutput: `# A tibble: 4 x 6\n  store_id city   opened     opened_year region quarter revenue\n     <dbl> <chr>  <chr>            <dbl> <chr>  <chr>     <dbl>\n1        1 Boston 2022-05-10        2022 East   Q1          400\n2        1 Boston 2022-05-10        2022 East   Q2          460\n3        2 Austin 2024-01-18        2024 South  Q1          320\n4        2 Austin 2024-01-18        2024 South  Q2          390`,
      },
    ],
    visual: {
      type: 'comparison',
      caption: 'Wide Format vs Tidy Long Format',
      leftTitle: 'Wide Table (Spreadsheet Entry)',
      leftItems: [
        'store | Q1 | Q2',
        'Boston | 400 | 460',
        'Austin | 320 | 390',
        'Hard to group or facet by quarter in ggplot2',
      ],
      rightTitle: 'Tidy Long Table (After pivot_longer)',
      rightItems: [
        'store | quarter | revenue',
        'Boston | Q1 | 400 / Boston | Q2 | 460',
        'Austin | Q1 | 320 / Austin | Q2 | 390',
        'Ready immediately for summarise() and ggplot2',
      ],
    },
    realWorldApplication:
      'Epidemiologists combine daily clinic logs (`left_join` on `clinic_id`), standardize city spellings (`stringr`), parse admission dates (`lubridate`), and pivot age brackets (`pivot_longer`) before building trend dashboards.',
    commonMistakes: [
      {
        mistake: 'Using `ymd()` on dates formatted as `"05/21/2026"` (month-day-year).',
        why: 'Year-Month-Day order fails on Month-Day-Year strings.',
        fix: 'Match the function letters to your string order: `mdy("05/21/2026")` or `dmy("21/05/2026")`.',
      },
    ],
    bestPractices: [
      'Always verify row counts before and after a `left_join()`—if rows unexpectedly multiply, the lookup table had duplicate keys!',
      'Trim and normalize text (`str_trim`, `str_to_lower`) before joining on text keys.',
    ],
    summary:
      '`dplyr` joins merge tables by key, `tidyr` pivots between wide and tidy long shapes, `stringr` polishes text, and `lubridate` makes date parsing painless.',
    knowledgeCheck: [
      {
        question: 'Which `lubridate` function parses a date string written as `"25-12-2026"` (day-month-year)?',
        options: ['ymd()', 'mdy()', 'dmy()', 'date_parse()'],
        correctIndex: 2,
        explanation: 'dmy() matches Day-Month-Year order.',
      },
    ],
    exercises: [
      {
        prompt: 'You have a wide table `temps` with columns `city`, `yr2024`, `yr2025`. Write the `pivot_longer()` call to turn `yr2024` and `yr2025` into `year` and `avg_temp` columns.',
        hint: 'Pass cols = c(yr2024, yr2025), names_to = "year", values_to = "avg_temp".',
        solution: 'temps |> pivot_longer(cols = c(yr2024, yr2025), names_to = "year", values_to = "avg_temp")',
      },
    ],
    furtherLearning: ['Next Module: Data Visualization — Base R Plotting and ggplot2!'],
  },
  {
    id: 'm09-l01',
    moduleId: 'm09',
    order: 1,
    duration: '30 min',
    title: 'Principles of Data Visualization and Base R Plotting',
    objectives: [
      'Understand why visual exploration catches patterns hidden by summary statistics.',
      'Build fast exploratory scatter plots, histograms, bar charts, and box plots using Base R.',
      'Customize titles, axis labels, and colors clearly in Base R.',
    ],
    introduction:
      'Two completely different datasets can have the exact same mean, standard deviation, and correlation—yet look wildly different when drawn on a graph! Visualization lets your eyes spot trends, clusters, and errors immediately.',
    simpleExplanation:
      'Before polishing fancy presentation graphics, analysts use Base R’s built-in plotting functions (`plot()`, `hist()`, `boxplot()`, `barplot()`) like pencil sketches on a notepad. One short line immediately reveals whether your data is skewed, clustered, or hiding an outlier.',
    detailedExplanation:
      'Core Base R Plot Functions:\n• `plot(x, y)`: Draws a scatter plot (relationship between two numeric variables) or a line chart (`type = "l"`).\n• `hist(x)`: Shows the frequency distribution (shape) of a single numeric variable.\n• `boxplot(y ~ group, data = df)`: Compares median, spread (IQR), and outliers across categories.\n• `barplot(table(category))`: Displays counts across discrete categories.\n\nEssential Arguments Shared Across Base Plots:\n• `main = "Chart Title"`: Top title.\n• `xlab = "X Label"`, `ylab = "Y Label"`: Clear axis descriptions with units!\n• `col = "#2563EB"`: Fill or point color.\n• `pch = 19`: Solid filled circle point shape.',
    whyItMatters:
      'Visual checks protect you from Anscombe’s Quartet traps—always plot your data before trusting a single average or regression line.',
    howItWorks:
      'Base R plots draw directly onto RStudio’s active Graphics Device (the Plots pane). Adding extra calls like `abline(lm(y ~ x))` layers a trend line right on top of the current canvas.',
    terminology: [
      { term: 'Exploratory Visualization', definition: 'Quick plots drawn to understand distributions, outliers, and relationships during analysis.' },
      { term: 'Histogram', definition: 'A bar-like chart grouping continuous numbers into bins to show distribution shape.' },
      { term: 'Box Plot', definition: 'Displays the median, middle 50% box (IQR), whiskers, and outlier points.' },
    ],
    syntax: 'plot(x, y, main = "Title", xlab = "X", ylab = "Y", pch = 19, col = "#2563EB")\nhist(x, breaks = 10, col = "#3B82F6")\nboxplot(mpg ~ cyl, data = mtcars)',
    codeExamples: [
      {
        title: 'Four Quick Exploratory Plots in Base R',
        code: `# 1. Scatter plot of car weight vs fuel efficiency (mtcars)\nplot(mtcars$wt, mtcars$mpg,\n     main = "Car Weight vs Fuel Efficiency",\n     xlab = "Weight (1000 lbs)",\n     ylab = "Miles Per Gallon",\n     pch = 19, col = "#2563EB")\n\n# 2. Histogram of MPG distribution\nhist(mtcars$mpg, main = "MPG Distribution", xlab = "MPG", col = "#6366F1")\n\n# 3. Box plot comparing MPG across cylinder counts\nboxplot(mpg ~ cyl, data = mtcars, main = "MPG by Cylinders", col = "#93C5FD")`,
        lineByLine: [
          { line: 'plot(mtcars$wt, mtcars$mpg, ...)', explanation: 'Draws weight on the x-axis and mpg on the y-axis with solid blue circles.' },
          { line: 'hist(mtcars$mpg, ...)', explanation: 'Groups fuel economy values into frequency bins.' },
          { line: 'boxplot(mpg ~ cyl, data = mtcars, ...)', explanation: 'Draws three side-by-side box plots for 4, 6, and 8 cylinder cars.' },
        ],
        expectedOutput: `Renders 3 sequential charts in the RStudio Plots pane showing a clear downward trend as weight increases.`,
      },
    ],
    visual: {
      type: 'recharts_scatter',
      caption: 'Sample Relationship: Weight (1000 lbs) vs Fuel Efficiency (MPG)',
      xLabel: 'Weight (1000 lbs)',
      yLabel: 'MPG',
      data: [
        { x: 2.32, y: 22.8, name: 'Datsun 710' },
        { x: 2.62, y: 21.0, name: 'Mazda RX4' },
        { x: 3.21, y: 21.4, name: 'Hornet 4 Drive' },
        { x: 3.44, y: 18.7, name: 'Hornet Sportabout' },
        { x: 3.57, y: 14.3, name: 'Duster 360' },
        { x: 5.25, y: 10.4, name: 'Cadillac Fleetwood' },
        { x: 5.42, y: 10.4, name: 'Lincoln Continental' },
        { x: 1.93, y: 27.3, name: 'Fiat 128' },
        { x: 1.61, y: 30.4, name: 'Honda Civic' },
      ],
    },
    realWorldApplication:
      'Quality engineers run `hist()` and `boxplot()` immediately on sensor readings to spot defective batches before manufacturing shipments leave the plant.',
    commonMistakes: [
      {
        mistake: 'Publishing charts with cryptic axis labels like `mtcars$wt` and no units.',
        why: 'Readers do not know what `wt` means or whether it is kilograms, pounds, or tons.',
        fix: 'Always set clear `main`, `xlab`, and `ylab` text with units.',
      },
    ],
    bestPractices: [
      'Use `hist()` for continuous numbers and `barplot(table())` for discrete categories.',
      'Start every EDA session with quick Base R plots before spending time styling.',
    ],
    summary:
      'Base R provides instant exploratory graphics (`plot`, `hist`, `boxplot`, `barplot`) to inspect distributions, trends, and outliers in one line of code.',
    knowledgeCheck: [
      {
        question: 'Which Base R function is designed specifically to display the distribution shape of a single continuous numeric variable?',
        options: ['barplot()', 'hist()', 'pie()', 'table()'],
        correctIndex: 1,
        explanation: 'hist() bins continuous numeric values into adjacent intervals to reveal shape, center, and skew.',
      },
    ],
    exercises: [
      {
        prompt: 'Write a Base R `boxplot()` command comparing `Sepal.Length` across `Species` in the built-in `iris` dataset.',
        hint: 'Use the formula syntax y ~ group.',
        solution: 'boxplot(Sepal.Length ~ Species, data = iris, main = "Sepal Length by Species")',
      },
    ],
    furtherLearning: ['Next lesson: The Grammar of Graphics with ggplot2.'],
  },
  {
    id: 'm09-l02',
    moduleId: 'm09',
    order: 2,
    duration: '45 min',
    title: 'The Grammar of Graphics with ggplot2',
    objectives: [
      'Understand ggplot2’s layered Grammar of Graphics: Data + Aesthetics (aes) + Geometries (geom).',
      'Create scatter plots, bar charts, histograms, box plots, line graphs, and density plots.',
      'Understand why pie charts often mislead viewers compared to sorted bar charts.',
    ],
    introduction:
      '`ggplot2` is the gold standard for data visualization in R, used by researchers, tech companies, and major newspapers worldwide. Instead of memorizing separate rules for every chart type, you learn one unified grammar that builds any chart layer by layer.',
    simpleExplanation:
      'Building a `ggplot2` chart is like assembling a sandwich with `+` signs: Layer 1 is the Data (your data frame). Layer 2 is Aesthetics `aes()`—mapping columns to x, y, or color. Layer 3 is Geometry `geom_*()`—choosing whether to draw dots (`geom_point`), bars (`geom_col`), lines (`geom_line`), or smooth curves (`geom_density`).',
    detailedExplanation:
      'Every `ggplot2` graphic follows the exact same blueprint:\n`ggplot(data = df, aes(x = col1, y = col2, color = group)) + geom_point()`\n\nEssential Geometries (`geom_*`):\n• Scatter plot: `geom_point()` (two numeric variables)\n• Bar chart (counts): `geom_bar()` (1 categorical x variable; counts automatically)\n• Bar chart (pre-computed values): `geom_col()` (categorical x + numeric y)\n• Histogram: `geom_histogram(bins = 20)` (1 numeric x variable)\n• Density plot: `geom_density(alpha = 0.4)` (smooth continuous distribution curve)\n• Box plot: `geom_boxplot()` (categorical x + numeric y)\n• Line graph: `geom_line()` (time or ordered x + numeric y)\n\nWhy Avoid Pie Charts?\nHuman eyes struggle to compare slice angles and areas accurately—especially when values are close (e.g., 24% vs 27%) or when there are 5+ categories. A horizontal sorted bar chart (`geom_col() + coord_flip()`) aligns every value along a common baseline so differences are unmistakable in half a second!',
    whyItMatters:
      'Once you learn `ggplot2`’s 3-ingredient formula (`ggplot + aes + geom`), you can build dozens of publication-quality visualizations without hunting down obscure chart menus.',
    howItWorks:
      'The `+` operator adds modular layers onto a `ggplot` canvas object. Aesthetics placed inside `ggplot(aes(...))` apply globally to all layers, while aesthetics inside a specific `geom_*` apply only to that layer.',
    terminology: [
      { term: 'Grammar of Graphics', definition: 'A layered system separating data, aesthetic mappings, and geometric shapes.' },
      { term: 'aes() (Aesthetics)', definition: 'Maps data columns onto visual channels like x, y, color, fill, or size.' },
      { term: 'geom_*() (Geometry)', definition: 'The geometric marks drawn on the canvas (points, bars, lines, boxes, densities).' },
    ],
    syntax: 'ggplot(data = df, aes(x = var1, y = var2)) +\n  geom_point(size = 3, alpha = 0.8)',
    codeExamples: [
      {
        title: 'Building Scatter, Bar, Histogram, Box, Line, and Density Charts',
        code: `library(ggplot2)\n\n# 1. Scatter plot with regression trend line\nggplot(mtcars, aes(x = wt, y = mpg, color = factor(cyl))) +\n  geom_point(size = 3) +\n  geom_smooth(method = "lm", se = FALSE)\n\n# 2. Bar chart of cylinder counts\nggplot(mtcars, aes(x = factor(cyl))) +\n  geom_bar(fill = "#2563EB")\n\n# 3. Density plot of MPG by transmission\nggplot(mtcars, aes(x = mpg, fill = factor(am))) +\n  geom_density(alpha = 0.45)\n\n# 4. Line graph of monthly revenue\nmonthly <- data.frame(month = 1:4, rev = c(12, 15, 14, 19))\nggplot(monthly, aes(x = month, y = rev)) +\n  geom_line(linewidth = 1.2, color = "#4F46E5") +\n  geom_point(size = 3)`,
        lineByLine: [
          { line: 'ggplot(mtcars, aes(x = wt, y = mpg, color = factor(cyl)))', explanation: 'Sets dataset and maps weight to x, mpg to y, and cylinder factor to color.' },
          { line: 'geom_point(size = 3) + geom_smooth(method = "lm", se = FALSE)', explanation: 'Layers scatter points and adds linear trend lines per cylinder group.' },
          { line: 'geom_bar(fill = "#2563EB")', explanation: 'Draws solid blue bars counting cars in each cylinder category.' },
          { line: 'geom_density(alpha = 0.45)', explanation: 'Draws semi-transparent overlapping smooth distribution curves.' },
          { line: 'geom_line(...) + geom_point(...)', explanation: 'Connects sequential points with a line and emphasizes data points.' },
        ],
        expectedOutput: `Generates four crisp ggplot2 graphics layered cleanly inside the Plots pane.`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Selecting the Right ggplot2 Geometry',
      headers: ['Question You Want to Answer', 'Variables', 'Best Geometry'],
      rows: [
        ['Relationship between two numbers', 'x = num, y = num', 'geom_point() (+ geom_smooth())'],
        ['Distribution of one numeric variable', 'x = num', 'geom_histogram() or geom_density()'],
        ['Compare spread across categories', 'x = cat, y = num', 'geom_boxplot()'],
        ['Compare totals across categories', 'x = cat, y = num', 'geom_col() (prefer over pie charts)'],
        ['Trend over time', 'x = date/time, y = num', 'geom_line()'],
      ],
    },
    realWorldApplication:
      'Financial journalists and data teams use `geom_col()` + `coord_flip()` instead of pie charts when ranking top 10 markets or product lines because labels stay readable and bar lengths compare effortlessly.',
    commonMistakes: [
      {
        mistake: 'Putting `color = "blue"` INSIDE `aes(color = "blue")`.',
        why: 'Inside `aes()`, ggplot2 thinks `"blue"` is a data category name and colors dots salmon-red with a legend labeled `"blue"`!',
        fix: 'Put fixed visual constants OUTSIDE `aes()`: `geom_point(color = "blue")`. Put column mappings INSIDE `aes(color = region)`.',
      },
      {
        mistake: 'Using `|>` pipe instead of `+` between `ggplot2` layers.',
        why: 'ggplot2 layers combine with `+`, whereas `|>` feeds data into `ggplot()`.',
        fix: 'Pipe data into `ggplot()`, then connect layers with `+`.',
      },
    ],
    bestPractices: [
      'Put column names inside `aes()`, and fixed sizes/colors (`alpha = 0.7`) outside `aes()`.',
      'Use `geom_bar()` when ggplot should count rows for you, and `geom_col()` when you already have a height column.',
    ],
    summary:
      '`ggplot2` builds charts layer-by-layer using `ggplot(data, aes(...)) + geom_*()`. Mastering `aes()` vs fixed properties unlocks scatter, bar, box, line, histogram, and density graphics.',
    knowledgeCheck: [
      {
        question: 'If you want EVERY point in a scatter plot to be dark blue regardless of any column, where should `color = "darkblue"` go?',
        options: [
          'Inside aes(color = "darkblue")',
          'Inside geom_point(color = "darkblue") outside aes()',
          'Inside data.frame()',
          'Inside summary()',
        ],
        correctIndex: 1,
        explanation: 'Fixed visual properties not mapped to a dataset column belong directly inside geom_*() outside aes().',
      },
    ],
    exercises: [
      {
        prompt: 'Write a `ggplot2` command to draw a histogram of `Petal.Length` from `iris`, filled by `Species` with `bins = 20`.',
        hint: 'Map fill = Species inside aes(), and set bins = 20 inside geom_histogram().',
        solution: 'ggplot(iris, aes(x = Petal.Length, fill = Species)) +\n  geom_histogram(bins = 20, alpha = 0.6, position = "identity")',
      },
    ],
    furtherLearning: ['Next lesson: Faceting, Themes, Colors, Labels, and Interactive Dashboards.'],
  },
  {
    id: 'm09-l03',
    moduleId: 'm09',
    order: 3,
    duration: '45 min',
    title: 'Faceting, Themes, Colors, Labels, and Interactive Plots',
    objectives: [
      'Split cluttered multi-group charts into clean small multiples using facet_wrap() and facet_grid().',
      'Polish typography, titles, subtitles, captions, legends, and colorblind-safe palettes.',
      'Turn static ggplot2 charts into interactive hoverable web graphics with plotly::ggplotly().',
    ],
    introduction:
      'A raw default chart helps you explore data, but sharing findings with teammates, professors, or executives requires clarity, hierarchy, accessible colors, and clear labeling.',
    simpleExplanation:
      'When 8 overlapping lines turn into spaghetti, `facet_wrap(~ region)` splits the chart into 8 neat side-by-side mini-charts sharing the same scale. Adding `labs()`, `theme_minimal()`, and colorblind-friendly `scale_color_viridis_d()` turns a rough draft into a publication-ready graphic. Wrapping that chart in `plotly::ggplotly()` lets viewers hover over dots to read exact values!',
    detailedExplanation:
      '1. Faceting (Small Multiples):\n• `facet_wrap(~ category, ncol = 3)`: Creates one mini-panel per category automatically wrapping rows.\n• `facet_grid(row_var ~ col_var)`: Creates a 2D matrix of panels crossing two variables.\n\n2. Labels & Legends (`labs()` & `theme()`):\n• `labs(title = "...", subtitle = "Key takeaway", x = "...", y = "...", color = "Legend Title", caption = "Source: ...")`\n• Themes: `theme_minimal()`, `theme_light()`, or `theme_classic()` strip heavy gray boxes.\n• Legend position: `theme(legend.position = "bottom")` or `"none"` when labels are obvious.\n\n3. Accessible Color Palettes:\nRoughly 8% of men have red-green color deficiency. Prefer colorblind-safe palettes built right into ggplot2:\n• `scale_color_viridis_d()` / `scale_fill_viridis_d()` (discrete categories)\n• `scale_color_brewer(palette = "Set2")` (ColorBrewer)\n\n4. Interactive Visualization & Dashboards:\nSave any ggplot into a variable `p <- ggplot(...) + ...`, then run `plotly::ggplotly(p)` to enable interactive tooltips, zoom, and series toggling inside RStudio’s Viewer pane, Quarto documents, or Shiny dashboards!',
    whyItMatters:
      'Executive stakeholders judge an entire analysis by the clarity of its charts. Clean titles stating the takeaway, clear axis units, and accessible colors make insights effortless to trust.',
    howItWorks:
      'Facets partition the data frame by category and draw shared coordinate axes across panels; `ggplotly()` translates ggplot2’s underlying coordinate data into an interactive HTML/JavaScript widget.',
    terminology: [
      { term: 'Faceting (Small Multiples)', definition: 'Splitting one chart into a grid of smaller charts, one per subgroup, with aligned scales.' },
      { term: 'labs()', definition: 'Adds title, subtitle, axis labels, legend title, and data source caption.' },
      { term: 'Viridis Palette', definition: 'Perceptually uniform, colorblind-safe color scale built into ggplot2.' },
      { term: 'ggplotly()', definition: 'Function from the plotly package converting static ggplot2 graphics into interactive hoverable charts.' },
    ],
    syntax: 'p <- ggplot(df, aes(x, y, color = grp)) +\n  geom_point() +\n  facet_wrap(~ grp) +\n  scale_color_viridis_d() +\n  labs(title = "...", subtitle = "...", caption = "Source: ...") +\n  theme_minimal()\nplotly::ggplotly(p)',
    codeExamples: [
      {
        title: 'Publication-Grade Faceted Chart + Interactive Plotly Upgrade',
        code: `library(ggplot2)\n\np <- ggplot(mpg, aes(x = displ, y = hwy, color = drv)) +\n  geom_point(alpha = 0.75, size = 2.2) +\n  facet_wrap(~ drv, labeller = labeller(drv = c("4" = "4-Wheel", "f" = "Front", "r" = "Rear"))) +\n  scale_color_viridis_d(end = 0.85) +\n  labs(\n    title = "Larger Engines Reduce Highway Fuel Economy Across All Drivetrains",\n    subtitle = "Comparison of 234 vehicle models by drivetrain layout",\n    x = "Engine Displacement (Liters)",\n    y = "Highway MPG",\n    caption = "Source: EPA mpg dataset"\n  ) +\n  theme_minimal(base_size = 12) +\n  theme(legend.position = "none")\n\nprint(p)\n# Convert to interactive hoverable chart:\n# plotly::ggplotly(p)`,
        lineByLine: [
          { line: 'facet_wrap(~ drv, ...)', explanation: 'Splits the scatter plot into 3 clear side-by-side drivetrain panels with readable labels.' },
          { line: 'scale_color_viridis_d(end = 0.85)', explanation: 'Applies a clean, colorblind-safe discrete palette.' },
          { line: 'labs(title = ..., subtitle = ..., caption = ...)', explanation: 'Leads with an active takeaway headline, units, and source credit.' },
          { line: 'theme_minimal() + theme(legend.position = "none")', explanation: 'Removes background clutter and drops the redundant legend since facets already label each group.' },
          { line: 'plotly::ggplotly(p)', explanation: 'Upgrades the static graphic into an interactive dashboard chart with tooltips.' },
        ],
        expectedOutput: `Displays a 3-panel faceted scatter plot with crisp typography and zero overlapping clutter.`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Checklist for Publication-Ready Charts',
      headers: ['Element', 'Good Practice', 'Avoid'],
      rows: [
        ['Title', 'State the key insight ("Sales rose 18% in Q4")', 'Vague labels ("Chart 1")'],
        ['Axes', 'Include exact measurement units ("Revenue ($ USD)")', 'Raw column names ("rev_usd_01")'],
        ['Colors', 'Viridis or ColorBrewer palettes (max 5–6 hues)', 'Default rainbow or red/green pairings'],
        ['Clutter', 'facet_wrap() when 4+ groups overlap', 'Cramming 12 lines on one crowded panel'],
      ],
    },
    realWorldApplication:
      'Product analytics teams embed `ggplotly()` charts inside weekly Quarto reports so managers can hover over daily retention points without asking analysts to export raw tables.',
    commonMistakes: [
      {
        mistake: 'Leaving `theme_minimal()` BEFORE a custom `theme()` override—wait, that is right; putting `theme_minimal()` AFTER `theme(legend.position = "none")` wipes out your legend setting!',
        why: 'Complete themes like `theme_minimal()` reset all theme elements.',
        fix: 'Always put `theme_minimal()` first, and custom `theme(...)` tweaks AFTER it.',
      },
    ],
    bestPractices: [
      'Always place `theme_minimal()` before custom `theme(...)` adjustments.',
      'Drop redundant legends when facets or direct labels already identify every group.',
    ],
    summary:
      'Facets declutter overlapping groups, `labs()` and `theme_minimal()` sharpen communication, viridis palettes protect colorblind accessibility, and `ggplotly()` brings charts to life interactively.',
    knowledgeCheck: [
      {
        question: 'If you write `theme(legend.position = "bottom") + theme_minimal()`, why does the legend jump back to the right?',
        options: [
          'ggplot2 ignores theme_minimal()',
          'theme_minimal() resets all theme defaults and overwrites earlier theme() tweaks',
          'Legends cannot sit at the bottom',
          'You need plotly first',
        ],
        correctIndex: 1,
        explanation: 'Complete themes reset theme defaults, so always call theme_minimal() first and custom theme() tweaks afterward.',
      },
    ],
    exercises: [
      {
        prompt: 'Write the `labs()` and theme layers to add a title `"Exam Score Trend"`, x-axis `"Study Hours"`, and bottom legend using `theme_minimal()`.',
        hint: 'Call theme_minimal() before theme(legend.position = "bottom").',
        solution: 'labs(title = "Exam Score Trend", x = "Study Hours") +\n  theme_minimal() +\n  theme(legend.position = "bottom")',
      },
    ],
    furtherLearning: ['Next Module: Mathematics, Statistics and Probability in R!'],
  },
];
