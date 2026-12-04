import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Search } from 'lucide-react';
import { CURRICULUM_MODULES, LEARNING_LEVELS } from '../data/curriculum';
import { useLearning } from '../context/LearningContext';

export default function Courses() {
  const { state } = useLearning();
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [filterText, setFilterText] = useState('');

  const filteredModules = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return CURRICULUM_MODULES.filter((mod) => {
      const matchesLevel = selectedLevel === 'All' || mod.level === selectedLevel;
      const matchesQuery =
        !q ||
        mod.title.toLowerCase().includes(q) ||
        mod.description.toLowerCase().includes(q) ||
        mod.topics.some((t) => t.toLowerCase().includes(q));
      return matchesLevel && matchesQuery;
    });
  }, [selectedLevel, filterText]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Complete 15-Module R & RStudio Curriculum
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300 leading-relaxed">
          Structured across six progressive mastery levels from absolute beginner setup to statistical modeling, Quarto reporting, and interactive Shiny dashboards.
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {['All', ...LEARNING_LEVELS.map((l) => l.name)].map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedLevel === lvl
                  ? 'bg-white dark:bg-blue-600 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="Filter modules or topics..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Modules Grid */}
      {filteredModules.length === 0 ? (
        <div className="mt-10 p-10 text-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322]">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No modules matched your filter. Try selecting "All" levels or clearing your search text.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((mod) => {
            const doneCount = mod.lessonIds.filter((id) => state.completedLessons.includes(id)).length;
            const totalCount = mod.lessonIds.length;
            const pct = Math.round((doneCount / totalCount) * 100);
            const isComplete = doneCount === totalCount;

            return (
              <Link
                key={mod.id}
                to={`/courses/${mod.id}`}
                className="group p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D1322] hover:border-blue-500/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                    <span>
                      Module {mod.number} · {mod.level} · {mod.estimatedTime}
                    </span>
                    {isComplete && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                  </div>

                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {mod.title}
                  </h2>

                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {mod.description}
                  </p>

                  <div className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                    Topics: {mod.topics.join(' · ')}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                      {doneCount} / {totalCount} lessons
                    </span>
                    <span className="font-mono font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
                      {pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-blue-600 dark:bg-blue-500 rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
