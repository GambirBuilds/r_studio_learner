export const PART2_LESSONS = [
  {
    id: 'm04-l01',
    moduleId: 'm04',
    order: 1,
    duration: '30 min',
    title: 'R Syntax, Comments, Variables, and Assignment Operators',
    objectives: [
      'Write clean R syntax using comments, variables, and the <- assignment operator.',
      'Understand valid variable naming rules and case sensitivity.',
      'Print output cleanly with print() and cat(), and accept user input with readline().',
    ],
    introduction:
      'Every programming language has grammar rules called syntax. Luckily, R’s core syntax is friendly and readable. In this lesson, you will write your first real program using variables, comments, printing, and user input.',
    simpleExplanation:
      'Think of a variable like a labeled storage box on your desk. You write a name on the outside (such as `total_sales`), and put a value inside (`500`). The arrow symbol `<-` means "put the value on the right into the box named on the left". Whenever you type `total_sales` later, R opens that box and retrieves `500`.',
    detailedExplanation:
      'In R, the standard assignment operator is `<-` (a less-than sign followed by a hyphen, looking like a left-pointing arrow). While `=` also works for top-level assignment, the R community strongly prefers `<-` so it stays distinct from `=` inside function arguments like `round(x, digits = 2)`.\n\nVariable Naming Rules:\n• Must start with a letter or a dot (if starting with a dot, the second character cannot be a number).\n• Can contain letters, numbers, underscores `_`, and periods `.`.\n• Cannot contain spaces or special symbols like `-`, `@`, or `$`.\n• Case-sensitive: `age`, `Age`, and `AGE` are three completely separate variables!\n• Avoid overwriting reserved words (`if`, `else`, `TRUE`, `mean`, `c`).\n\nOutput and Input:\n• `print(x)` prints an R object in standard `[1]` format.\n• `cat("Hello", name, "\\n")` joins text smoothly without `[1]` or quotes—great for friendly messages.\n• `readline(prompt = "Enter your name: ")` pauses an interactive Console session to ask the user for text input.',
    whyItMatters:
      'Variables prevent repeating raw numbers throughout a script. If tax rate changes from 7% to 8%, you update one `tax_rate <- 0.08` variable at the top instead of hunting through 40 formulas.',
    howItWorks:
      'When R sees `score <- 95`, it reserves a spot in RAM, stores `95`, and registers the label `score` in your Global Environment. Assigning a new value to `score` later cleanly replaces the old value inside that box.',
    terminology: [
      { term: 'Syntax', definition: 'The grammar and punctuation rules that valid R code must follow.' },
      { term: 'Variable', definition: 'A named container in memory holding a value or dataset for reuse.' },
      { term: 'Assignment Operator (<-)', definition: 'Stores the value on the right side into the variable name on the left side.' },
      { term: 'Snake Case (my_var)', definition: 'Naming style separating lowercase words with underscores—clean and widely used in R.' },
    ],
    syntax: 'variable_name <- value\nprint(variable_name)\ncat("Label:", variable_name, "\\n")\nuser_text <- readline(prompt = "Question: ")',
    codeExamples: [
      {
        title: 'Variables, Calculations, and Formatted Console Messages',
        code: `# Store learner info and score\nlearner_name <- "Daniel"\nquiz_correct <- 18\nquiz_total <- 20\n\n# Compute percentage\npercentage <- (quiz_correct / quiz_total) * 100\n\n# Print cleanly\nprint(percentage)\ncat("Congratulations", learner_name, "- you scored", percentage, "%!\\n")`,
        lineByLine: [
          { line: 'learner_name <- "Daniel"', explanation: 'Stores text "Daniel" inside a variable called learner_name.' },
          { line: 'quiz_correct <- 18', explanation: 'Stores the number 18.' },
          { line: 'quiz_total <- 20', explanation: 'Stores the total number of questions (20).' },
          { line: 'percentage <- (quiz_correct / quiz_total) * 100', explanation: 'Divides 18 by 20 (0.9), multiplies by 100, and stores 90 in percentage.' },
          { line: 'print(percentage)', explanation: 'Displays [1] 90 in standard R vector format.' },
          { line: 'cat("Congratulations", learner_name, "- you scored", percentage, "%!\\n")', explanation: 'Joins text and variables cleanly without quotes, ending with a newline \\n.' },
        ],
        expectedOutput: `[1] 90\nCongratulations Daniel - you scored 90 %!`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Valid vs Invalid Variable Names in R',
      headers: ['Candidate Name', 'Valid?', 'Reason'],
      rows: [
        ['student_score', 'Yes', 'Letters and underscore in clean snake_case'],
        ['sales_2026', 'Yes', 'Numbers allowed after the first character'],
        ['2026_sales', 'No', 'Cannot start with a digit'],
        ['total revenue', 'No', 'Spaces are not allowed inside variable names'],
        ['net-profit', 'No', 'Hyphen is read as a minus sign (net minus profit)'],
      ],
    },
    realWorldApplication:
      'In financial modeling scripts, analysts define assumptions like `inflation_rate <- 0.032` and `discount_factor <- 0.07` at line 1 so scenario testing takes two seconds.',
    commonMistakes: [
      {
        mistake: 'Forgetting quotes around text like `name <- Maya`.',
        why: 'Without quotes, R thinks Maya is another variable box and fails with "object Maya not found".',
        fix: 'Always wrap literal text in quotes: `name <- "Maya"`.',
      },
    ],
    bestPractices: [
      'Use descriptive lowercase snake_case names (`monthly_revenue` instead of `x1`).',
      'Use `<-` for variable assignment and `=` for naming arguments inside functions.',
    ],
    summary:
      'Variables store values using `<-`, comments start with `#`, `print()` and `cat()` display output, and descriptive snake_case names keep your programs readable.',
    knowledgeCheck: [
      {
        question: 'Which of the following is a valid variable name in R?',
        options: ['1st_score', 'total-sales', 'monthly_avg_2', 'student score'],
        correctIndex: 2,
        explanation: 'monthly_avg_2 starts with a letter and uses only letters, underscores, and digits.',
      },
    ],
    exercises: [
      {
        prompt: 'Write 4 lines of R code that store a product price (49.99) and quantity (3), compute `total_cost`, and display it with `cat()`.',
        hint: 'Multiply price * quantity and pass the result to cat().',
        solution: 'price <- 49.99\nqty <- 3\ntotal_cost <- price * qty\ncat("Total cost:", total_cost, "\\n")',
      },
    ],
    furtherLearning: ['Next lesson: Data Types and Type Conversion in R.'],
  },
  {
    id: 'm04-l02',
    moduleId: 'm04',
    order: 2,
    duration: '35 min',
    title: 'Data Types and Type Conversion in R',
    objectives: [
      'Differentiate all five atomic data types: numeric, integer, character, logical, and complex.',
      'Inspect any object’s type using class() and typeof().',
      'Convert safely between types using as.numeric(), as.character(), as.integer(), and as.logical().',
    ],
    introduction:
      'Imagine trying to calculate the average of the words "apple" and "banana"—it makes no mathematical sense! R keeps track of what kind of information sits inside every variable so it knows which operations are valid.',
    simpleExplanation:
      'R classifies basic single values into five core types: Numeric (regular numbers with or without decimals like 3.14 or 42), Integer (strict whole numbers written with an L like 42L), Character (text inside quotes like "Hello"), Logical (TRUE or FALSE answers), and Complex (mathematical imaginary numbers like 3 + 2i).',
    detailedExplanation:
      'Understanding R’s core data types prevents subtle spreadsheet bugs:\n1. Numeric (double): Default type for numbers (`10`, `98.6`, `-4.2`). Supports full decimal math.\n2. Integer: Exact whole numbers denoted with a capital `L` suffix (`5L`, `100L`). Used to save memory or represent counts.\n3. Character: Any text wrapped in `"..."` or `\'...\'`. Even `"123"` inside quotes is text, NOT a number—you cannot add `"123" + 1` until converted!\n4. Logical (boolean): Only `TRUE` or `FALSE` (always ALL CAPS in R). Crucial for filtering rows and conditional logic.\n5. Complex: Numbers with an imaginary component `i` (`2 + 3i`), used in engineering or signal processing.\n\nChecking & Converting Types:\n• `class(x)` tells you the high-level R class (`"numeric"`, `"character"`, `"logical"`).\n• `is.numeric(x)`, `is.character(x)` return `TRUE` or `FALSE`.\n• `as.numeric("45.5")` converts numeric text into real math numbers (`45.5`). If text contains letters like `"abc"`, `as.numeric("abc")` turns into `NA` (missing) with a warning!',
    whyItMatters:
      'When importing messy CSV files, a single typo like `"N/A"` in a price column forces R to treat the entire column as Character text. Converting types cleanly fixes calculations immediately.',
    howItWorks:
      'Every value carries an internal metadata tag describing its storage mode (`typeof()`) and behavior class (`class()`). Conversion functions (`as.*`) create a new copy transformed into the requested type.',
    terminology: [
      { term: 'Numeric (Double)', definition: 'R’s default floating-point number type supporting decimals.' },
      { term: 'Integer (L)', definition: 'Strict whole-number storage type created with an L suffix, e.g., 25L.' },
      { term: 'Character (String)', definition: 'Text data enclosed in single or double quotation marks.' },
      { term: 'Logical', definition: 'Boolean truth values: strictly TRUE or FALSE.' },
      { term: 'Type Coercion', definition: 'Converting data from one type to another explicitly (as.numeric) or implicitly.' },
    ],
    syntax: 'class(x)          # Check type\nas.numeric("42")  # Convert text to number\nas.character(42)  # Convert number to text\nas.logical(1)     # 1 -> TRUE, 0 -> FALSE',
    codeExamples: [
      {
        title: 'Inspecting and Converting All Five Core Data Types',
        code: `num_val <- 19.5\nint_val <- 10L\ntext_val <- "250"\nflag_val <- TRUE\ncomp_val <- 3 + 4i\n\nclass(num_val)\nclass(int_val)\nclass(text_val)\nclass(flag_val)\nclass(comp_val)\n\n# Convert character "250" to numeric so we can add 50\nparsed_num <- as.numeric(text_val)\nparsed_num + 50`,
        lineByLine: [
          { line: 'num_val <- 19.5', explanation: 'Creates a standard numeric (double) value.' },
          { line: 'int_val <- 10L', explanation: 'The L suffix tells R to store 10 strictly as an integer.' },
          { line: 'text_val <- "250"', explanation: 'Quotes make "250" a character string, not a math number.' },
          { line: 'flag_val <- TRUE', explanation: 'Stores a logical boolean value.' },
          { line: 'comp_val <- 3 + 4i', explanation: 'Creates a complex number with imaginary unit i.' },
          { line: 'parsed_num <- as.numeric(text_val)', explanation: 'Converts "250" into the numeric value 250.' },
          { line: 'parsed_num + 50', explanation: 'Adds 50 to get 300.' },
        ],
        expectedOutput: `[1] "numeric"\n[1] "integer"\n[1] "character"\n[1] "logical"\n[1] "complex"\n[1] 300`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'The 5 Atomic Data Types in R',
      headers: ['Data Type', 'Example Value', 'class() Result', 'Common Use'],
      rows: [
        ['Numeric', '3.14, 42, -7.5', '"numeric"', 'Prices, heights, temperatures, averages'],
        ['Integer', '5L, 100L', '"integer"', 'Exact counts, loop indices, IDs'],
        ['Character', '"Seattle", "A+"', '"character"', 'Names, categories, file paths'],
        ['Logical', 'TRUE, FALSE', '"logical"', 'Filters, pass/fail flags, conditions'],
        ['Complex', '2 + 3i', '"complex"', 'Signal processing, engineering math'],
      ],
    },
    realWorldApplication:
      'In e-commerce datasets, ZIP codes like `"02138"` must stay `character`—if converted to `numeric`, R drops the leading zero and turns `"02138"` into `2138`!',
    commonMistakes: [
      {
        mistake: 'Writing `true` or `True` instead of `TRUE`.',
        why: 'R only recognizes all-uppercase `TRUE` and `FALSE` as logical values.',
        fix: 'Always capitalize `TRUE` and `FALSE` completely.',
      },
      {
        mistake: 'Trying to sum a character vector like `sum(c("10", "20"))`.',
        why: 'R refuses to do math on character text.',
        fix: 'Convert first with `sum(as.numeric(c("10", "20")))`.',
      },
    ],
    bestPractices: [
      'Always check `class()` or `str()` on newly loaded columns before calculating averages.',
      'Keep IDs and postal codes as character strings so leading zeros are preserved.',
    ],
    summary:
      'R stores values as numeric, integer, character, logical, or complex types. Use `class()` to inspect types and `as.numeric()` / `as.character()` to convert deliberately.',
    knowledgeCheck: [
      {
        question: 'What does `class("99.5")` return in R?',
        options: ['"numeric"', '"integer"', '"character"', '"logical"'],
        correctIndex: 2,
        explanation: 'Anything wrapped in quotation marks—even digits—is stored as "character" text.',
      },
    ],
    exercises: [
      {
        prompt: 'Write code that converts `"12.5"` into a number, multiplies it by `4`, and checks the resulting `class()`.',
        hint: 'Use as.numeric("12.5").',
        solution: 'val <- as.numeric("12.5") * 4\nprint(val)\nclass(val)',
      },
    ],
    furtherLearning: ['Next lesson: Arithmetic, Comparison, and Logical Operators + Operator Precedence.'],
  },
  {
    id: 'm04-l03',
    moduleId: 'm04',
    order: 3,
    duration: '35 min',
    title: 'Arithmetic, Comparison, and Logical Operators + Precedence',
    objectives: [
      'Perform calculations using R’s arithmetic operators (+, -, *, /, ^, %%, %/%).',
      'Ask true/false questions using comparison operators (==, !=, <, >, <=, >=).',
      'Combine rules with logical operators (&, |, !) and understand operator precedence.',
    ],
    introduction:
      'Operators are the verbs of math and logic in programming. Once you know how to combine arithmetic, comparisons, and logical checks, you can ask R sophisticated questions like "Show me customers who spent over $100 AND live in Canada."',
    simpleExplanation:
      'Arithmetic operators do math (`+`, `-`, `*`, `/`). Comparison operators ask yes/no questions (`>` asks "is left greater than right?", `==` asks "are both sides equal?"). Logical operators join multiple yes/no questions together (`&` means AND, `|` means OR, `!` means NOT).',
    detailedExplanation:
      '1. Arithmetic Operators:\n• `+`, `-`, `*`, `/`: Addition, subtraction, multiplication, division.\n• `^` or `**`: Exponent (power), e.g., `2 ^ 3` gives `8`.\n• `%%`: Modulo (remainder after division), e.g., `10 %% 3` is `1` (great for checking even/odd numbers: `x %% 2 == 0`).\n• `%/%`: Integer division (whole times divided), e.g., `10 %/% 3` is `3`.\n\n2. Comparison Operators (always return `TRUE` or `FALSE`):\n• `==`: Equal to (NOTE TWO equals signs! A single `=` assigns or passes arguments).\n• `!=`: Not equal to.\n• `<`, `>`, `<=`, `>=`: Less than, greater than, less/equal, greater/equal.\n\n3. Logical Operators:\n• `&`: Element-wise AND (`TRUE` only if BOTH sides are `TRUE`).\n• `|`: Element-wise OR (`TRUE` if AT LEAST ONE side is `TRUE`).\n• `!`: NOT (flips `TRUE` to `FALSE` and `FALSE` to `TRUE`).\n• `&&` and `||`: Scalar short-circuit AND/OR for single values inside `if()` statements.\n\n4. Operator Precedence (Order of Operations):\nR follows standard math order: Parentheses `()` first, then Exponents `^`, then Multiplication/Division `* / %% %/%`, then Addition/Subtraction `+ -`, then Comparisons `== < >`, then NOT `!`, then AND `&`, then OR `|`. When in doubt, use parentheses `()`—they make your intention crystal clear!',
    whyItMatters:
      'Every data filter—whether finding abnormal blood pressure readings or high-value orders—is built directly out of comparison and logical operators.',
    howItWorks:
      'R evaluates expressions according to precedence rules. For example, in `score >= 80 & attendance >= 90`, R first evaluates both `>=` comparisons into `TRUE`/`FALSE`, and finally combines them with `&`.',
    terminology: [
      { term: 'Modulo (%%)', definition: 'Returns the remainder of a division (e.g., 7 %% 2 equals 1).' },
      { term: 'Equality Operator (==)', definition: 'Tests whether two values are equal, returning TRUE or FALSE.' },
      { term: 'Operator Precedence', definition: 'The priority order in which R evaluates combined operators in one expression.' },
    ],
    syntax: 'a + b * c        # * runs before +\n(a + b) * c      # () overrides precedence\nx == 10 & y > 5  # Both comparisons must be TRUE',
    codeExamples: [
      {
        title: 'Testing Precedence, Modulo, and Eligibility Logic',
        code: `# Precedence example\n2 + 3 * 4       # 14 (multiplication first)\n(2 + 3) * 4     # 20 (parentheses first)\n\n# Remainder & integer division\n17 %% 5         # Remainder is 2\n17 %/% 5        # Whole groups of 5 is 3\n\n# Scholarship eligibility check\ngpa <- 3.8\ncredits <- 28\neligible <- (gpa >= 3.5) & (credits >= 24)\nprint(eligible)`,
        lineByLine: [
          { line: '2 + 3 * 4', explanation: 'Multiplies 3 * 4 = 12 first, then adds 2 -> 14.' },
          { line: '(2 + 3) * 4', explanation: 'Parentheses force 2 + 3 = 5 first, then * 4 -> 20.' },
          { line: '17 %% 5', explanation: '5 goes into 17 three times (15) with remainder 2.' },
          { line: '17 %/% 5', explanation: 'Whole-number quotient of 17 divided by 5 is 3.' },
          { line: 'eligible <- (gpa >= 3.5) & (credits >= 24)', explanation: 'Checks both conditions; since both are TRUE, eligible becomes TRUE.' },
        ],
        expectedOutput: `[1] 14\n[1] 20\n[1] 2\n[1] 3\n[1] TRUE`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Logical Truth Table (&, |, !)',
      headers: ['A', 'B', 'A & B (AND)', 'A | B (OR)', '!A (NOT A)'],
      rows: [
        ['TRUE', 'TRUE', 'TRUE', 'TRUE', 'FALSE'],
        ['TRUE', 'FALSE', 'FALSE', 'TRUE', 'FALSE'],
        ['FALSE', 'TRUE', 'FALSE', 'TRUE', 'TRUE'],
        ['FALSE', 'FALSE', 'FALSE', 'FALSE', 'TRUE'],
      ],
    },
    realWorldApplication:
      'Hospital triage scripts check `(heart_rate > 120) | (oxygen_sat < 90)` to flag urgent patient alerts automatically.',
    commonMistakes: [
      {
        mistake: 'Using single `=` when testing equality, like `if (x = 5)`.',
        why: 'Single `=` means assignment, causing a syntax error inside conditions.',
        fix: 'Always use double equals `==` when asking "is this equal to?".',
      },
      {
        mistake: 'Writing `10 < x < 20` like in math textbooks.',
        why: 'R does not support chained inequalities in that syntax.',
        fix: 'Write `(x > 10) & (x < 20)` explicitly.',
      },
    ],
    bestPractices: [
      'Wrap compound math or logic clauses in parentheses `()` so any reader sees the order instantly.',
    ],
    summary:
      'R provides arithmetic (`+ - * / ^ %% %/%`), comparison (`== != < > <= >=`), and logical (`& | !`) operators governed by strict precedence rules.',
    knowledgeCheck: [
      {
        question: 'What is the result of `14 %% 4` in R?',
        options: ['3.5', '3', '2', '0'],
        correctIndex: 2,
        explanation: '%% returns the division remainder: 4 × 3 = 12, leaving a remainder of 2.',
      },
    ],
    exercises: [
      {
        prompt: 'Write an R logical expression checking whether `temp` is between 65 and 75 inclusive (65 <= temp <= 75).',
        hint: 'Split it into two comparisons joined by &.',
        solution: '(temp >= 65) & (temp <= 75)',
      },
    ],
    furtherLearning: ['Next Module: Data Structures in R — Vectors, Matrices, Arrays, Lists, Factors, and Data Frames!'],
  },
  {
    id: 'm05-l01',
    moduleId: 'm05',
    order: 1,
    duration: '35 min',
    title: 'Vectors: Creating, Indexing, and Vectorized Operations',
    objectives: [
      'Explain why vectors are the fundamental building block of R.',
      'Create vectors with c(), colon operator :, and seq().',
      'Access elements using 1-based indexing and perform fast vectorized calculations.',
    ],
    introduction:
      'If you master only one idea from early R programming, make it the vector. Even a single number like `x <- 5` in R is actually a vector of length 1! Understanding vectors unlocks everything from columns in spreadsheets to fast statistics.',
    simpleExplanation:
      'A vector is an ordered row of items that all share the SAME type (for example, all numbers or all text strings). Think of an egg carton where every slot holds one item of the same kind, numbered Slot 1, Slot 2, Slot 3, and so on.',
    detailedExplanation:
      'Creating Vectors:\n• `c(10, 20, 30)`: The `c()` function stands for "combine" (or concatenate) and glues values together into one vector.\n• `1:10`: Generates whole numbers from 1 to 10.\n• `seq(from = 0, to = 100, by = 25)`: Creates evenly spaced sequences (`0, 25, 50, 75, 100`).\n• `rep("Yes", times = 4)`: Repeats a value.\n\nHomogeneity Rule:\nEvery element inside one atomic vector must be the same type. If you mix types like `c(1, "apple", TRUE)`, R automatically coerces everything into character text (`"1"`, `"apple"`, `"TRUE"`).\n\n1-Based Indexing (Crucial!):\nUnlike Python or JavaScript (which start counting at 0), R starts counting at **1**! Use square brackets `[]`:\n• `prices[1]` -> first item\n• `prices[c(1, 3)]` -> items 1 and 3\n• `prices[-2]` -> everything EXCEPT item 2\n• `prices[prices > 20]` -> logical filtering: only items above 20!\n\nVectorized Operations:\nIn R, multiplying `prices * 1.1` automatically multiplies EVERY item in the vector at once—no loop needed!',
    whyItMatters:
      'Every column in an R data frame is a vector. Learning vector indexing and vectorized math means you can transform entire columns of 100,000 numbers in one single line.',
    howItWorks:
      'Under the hood, R stores vectors in contiguous blocks of memory and runs C-compiled vectorized math across all slots simultaneously, which is far faster than processing one item at a time.',
    terminology: [
      { term: 'Vector', definition: 'A one-dimensional ordered sequence of elements of the same atomic data type.' },
      { term: 'c()', definition: 'Combine function used to assemble individual values into a vector.' },
      { term: '1-Based Indexing', definition: 'R’s rule that the very first position in any vector is index [1].' },
      { term: 'Vectorization', definition: 'Applying an operation to every element of a vector simultaneously in one statement.' },
    ],
    syntax: 'v <- c(10, 20, 30, 40)\nv[1]          # First element (10)\nv[-1]         # All except first\nv[v > 20]     # Elements greater than 20\nv * 2         # Multiply every element by 2',
    codeExamples: [
      {
        title: 'Creating, Slicing, and Filtering a Temperature Vector',
        code: `# Daily Celsius temperatures for 5 days\ntemps_c <- c(18, 22, 25, 19, 28)\n\n# Access Day 1 and Day 3\ntemps_c[c(1, 3)]\n\n# Exclude Day 2\ntemps_c[-2]\n\n# Keep only warm days (> 20 C)\ntemps_c[temps_c > 20]\n\n# Convert ALL days to Fahrenheit in one vectorized line\ntemps_f <- (temps_c * 9 / 5) + 32\nprint(temps_f)`,
        lineByLine: [
          { line: 'temps_c <- c(18, 22, 25, 19, 28)', explanation: 'Combines 5 numeric values into a vector named temps_c.' },
          { line: 'temps_c[c(1, 3)]', explanation: 'Retrieves positions 1 (18) and 3 (25).' },
          { line: 'temps_c[-2]', explanation: 'Returns all values except position 2 (22).' },
          { line: 'temps_c[temps_c > 20]', explanation: 'Evaluates which items exceed 20 and keeps 22, 25, 28.' },
          { line: 'temps_f <- (temps_c * 9 / 5) + 32', explanation: 'Applies the conversion formula to all 5 numbers simultaneously.' },
        ],
        expectedOutput: `[1] 18 25\n[1] 18 25 19 28\n[1] 22 25 28\n[1] 64.4 71.6 77.0 66.2 82.4`,
      },
    ],
    visual: {
      type: 'vector_boxes',
      caption: 'How 1-Based Vector Indexing Works on temps_c',
      items: [
        { index: '[1]', value: '18' },
        { index: '[2]', value: '22' },
        { index: '[3]', value: '25' },
        { index: '[4]', value: '19' },
        { index: '[5]', value: '28' },
      ],
    },
    realWorldApplication:
      'Marketing analysts filter email open rates (`rates[rates > 0.25]`) and apply currency conversions across 50,000 order prices (`usd * 0.92`) using vectorized math.',
    commonMistakes: [
      {
        mistake: 'Writing `temps_c[0]` expecting the first item.',
        why: 'R starts indexing at 1, not 0. `temps_c[0]` returns `numeric(0)` (empty)!',
        fix: 'Use `temps_c[1]` for the first element.',
      },
      {
        mistake: 'Forgetting `c()` and writing `x <- (1, 2, 3)`.',
        why: 'Parentheses alone are not valid syntax for listing items.',
        fix: 'Always write `x <- c(1, 2, 3)`.',
      },
    ],
    bestPractices: [
      'Check `length(v)` to verify how many items a vector holds.',
      'Prefer vectorized expressions (`v * 2`) over `for` loops whenever possible.',
    ],
    summary:
      'Vectors store homogeneous sequences via `c()`, index starting at `[1]`, filter cleanly with logical brackets `v[v > 10]`, and run vectorized math across all elements at once.',
    knowledgeCheck: [
      {
        question: 'Given `scores <- c(10, 20, 30, 40)`, what does `scores[-3]` return?',
        options: ['30', '10 20 40', '40 30 20 10', 'An error'],
        correctIndex: 1,
        explanation: 'A negative index in R drops that position: removing the 3rd element (30) leaves 10, 20, 40.',
      },
    ],
    exercises: [
      {
        prompt: 'Create a vector `ages <- c(14, 21, 17, 30, 25)` and write one expression to extract only ages 18 or older.',
        hint: 'Use logical indexing inside square brackets.',
        solution: 'ages <- c(14, 21, 17, 30, 25)\nages[ages >= 18]',
      },
    ],
    furtherLearning: ['Next lesson: Matrices, Arrays, and Lists (Including Nested Lists).'],
  },
  {
    id: 'm05-l02',
    moduleId: 'm05',
    order: 2,
    duration: '35 min',
    title: 'Matrices, Arrays, and Lists (Including Nested Lists)',
    objectives: [
      'Build 2D numeric grids with matrix() and inspect dim(), nrow(), and ncol().',
      'Understand multi-dimensional arrays() and matrix multiplication (%*%).',
      'Create flexible heterogeneous lists and access elements in nested lists using [[]] and $.',
    ],
    introduction:
      'A vector is a single line of values. What if your data forms a grid (like rows and columns of test scores), a 3D cube, or a bundle mixing text, numbers, and tables together? That is where matrices, arrays, and lists step in.',
    simpleExplanation:
      'A matrix is a 2D grid (rows × columns) where EVERY cell must be the same type (usually all numbers). An array extends a matrix into 3 or more dimensions (like stacked monthly spreadsheets). A list is a backpack that can hold completely different things side by side—a single word, a numeric vector, a matrix, and even another smaller backpack (nested list)!',
    detailedExplanation:
      '1. Matrices (`matrix()`):\n`m <- matrix(1:6, nrow = 2, ncol = 3)` creates 2 rows and 3 columns. Note R fills matrices column-by-column by default unless you specify `byrow = TRUE`.\n• Access element at row 1, column 2: `m[1, 2]`.\n• Access whole row 1: `m[1, ]` (leave column blank).\n• Access whole column 2: `m[, 2]`.\n• Element-wise multiplication uses `m * m`, whereas true linear-algebra matrix multiplication uses `m %*% n`.\n\n2. Arrays (`array()`):\n`arr <- array(1:12, dim = c(2, 3, 2))` creates two 2×3 grids stacked together (3 dimensions). Access with `arr[row, col, layer]`.\n\n3. Lists (`list()`) and Nested Lists:\nUnlike vectors and matrices, lists allow mixed types! For example:\n`profile <- list(name = "Amina", scores = c(88, 92), meta = list(year = 2026, active = TRUE))`\nCrucial distinction:\n• `profile[1]` (single brackets) returns a **mini-list** containing the first slot.\n• `profile[[1]]` or `profile$name` (double brackets or dollar sign) extracts the **actual contents** (`"Amina"`).\n• For nested lists, chain them: `profile$meta$year` returns `2026`.',
    whyItMatters:
      'Almost every statistical model output in R (like linear regression `lm()`) is returned behind the scenes as a named list! Knowing `$` and `[[]]` lets you pull out coefficients, p-values, and residuals directly.',
    howItWorks:
      'Matrices and arrays are stored as vectors with an attached `dim` attribute specifying rows/columns/layers. Lists store pointers to independent R objects, which is why each slot can hold any length or type.',
    terminology: [
      { term: 'Matrix', definition: 'A 2-dimensional rectangular grid where every cell shares the same data type.' },
      { term: 'Array', definition: 'A homogeneous data structure with 2, 3, or more dimensions.' },
      { term: 'List', definition: 'An ordered collection capable of holding mixed data types and varying lengths.' },
      { term: 'Nested List', definition: 'A list stored inside another list, accessed by chaining $ or [[]].' },
    ],
    syntax: 'm <- matrix(1:6, nrow = 2, byrow = TRUE)\nm[1, 2]           # Row 1, Col 2\nlst <- list(id = 1, tags = c("R", "Stats"), info = list(level = 2))\nlst$info$level    # Access nested item',
    codeExamples: [
      {
        title: 'Working with a Matrix and a Nested List',
        code: `# 2x3 matrix filled row by row\ngrid <- matrix(c(10, 20, 30, 40, 50, 60), nrow = 2, byrow = TRUE)\ndim(grid)\ngrid[2, 3]        # Row 2, Column 3\n\n# Nested list holding mixed learner data\nstudent <- list(\n  name = "Lucas",\n  grades = c(85, 90, 94),\n  details = list(cohort = "Spring", certified = TRUE)\n)\n\nstudent$name\nstudent$grades[2]\nstudent$details$cohort`,
        lineByLine: [
          { line: 'grid <- matrix(..., nrow = 2, byrow = TRUE)', explanation: 'Creates a 2-row, 3-column matrix filling across rows first.' },
          { line: 'dim(grid)', explanation: 'Returns dimensions: 2 rows, 3 columns.' },
          { line: 'grid[2, 3]', explanation: 'Selects row 2, column 3 (value 60).' },
          { line: 'student <- list(...)', explanation: 'Packs text, a numeric vector, and a nested list into one object.' },
          { line: 'student$details$cohort', explanation: 'Drills into the nested details list to extract "Spring".' },
        ],
        expectedOutput: `[1] 2 3\n[1] 60\n[1] "Lucas"\n[1] 90\n[1] "Spring"`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Indexing Differences: Single Brackets vs Double Brackets vs $',
      headers: ['Syntax', 'Used On', 'What It Returns'],
      rows: [
        ['m[row, col]', 'Matrix', 'Single value or sub-matrix at those coordinates'],
        ['lst[1]', 'List', 'A sub-list wrapper containing element 1'],
        ['lst[[1]]', 'List', 'The raw object stored inside slot 1'],
        ['lst$name', 'Named List', 'The raw object stored under the key "name"'],
      ],
    },
    realWorldApplication:
      'When reading API responses or JSON files via `jsonlite::fromJSON()`, R translates complex nested JSON objects directly into nested lists.',
    commonMistakes: [
      {
        mistake: 'Trying `mean(lst[2])` instead of `mean(lst[[2]])`.',
        why: '`lst[2]` is still a list container, and `mean()` cannot average a list.',
        fix: 'Use double brackets `lst[[2]]` or `$name` to extract the numeric vector inside.',
      },
    ],
    bestPractices: [
      'Always name your list elements (`list(mean = ..., sd = ...)`) so you can use readable `$` access.',
      'Pass `byrow = TRUE` explicitly when building matrices from handwritten rows.',
    ],
    summary:
      'Matrices hold homogeneous 2D grids, arrays extend to 3+ dimensions, and lists (including nested lists) bundle diverse data types accessed via `[[]]` and `$`.',
    knowledgeCheck: [
      {
        question: 'In `profile <- list(user = list(city = "Tokyo"))`, how do you extract `"Tokyo"`?',
        options: ['profile[1]', 'profile$user$city', 'profile[user, city]', 'matrix(profile)'],
        correctIndex: 1,
        explanation: 'Chaining $ (`profile$user$city`) drills into the nested list and extracts the string value.',
      },
    ],
    exercises: [
      {
        prompt: 'Create a 2×2 matrix containing numbers 1 to 4 filled by row, then extract the entire second row.',
        hint: 'Leave the column index blank after the comma: m[2, ].',
        solution: 'm <- matrix(1:4, nrow = 2, byrow = TRUE)\nm[2, ]',
      },
    ],
    furtherLearning: ['Next lesson: Factors, Data Frames, and Tibbles Compared.'],
  },
  {
    id: 'm05-l03',
    moduleId: 'm05',
    order: 3,
    duration: '40 min',
    title: 'Factors, Data Frames, and Tibbles Compared',
    objectives: [
      'Represent categorical variables cleanly using factors and ordered levels.',
      'Create, slice, and modify tabular data frames—the workhorse of R.',
      'Understand modern tidyverse tibbles and choose the right data structure for any task.',
    ],
    introduction:
      'In real life, data rarely arrives as isolated numbers—it arrives as tables with rows representing people, orders, or experiments, and columns representing attributes. In R, tables are stored as Data Frames or Tibbles.',
    simpleExplanation:
      'Think of a Data Frame like an Excel spreadsheet inside R: each column can hold a different type (names as text, ages as numbers, passed as TRUE/FALSE), while every column must have the exact same number of rows. A Factor is R’s special way of storing categories (like "Low", "Medium", "High") in a deliberate order. A Tibble is simply a modernized, friendlier Data Frame from the tidyverse.',
    detailedExplanation:
      '1. Factors (`factor()`):\nIf you sort text categories `"Low"`, `"Medium"`, `"High"` alphabetically, `"High"` comes before `"Low"`! A factor attaches fixed allowed `levels`: `factor(x, levels = c("Low", "Medium", "High"), ordered = TRUE)`. That ensures charts and regression models respect your logical order.\n\n2. Data Frames (`data.frame()`):\nThe classic R table. Behind the scenes, a data frame is a list of equal-length vectors.\n• Access a column as a vector: `df$score` or `df[["score"]]`.\n• Access rows & columns: `df[1:3, c("name", "score")]` (rows before comma, columns after).\n• Add a new column: `df$passed <- df$score >= 70`.\n\n3. Tibbles (`tibble::tibble()`):\nUsed throughout `readr` and `dplyr`. Tibbles improve on base data frames in three practical ways:\n• Printing a large tibble shows only the first 10 rows and columns that fit your screen (instead of flooding your Console with 10,000 lines).\n• Shows column data types (`<chr>`, `<dbl>`, `<lgl>`) right beneath headers.\n• Never unexpectedly converts text strings or partially matches misspelled `$` column names.',
    whyItMatters:
      '90% of your daily work in R—importing CSVs, cleaning columns, plotting with `ggplot2`, and fitting regression models—operates directly on data frames and tibbles.',
    howItWorks:
      'Data frames combine list column flexibility (`df$col`) with matrix coordinate indexing (`df[row, col]`). Factors store integer codes underneath mapped to a lookup table of category labels.',
    terminology: [
      { term: 'Factor', definition: 'A categorical variable storing fixed discrete levels (e.g., "Small", "Medium", "Large").' },
      { term: 'Data Frame', definition: 'R’s core 2D tabular structure where columns are equal-length vectors of potentially different types.' },
      { term: 'Tibble', definition: 'A modern tidyverse data frame with cleaner printing and stricter, safer behavior.' },
    ],
    syntax: 'df <- data.frame(name = c("A", "B"), score = c(80, 95))\ndf$score          # Column as vector\ndf[df$score > 85, ]  # Filter rows\nlevels(my_factor) # Inspect category levels',
    codeExamples: [
      {
        title: 'Creating, Filtering, and Updating a Student Data Frame',
        code: `# Factor with intentional order\npriority <- factor(c("High", "Low", "Medium"),\n                   levels = c("Low", "Medium", "High"),\n                   ordered = TRUE)\nlevels(priority)\n\n# Create a data frame\nstudents <- data.frame(\n  name = c("Nadia", "Omar", "Chloe"),\n  hours = c(5, 2, 8),\n  score = c(88, 64, 95)\n)\n\n# Add a computed column\nstudents$passed <- students$score >= 70\n\n# Filter rows where passed is TRUE\nstudents[students$passed == TRUE, ]`,
        lineByLine: [
          { line: 'priority <- factor(..., ordered = TRUE)', explanation: 'Creates an ordered categorical factor from Low -> Medium -> High.' },
          { line: 'students <- data.frame(...)', explanation: 'Builds a 3-row, 3-column table mixing character and numeric columns.' },
          { line: 'students$passed <- students$score >= 70', explanation: 'Adds a 4th logical column showing TRUE for scores 70+.' },
          { line: 'students[students$passed == TRUE, ]', explanation: 'Selects only rows where passed is TRUE, keeping all columns (blank after comma).' },
        ],
        expectedOutput: `[1] "Low"    "Medium" "High"\n   name hours score passed\n1 Nadia     5    88   TRUE\n3 Chloe     8    95   TRUE`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Choosing the Right Data Structure in R',
      headers: ['Structure', 'Dimensions', 'Mixed Types Allowed?', 'Best Use Case'],
      rows: [
        ['Vector', '1D', 'No (all same type)', 'A single list of ages, prices, or names'],
        ['Matrix', '2D', 'No (all same type)', 'Linear algebra, correlation grids, numeric tables'],
        ['Array', '2D / 3D+', 'No (all same type)', 'Multi-layered scientific or image grids'],
        ['List', '1D (nested)', 'Yes', 'Model outputs, JSON objects, mixed bundles'],
        ['Factor', '1D', 'Categories only', 'Ordered groups in plots and ANOVA/regression'],
        ['Data Frame / Tibble', '2D table', 'Yes (across columns)', 'Datasets, spreadsheets, CSV tables'],
      ],
    },
    realWorldApplication:
      'In survey analysis, converting Likert responses (`"Strongly Disagree"` to `"Strongly Agree"`) into an ordered factor guarantees bar charts display left-to-right logically rather than alphabetically.',
    commonMistakes: [
      {
        mistake: 'Forgetting the comma in `students[students$score > 80]` on a data frame.',
        why: 'Without a comma, R treats a data frame like a list of columns instead of `[rows, columns]`.',
        fix: 'Always include the comma for row filtering: `students[students$score > 80, ]`.',
      },
    ],
    bestPractices: [
      'Inspect any new data frame immediately with `str(df)` or `dplyr::glimpse(df)`.',
      'Use `levels()` to verify category order before plotting categorical bars.',
    ],
    summary:
      'Factors store ordered categories, data frames store multi-type spreadsheet tables, and tibbles modernize data frames with clean printing and predictable column handling.',
    knowledgeCheck: [
      {
        question: 'Which data structure allows Column 1 to be text, Column 2 to be numbers, and Column 3 to be logical TRUE/FALSE?',
        options: ['Numeric Vector', 'Matrix', 'Data Frame', '3D Array'],
        correctIndex: 2,
        explanation: 'Data frames (and tibbles) allow each column to hold a different data type while keeping equal row lengths.',
      },
    ],
    exercises: [
      {
        prompt: 'Write R code to create a data frame `books` with 2 rows (`title`, `pages`) and extract only the `pages` column as a vector.',
        hint: 'Use data.frame() and then books$pages.',
        solution: 'books <- data.frame(title = c("R Basics", "Data Viz"), pages = c(180, 240))\nbooks$pages',
      },
    ],
    furtherLearning: ['Next Module: Control Flow and Functions — Decisions, Loops, and Writing Reusable Code!'],
  },
  {
    id: 'm06-l01',
    moduleId: 'm06',
    order: 1,
    duration: '35 min',
    title: 'Conditional Logic: if, if-else, Nested Conditions, and switch',
    objectives: [
      'Make single-value branching decisions with if, else if, and else.',
      'Nest conditional blocks safely and know when to flatten them.',
      'Use ifelse() for vectorized table columns and switch() for clean multi-option matching.',
    ],
    introduction:
      'Real programs do not just march straight from line 1 to line 10—they make smart decisions based on data values. Conditional statements teach your R script how to choose between different paths.',
    simpleExplanation:
      'Think of `if / else` like a fork in a hiking trail with a signpost: "IF temperature is below 0, print Freezing; ELSE IF temperature is below 20, print Cool; ELSE print Warm." Meanwhile, `switch()` acts like a vending machine menu where one choice label immediately jumps to the matching item.',
    detailedExplanation:
      '1. `if`, `else if`, `else`:\nUsed for single scalar logical checks (`length == 1`):\n```r\nif (score >= 90) {\n  grade <- "A"\n} else if (score >= 80) {\n  grade <- "B"\n} else {\n  grade <- "C"\n}\n```\nNotice `else` MUST sit on the exact same line as the closing brace `}` of the preceding block when writing scripts!\n\n2. Nested Conditions:\nYou can place one `if` inside another `if`—for example, checking first if a user is active, and inside that checking their membership tier. Keep nesting shallow (at most 2 levels) for readability.\n\n3. Vectorized `ifelse(test, yes, no)`:\nStandard `if()` only evaluates ONE single TRUE/FALSE value! To classify an entire column of 1,000 student scores at once, use `ifelse(scores >= 70, "Pass", "Review")` (or `dplyr::case_when()` for multiple branches).\n\n4. `switch(choice, ...)`:\nCleanly replaces long chains of `else if (op == ...)` when matching a single word or index against predefined options.',
    whyItMatters:
      'Confusing `if()` (scalar) with `ifelse()` (vectorized) is one of the top beginner bugs in R. Knowing both ensures clean code for both script control and data-column labeling.',
    howItWorks:
      'R evaluates conditions top to bottom and executes ONLY the first branch whose condition is `TRUE`, skipping all remaining `else if` and `else` blocks.',
    terminology: [
      { term: 'Control Flow', definition: 'Rules governing the order in which instructions run, including branches and loops.' },
      { term: 'Scalar Condition', definition: 'A single TRUE or FALSE value expected inside standard if (...) statements.' },
      { term: 'ifelse()', definition: 'A vectorized function returning one value per vector element based on a TRUE/FALSE test.' },
      { term: 'switch()', definition: 'Selects and returns one matching outcome from a named list of choices.' },
    ],
    syntax: 'if (cond) { ... } else { ... }\nifelse(vector_cond, yes_val, no_val)\nswitch(key, opt1 = val1, opt2 = val2, default_val)',
    codeExamples: [
      {
        title: 'Branching with if-else, switch(), and Vectorized ifelse()',
        code: `# 1. Standard if / else if / else for a single value\ntemp <- 16\nif (temp >= 25) {\n  weather <- "Hot"\n} else if (temp >= 15) {\n  weather <- "Mild"\n} else {\n  weather <- "Cold"\n}\nprint(weather)\n\n# 2. switch() for clean option lookup\nmetric <- "median"\nstat_fn <- switch(metric,\n  mean = "Arithmetic Average",\n  median = "Middle Value",\n  "Unknown Metric"\n)\nprint(stat_fn)\n\n# 3. Vectorized ifelse() across an entire vector\nscores <- c(92, 65, 78, 54)\nstatus <- ifelse(scores >= 70, "Pass", "Retake")\nprint(status)`,
        lineByLine: [
          { line: 'if (temp >= 25) { ... } else if (temp >= 15) { ... }', explanation: '16 is not >= 25, so R moves to else if (16 >= 15) -> TRUE, assigning "Mild".' },
          { line: 'switch(metric, mean = ..., median = ...)', explanation: 'Matches metric ("median") and returns "Middle Value".' },
          { line: 'ifelse(scores >= 70, "Pass", "Retake")', explanation: 'Checks all 4 scores simultaneously and builds a 4-element character vector.' },
        ],
        expectedOutput: `[1] "Mild"\n[1] "Middle Value"\n[1] "Pass"   "Retake" "Pass"   "Retake"`,
      },
    ],
    visual: {
      type: 'comparison',
      caption: 'if / else vs ifelse()',
      leftTitle: 'if (cond) { ... } else { ... }',
      leftItems: [
        'Evaluates a single TRUE or FALSE value',
        'Best for script flow, function guards, and multi-line actions',
        'Throws an error in R 4.2+ if given a vector of length > 1',
      ],
      rightTitle: 'ifelse(test, yes, no)',
      rightItems: [
        'Evaluates an entire vector element-by-element',
        'Best for creating new labeled columns inside data frames',
        'Returns a vector of the exact same length as test',
      ],
    },
    realWorldApplication:
      'E-commerce analysts classify thousands of shipping durations at once using `ifelse(days <= 2, "Express", "Standard")` before aggregating satisfaction rates.',
    commonMistakes: [
      {
        mistake: 'Putting `else` on a new line after `}` in a plain R script outside braces.',
        why: 'At the top level, R thinks the `if` statement ended at `}` and throws "unexpected else".',
        fix: 'Keep `} else {` on the same line.',
      },
    ],
    bestPractices: [
      'Use `ifelse()` or `dplyr::case_when()` when labeling columns in a dataset.',
      'Include a fallback `else` or default value in `switch()` to handle unexpected inputs.',
    ],
    summary:
      'Use `if / else if / else` for single-condition script decisions, `switch()` for clean named branching, and `ifelse()` for vectorized labeling across vectors and columns.',
    knowledgeCheck: [
      {
        question: 'You have a vector `prices <- c(15, 120, 45, 200)` and want `"High"` for values over 100 and `"Low"` otherwise. Which should you use?',
        options: ['if (prices > 100)', 'ifelse(prices > 100, "High", "Low")', 'switch(prices, 100)', 'c(prices > 100)'],
        correctIndex: 1,
        explanation: 'ifelse() is vectorized and produces one label for every element in prices.',
      },
    ],
    exercises: [
      {
        prompt: 'Write an `if / else if / else` block checking a single variable `age` to assign `"Child"` (< 13), `"Teen"` (13–17), or `"Adult"` (18+).',
        hint: 'Check < 13 first, then < 18, then else.',
        solution: 'if (age < 13) {\n  group <- "Child"\n} else if (age < 18) {\n  group <- "Teen"\n} else {\n  group <- "Adult"\n}',
      },
    ],
    furtherLearning: ['Next lesson: Loops and Loop Control — for, while, repeat, break, and next.'],
  },
  {
    id: 'm06-l02',
    moduleId: 'm06',
    order: 2,
    duration: '40 min',
    title: 'Loops and Loop Control: for, while, repeat, break, and next',
    objectives: [
      'Repeat operations cleanly over sequences using for loops.',
      'Use condition-driven while loops and indefinite repeat loops safely.',
      'Control execution mid-loop using break and next, and understand vectorization alternatives.',
    ],
    introduction:
      'Computers never get bored doing the same task 1,000 times. Whenever you need to process multiple CSV files in a folder or iterate step-by-step through a simulation, loops automate the repetition cleanly.',
    simpleExplanation:
      'A `for` loop runs a set number of times—like checking off every item on a 5-item grocery list. A `while` loop repeats AS LONG AS a condition stays true—like stirring a soup until it boils. A `repeat` loop runs forever until you explicitly tell it to `break` out. Inside any loop, `next` skips the current turn and jumps to the next item.',
    detailedExplanation:
      '1. `for` Loop:\n```r\nfor (item in c("North", "South", "East")) {\n  print(paste("Processing region:", item))\n}\n```\nIdeal when you know in advance what items or indices (`1:10`) to visit.\n\n2. `while` Loop:\nRuns while a condition remains `TRUE`. Make sure something inside the loop changes the condition (like `count <- count + 1`), or your loop will run forever!\n\n3. `repeat` Loop + `break`:\nExecutes indefinitely until an `if (...) break` statement stops it—handy when a condition must be checked at the end of a step.\n\n4. `next` Keyword:\nSkips the rest of the current iteration and continues immediately to the next round (for example, skipping negative or missing records).\n\nImportant R Performance Note:\nIf you are just adding 10 to every number in a vector, `x + 10` is vectorized and 50× faster than writing a `for` loop! Save loops for reading multiple files, fitting multiple models, or step-dependent simulations.',
    whyItMatters:
      'Loops let you automate repetitive file imports, run simulations across 1,000 trials, and iterate through lists of datasets without copy-pasting code.',
    howItWorks:
      'On each pass ("iteration"), R updates the loop variable (e.g., `i`), runs the code inside `{ }`, checks `next` or `break` signals, and evaluates whether to begin the next pass.',
    terminology: [
      { term: 'Iteration', definition: 'One single pass through the body of a loop.' },
      { term: 'for Loop', definition: 'Iterates once for each element in a vector or list.' },
      { term: 'while Loop', definition: 'Repeats as long as a logical condition remains TRUE.' },
      { term: 'break', definition: 'Immediately exits the enclosing loop.' },
      { term: 'next', definition: 'Skips the remainder of the current iteration and advances to the next one.' },
    ],
    syntax: 'for (i in 1:5) { ... }\nwhile (cond) { ... }\nrepeat { if (done) break }',
    codeExamples: [
      {
        title: 'Using for, while, next, and break in Practice',
        code: `# 1. for loop skipping an item with next\nfor (n in 1:5) {\n  if (n == 3) next\n  cat("Step:", n, "\\n")\n}\n\n# 2. while loop accumulating savings until goal reached\nsavings <- 0\nmonth <- 0\nwhile (savings < 300) {\n  month <- month + 1\n  savings <- savings + 120\n}\ncat("Reached goal in month:", month, "with", savings, "\\n")\n\n# 3. repeat loop with break\ncount <- 1\nrepeat {\n  if (count > 2) break\n  cat("Repeat pass:", count, "\\n")\n  count <- count + 1\n}`,
        lineByLine: [
          { line: 'if (n == 3) next', explanation: 'When n equals 3, skips printing and jumps to n = 4.' },
          { line: 'while (savings < 300)', explanation: 'Adds 120 each month until savings reaches 360 (>= 300), stopping after 3 months.' },
          { line: 'repeat { if (count > 2) break ... }', explanation: 'Runs passes 1 and 2, then exits cleanly once count reaches 3.' },
        ],
        expectedOutput: `Step: 1 \nStep: 2 \nStep: 4 \nStep: 5 \nReached goal in month: 3 with 360 \nRepeat pass: 1 \nRepeat pass: 2`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'Choosing the Right Loop in R',
      headers: ['Construct', 'When to Use It', 'Safety Tip'],
      rows: [
        ['Vectorized op (x * 2)', 'Math or logic across a whole vector/column', 'Always prefer over loops when possible'],
        ['for (x in items)', 'Fixed set of files, columns, or iterations', 'Pre-allocate output vectors for large loops'],
        ['while (condition)', 'Unknown steps until target condition flips FALSE', 'Ensure condition variable updates inside loop'],
        ['repeat { ... break }', 'Run at least once until internal break triggers', 'Always include a guaranteed break condition'],
      ],
    },
    realWorldApplication:
      'Data engineers use a `for (file in csv_files)` loop to automatically read 12 monthly bank statement CSVs and combine them into one annual ledger.',
    commonMistakes: [
      {
        mistake: 'Forgetting to increment the counter inside a `while` loop, creating an infinite loop.',
        why: 'If the condition never becomes FALSE, R runs forever.',
        fix: 'Update the loop variable every iteration—and press Esc (or the Stop button in Console) if a loop ever hangs.',
      },
    ],
    bestPractices: [
      'Avoid growing a vector inside a big loop with `res <- c(res, new_val)`; pre-allocate `res <- numeric(n)` instead.',
      'Use `seq_along(vec)` instead of `1:length(vec)` so empty vectors do not accidentally loop backwards (`1:0`).',
    ],
    summary:
      '`for`, `while`, and `repeat` loops automate repetition, while `next` and `break` control iterations. Still, remember to prefer R’s fast vectorized operations whenever a simple vector calculation suffices.',
    knowledgeCheck: [
      {
        question: 'Inside a `for` loop, what does the `next` statement do?',
        options: [
          'Terminates the entire R session',
          'Exits the loop permanently like break',
          'Skips the remaining lines in the current iteration and moves to the next item',
          'Restarts the loop from item 1',
        ],
        correctIndex: 2,
        explanation: 'next skips only the rest of the current iteration and continues with the next loop element.',
      },
    ],
    exercises: [
      {
        prompt: 'Write a `for` loop from 1 to 6 that prints only even numbers using `%%` and `next`.',
        hint: 'If i %% 2 != 0, call next.',
        solution: 'for (i in 1:6) {\n  if (i %% 2 != 0) next\n  print(i)\n}',
      },
    ],
    furtherLearning: ['Next lesson: Writing Reusable Functions, Scope, Recursion, and Debugging.'],
  },
  {
    id: 'm06-l03',
    moduleId: 'm06',
    order: 3,
    duration: '40 min',
    title: 'Writing Reusable Functions, Scope, Recursion, and Debugging',
    objectives: [
      'Create custom R functions with required arguments, default values, and return().',
      'Understand lexical scoping (local vs global variables).',
      'Write concise anonymous functions, understand recursion, and debug step by step.',
    ],
    introduction:
      'If you ever find yourself copying and pasting the same 10 lines of R code three times and changing only one variable name, it is time to write your own function. Functions turn messy scripts into clean, reusable building blocks.',
    simpleExplanation:
      'A function is like a kitchen blender with labeled inputs and one output: you pass ingredients in (`arguments`), the blender runs its internal recipe, and it hands you back the finished smoothie (`return value`). Variables created inside the blender stay private inside the blender (`local scope`) so they never clash with variables on your main kitchen counter (`global environment`).',
    detailedExplanation:
      '1. Defining a Function:\n```r\ncalc_discount <- function(price, rate = 0.10) {\n  final_price <- price * (1 - rate)\n  return(final_price)\n}\n```\n• `price` is a required argument.\n• `rate = 0.10` is a **default argument**—if the caller omits `rate`, R uses `0.10` automatically.\n• R automatically returns the last evaluated expression, though explicit `return()` clarifies early exits.\n\n2. Scope (Lexical Scoping):\nVariables defined inside a function exist ONLY while the function runs and do not overwrite global variables of the same name. Conversely, a function can read global variables if not found locally—though passing everything explicitly as arguments is much safer!\n\n3. Anonymous Functions & Recursion:\n• Short one-off functions (used with `lapply` or `sapply`) do not even need a name: `function(x) x^2`, or in R 4.1+ shorthand: `\\(x) x^2`.\n• Recursion is when a function calls itself on a smaller sub-problem with a stopping base case (like computing factorial `n * factorial(n - 1)`).\n\n4. Debugging Functions:\nIf a function misbehaves, use `print()` checkpoints, insert `browser()` to pause execution and inspect local variables interactively, or run `debugonce(my_fn)` to step through line by line.',
    whyItMatters:
      'Every tidyverse or statistical package you install is simply a collection of well-written functions. Writing your own functions makes your analyses modular, testable, and effortless to reuse across projects.',
    howItWorks:
      'When you invoke `calc_discount(100, 0.2)`, R creates a temporary local environment, binds `price = 100` and `rate = 0.2`, runs the body, returns `80`, and discards the temporary environment.',
    terminology: [
      { term: 'Argument (Parameter)', definition: 'An input variable accepted inside a function’s parentheses.' },
      { term: 'Default Argument', definition: 'A fallback value used when the caller does not supply that argument.' },
      { term: 'Local Scope', definition: 'Variables created inside a function, isolated from the global Environment.' },
      { term: 'Anonymous Function', definition: 'An unnamed inline function, e.g., \\(x) x + 1, passed directly into another function.' },
      { term: 'Recursion', definition: 'A technique where a function calls itself until reaching a stopping base condition.' },
    ],
    syntax: 'my_func <- function(arg1, arg2 = default_val) {\n  result <- ...\n  return(result)\n}',
    codeExamples: [
      {
        title: 'Custom Function with Defaults, Scope, and Recursion',
        code: `# Reusable function with a default tax rate\ncalc_total <- function(subtotal, tax_rate = 0.08) {\n  tax <- subtotal * tax_rate\n  return(round(subtotal + tax, 2))\n}\n\ncalc_total(100)            # Uses default 0.08 -> 108\ncalc_total(100, 0.15)      # Overrides tax_rate -> 115\n\n# Recursive factorial with base case\nmy_factorial <- function(n) {\n  if (n <= 1) return(1)\n  return(n * my_factorial(n - 1))\n}\nmy_factorial(5)            # 5 * 4 * 3 * 2 * 1 = 120`,
        lineByLine: [
          { line: 'calc_total <- function(subtotal, tax_rate = 0.08)', explanation: 'Defines a reusable function with one required input and one optional default.' },
          { line: 'return(round(subtotal + tax, 2))', explanation: 'Computes the rounded total and sends it back to the caller.' },
          { line: 'calc_total(100)', explanation: 'Omits tax_rate, so R uses 0.08 automatically.' },
          { line: 'if (n <= 1) return(1)', explanation: 'Base case stops recursion so the function does not call itself forever.' },
          { line: 'my_factorial(5)', explanation: 'Unwinds 5 * 4 * 3 * 2 * 1 to return 120.' },
        ],
        expectedOutput: `[1] 108\n[1] 115\n[1] 120`,
      },
    ],
    visual: {
      type: 'table',
      caption: 'R Debugging Toolkit',
      headers: ['Tool', 'How to Use', 'What It Does'],
      rows: [
        ['traceback()', 'Run right after an error', 'Prints the chain of function calls leading to the error'],
        ['browser()', 'Place inside your function body', 'Pauses execution mid-function so you can inspect local variables'],
        ['debugonce(fn)', 'Run before calling fn()', 'Steps through fn() line-by-line on the next call only'],
        ['stop("msg")', 'Validate inputs inside fn()', 'Stops with a clear custom error message if bad input arrives'],
      ],
    },
    realWorldApplication:
      'Analytics teams store shared company KPI formulas (such as customer churn rate or net margin) in a `helpers.R` file of functions sourced across every report.',
    commonMistakes: [
      {
        mistake: 'Relying on global variables inside a function instead of passing them as arguments.',
        why: 'If you rename the global variable later, the function silently breaks.',
        fix: 'Pass every input your function needs explicitly through its arguments.',
      },
    ],
    bestPractices: [
      'Give functions verb-based names (`clean_dates`, `calc_bmi`) describing what they do.',
      'Validate inputs early with `if (!is.numeric(x)) stop("x must be numeric")`.',
    ],
    summary:
      'Custom functions package reusable logic with arguments, defaults, and isolated local scope. Combine them with `debugonce()` and clean input validation to write modular, reliable R code.',
    knowledgeCheck: [
      {
        question: 'What happens if you define `greet <- function(name = "Learner") { paste("Hi", name) }` and call `greet()` with no arguments?',
        options: [
          'R throws an error for missing argument',
          'R uses the default value and returns "Hi Learner"',
          'R returns NULL',
          'R asks via readline()',
        ],
        correctIndex: 1,
        explanation: 'Default arguments (`name = "Learner"`) supply a fallback value automatically whenever the caller omits that argument.',
      },
    ],
    exercises: [
      {
        prompt: 'Write a function `celsius_to_kelvin(c)` with default `c = 0` that returns `c + 273.15`.',
        hint: 'Use function(c = 0) { return(c + 273.15) }.',
        solution: 'celsius_to_kelvin <- function(c = 0) {\n  return(c + 273.15)\n}\ncelsius_to_kelvin(25)',
      },
    ],
    furtherLearning: ['Next Module: Data Importing and Exporting — CSV, TXT, Excel, JSON, and SQL Databases!'],
  },
];
