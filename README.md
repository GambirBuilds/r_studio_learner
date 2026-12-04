# R-STUDIO LEARNER

**Learn R. Master Data. Build Your Future.**

R-STUDIO LEARNER is an interactive, beginner-first R programming and RStudio learning platform designed to guide learners with zero prior coding experience through 15 structured modules—all the way to statistical modeling, Quarto reporting, Shiny dashboards, and real-world data science projects.

---

## Main Features

- **15-Module Progressive Curriculum (6 Levels)**: Beginner, Elementary, Intermediate, Upper Intermediate, Advanced, and Professional tracks covering 45 structured lessons.
- **20-Part Pedagogical Lesson Architecture**: Every lesson includes learning objectives, plain-language analogies, detailed technical breakdowns, terminology tables, syntax blueprints, line-by-line code explanations, interactive visual diagrams, common beginner mistakes, knowledge checks, and practical exercises.
- **Interactive RStudio Four-Pane Explorer**: Clickable schematic of the Source Editor, Console, Environment, and Plots/Help/Files panels.
- **Interactive R Code Playground**: Syntax-highlighted R script editor, curated examples, guided challenges, snippet saving, and an explicitly labeled educational R simulator built with a backend REST adapter (`VITE_R_EXECUTION_API`).
- **Practice & Assessment Engine**: Supports Multiple Choice, True/False, Fill-in-the-Blank, Predict-the-Output, Find-the-Error, and Write-Your-Own-Code assessments with delayed answer reveal and detailed explanations.
- **Personalized Student Dashboard**: Tracks overall completion, module progress charts, learning streaks, quiz scores, bookmarked lessons/terms, personal lesson notes, and earned achievements in LocalStorage with zero registration required.
- **10 Guided Real-World Projects**: Complete domain studies with downloadable CSV datasets, step-by-step R code, expected outputs, charts, and executive conclusions.
- **Searchable R Glossary, Function Reference & Resource Center**: Global instant search (`Ctrl+K` / `Cmd+K`), official documentation links, keyboard shortcuts, and cheat sheets.

---

## Technology Stack

- **Frontend**: React 19, JavaScript (ES6+ / JSX), React Router DOM
- **Build & Styling**: Vite, Tailwind CSS v4 (Light & Dark themes)
- **Visualizations & Icons**: Recharts, Lucide React
- **State & Storage**: React Context + LocalStorage persistence (`src/services/progressService.js`)

---

## Project Structure

```text
r-studio-learner/
├── index.html
├── package.json
├── vercel.json
├── vite.config.js
└── src/
    ├── assets/images/
    ├── components/
    │   ├── common/RCodeBlock.jsx
    │   ├── layout/AppShell.jsx
    │   └── lessons/
    │       ├── LessonVisual.jsx
    │       └── RStudioIdeExplorer.jsx
    ├── context/LearningContext.jsx
    ├── data/
    │   ├── curriculum.js
    │   ├── glossary.js
    │   ├── projects.js
    │   ├── quizzes.js
    │   ├── resources.js
    │   └── lessons/
    │       ├── index.js
    │       ├── part1_foundations.js
    │       ├── part2_core_r.js
    │       ├── part3_data_wrangling.js
    │       ├── part4_statistics.js
    │       └── part5_professional.js
    ├── pages/
    │   ├── About.jsx
    │   ├── CourseDetails.jsx
    │   ├── Courses.jsx
    │   ├── Dashboard.jsx
    │   ├── Glossary.jsx
    │   ├── Home.jsx
    │   ├── Lesson.jsx
    │   ├── Practice.jsx
    │   ├── Projects.jsx
    │   ├── Resources.jsx
    │   └── Roadmap.jsx
    ├── services/
    │   ├── progressService.js
    │   └── rExecutionService.js
    ├── utils/searchUtils.js
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

---

## Installation & Development (Windows PowerShell)

Ensure **Node.js (v20+ / v25 compatible)** and **npm** are installed.

```powershell
# 1. Clone the repository
git clone https://github.com/your-username/r-studio-learner.git
cd r-studio-learner

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open your browser to `http://localhost:3000`.

---

## Production Build

```powershell
# Build optimized static production bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Deploying to GitHub & Vercel

1. Push your project to a GitHub repository:

```powershell
git init
git add .
git commit -m "Initial R-STUDIO LEARNER platform"
git branch -M main
git remote add origin https://github.com/your-username/r-studio-learner.git
git push -u origin main
```

2. Import the repository in **Vercel** (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`). `vercel.json` handles client-side React Router paths automatically.

---

## Curriculum Overview (15 Modules)

1. Introduction to R and RStudio (`Beginner`)
2. Installation and Environment Setup (`Beginner`)
3. Complete RStudio Interface Guide (`Beginner`)
4. R Programming Fundamentals (`Elementary`)
5. Data Structures in R (`Elementary`)
6. Control Flow and Functions (`Elementary`)
7. Data Importing and Exporting (`Intermediate`)
8. Data Cleaning and Data Manipulation (`Intermediate`)
9. Data Visualization (`Intermediate`)
10. Mathematics, Statistics and Probability (`Upper Intermediate`)
11. Advanced Statistical Analysis (`Upper Intermediate`)
12. Packages and Advanced R Programming (`Advanced`)
13. R Markdown, Quarto and Reporting (`Advanced`)
14. Shiny and Interactive Applications (`Professional`)
15. Real-World Projects and Professional Development (`Professional`)

---

## R Execution Architecture

JavaScript in the browser cannot natively execute compiled R runtime binaries. Accordingly, `src/services/rExecutionService.js` implements:

1. **Client-Side Educational R Simulator**: Clearly labeled simulated preview handling curated examples and core R arithmetic/vector operations (`c()`, `mean()`, `median()`, `sum()`, `min()`, `max()`, `range()`, `seq()`, `length()`, `paste()`, `print()`, `cat()`).
2. **Backend R Execution Adapter**: Configure `VITE_R_EXECUTION_API` pointing to a sandboxed backend R execution service (such as an isolated Docker container running R + `plumber` exposing `POST /execute` returning `{ stdout, error }`) to enable full arbitrary CRAN package execution.
