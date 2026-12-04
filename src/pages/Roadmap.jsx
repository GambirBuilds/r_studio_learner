import { Link } from 'react-router-dom';
import { CheckCircle2, Circle } from 'lucide-react';
import { CURRICULUM_MODULES, LEARNING_LEVELS } from '../data/curriculum';
import { useLearning } from '../context/LearningContext';

export default function Roadmap() {
  const { state, stats } = useLearning();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Visual Learning Roadmap
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300 max-w-2xl">
            Follow this six-stage path from zero programming experience to building production statistics, reports, and interactive Shiny apps.
          </p>
        </div>
        <div className="text-sm font-mono font-semibold text-blue-600 dark:text-blue-400 tabular-nums shrink-0">
          {stats.completedCount} / {stats.totalLessons} Lessons ({stats.overallPercentage}%)
        </div>
      </div>

      <div className="space-y-8">
        {LEARNING_LEVELS.map((level, idx) => {
          const levelModules = CURRICULUM_MODULES.filter((m) => m.level === level.name);
          const levelLessonIds = levelModules.flatMap((m) => m.lessonIds);
          const doneInLevel = levelLessonIds.filter((id) => state.completedLessons.includes(id)).length;
          const levelPct = levelLessonIds.length > 0 ? Math.round((doneInLevel / levelLessonIds.length) * 100) : 0;

          return (
            <section
              key={level.id}
              className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    Stage 0{idx + 1} · {level.name} · {level.range}
                  </div>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{level.summary}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-mono text-sm font-bold text-slate-900 dark:text-white tabular-nums">
                    {levelPct}% Complete
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {doneInLevel} of {levelLessonIds.length} lessons
                  </div>
                </div>
              </div>

              {/* Stage Milestones */}
              <div className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                Key Progression: {level.roadmapFocus.join(' → ')}
              </div>

              {/* Modules inside Stage */}
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {levelModules.map((mod) => {
                  const modDone = mod.lessonIds.filter((id) => state.completedLessons.includes(id)).length;
                  const modTotal = mod.lessonIds.length;
                  const complete = modDone === modTotal;

                  return (
                    <Link
                      key={mod.id}
                      to={`/courses/${mod.id}`}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 hover:border-blue-500/60 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          Module {mod.number}
                        </span>
                        {complete ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-300 dark:text-slate-600" />
                        )}
                      </div>
                      <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                        {mod.title}
                      </h2>
                      <div className="mt-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {modDone} / {modTotal} lessons done
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
