import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Bookmark, CheckCircle2, Flame, RotateCcw } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useLearning } from '../context/LearningContext';
import { CURRICULUM_MODULES } from '../data/curriculum';
import { GLOSSARY_TERMS } from '../data/glossary';
import { getLessonById } from '../data/lessons';

export default function Dashboard() {
  const { state, stats, resetProgress } = useLearning();
  const [confirmReset, setConfirmReset] = useState(false);

  const recommendedLesson = getLessonById(stats.nextLessonId);
  const savedLessons = state.bookmarkedLessons.map((id) => getLessonById(id)).filter(Boolean);
  const savedTerms = GLOSSARY_TERMS.filter((t) => state.bookmarkedTerms.includes(t.id));
  const noteEntries = Object.entries(state.notes).filter(([, text]) => text && text.trim().length > 0);
  const quizEntries = Object.entries(state.quizScores);

  const moduleChartData = CURRICULUM_MODULES.map((m) => {
    const done = m.lessonIds.filter((id) => state.completedLessons.includes(id)).length;
    return {
      module: `M${m.number}`,
      pct: Math.round((done / m.lessonIds.length) * 100),
    };
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Learning Dashboard
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Track your progress across all 15 modules, review quiz scores, and access your saved notes and bookmarks.
          </p>
        </div>

        <div className="shrink-0">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
                className="px-3 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Top KPI Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
          <div className="text-xs text-slate-500 dark:text-slate-400">Overall Progress</div>
          <div className="mt-1 font-display text-3xl font-bold text-blue-600 dark:text-blue-400 tabular-nums">
            {stats.overallPercentage}%
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {stats.completedCount} / {stats.totalLessons} lessons
          </div>
        </div>

        <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
          <div className="text-xs text-slate-500 dark:text-slate-400">Completed Modules</div>
          <div className="mt-1 font-display text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {stats.completedModules} / {stats.totalModules}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">All 6 levels covered</div>
        </div>

        <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
          <div className="text-xs text-slate-500 dark:text-slate-400">Learning Streak</div>
          <div className="mt-1 font-display text-3xl font-bold text-slate-900 dark:text-white tabular-nums flex items-center gap-2">
            <Flame className="w-6 h-6 text-amber-500" />
            {stats.streak} {stats.streak === 1 ? 'day' : 'days'}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">Saved locally in browser</div>
        </div>

        <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
          <div className="text-xs text-slate-500 dark:text-slate-400">Quiz Performance</div>
          <div className="mt-1 font-display text-3xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
            {stats.quizzesTaken > 0 ? `${stats.avgQuizScore}%` : '—'}
          </div>
          <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {stats.quizzesTaken} assessment{stats.quizzesTaken === 1 ? '' : 's'} completed
          </div>
        </div>
      </div>

      {/* Recommended Next Lesson + Module Completion Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] flex flex-col justify-between">
          <div>
            <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
              Recommended Next Lesson
            </div>
            {recommendedLesson ? (
              <>
                <h2 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {recommendedLesson.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {recommendedLesson.simpleExplanation}
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Start from Module 01!
              </p>
            )}
          </div>

          {recommendedLesson && (
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={`/lesson/${recommendedLesson.id}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
              >
                <span>Open Next Lesson</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/roadmap"
                className="inline-flex items-center px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                View Roadmap
              </Link>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mb-4">
            Completion Across Modules 01 – 15 (%)
          </h2>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={moduleChartData} margin={{ top: 6, right: 10, bottom: 0, left: -18 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="module" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="pct" name="Completed %" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <section className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
          Learning Achievements
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.achievements.map((ach) => (
            <div
              key={ach.id}
              className={`p-4 rounded-xl border ${
                ach.unlocked
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/20'
                  : 'border-slate-200 dark:border-slate-800 opacity-75'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                  <Award className={`w-4 h-4 ${ach.unlocked ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`} />
                  {ach.title}
                </span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {ach.progressText}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">{ach.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bookmarks, Notes, Quiz Scores & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Saved Lessons & Terms */}
        <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] space-y-5">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              Saved Lessons ({savedLessons.length})
            </h2>
            {savedLessons.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Bookmark any lesson while reading to keep quick study links here.
              </p>
            ) : (
              <ul className="space-y-2">
                {savedLessons.map((l) => (
                  <li key={l.id}>
                    <Link
                      to={`/lesson/${l.id}`}
                      className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      {l.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-2">
              Bookmarked Glossary Concepts ({savedTerms.length})
            </h3>
            {savedTerms.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Star glossary concepts inside R Glossary to review them here.
              </p>
            ) : (
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {savedTerms.map((t) => (
                  <li key={t.id}>
                    <Link to={`/glossary?q=${encodeURIComponent(t.term)}`} className="font-semibold hover:text-blue-600 dark:hover:text-blue-400">
                      {t.term}
                    </Link>{' '}
                    — {t.simpleDefinition}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Personal Notes */}
        <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3">
            Personal Study Notes ({noteEntries.length})
          </h2>
          {noteEntries.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Write notes inside the right-hand sidebar of any lesson—they automatically appear here for quick exam review.
            </p>
          ) : (
            <div className="space-y-3">
              {noteEntries.map(([id, text]) => {
                const l = getLessonById(id);
                return (
                  <div key={id} className="p-3.5 rounded-lg border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
                    <Link to={`/lesson/${id}`} className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">
                      {l ? l.title : id}
                    </Link>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line">{text}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quiz History */}
        <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3">
            Assessment Scores
          </h2>
          {quizEntries.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No assessments graded yet. Head to Practice → Quizzes & Assessments to test your knowledge.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {quizEntries.map(([id, q]) => (
                <li key={id} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                  <span className="text-slate-800 dark:text-slate-200 font-medium">{q.title}</span>
                  <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums shrink-0">
                    {q.percentage}% ({q.attempts} {q.attempts === 1 ? 'try' : 'tries'})
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent Activity */}
        <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
          <h2 className="font-display text-base font-bold text-slate-900 dark:text-white mb-3">
            Recent Activity
          </h2>
          {state.recentActivity.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Open your first lesson or complete a quiz to build your activity log.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {state.recentActivity.map((act) => (
                <li key={act.id} className="flex items-center justify-between gap-3 text-sm">
                  <Link to={act.target} className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 truncate">
                    <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                    <span className="truncate">{act.label}</span>
                  </Link>
                  <span className="text-xs text-slate-400 shrink-0 tabular-nums">
                    {new Date(act.timestamp).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
