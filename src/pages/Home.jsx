import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Play } from 'lucide-react';
import { CURRICULUM_MODULES, LEARNING_LEVELS } from '../data/curriculum';
import { rExecutionService } from '../services/rExecutionService';
import RCodeBlock from '../components/common/RCodeBlock';
import { useLearning } from '../context/LearningContext';

const HERO_IMG = '/src/assets/images/hero_r_analytics_1796353030357.jpg';

const PREVIEW_PROGRAM = `# Calculate average & pass rate across 5 student exam scores
scores <- c(74, 88, 92, 68, 95)
mean(scores)
median(scores)
max(scores)`;

const FAQS = [
  {
    q: 'Do I need any prior programming or statistics background?',
    a: 'None at all. Module 01 starts by explaining what programming and data analysis mean in everyday language, and every lesson introduces unfamiliar terms before using them in code.',
  },
  {
    q: 'Do I need to pay for R or RStudio?',
    a: 'No. Both R and RStudio Desktop are 100% free, open-source software running natively on Windows, macOS, and Linux.',
  },
  {
    q: 'Can I save my progress without creating an account?',
    a: 'Yes. R-STUDIO LEARNER automatically saves your completed lessons, quiz scores, bookmarks, and personal study notes in your browser via LocalStorage with zero registration wall.',
  },
  {
    q: 'Does the interactive playground run real R?',
    a: 'The initial browser playground uses an explicitly labeled educational simulator for core R expressions and curated previews, and is cleanly architected to connect to a dedicated backend R execution service or WebR container.',
  },
];

export default function Home() {
  const { stats } = useLearning();
  const [previewOutput, setPreviewOutput] = useState('[1] 83.4\n[1] 88\n[1] 95');
  const [previewRan, setPreviewRan] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const featuredCourses = [CURRICULUM_MODULES[0], CURRICULUM_MODULES[7], CURRICULUM_MODULES[13]];

  const handleRunPreview = async () => {
    const res = await rExecutionService.execute(PREVIEW_PROGRAM);
    setPreviewOutput(res.output || res.error);
    setPreviewRan(true);
  };

  return (
    <div className="pb-12">
      {/* A. Hero Section */}
      <section className="border-b border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B101D]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-3">
                Learn R. Master Data. Build Your Future.
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                Master R Programming and RStudio
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                Your complete journey from beginner to professional data analyst. Learn every concept in plain English—from installing RStudio and cleaning messy data to ggplot2 visualization, statistical modeling, and interactive Shiny dashboards.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to={`/lesson/${stats.nextLessonId}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{stats.completedCount > 0 ? 'Continue Learning' : 'Start Learning Free'}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Explore All 15 Modules
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-64 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-900 relative">
                <img
                  src={HERO_IMG}
                  alt="R programming statistical plots, regression curves, and data workspace"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Learning Statistics Strip */}
          <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                15 Modules
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                45 structured 20-part lessons
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                6 Levels
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Zero prior code to Shiny apps
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                10 Projects
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Downloadable CSVs & full code
              </div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-blue-600 dark:text-blue-400 tabular-nums">
                {stats.overallPercentage}% Done
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {stats.completedCount} of {stats.totalLessons} lessons tracked locally
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Why Learn R and RStudio? */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mb-10">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Why Learn R and RStudio?
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
            Built by statisticians and trusted across universities, hospitals, finance firms, and tech analytics teams, R makes working with tabular data and statistical models direct and reproducible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: 'What R Is',
              body: 'A free, open-source programming language engineered specifically for statistical computing, data cleaning, and high-precision graphics.',
            },
            {
              title: 'What RStudio Is',
              body: 'A beginner-friendly desktop workspace uniting your script editor, live console, dataset inspector, and chart viewer in one window.',
            },
            {
              title: 'Where They Are Used',
              body: 'Biostatistics, clinical research, business analytics, financial modeling, academic publishing, and public-health forecasting.',
            },
            {
              title: 'Career Opportunities',
              body: 'Prepares you for Data Analyst, Business Analyst, Biostatistician, Quantitative Researcher, and Data Scientist roles.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]"
            >
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {card.title}
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* C. Visual Learning Roadmap Preview */}
      <section className="border-y border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B101D] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Six-Stage Learning Roadmap
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-300">
                Progress logically from opening RStudio for the first time to deploying interactive web dashboards.
              </p>
            </div>
            <Link
              to="/roadmap"
              className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
            >
              View Full Interactive Roadmap →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {LEARNING_LEVELS.map((stage, idx) => (
              <div
                key={stage.id}
                className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0F1624]"
              >
                <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
                  0{idx + 1}. {stage.name} · {stage.range}
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {stage.summary}
                </p>
                <div className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  {stage.roadmapFocus.join(' → ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. Featured Courses */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Featured Curriculum Modules
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              Every lesson follows a 20-part beginner-friendly structure with line-by-line explanations and exercises.
            </p>
          </div>
          <Link
            to="/courses"
            className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
          >
            Browse All 15 Modules →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCourses.map((mod) => (
            <Link
              key={mod.id}
              to={`/courses/${mod.id}`}
              className="group p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] hover:border-blue-500/60 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                  Module {mod.number} · {mod.level} · {mod.estimatedTime}
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {mod.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {mod.description}
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-blue-400">
                <span>{mod.lessonIds.length} Complete Lessons</span>
                <span>Open Module →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* E. Interactive Learning Preview */}
      <section className="border-y border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0B101D] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Clear R Code, Instant Explanation
              </h2>
              <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                See how R calculates summary statistics on a vector of exam scores in four readable lines—then launch the full R Playground to experiment further.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleRunPreview}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  Run Simulated Preview
                </button>
                <Link
                  to="/practice"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  Open Full Playground
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <RCodeBlock code={PREVIEW_PROGRAM} title="example_scores.R" />
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 p-4 font-mono text-xs">
                <div className="text-slate-400 mb-1.5">
                  Expected Console Output ({previewRan ? 'Simulated Learning Preview' : 'Reference Output'}):
                </div>
                <pre className="whitespace-pre-wrap text-emerald-400">{previewOutput}</pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. Learning Benefits */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8">
          What You Will Achieve
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'Confident RStudio Fluency',
              desc: 'Navigate Source Editor, Console, Environment, Plots, and Help panes smoothly without guessing where files or errors live.',
            },
            {
              title: 'Real Data Cleaning & Visualization',
              desc: 'Handle missing NAs, join tables, reshape wide spreadsheets with tidyr, and craft accessible charts in ggplot2.',
            },
            {
              title: 'Statistical Rigor & Portfolio Proof',
              desc: 'Run t-tests, ANOVA, regression, and time series accurately—and showcase 10 domain projects plus Quarto & Shiny deliverables.',
            },
          ].map((b, i) => (
            <div key={b.title} className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
              <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                0{i + 1}. Outcome
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">{b.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* G. Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-6">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0D1322] overflow-hidden">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer"
                >
                  <span className="font-medium text-sm sm:text-base text-slate-900 dark:text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
