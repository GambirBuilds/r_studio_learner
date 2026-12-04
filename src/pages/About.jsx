import { Link } from 'react-router-dom';

const MODELING_IMG = '/src/assets/images/statistical_modeling_art_1796353030810.jpg';

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            About R-STUDIO LEARNER
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Built for Clarity, Zero Prerequisites, and Real Analytical Mastery
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Most programming tutorials overwhelm beginners with unexplained jargon or skip straight to copy-pasting complex libraries. R-STUDIO LEARNER teaches every topic from first principles—explaining why a concept exists, how it works under the hood, what every line of code does, and how professionals apply it in real research and business.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/courses"
              className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
            >
              Explore Curriculum
            </Link>
            <Link
              to="/practice"
              className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Open Practice Lab
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-900 aspect-[4/3]">
            <img
              src={MODELING_IMG}
              alt="Statistical probability distributions and regression lines"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            20-Part Lesson Design
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Every lesson follows a consistent pedagogical blueprint: plain-language analogies, line-by-line explanations, visual diagrams, common beginner traps, and interactive knowledge checks.
          </p>
        </div>
        <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Honest Execution Architecture
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Because web browsers do not natively execute compiled R binaries, the playground clearly labels simulated previews while providing a drop-in adapter for a sandboxed backend R API.
          </p>
        </div>
        <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Zero-Friction Persistence
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Your progress, streaks, quiz results, bookmarks, code snippets, and lesson notes save automatically via LocalStorage—structured cleanly for future backend database sync.
          </p>
        </div>
      </section>
    </div>
  );
}
